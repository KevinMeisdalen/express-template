#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');

const source = path.resolve(__dirname, '..', 'template');
const target = path.resolve(process.argv[2] ?? '.');

fs.cpSync(source, target, { recursive: true, force: false });
console.log(`Copied the Express + nodox starter template to ${target}`);
