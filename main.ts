import { mkdir, readFile, writeFile } from "node:fs/promises";

const line = "1/5 stars: spent 45 minutes prompting me to write a two-sentence email, rejected six drafts for sounding robotic, then sent \"Sounds good!\" himself.";
if (Array.from(line).length < 1 || Array.from(line).length > 200 || /[\r\n]/.test(line)) {
  throw new Error("Entry must be a single line of 1 to 200 characters");
}
const expected = `${line}\n`;
const outputDirectory = new URL("/output/", import.meta.url);
const outputFile = new URL("entry.txt", outputDirectory);

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputFile, expected, "utf8");
if (!(await readFile(outputFile)).equals(Buffer.from(expected, "utf8"))) {
  throw new Error("Written entry does not match the expected bytes");
}
