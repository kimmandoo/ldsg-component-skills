import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

function getMemberValue(object, name) {
  if (!object || typeof object !== "object") {
    return null;
  }
  return Object.prototype.hasOwnProperty.call(object, name) ? object[name] : null;
}

function getNestedMemberValue(object, names) {
  let current = object;
  for (const name of names) {
    current = getMemberValue(current, name);
    if (current == null) {
      return null;
    }
  }
  return current;
}

function repairTextArtifacts(text) {
  return String(text)
    .replace(/\bThumnail\b/g, "Thumbnail")
    .replace(/\bIcongraphy\b/g, "Iconography")
    .replace(/\bTyphography\b/g, "Typography");
}

function decodeHtmlEntities(text) {
  return String(text)
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"')
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "—");
}

export function htmlToPlainText(html = "") {
  if (!html || !html.trim()) {
    return "";
  }

  let working = html;
  working = working.replace(/<br\s*\/?>/gis, "\n");
  working = working.replace(/<\/(p|div|li|tr|h[1-6]|ul|ol|table|thead|tbody|blockquote)>/gis, "\n");
  working = working.replace(/<[^>]+>/gis, " ");
  working = repairTextArtifacts(working);
  working = decodeHtmlEntities(working)
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n");

  return working.trim();
}

function getHtmlAttribute(html, name) {
  const pattern = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, "is");
  return pattern.exec(html)?.[1] ?? "";
}

function tableToMarkdown(html) {
  const rowMatches = [...html.matchAll(/<tr[^>]*>(.*?)<\/tr>/gis)];
  const rows = [];

  for (const rowMatch of rowMatches) {
    const cellMatches = [...rowMatch[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gis)];
    const cells = cellMatches.map((cellMatch) => htmlToPlainText(cellMatch[1]).replace(/\n+/g, " / ").trim());
    while (cells.length > 0 && !cells[cells.length - 1]) {
      cells.pop();
    }
    if (cells.length > 0) {
      rows.push(cells);
    }
  }

  if (rows.length === 0) {
    return "";
  }

  const maxColumns = Math.max(...rows.map((row) => row.length));
  const normalizedRows = rows.map((row) => [...row, ...Array(Math.max(0, maxColumns - row.length)).fill("")]);
  const header = normalizedRows[0];
  const separator = Array(header.length).fill("---");
  const lines = [
    `| ${header.join(" | ")} |`,
    `| ${separator.join(" | ")} |`,
  ];

  for (const row of normalizedRows.slice(1)) {
    lines.push(`| ${row.join(" | ")} |`);
  }

  return lines.join("\n");
}

function normalizeLdsgSitePath(href = "") {
  if (!href) {
    return "";
  }

  if (href.startsWith("https://designsystem.line.me/")) {
    return href.replace("https://designsystem.line.me", "");
  }

  if (href.startsWith("http://designsystem.line.me/")) {
    return href.replace("http://designsystem.line.me", "");
  }

  if (href.startsWith("/LDSG/")) {
    return href;
  }

  const marker = href.indexOf("/LDSG/");
  if (marker >= 0) {
    return href.slice(marker);
  }

  const relativeMarker = href.indexOf("LDSG/");
  if (relativeMarker >= 0) {
    return `/${href.slice(relativeMarker)}`;
  }

  return "";
}

function rewriteLdsgHref(href) {
  const normalizedPath = normalizeLdsgSitePath(href);
  if (normalizedPath === "/LDSG/components/systems/liff-view-en") {
    return "../exceptions/top-navigation-liff.md";
  }

  if (normalizedPath.startsWith("/LDSG/")) {
    return `https://designsystem.line.me${normalizedPath}`;
  }

  return href;
}

function heading(level, innerHtml) {
  const text = htmlToPlainText(innerHtml);
  if (!text) {
    return "";
  }
  return `${"#".repeat(level)} ${text}\n\n`;
}

