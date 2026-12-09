"use client";

import { useEffect, useState } from "react";

/** The address the visitor asked for. Only known in the browser: the 404 is one static file. */
export function RequestedPath() {
  const [path, setPath] = useState("");

  useEffect(() => {
    setPath(window.location.pathname);
  }, []);

  return <span className="break-all">{path || "…"}</span>;
}
