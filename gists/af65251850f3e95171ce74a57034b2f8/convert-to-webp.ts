// Name: convert to webp

import "@johnlindquist/kit";
import * as path from "path";

const folder = await selectFolder("Select folder to convert from png to webp");

const files = await readdir(folder);

const pngFiles = files
  .filter((file) => file.endsWith(".png"))
  .map((file) => ({
    input: path.join(folder, file),
    output: path.join(folder, file.replace(".png", ".webp")),
  }));

// inspect(pngFiles);

for (const file of pngFiles) {
  // await exec(`cwebp ${file.input} -o ${file.output}`);
  await $`source ~/.bash_profile && ffmpeg -i "${file.input}" -c:v libwebp "${file.output}"`;
}