export function htmlToMarkdown(html = "") {
  if (!html || !html.trim()) {
    return "";
  }

  let working = html.replace(/\r/g, "");

  working = working.replace(/<table[^>]*>.*?<\/table>/gis, (match) => {
    const markdownTable = tableToMarkdown(match);
    return markdownTable ? `\n\n${markdownTable}\n\n` : "";
  });

  working = working.replace(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gis, (_match, href, innerHtml) => {
    const text = htmlToPlainText(innerHtml);
    return text ? `[${text}](${rewriteLdsgHref(href)})` : rewriteLdsgHref(href);
  });

  working = working.replace(/(\[[^\]]+\]\([^\)]+\))(?=[A-Za-z0-9])/g, "$1 ");

  working = working.replace(/<img\b[^>]*>/gis, (match) => {
    const src = getHtmlAttribute(match, "src");
    const alt = getHtmlAttribute(match, "alt") || "image";
    return src ? `![${alt}](${src})\n\n` : "";
  });

  for (let level = 2; level <= 6; level += 1) {
    const pattern = new RegExp(`<h${level}[^>]*>(.*?)<\\/h${level}>`, "gis");
    working = working.replace(pattern, (_match, innerHtml) => heading(level, innerHtml));
  }

  working = working.replace(/<li[^>]*>(.*?)<\/li>/gis, (_match, innerHtml) => {
    const text = htmlToPlainText(innerHtml);
    return text ? `- ${text}\n` : "";
  });

  working = working.replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gis, (_match, innerHtml) => {
    const text = htmlToPlainText(innerHtml);
    return text ? `> ${text}\n\n` : "";
  });

  working = working.replace(/<p[^>]*>(.*?)<\/p>/gis, (_match, innerHtml) => {
    const text = htmlToPlainText(innerHtml);
    return text ? `${text}\n\n` : "";
  });

  working = working
    .replace(/<br\s*\/?>/gis, "\n")
    .replace(/<[^>]+>/gis, "")
    .replace(/\[([^\]]+)\]\(([^\)]+)\)(?=[A-Za-z0-9])/g, "[$1]($2) ")
    .replace(/\)(?=[A-Za-z0-9])/g, ") ")
    .replace(/\r/g, "")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n");

  return repairTextArtifacts(decodeHtmlEntities(working)).trim();
}

export function mapStandaloneCollectionName(componentType = "") {
  switch (componentType) {
    case "type_simulator_1_level":
      return "typeSimulator1Levels";
    case "type_simulator_3_level":
      return "typeSimulator3Levels";
    case "type_simulator_4_level":
      return "typeSimulator4Levels";
    case "type_simulator_fab":
      return "typeSimulatorFabs";
    case "type_simulator":
      return "typeSimulators";
    case "tab_wrapper":
      return "tabWrappers";
    default:
      return "";
  }
}

export function connectorBlockToMarkdown(block, standaloneComponents) {
  const collectionName = mapStandaloneCollectionName(block?.component_type ?? "");
  const lines = [`### Connector: ${block?.component_id ?? "unknown"}`];

  if (!collectionName) {
    return "";
  }

  const collection = getMemberValue(standaloneComponents, collectionName);
  if (!Array.isArray(collection)) {
    return "";
  }

  const entry = collection.find((candidate) => getNestedMemberValue(candidate, ["node", "component_id"]) === block.component_id);
  if (!entry) {
    return "";
  }

  const tabs = getNestedMemberValue(entry, ["node", "tabs"]);
  for (const tab of Array.isArray(tabs) ? tabs : []) {
    lines.push("", `#### ${getMemberValue(tab, "title") ?? "Untitled Tab"}`);

    const content = getMemberValue(tab, "content");
    if (content) {
      lines.push("", htmlToMarkdown(content));
    }

    const menu = getNestedMemberValue(tab, ["data", "menu"]);
    if (Array.isArray(menu) && menu.length > 0) {
      lines.push("", "**Menu**");
      for (const menuItem of menu) {
        lines.push(`- ${menuItem}`);
      }
    }

    const tabData = getNestedMemberValue(tab, ["data", "tabData"]);
    if (Array.isArray(tabData) && tabData.length > 0) {
      lines.push("", "**Tab Data**");
      for (const item of tabData) {
        const indexes = Array.isArray(item?.atomIndexes) ? item.atomIndexes.join(", ") : "";
        lines.push(`- ${repairTextArtifacts(item?.title ?? "Untitled")}${indexes ? `: ${indexes}` : ""}`);
      }
    }

    const atoms = getMemberValue(tab, "type_simulator_atoms");
    if (Array.isArray(atoms) && atoms.length > 0) {
      lines.push("");
      for (const atom of atoms) {
        const title = repairTextArtifacts(getMemberValue(atom, "title") ?? "Untitled");
        const imageUrl = getNestedMemberValue(atom, ["image", "localFile", "publicURL"]);
        lines.push(imageUrl ? `- ${title} (${imageUrl})` : `- ${title}`);
      }
    }
  }

  return lines.join("\n").trim();
}

