"use client";

import { useEffect, useState } from "react";
import { getCatalog, type Catalog } from "./catalog";

/**
 * The site is plain files, so the catalog in the page is from the last build. Load the
 * current one in the browser; if the API is down, keep what the page came with.
 */
export function useLiveCatalog(initial: Catalog): Catalog {
  const [catalog, setCatalog] = useState(initial);
  useEffect(() => {
    let active = true;
    getCatalog().then((c) => {
      if (active && (c.plans.length || c.addons.length || c.classes.length)) setCatalog(c);
    });
    return () => {
      active = false;
    };
  }, []);
  return catalog;
}
