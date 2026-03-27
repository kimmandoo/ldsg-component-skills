import assert from "node:assert/strict";
import fs from "node:fs";

import {
  htmlToMarkdown,
  mapStandaloneCollectionName,
  connectorBlockToMarkdown,
  doDontBlockToMarkdown,
} from "../ldsg-components-sync/scripts/normalize-ldsg-components.mjs";

const html = `
  <h2>Anatomy</h2>
  <p>Buttons are used<br />to confirm.</p>
  <ul><li>Icon</li><li>Text</li></ul>
  <p><a href="../../../../../LDSG/components/systems/liff-view-en">LIFF</a></p>
  <table>
    <tr><th>Name</th><th>Value</th><th></th></tr>
    <tr><td>Size</td><td>M</td><td></td></tr>
  </table>
`;

const markdown = htmlToMarkdown(html);
assert.match(markdown, /## Anatomy/);
assert.match(markdown, /Buttons are used/);
assert.match(markdown, /to confirm\./);
assert.match(markdown, /- Icon/);
assert.match(markdown, /\| Name \| Value \|/);
assert.match(markdown, /\| Size \| M \|/);
assert.doesNotMatch(markdown, /\| Name \| Value \| \|/);
assert.match(markdown, /\[LIFF\]\(\.\.\/exceptions\/top-navigation-liff\.md\)/);

const foundationMarkdown = htmlToMarkdown(
  '<p>Refer to <a href="../../../../../LDSG/foundation/iconography-en">Iconography</a> for more information.</p>',
);
assert.match(foundationMarkdown, /\[Iconography\]\(https:\/\/designsystem\.line\.me\/LDSG\/foundation\/iconography-en\)/);

const entityMarkdown = htmlToMarkdown("<p>It&rsquo;s recommended to show &lsquo;999+&rsquo;.</p>");
assert.match(entityMarkdown, /It's recommended to show '999\+'\./);

const spacingMarkdown = htmlToMarkdown(
  '<p>Refer to <a href="../../../../../LDSG/components/indicators/badge-en/">Badge</a>for more information.</p>',
);
assert.match(spacingMarkdown, /\[Badge\]\(https:\/\/designsystem\.line\.me\/LDSG\/components\/indicators\/badge-en\/\) for more information\./);

const irregularTableMarkdown = htmlToMarkdown(`
  <table>
    <tr><th>Type</th><th>Contained</th><th>Outlined</th><th>Slot</th></tr>
    <tr><td>States</td><td>Enabled</td><td>Disabled</td></tr>
  </table>
`);
assert.match(irregularTableMarkdown, /\| Type \| Contained \| Outlined \| Slot \|/);
assert.match(irregularTableMarkdown, /\| States \| Enabled \| Disabled \| \|/);
assert.doesNotMatch(irregularTableMarkdown, /- Type \| Contained \| Outlined \| Slot/);

const multilineTableMarkdown = htmlToMarkdown(`
  <table>
    <tr><th>Element</th><th>Properties</th></tr>
    <tr><td>Text</td><td>Typhography: Changeable<br />Color: Changeable</td></tr>
  </table>
`);
assert.match(multilineTableMarkdown, /\| Text \| Typography: Changeable \/ Color: Changeable \|/);

const typoMarkdown = htmlToMarkdown("<p>Use Icongraphy and Typhography guidelines.</p>");
assert.match(typoMarkdown, /Use Iconography and Typography guidelines\./);

const doDontMarkdown = doDontBlockToMarkdown({
  title_text: "Do / Don't",
  do_dont_items: [
    {
      status: "dont",
      title: "Avoid this",
      do_dont_text: "<p>Bad pattern</p>",
      do_dont_image: {
        localFile: {
          publicURL: "/static/dont.png",
        },
      },
    },
  ],
});
assert.match(doDontMarkdown, /### Don't/);
assert.match(doDontMarkdown, /!\[Don't\]\(\/static\/dont\.png\)/);

assert.equal(mapStandaloneCollectionName("type_simulator_1_level"), "typeSimulator1Levels");
assert.equal(mapStandaloneCollectionName("type_simulator_3_level"), "typeSimulator3Levels");
assert.equal(mapStandaloneCollectionName("type_simulator_4_level"), "typeSimulator4Levels");
assert.equal(mapStandaloneCollectionName("type_simulator_fab"), "typeSimulatorFabs");
assert.equal(mapStandaloneCollectionName("type_simulator"), "typeSimulators");

const standaloneComponents = {
  typeSimulators: [
    {
      node: {
        component_id: "LDSG_video-player_03",
        tabs: [
          {
            title: "Light",
            data: {
              menu: ["State"],
            },
            type_simulator_atoms: [
              {
                title: "Playing",
                image: {
                  localFile: {
                    publicURL: "/static/playing.png",
                  },
                },
              },
            ],
          },
        ],
      },
    },
  ],
};

const connectorMarkdown = connectorBlockToMarkdown(
  {
    component_type: "type_simulator",
    component_id: "LDSG_video-player_03",
  },
  standaloneComponents,
);

assert.match(connectorMarkdown, /### Connector: LDSG_video-player_03/);
assert.match(connectorMarkdown, /#### Light/);
assert.match(connectorMarkdown, /\*\*Menu\*\*/);
assert.match(connectorMarkdown, /- Playing/);
assert.match(connectorMarkdown, /\/static\/playing\.png/);

const unresolvedConnectorMarkdown = connectorBlockToMarkdown(
  {
    component_type: "type_simulator",
    component_id: "Page-indicator",
  },
  standaloneComponents,
);
assert.equal(unresolvedConnectorMarkdown, "");



const readFile = (file) => fs.readFileSync(new URL(file, import.meta.url), "utf8");

const readme = readFile("../README.md");
assert.match(readme, /`MAINTAINER\.md`\]\(\.\/MAINTAINER\.md\)/);
assert.match(readme, /platform-translation-guide\.md/);

const ldsgSkill = readFile("../ldsg-components/SKILL.md");
assert.match(ldsgSkill, /references\/platform-translation-guide\.md/);

const inventory = readFile("../ldsg-components/references/inventory.md");
assert.match(inventory, /platform-translation-guide\.md/);

const decisionMatrix = readFile("../ldsg-components/references/decision-matrix.md");
assert.match(decisionMatrix, /platform-translation-guide\.md/);

const metadata = readFile("../ldsg-components/agents/openai.yaml");
assert.match(metadata, /iOS/);
assert.match(metadata, /Android/);
assert.match(metadata, /Flutter/);

const platformGuide = readFile("../ldsg-components/references/platform-translation-guide.md");
assert.match(platformGuide, /Flutter/);
assert.match(platformGuide, /top-navigation/);
assert.match(platformGuide, /bottom-sheet/);

const maintainerGuide = readFile("../MAINTAINER.md");
assert.match(maintainerGuide, /platform-translation-guide\.md/);

console.log("All ldsg-components-sync node tests passed.");
