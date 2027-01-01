import { createContext, useContext } from "react";

export const STORAGE_PREFIX = "taso";

const StoragePrefixContext = createContext<string>(STORAGE_PREFIX);

export const StoragePrefixProvider = StoragePrefixContext.Provider;

/** What stands before every key the library writes to the browser's storage, as `ThemeProvider`'s `storagePrefix` says. */
export function useStoragePrefix(): string {
  return useContext(StoragePrefixContext);
}
