// src/hooks/useExternalScript.js

import { useEffect } from "react";

export const useStylesheet = (href, id) => {
  useEffect(() => {
    if (id && document.getElementById(id)) return;
    const link = document.createElement("link");
    if (id) link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }, [href, id]);
};

export const useScript = (src, onLoad, target = "head") => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = src;
    if (onLoad) script.onload = onLoad;
    const container = target === "body" ? document.body : document.head;
    container.appendChild(script);
    return () => {
      if (container.contains(script)) container.removeChild(script);
    };
  }, []);
};