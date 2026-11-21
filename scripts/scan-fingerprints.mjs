import fs from "fs";
import path from "path";

const FINGERPRINT_REGEX = /masterclass|definitive|uncompromising|flawless|elite|mission-critical|dominate|effortless|psychological precision|craftsmanship|pioneering|robust|seamless|cutting-edge|world-class|\bzero[- ][A-Za-z]+|—|\bnot just\b|\brather than\b/gi;

function getAllFiles(dir, exts = [".ts", ".tsx", ".js", ".mjs", ".json", ".md"]) {
  let files = [];
  if (!fs.existsSync(dir)) return files;
  for (const item of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (item !== "node_modules" && item !== ".next" && item !== ".git") {
        files = files.concat(getAllFiles(fullPath, exts));
      }
    } else if (exts.some(ext => item.endsWith(ext))) {
      files.push(fullPath);
    }
  }
  return files;
}

const files = [...getAllFiles("src"), ...getAllFiles("content")];
let totalMatches = 0;
const findings = [];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const lines = content.split("\n");
  lines.forEach((line, index) => {
    let match;
    const regex = new RegExp(FINGERPRINT_REGEX);
    while ((match = regex.exec(line)) !== null) {
      totalMatches++;
      findings.push({
        file,
        line: index + 1,
        word: match[0],
        snippet: line.trim().slice(0, 100)
      });
    }
  });
}

console.log("\n=== AI FINGERPRINT SCAN RESULTS ===");
console.log(`Scanned ${files.length} files across src/ and content/.`);
console.log(`Total detected fingerprint occurrences: ${totalMatches}`);

if (findings.length > 0) {
  console.log("\nSample occurrences found:");
  findings.slice(0, 30).forEach(f => {
    console.log(`  ${f.file}:${f.line} [${f.word}] -> "${f.snippet}"`);
  });
} else {
  console.log("No AI fingerprint buzzwords detected! Clean human voice verified.");
}
