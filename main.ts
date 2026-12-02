import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Midnight Honey-Butter Toast

Take one thick slice of sourdough and toast it until the edges crackle and the middle stays soft. While it is still hot, spread on a generous knob of salted butter and watch it melt into every hole. Drizzle wildflower honey over the top in slow ribbons, then dust with a pinch of cinnamon and a few flakes of sea salt. The salt makes the honey taste like caramel; the cinnamon warms the back of your throat. Eat it standing in the kitchen, warm in your hands. Five minutes, one slice, no pan, no mess.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
