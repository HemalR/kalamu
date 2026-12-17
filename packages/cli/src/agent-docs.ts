import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MARKER = "<!-- kalamu:agents -->";
const END_MARKER = "<!-- /kalamu:agents -->";

const BLOCK = [
  MARKER,
  "",
  "## Kalamu",
  "",
  "Use the `kalamu` skill when available. Run `kalamu` or `npx kalamu` from the project. The CLI resolves the local or repo store. Never edit JSONL by hand.",
  "The outline is a parking lot for deferred work. Add a task only for a deferred follow-up, a future human action (`--assign human`) or an explicit tracking request. Find the parent with `kalamu ls` or `kalamu search` and use `kalamu add --kind task --parent <id> --text <text>`.",
  "Claim tasks from `kalamu next` with `kalamu start <id>`. Leave human assignments alone. Use `kalamu done <id>` when finished or `kalamu end <id>` to release. Share the named link from `kalamu link <id>`.",
  "Discussions are human-led. Claim one before discussing, make no code changes, record the outcome as child bullets and mark it done. Only create discussions when an explicitly invoked workflow requires it.",
  END_MARKER,
  "",
].join("\n");

/**
 * Plant a marker-fenced block in the project's agent docs: every
 * independent agent doc at the root, creating AGENTS.md if needed. A file
 * already carrying the block gets it refreshed in place when the
 * text has changed since it was planted. Returns the files written (empty when
 * the current block is already everywhere it belongs). A file with a start
 * marker but no end marker has been hand-edited past recognition and is left
 * alone. `block` must begin with `marker` and end with `endMarker` + newline.
 */
export function ensureDocBlock(root: string, marker: string, endMarker: string, block: string): string[] {
  const existing = ["AGENTS.md", "CLAUDE.md"].filter((file) => existsSync(join(root, file)));
  const targets = existing.length ? existing : ["AGENTS.md"];
  const written: string[] = [];
  for (const file of targets) {
    const path = join(root, file);
    if (!existsSync(path)) {
      writeFileSync(path, block);
      written.push(file);
      continue;
    }
    const content = readFileSync(path, "utf8");
    const importsAgents =
      file === "CLAUDE.md" &&
      existing.includes("AGENTS.md") &&
      /^@(?:\.\/)?AGENTS\.md[ \t]*$/m.test(content);
    const start = content.indexOf(marker);
    if (start === -1) {
      if (importsAgents) continue;
      appendFileSync(path, `${content === "" || content.endsWith("\n") ? "" : "\n"}\n${block}`);
      written.push(file);
      continue;
    }
    const end = content.indexOf(endMarker, start);
    if (end === -1) continue;
    const span = content.slice(start, end + endMarker.length);
    const current = importsAgents ? "" : block.trimEnd();
    if (span === current) continue;
    writeFileSync(path, content.slice(0, start) + current + content.slice(end + endMarker.length));
    written.push(file);
  }
  return written;
}

/** The standing Kalamu instruction (see BLOCK above), planted by every init. */
export function ensureAgentDocs(root: string): string[] {
  return ensureDocBlock(root, MARKER, END_MARKER, BLOCK);
}
