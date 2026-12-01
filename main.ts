// Pitch the 1 kg High-Protein Pizza — make.fun entry.
//
// Writes one short pitch (554 characters, UTF-8) for the 1 kg
// high-protein pizza recipe to /output/entry.txt.
//
// The pitch names the ingredients and amounts that carry a whole kilo of
// pizza to 160g of protein: a crust of 250g Greek yogurt kneaded with 250g
// self-raising flour, 100g tomato passata, 150g reduced-fat mozzarella and
// 250g grilled chicken breast. Total weight 1000g; estimated protein about
// 162g (yogurt ~25g, flour ~25g, passata ~1g, mozzarella ~33g, chicken
// ~78g), so the 160g claim is conservative and believable. Baked 15 minutes
// at 220C in a home oven, from shop-bought ingredients.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Your gym bag called — it wants pizza, not another sad diet slice. This one weighs a full kilo and packs 160g of protein, so yes, the whole thing is yours. The crust is just 250g Greek yogurt kneaded with 250g self-raising flour. Top it with 100g tomato passata, 150g reduced-fat mozzarella and 250g grilled chicken breast, then bake 15 minutes at 220C in your home oven. Crisp base, bubbling cheese, smoky grilled chicken in every bite, all from shop-bought ingredients, no protein powder, no weird tricks. One kilo, 160g of protein. Tonight, pizza wins.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
