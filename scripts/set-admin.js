#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const newPassword = process.argv[2];
if (!newPassword || newPassword.length < 8) {
  console.error('\nUsage: npm run set-admin -- "YourPassword123!" (min 8 chars)\n');
  process.exit(1);
}

const root = path.join(__dirname, "..");
const files = [path.join(root, ".env.local"), path.join(root, ".env")].filter(fs.existsSync);
if (files.length === 0) {
  console.error("No .env or .env.local found");
  process.exit(1);
}

const hash = bcrypt.hashSync(newPassword, 10);
const email = "ahmarmalik195@gmail.com";

for (const file of files) {
  let content = fs.readFileSync(file, "utf8");
  if (/^ADMIN_EMAIL=.*$/m.test(content)) {
    content = content.replace(/^ADMIN_EMAIL=.*$/m, 'ADMIN_EMAIL="' + email + '"');
  } else {
    content += '\nADMIN_EMAIL="' + email + '"\n';
  }
  if (/^ADMIN_PASSWORD_HASH=.*$/m.test(content)) {
    content = content.replace(/^ADMIN_PASSWORD_HASH=.*$/m, 'ADMIN_PASSWORD_HASH="' + hash + '"');
  } else {
    content += 'ADMIN_PASSWORD_HASH="' + hash + '"\n';
  }
  fs.writeFileSync(file, content, "utf8");
  console.log("Updated " + path.basename(file));
}

console.log("\nAdmin password updated successfully.");
console.log("  Email:    " + email);
console.log("  Password: " + newPassword);
console.log("\nRestart dev server if running.\n");