export function doDontBlockToMarkdown(block) {
  const sectionTitle = getMemberValue(block, "title_text") || "Do / Don't";
  const lines = [`## ${sectionTitle}`];

  for (const item of getMemberValue(block, "do_dont_items") ?? []) {
    const itemStatus = getMemberValue(item, "status");
    const status = itemStatus === "dont" ? "Don't" : itemStatus ? `${itemStatus[0].toUpperCase()}${itemStatus.slice(1)}` : "Note";
    lines.push("", `### ${status}`);

    const itemTitle = getMemberValue(item, "title");
    if (itemTitle) {
      lines.push("", `**${itemTitle}**`);
    }

    const text = htmlToMarkdown(getMemberValue(item, "do_dont_text") ?? "");
    if (text) {
      lines.push("", text);
    }

    const imageUrl = getNestedMemberValue(item, ["do_dont_image", "localFile", "publicURL"]);
    if (imageUrl) {
      lines.push("", `![${status}](${imageUrl})`);
    }
  }

  return lines.join("\n").trim();
}

function dependencyLinks(dynamicBlocks) {
  const links = [];
  for (const block of dynamicBlocks) {
    const content = getMemberValue(block, "content") || "";
    for (const match of content.matchAll(/\/LDSG\/components\/systems\/[^"'\s<]+/g)) {
      links.push(match[0]);
    }
  }
  return [...new Set(links)];
}

function codeTabsToMarkdown(codeTabs) {
  const tabs = Array.isArray(codeTabs) ? codeTabs : [];
  if (tabs.length === 0) {
    return "";
  }

  const lines = ["## Code"];
  for (const tab of tabs) {
    const title = getMemberValue(tab, "title") || "Code";
    lines.push("", `### ${title}`, "");

    const markdownContent = getMemberValue(tab, "markdownContent");
    const markdownUrl = getMemberValue(tab, "markdown_url");
    if (markdownContent) {
      lines.push(repairTextArtifacts(markdownContent.trim()));
    } else if (markdownUrl) {
      lines.push(`- Source: ${markdownUrl}`);
    }
  }

  return lines.join("\n").trim();
}

function componentFileSlug(link) {
  const lastSegment = link.replace(/\/+$/, "").split("/").pop() ?? "component";
  return lastSegment.replace(/-en$/, "");
}

async function writeText(filePath, text) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, text, "utf8");
}

async function writeInventory(outputRoot, overviewItems) {
  const familyGroups = new Map();
  for (const item of overviewItems) {
    const family = item.link.split("/")[3];
    if (!familyGroups.has(family)) {
      familyGroups.set(family, []);
    }
    familyGroups.get(family).push(item);
  }

  const lines = [
    "# Inventory",
    "",
    "Generated from `https://designsystem.line.me/LDSG/components/`.",
    "",
    `Total components: ${overviewItems.length}`,
    "",
    "## Families",
  ];

  for (const [family, items] of [...familyGroups.entries()].sort(([left], [right]) => left.localeCompare(right))) {
    lines.push(`- \`${family}\`: ${items.length}`);
  }

  for (const [family, items] of [...familyGroups.entries()].sort(([left], [right]) => left.localeCompare(right))) {
    lines.push("", `## ${family}`);
    for (const item of items.sort((left, right) => left.order - right.order)) {
      lines.push(`- [${item.title}](./${family}/${componentFileSlug(item.link)}.md)`);
    }
  }

  await writeText(path.join(outputRoot, "inventory.md"), `${lines.join("\n")}\n`);
}

async function writeExceptionNotes(dependencyPage, outputRoot) {
  const exceptionsDir = path.join(outputRoot, "exceptions");

  const bottomSheetLines = [
    "# Bottom Sheet Connectors",
    "",
    "`bottom-sheet` is the only current component page in this corpus that uses `common-resource.connector` blocks heavily.",
    "",
    "The normalizer resolves these connectors through `standaloneComponents` and inlines the connected simulator payload into the generated `overlays/bottom-sheet.md` reference.",
  ];
  await writeText(path.join(exceptionsDir, "bottom-sheet-connectors.md"), `${bottomSheetLines.join("\n")}\n`);

  if (!dependencyPage) {
    const fallbackLines = [
      "# Top Navigation LIFF Dependency",
      "",
      "`top-navigation` explicitly links to `https://designsystem.line.me/LDSG/components/systems/liff-view-en`.",
      "",
      "Refresh the dependency payload if you want a local extracted copy of that system page. Until then, read the live page directly when working on LIFF-specific navigation behavior.",
    ];
    await writeText(path.join(exceptionsDir, "top-navigation-liff.md"), `${fallbackLines.join("\n")}\n`);
    return;
  }

  const data = getNestedMemberValue(dependencyPage, ["result", "pageContext", "data"]);
  const lines = [
    "# Top Navigation LIFF Dependency",
    "",
    `- Source: https://designsystem.line.me${data.slug}`,
    "",
  ];

  const summary = htmlToMarkdown(data.description_text ?? "");
  if (summary) {
    lines.push("## Summary", "", summary);
  }

  const dynamicBlocks = Array.isArray(data.dynamic) ? data.dynamic : [];
  if (dynamicBlocks.length > 0) {
    lines.push("", "## Extracted Guidance");
    for (const block of dynamicBlocks) {
      const content = getMemberValue(block, "content");
      if (content) {
        const converted = htmlToMarkdown(content);
        if (converted) {
          lines.push("", converted);
        }
      }
    }
  }

  await writeText(path.join(exceptionsDir, "top-navigation-liff.md"), `${lines.join("\n")}\n`);
}

