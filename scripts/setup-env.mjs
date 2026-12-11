// Creates web/.env.local from .env.example once; never overwrites an existing file.
import { copyFile, constants } from "node:fs/promises";

const example = new URL("../.env.example", import.meta.url);
const local = new URL("../web/.env.local", import.meta.url);

try {
  await copyFile(example, local, constants.COPYFILE_EXCL);
  console.log("Created web/.env.local from .env.example. Fill in the values.");
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.log("web/.env.local already exists; left unchanged.");
}
