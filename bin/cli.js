#!/usr/bin/env node
const fs = require('fs'), path = require('path'), os = require('os');
const src = path.join(__dirname, '..', 'skills', 'local-ridho-ui-design');
const targets = {
  codex: path.join(os.homedir(), '.codex', 'skills'),
  claude: path.join(os.homedir(), '.claude', 'skills'),
  agents: path.join(os.homedir(), '.agents', 'skills'),
  cursor: path.join(os.homedir(), '.cursor', 'skills'),
};
const arg = (process.argv[2] || 'all').toLowerCase();
const list = arg === 'all' ? Object.keys(targets) : [arg];
for (const name of list) {
  if (!targets[name]) { console.error('Unknown target:', name, '(use: codex, claude, agents, cursor)'); process.exit(1); }
  const dest = path.join(targets[name], 'local-ridho-ui-design');
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(src, dest, { recursive: true });
  console.log('Installed local-ridho-ui-design ->', dest);
}
console.log('Use in your agent: $local-ridho-ui-design / @local-ridho-ui-design / /local-ridho-ui-design');
