import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Kitchen Candle: an original Mahogany Teakwood inspired-by recipe,
// blended from the four public notes only. Amounts were worked out
// for a 200 ml jar: 140 g soy container wax, fragrance at 8% of wax weight
// (11.2 g split across the four notes), 151 g total filling the jar
// to 6 mm below the rim at a wax density of about 0.86 g/ml.
const entryText = `Mahogany Teakwood, my own take: an original blend from the four public notes, not the proprietary formula. One 200 ml jar (70 mm mouth).

Weigh: 140 g soy container wax. Fragrance 11.2 g (8% of wax weight): rich mahogany 5.0 g (warm woody base), black teakwood 3.4 g (dry wood heart), dark oak 1.7 g (earthy depth), frosted lavender 1.1 g (cool powdery top). Pre-tabbed CD-12 wick for 70 mm. Fills to 6 mm below the rim.

Method: stick the wick dead center. Melt wax in a double boiler to 85C (185F); never direct heat. Off heat at 85C, add all fragrance and stir 2 minutes, scraping the sides, so it binds fully. Pre-warm the jar; at 57C (135F) pour slowly to the fill line, keeping a spoonful back - cool wax into warm glass prevents sinkholes and wet spots. Pop bubbles with a toothpick; fill any sinkhole with it. Cool 24 h undisturbed, trim wick to 6 mm.

Cure 14 days for full scent throw.

Safety: trim the wick to 6 mm before every burn, burn max 4 hours, stop at 12 mm of wax left.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
