// Kitchen Perfumery: an original inspired-by La Vie Est Belle recipe.
// Deterministic: writes the same entry text on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Sweet Iris (inspired by La Vie Est Belle) — makes 30.0 g
An original blend from its public notes only. Use cosmetic fragrance oils and a 0.1 g scale. Weigh into a glass jar, taring between additions:
Base: praline accord 0.9 g, vanilla 0.8 g, tonka bean 0.5 g, patchouli 0.3 g.
Heart: iris (orris) 0.8 g, jasmine 0.6 g, orange blossom 0.5 g.
Top: pear 0.6 g, blackcurrant 0.4 g.
Carrier: perfumer's alcohol 24.6 g (total 30.0 g).
Mix: swirl oils 1 minute, add half the alcohol and swirl until clear, then add the rest. Seal, date-label, and macerate 14 days in a dark cupboard, shaking gently daily. Filter through a coffee filter into a spray bottle and settle 48 hours before wearing.
Patch test: dab a little on your inner elbow, wait 24 hours, and skip it if redness or itching appears.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
