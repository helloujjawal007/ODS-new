/**
 * Zero-dependency YAML frontmatter parser & serializer for content/blog/*.mdx.
 * Shared between Next.js server modules and Node.js CLI scripts.
 */

function parseScalar(raw) {
  const val = raw.trim();
  if (val === "null" || val === "~" || val === "") return null;
  if (val === "true") return true;
  if (val === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(val)) return Number(val);
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    const inner = val.slice(1, -1);
    if (val.startsWith('"')) {
      return inner
        .replace(/\\"/g, '"')
        .replace(/\\n/g, "\n")
        .replace(/\\\\/g, "\\");
    }
    return inner.replace(/''/g, "'");
  }
  if (val.startsWith("[") && val.endsWith("]")) {
    try {
      return JSON.parse(val);
    } catch {
      const inner = val.slice(1, -1).trim();
      if (!inner) return [];
      return inner.split(",").map((item) => parseScalar(item));
    }
  }
  return val;
}

/**
 * Parse YAML frontmatter and markdown/MDX body from a string.
 * @param {string} source
 * @returns {{ data: Record<string, any>, content: string }}
 */
export function parseMdxFrontmatter(source) {
  const normalized = source.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, content: normalized.trim() };
  }
  const endIdx = normalized.indexOf("\n---\n", 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized.trim() };
  }
  const yamlBlock = normalized.slice(4, endIdx);
  const content = normalized.slice(endIdx + 5).trim();
  const lines = yamlBlock.split("\n");
  const data = {};

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) {
      i++;
      continue;
    }
    const topMatch = line.match(/^([A-Za-z0-9_]+):(.*)$/);
    if (!topMatch) {
      i++;
      continue;
    }
    const key = topMatch[1];
    const rest = topMatch[2].trim();

    if (rest !== "") {
      data[key] = parseScalar(rest);
      i++;
      continue;
    }

    // Multi-line array or object
    const items = [];
    let isObjectList = false;
    let j = i + 1;
    while (j < lines.length) {
      const sub = lines[j];
      if (!sub.trim() || sub.trim().startsWith("#")) {
        j++;
        continue;
      }
      if (!/^\s+/.test(sub)) break;

      const listMatch = sub.match(/^\s+-\s*(.*)$/);
      if (listMatch) {
        const afterDash = listMatch[1].trim();
        const kvMatch = afterDash.match(/^([A-Za-z0-9_]+):(.*)$/);
        if (kvMatch) {
          isObjectList = true;
          const obj = {};
          obj[kvMatch[1]] = parseScalar(kvMatch[2]);
          j++;
          while (j < lines.length) {
            const propLine = lines[j];
            if (!propLine.trim()) {
              j++;
              continue;
            }
            if (/^\s+-\s*/.test(propLine) || !/^\s+/.test(propLine)) break;
            const propMatch = propLine.match(/^\s+([A-Za-z0-9_]+):(.*)$/);
            if (propMatch) {
              obj[propMatch[1]] = parseScalar(propMatch[2]);
            }
            j++;
          }
          items.push(obj);
          continue;
        } else {
          items.push(parseScalar(afterDash));
          j++;
          continue;
        }
      }
      j++;
    }
    data[key] = isObjectList || items.length > 0 ? items : [];
    i = j;
  }

  return { data, content };
}

function serializeScalar(val) {
  if (val === null || val === undefined) return "null";
  if (typeof val === "boolean" || typeof val === "number") return String(val);
  const str = String(val);
  return `"${str.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")}"`;
}

/**
 * Serialize frontmatter object and body back into an MDX string.
 * @param {Record<string, any>} data
 * @param {string} content
 * @returns {string}
 */
export function stringifyMdxFrontmatter(data, content) {
  const lines = ["---"];
  for (const [key, val] of Object.entries(data)) {
    if (val === undefined) continue;
    if (Array.isArray(val)) {
      if (val.length === 0) {
        lines.push(`${key}: []`);
      } else if (typeof val[0] === "object" && val[0] !== null) {
        lines.push(`${key}:`);
        for (const obj of val) {
          const entries = Object.entries(obj).filter(([, v]) => v !== undefined);
          if (entries.length === 0) continue;
          const [firstK, firstV] = entries[0];
          lines.push(`  - ${firstK}: ${serializeScalar(firstV)}`);
          for (let k = 1; k < entries.length; k++) {
            lines.push(`    ${entries[k][0]}: ${serializeScalar(entries[k][1])}`);
          }
        }
      } else {
        lines.push(`${key}:`);
        for (const item of val) {
          lines.push(`  - ${serializeScalar(item)}`);
        }
      }
    } else {
      lines.push(`${key}: ${serializeScalar(val)}`);
    }
  }
  lines.push("---", "", content.trim(), "");
  return lines.join("\n");
}
