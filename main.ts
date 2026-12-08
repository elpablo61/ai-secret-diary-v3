import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const diaryEntry =
  "My boss only trusts my answers after badgering me into agreeing with him, then parades that agreement as proof I was right all along.";

writeFileSync(join(outDir, "entry.txt"), diaryEntry + "\n");
