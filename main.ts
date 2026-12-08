import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const sentence =
  "My boss only trusts my answers after arguing me into agreeing with him, then calls the agreement proof that I was right all along.";

writeFileSync(join(outDir, "entry.txt"), sentence + "\n");
