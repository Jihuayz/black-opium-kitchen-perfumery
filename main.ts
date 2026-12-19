// Kitchen perfumery: a beginner's inspired-by recipe built only from the
// publicly known note family — black coffee, vanilla, white flowers, pear,
// pink pepper, patchouli and cedar — weighed for one small 10 g batch.
// Gate: UTF-8 text, 1..1000 characters, grams, steps, maceration, safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 1000;

// The balance leans gourmand first (vanilla over coffee), lifts with the
// two white flowers and pear, prickles with pink pepper, then dries down
// on patchouli and cedar so the sweetness never turns to syrup.
const RECIPE = [
  "Midnight Coffee Flowers (inspired-by, not affiliated) — 10 g batch.",
  "Base: 7.0 g perfumer's alcohol (or 190-proof vodka), 0.5 g distilled water.",
  "Oils: vanilla absolute 0.70 g, coffee CO2 extract 0.45 g, jasmine absolute 0.35 g, orange blossom absolute 0.25 g, diluted pear ester 0.10 g, pink pepper oil 0.08 g, patchouli oil 0.35 g, cedarwood oil 0.22 g.",
  "Steps: weigh oils into amber glass, swirl 1 minute; add alcohol in two parts, shaking between; rest 24 hours, add water, shake; filter through a coffee filter if cloudy.",
  "Macerate dark and cool 2 weeks, shaking daily the first week; cure 1 more week; decant to a spray bottle and rest 48 hours.",
  "Patch test: one spray on the inner elbow, wait 24 hours; stop if redness or itching. Keep from eyes, flames and children, never on broken skin, and check each supplier's IFRA limit before wearing.",
].join("\n");

function checkRecipe(text: string): string {
  if (/https?:\/\//i.test(text)) throw new Error("recipe must not contain a link");
  // Every promise the brief makes must survive in the text: weighed
  // ingredients, a maceration rest, and the patch-test warning.
  for (const needed of ["g ", "Macerate", "cure", "Patch test", "coffee", "vanilla", "jasmine"]) {
    if (!text.toLowerCase().includes(needed.toLowerCase())) {
      throw new Error(`recipe is missing ${needed.trim()}`);
    }
  }
  const count = Array.from(text).length;
  if (count === 0 || count > LIMIT) {
    throw new Error(`recipe is ${count} characters, gate allows 1..${LIMIT}`);
  }
  return text;
}

function main(): void {
  const recipe = checkRecipe(RECIPE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${recipe}\n`, { encoding: "utf8" });
  console.log(`kitchen perfumery recipe written (${Array.from(recipe).length} chars)`);
}

main();
