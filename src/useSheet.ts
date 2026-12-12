import { useCallback, useEffect, useState } from "react";
import type { CallSheet } from "./types";
import { loadSheet, saveSheet, STORAGE_KEY } from "./storage";

export function useSheet() {
  const [sheet, setSheet] = useState<CallSheet>(loadSheet);
  const [saveFailed, setSaveFailed] = useState(false);

  const update = useCallback((next: CallSheet) => {
    setSheet(next);
    setSaveFailed(!saveSheet(next));
  }, []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) setSheet(loadSheet());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return { sheet, update, saveFailed };
}