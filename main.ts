// Adulthood, Reviewed in One Sentence — make.fun bounty entry.
// Writes one funny, painfully honest one-sentence product review of
// being an adult to /output/entry.txt and prints it. Stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "One star: the laundry never ends, clean clothes live on a chair, and I'm somehow always out of socks.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(review);