function componentReference(overviewItem, detailPage) {
  const data = getNestedMemberValue(detailPage, ["result", "pageContext", "data"]);
  const family = overviewItem.link.split("/")[3];
  const sourceUrl = `https://designsystem.line.me${overviewItem.link}`;
  const lines = [
    `# ${overviewItem.title}`,
    "",
    `- Family: \`${family}\``,
    `- Source: ${sourceUrl}`,
    `- Source slug: \`${data.slug}\``,
    "",
  ];

  const summary = htmlToMarkdown(data.description_text ?? "");
  if (summary) {
    lines.push("## Summary", "", summary);
  }

  const dynamicBlocks = Array.isArray(data.dynamic) ? data.dynamic : [];
  if (dynamicBlocks.length > 0) {
    lines.push("", "## Extracted Guidance");
    for (const block of dynamicBlocks) {
      let section = "";
      switch (block.strapi_component) {
        case "page-content.page-content":
          section = htmlToMarkdown(block.content ?? "");
          break;
        case "common-resource.do-dont-wrapper":
          section = doDontBlockToMarkdown(block);
          break;
        case "common-resource.connector":
          section = connectorBlockToMarkdown(block, getNestedMemberValue(detailPage, ["result", "pageContext", "standaloneComponents"]));
          break;
        default:
          break;
      }

      if (section) {
        lines.push("", section.trim());
      }
    }
  }

  const codeTabs = getNestedMemberValue(detailPage, ["result", "codeTabData", "codeTabs"]);
  const codeSection = codeTabsToMarkdown(codeTabs);
  if (codeSection) {
    lines.push("", codeSection);
  }

  const dependencies = dependencyLinks(dynamicBlocks);
  if (dependencies.length > 0) {
    lines.push("", "## Extraction Notes", "");
    for (const dependency of dependencies) {
      lines.push(`- Linked dependency: https://designsystem.line.me${dependency}`);
    }
  }

  return `${lines.join("\n").trim()}\n`;
}

export async function normalizeLdsgCorpus({ overviewJsonPath, detailJsonDir, outputRoot, dependencyJsonPath }) {
  const overview = JSON.parse(await fs.readFile(overviewJsonPath, "utf8"));
  const items = [...getNestedMemberValue(overview, ["result", "data", "enStrapiOverviewData", "content_card_i18n"])].sort(
    (left, right) => left.order - right.order,
  );

  await fs.mkdir(outputRoot, { recursive: true });
  for (const family of [...new Set(items.map((item) => item.link.split("/")[3]))].sort((left, right) => left.localeCompare(right))) {
    await fs.mkdir(path.join(outputRoot, family), { recursive: true });
  }

  for (const item of items) {
    const slug = componentFileSlug(item.link);
    const detailPath = path.join(detailJsonDir, `${slug}.json`);
    const detailPage = JSON.parse(await fs.readFile(detailPath, "utf8"));
    const family = item.link.split("/")[3];
    await writeText(path.join(outputRoot, family, `${slug}.md`), componentReference(item, detailPage));
  }

  await writeInventory(outputRoot, items);

  let dependencyPage = null;
  if (dependencyJsonPath) {
    try {
      dependencyPage = JSON.parse(await fs.readFile(dependencyJsonPath, "utf8"));
    } catch {
      dependencyPage = null;
    }
  }
  await writeExceptionNotes(dependencyPage, outputRoot);

  return { count: items.length };
}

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

const executedPath = process.argv[1] ? path.resolve(process.argv[1]) : null;
const currentPath = fileURLToPath(import.meta.url);

if (executedPath && currentPath === executedPath) {
  const args = parseArgs(process.argv.slice(2));
  if (!args["overview-json"] || !args["detail-json-dir"] || !args["output-root"]) {
    console.error("Usage: node normalize-ldsg-components.mjs --overview-json <path> --detail-json-dir <dir> --output-root <dir> [--dependency-json <path>]");
    process.exit(1);
  }

  const result = await normalizeLdsgCorpus({
    overviewJsonPath: args["overview-json"],
    detailJsonDir: args["detail-json-dir"],
    outputRoot: args["output-root"],
    dependencyJsonPath: args["dependency-json"],
  });

  console.log(`Normalized ${result.count} LDSG component references into ${args["output-root"]}`);
}


