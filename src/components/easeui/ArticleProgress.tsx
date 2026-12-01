"use client";

import { useEffect, useState } from "react";
import { Progress } from "./Progress";

export function ArticleProgress({ articleId }: { articleId: string }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const article = document.getElementById(articleId);
    if (!article) return;
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = article.getBoundingClientRect();
        const readingLength = Math.max(1, bounds.height - window.innerHeight);
        setValue(Math.round(Math.min(100, Math.max(0, -bounds.top / readingLength * 100))));
      });
    };

    const observer = new ResizeObserver(update);
    observer.observe(article);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [articleId]);

  return <Progress label="Progres membaca artikel" value={value} />;
}
