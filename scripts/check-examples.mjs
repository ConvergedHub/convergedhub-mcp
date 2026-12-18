// Checks the client examples agree with server.json and carry no real keys.
import { readFileSync, readdirSync } from "node:fs";

const server = JSON.parse(readFileSync("server.json", "utf8"));
const url = server.remotes[0].url;
const problems = [];

for (const name of readdirSync("examples")) {
  const text = readFileSync(`examples/${name}`, "utf8");
  if (name.endsWith(".json")) {
    try { JSON.parse(text); } catch (e) { problems.push(`${name}: invalid JSON (${e.message})`); }
  }
  if (!text.includes(url)) problems.push(`${name}: does not use ${url}`);
  // Placeholders only: anything after "Bearer " must be YOUR_API_KEY or an env var reference.
  for (const m of text.matchAll(/Bearer\s+([^\s"']+)/g)) {
    if (!/^(YOUR_API_KEY|\$\{?[A-Z_]+\}?)$/.test(m[1])) problems.push(`${name}: looks like a real key after "Bearer"`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`examples ok: all use ${url}, no real keys`);
