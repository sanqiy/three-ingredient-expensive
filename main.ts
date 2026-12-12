// three-ingredient-expensive
// Entry for the make.fun bounty "The 3-Ingredient Home Recipe That Tastes
// Expensive": the program writes ONE line (at most 160 characters) naming
// three ingredients and the trick that elevates them, to /output/entry.txt.
//
// The dish: cabbage steaks in miso butter. Cabbage is about as cheap as
// vegetables get, but a thick wedge seared hard in butter until its cut
// faces blacken at the edges turns sweet and silky inside, and white miso
// whisked into the hot butter off the heat (so it never scorches) gives a
// glossy, savoury glaze that reads as fine dining rather than boiled veg.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The recipe line, assembled from its beats so each part stays readable:
// the dish, the sear, the off-heat miso trick, and the result on the plate.
const dish = "Cabbage steaks, miso butter:";
const sear = "sear 2cm wedges in 50g butter 4 min/side till black-edged,";
const trick = "off heat whisk in 2 tbsp white miso, baste;";
const result = "silky, caramel-sweet, luxe.";

const line = [dish, sear, trick, result].join(" ");

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters and
// not only white space. Fail loudly here rather than write an invalid
// entry if the line is ever edited past the cap.
const LIMIT = 160;
if (line.trim().length === 0 || [...line].length > LIMIT) {
  throw new Error(`entry line is ${[...line].length} chars, limit is ${LIMIT}`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");

console.log(line);
console.log(`(${[...line].length}/${LIMIT} characters)`);
