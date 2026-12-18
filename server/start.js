#!/usr/bin/env node
'use strict';

// Kobel plugin launcher.
//
// What this file does, in order:
// 1. It looks for the Kobel desktop app on this computer. Kobel writes the
//    location of its program file to "kobel-start.json" in its settings
//    folder every time it runs. This script reads that file. If the file is
//    missing, it checks the usual install folders.
// 2. If Kobel is found, it starts Kobel's local MCP server
//    ("kobel --mcp --ki=claude") and passes stdin/stdout straight through.
//    Kobel then talks to Claude directly. This script adds nothing to the
//    conversation and sends nothing over the network.
// 3. If Kobel is not found, it runs a tiny MCP server with one read-only
//    tool, "kobel_status", which tells the user how to install Kobel.
//
// No dependencies, no network access, no files written.

const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawn } = require('child_process');

const WEBSITE = 'https://kobel.app/en/';
const STORE_WINDOWS = 'https://apps.microsoft.com/detail/xpfm44jjv5v00k';

function settingsFolders() {
  const folders = [];
  if (process.platform === 'win32') {
    if (process.env.APPDATA) {
      folders.push(path.join(process.env.APPDATA, 'studio.amoria.box'));
    }
  } else if (process.platform === 'darwin') {
    const home = os.homedir();
    folders.push(path.join(home, 'Library', 'Application Support', 'studio.amoria.box'));
    folders.push(path.join(home, 'Library', 'Containers', 'studio.amoria.box',
      'Data', 'Library', 'Application Support', 'studio.amoria.box'));
  }
  return folders;
}

function usualInstallPaths() {
  const paths = [];
  if (process.platform === 'win32') {
    const local = process.env.LOCALAPPDATA;
    const programs = process.env.ProgramFiles;
    if (local) {
      paths.push(path.join(local, 'Kobel', 'kobel.exe'));
      paths.push(path.join(local, 'Programs', 'Kobel', 'kobel.exe'));
    }
    if (programs) {
      paths.push(path.join(programs, 'Kobel', 'kobel.exe'));
    }
  } else if (process.platform === 'darwin') {
    paths.push('/Applications/Kobel.app/Contents/MacOS/Kobel');
    paths.push('/Applications/Kobel.app/Contents/MacOS/kobel');
  }
  return paths;
}

function isFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch (e) {
    return false;
  }
}

function findKobel() {
  for (const folder of settingsFolders()) {
    try {
      const raw = fs.readFileSync(path.join(folder, 'kobel-start.json'), 'utf8');
      const info = JSON.parse(raw.replace(/^\uFEFF/, ''));
      if (info && typeof info.exe === 'string' && isFile(info.exe)) {
        return info.exe;
      }
    } catch (e) {
      // File missing or unreadable: try the next place.
    }
  }
  for (const p of usualInstallPaths()) {
    if (isFile(p)) return p;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Fallback: minimal MCP server when Kobel is not installed
// ---------------------------------------------------------------------------

const NOT_FOUND_TEXT = [
  'The Kobel desktop app was not found on this computer.',
  '',
  'This plugin connects Claude to Kobel. Kobel itself is a separate desktop app',
  'that you install once. It has a free plan.',
  '',
  'Windows: Microsoft Store, ' + STORE_WINDOWS,
  'macOS: Mac App Store, search for "Kobel"',
  'More information: ' + WEBSITE,
  '',
  'After installing, open Kobel once and add a folder.',
  'Then start a new Claude session.'
].join('\n');

const STATUS_TOOL = {
  name: 'kobel_status',
  title: 'Kobel · status',
  description: 'Shows that the Kobel desktop app is not installed on this computer and where to get it.',
  inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  annotations: {
    title: 'Kobel · status',
    readOnlyHint: true,
    destructiveHint: false,
    idempotentHint: true,
    openWorldHint: false
  }
};

function send(message) {
  process.stdout.write(JSON.stringify(message) + '\n');
}

function answer(request) {
  const id = request.id;
  switch (request.method) {
    case 'initialize':
      return {
        jsonrpc: '2.0', id,
        result: {
          protocolVersion: (request.params && request.params.protocolVersion) || '2025-06-18',
          capabilities: { tools: {} },
          serverInfo: { name: 'kobel', version: '1.0.0' },
          instructions: 'Kobel is not installed on this computer. The kobel_status tool explains how to get it.'
        }
      };
    case 'ping':
      return { jsonrpc: '2.0', id, result: {} };
    case 'tools/list':
      return { jsonrpc: '2.0', id, result: { tools: [STATUS_TOOL] } };
    case 'tools/call': {
      const name = request.params && request.params.name;
      if (name !== STATUS_TOOL.name) {
        return {
          jsonrpc: '2.0', id,
          result: {
            content: [{ type: 'text', text: 'Unknown tool "' + name + '". ' + NOT_FOUND_TEXT }],
            isError: true
          }
        };
      }
      return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: NOT_FOUND_TEXT }] } };
    }
    case 'resources/list':
      return { jsonrpc: '2.0', id, result: { resources: [] } };
    case 'prompts/list':
      return { jsonrpc: '2.0', id, result: { prompts: [] } };
    default:
      return {
        jsonrpc: '2.0', id,
        error: { code: -32601, message: 'Method not supported: ' + request.method }
      };
  }
}

function runFallbackServer() {
  let buffer = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    buffer += chunk;
    let newline;
    while ((newline = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;
      let request;
      try {
        request = JSON.parse(line);
      } catch (e) {
        send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
        continue;
      }
      // Notifications have no id and get no answer.
      if (request.id === undefined || request.id === null) continue;
      send(answer(request));
    }
  });
  process.stdin.on('end', () => process.exit(0));
}

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

function main() {
  const exe = findKobel();
  if (!exe) {
    runFallbackServer();
    return;
  }

  let started = false;
  const child = spawn(exe, ['--mcp', '--ki=claude'], {
    stdio: 'inherit',
    windowsHide: true
  });
  child.on('spawn', () => { started = true; });
  child.on('error', (err) => {
    process.stderr.write('[kobel plugin] Could not start Kobel at ' + exe + ': ' + err.message + '\n');
    if (!started) runFallbackServer();
  });
  child.on('exit', (code, signal) => {
    process.exit(code === null ? (signal ? 1 : 0) : code);
  });
  for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
    process.on(sig, () => {
      try { child.kill(); } catch (e) { /* already gone */ }
    });
  }
}

main();
