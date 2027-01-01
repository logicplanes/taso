import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const EXPORT = /^export \{([^}]*)\} from "(\.{1,2}\/[^"]+)\.js";/gm;

/** The modules a collecting file passes values on from, each with the names it passes on. Types have no file to load. */
export function passedOn(file) {
  const modules = new Map();
  for (const [, list, from] of readFileSync(file, "utf8").matchAll(EXPORT)) {
    const names = list
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name && !name.startsWith("type "));
    if (names.length === 0) continue;
    const path = resolve(dirname(file), from);
    const module = [`${path}.ts`, `${path}.tsx`].find((candidate) => existsSync(candidate));
    if (!module) throw new Error(`${file}: there is no ${from}.ts or ${from}.tsx`);
    modules.set(module, [...(modules.get(module) ?? []), ...names]);
  }
  return modules;
}

/** What several collecting files pass on together. */
export function passedOnBy(files) {
  const modules = new Map();
  for (const file of files) for (const [module, names] of passedOn(file)) modules.set(module, [...new Set([...(modules.get(module) ?? []), ...names])]);
  return modules;
}

/** The built files that hold more than one of these modules. `files` has each file's modules. */
export function merged(files, modules) {
  const passed = new Set(modules);
  return [...files].map(([file, held]) => [file, held.filter((module) => passed.has(module))]).filter(([, held]) => held.length > 1);
}
