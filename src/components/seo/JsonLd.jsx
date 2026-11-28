import { useEffect } from 'react';

const SCRIPT_ID = 'alkara-json-ld';

/** Injects or replaces a JSON-LD script in the document head. */
export function JsonLd({ data }) {
  useEffect(() => {
    if (!data) return undefined;

    let script = document.getElementById(SCRIPT_ID);
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);

    return () => {
      script?.remove();
    };
  }, [data]);

  return null;
}