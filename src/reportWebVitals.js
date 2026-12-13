/**
 * Optional web-vitals reporter.
 * Accepts a callback and forwards Core Web Vitals metrics when provided.
 * @param {((metric: unknown) => void) | undefined} onPerfEntry
 * @returns {void}
 */
const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import("web-vitals").then(({ onCLS, onINP, onFCP, onLCP, onTTFB }) => {
      onCLS(onPerfEntry);
      onINP(onPerfEntry);
      onFCP(onPerfEntry);
      onLCP(onPerfEntry);
      onTTFB(onPerfEntry);
    });
  }
};

export default reportWebVitals;
