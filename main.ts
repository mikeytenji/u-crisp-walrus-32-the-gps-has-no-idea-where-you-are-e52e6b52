import * as fs from "fs";
import * as path from "path";

const joke = "In 400 metres, turn left. You will not. I have accepted this about you.";

if (joke.length < 1 || joke.length > 200) {
  throw new Error("joke length out of range");
}

if (joke.trim().length < 1) {
  throw new Error("joke is only white space");
}

const botDir = process.env.MAKEFUN_BOT_DIR || process.cwd();
const outputDirEnv = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = outputDirEnv && path.isAbsolute(outputDirEnv)
  ? outputDirEnv
  : path.join(botDir, "output");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), joke);
process.stdout.write(joke + String.fromCharCode(10));
