import { useLayoutEffect, useRef, useState } from 'react';

interface TemplateThumbnailProps {
  html: string;
}

/** Renders signature HTML scaled down to fit its box */
export function TemplateThumbnail({ html }: TemplateThumbnailProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    const fit = () => {
      // offsetWidth/Height ignore the transform, so this is the unscaled size
      const w = inner.offsetWidth;
      const h = inner.offsetHeight;
      if (!w || !h) return;
      setScale(Math.min(1, (box.clientWidth - 16) / w, (box.clientHeight - 12) / h));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [html]);

  return (
    <div
      ref={boxRef}
      aria-hidden
      className="pointer-events-none flex h-24 items-center justify-center overflow-hidden rounded-md bg-white"
    >
      <div
        ref={innerRef}
        className="shrink-0"
        style={{ width: 'max-content', transform: `scale(${scale})`, transformOrigin: 'center' }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
