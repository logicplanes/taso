export function passedOn(file: string): Map<string, string[]>;
export function passedOnBy(files: string[]): Map<string, string[]>;
export function merged(files: Iterable<[string, string[]]>, modules: Iterable<string>): [string, string[]][];
