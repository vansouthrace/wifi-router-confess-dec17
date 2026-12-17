import fs from 'node:fs';

// The Wi-Fi router finally confesses, in its very first sentence.
const entry =
  'Truth is, I panic when all 43 devices and one very needy printer wake up at once, so I fake a coma until the house stops screaming my name in 5GHz.\n';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry);
console.log('Wrote /output/entry.txt:', entry.trim().length, 'characters');
