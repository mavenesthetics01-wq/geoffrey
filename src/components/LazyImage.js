"use client";

import { useEffect, useRef, useState } from "react";

// Image that loads only when it nears the screen (unless `eager`), shows a soft
// pulsing placeholder meanwhile, and fades in once it has loaded.
export default function LazyImage({ eager = false, className = "", wrapperClassName = "", ...props }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // An image already in the browser cache can finish before React attaches onLoad.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className={`relative ${loaded ? "" : "animate-pulse bg-white/[0.06]"} ${wrapperClassName}`}>
      <img
        ref={ref}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-700 ease-out ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        {...props}
      />
    </div>
  );
}
