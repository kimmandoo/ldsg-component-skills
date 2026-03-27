import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { normalizeLdsgCorpus } from "./normalize-ldsg-components.mjs";

const scriptPath = fileURLToPath(import.meta.url);
const scriptDir = path.dirname(scriptPath);
const workspaceRoot = path.resolve(scriptDir, "../..");

function parseArgs(argv) {
  const args = {};
  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];
    if (!token.startsWith("--")) {
      continue;
    }
    args[token.slice(2)] = argv[index + 1];
    index += 1;
  }
  return args;
}

async function writeText(filePath, text) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, text, "utf8");
}

async function saveWebJson(url, filePath) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
  }
  const text = await response.text();
  await writeText(filePath, text);
}

const args = parseArgs(process.argv.slice(2));
const rawRoot = args["raw-root"] ?? path.join(workspaceRoot, ".omx", "ldsg-components-sync", "raw");
const outputRoot = args["output-root"] ?? path.join(workspaceRoot, "ldsg-components", "references");

const baseUrl = "https://designsystem.line.me";
const overviewPageDataUrl = `${baseUrl}/page-data/LDSG/components/page-data.json`;
const dependencyLinks = ["/LDSG/components/systems/liff-view-en"];

const detailsDir = path.join(rawRoot, "details");
const dependenciesDir = path.join(rawRoot, "dependencies");
const overviewJsonPath = path.join(rawRoot, "overview.json");

await fs.mkdir(detailsDir, { recursive: true });
await fs.mkdir(dependenciesDir, { recursive: true });

await saveWebJson(overviewPageDataUrl, overviewJsonPath);

const overview = JSON.parse(await fs.readFile(overviewJsonPath, "utf8"));
const items = [...overview.result.data.enStrapiOverviewData.content_card_i18n].sort((left, right) => left.order - right.order);

for (const item of items) {
  const slug = item.link.replace(/\/+$/, "").split("/").pop().replace(/-en$/, "");
  const detailUrl = `${baseUrl}/page-data${item.link}/page-data.json`;
  await saveWebJson(detailUrl, path.join(detailsDir, `${slug}.json`));
}

let dependencyJsonPath = null;
for (const dependencyLink of dependencyLinks) {
  const dependencySlug = dependencyLink.replace(/\/+$/, "").split("/").pop();
  dependencyJsonPath = path.join(dependenciesDir, `${dependencySlug}.json`);
  await saveWebJson(`${baseUrl}/page-data${dependencyLink}/page-data.json`, dependencyJsonPath);
}

const result = await normalizeLdsgCorpus({
  overviewJsonPath,
  detailJsonDir: detailsDir,
  outputRoot,
  dependencyJsonPath,
});

console.log(`Normalized ${result.count} LDSG component references into ${outputRoot}`);
console.log(`Fetched ${items.length} component detail payloads into ${rawRoot}`);
