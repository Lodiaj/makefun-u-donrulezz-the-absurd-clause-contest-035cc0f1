import { mkdirSync, writeFileSync } from "node:fs";

// One absurd clause, in deadpan legal boilerplate: the Service borrows
// your dreams every Tuesday and returns them slightly used.
const CLAUSE =
  "By using the Service, you grant the Company a perpetual, royalty-free licence to borrow your dreams every Tuesday and return them slightly used.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CLAUSE, "utf8");
