import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One whole kilo of pizza, 118 grams of protein — and not a single sad bite. " +
  "The dough starts with 250 g strong flour, 200 g Greek yoghurt and two egg whites, " +
  "so the base carries protein instead of just holding it. " +
  "On top: 300 g sliced chicken breast, 200 g low-fat mozzarella, 150 g tomato sauce and fresh basil. " +
  "Bake at 220°C for 18 minutes — the crust turns golden and crisp, the mozzarella stretches in long pulls, " +
  "the sauce stays bright and garlicky. " +
  "Everything shop-bought, one tray, one oven, no special kit: " +
  "a full kilo of proper pizza that eats like a treat and fuels like a meal.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, { encoding: "utf8", mode: 0o644 });
chmodSync(join(outDir, "entry.txt"), 0o644);
