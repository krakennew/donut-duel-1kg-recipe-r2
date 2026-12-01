import { mkdirSync, writeFileSync } from "node:fs";

// 1 KG HIGH-PROTEIN DONUTS — Pillowy, Never Greasy.
// A complete recipe for 1 kg of high-protein flour: exact weights,
// timed kneading, proofing and frying, two glazes, three fail-proof tips.
const recipe = `1 KG HIGH-PROTEIN DONUTS — Pillowy, Never Greasy

Dough (makes 16): 1,000 g high-protein bread flour, 14 g instant yeast, 90 g caster sugar, 12 g fine salt, 2 eggs (100 g), 420 ml warm milk (38°C), 80 g soft butter, 1 tsp vanilla.
Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 8 min, work in the butter, knead 8 min more until smooth. Rest 10 min. First proof 60 min until doubled. Roll 1.5 cm, cut 8 cm rings, proof 30 min. Fry at 175°C, 60–75 sec a side, until deep gold. Drain on a rack, never paper.
Glazes: (1) Brown-butter vanilla — 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Chocolate espresso — 120 g dark chocolate, 60 ml cream, 1 tsp espresso.
Tips: (1) Hold oil at 175°C — cooler oil soaks in, hotter browns before the centre cooks. (2) Proof until a gentle poke springs back slowly; under-proofed donuts stay dense. (3) Rest dough 10 min after kneading so strong flour relaxes — soft crumb, not tough.
Each donut: ~14 g protein, 310 kcal.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe, "utf8");
console.log(`wrote ${recipe.length} chars to ${outDir}/entry.txt`);
