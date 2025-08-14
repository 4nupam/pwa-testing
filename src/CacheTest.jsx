import React, { useEffect, useState } from "react";

export default function CacheTest() {
  const [cacheEntries, setCacheEntries] = useState([]);

  useEffect(() => {
    async function checkCaches() {
      if ("caches" in window) {
        const cacheNames = await caches.keys();
        const entries = [];

        for (const cacheName of cacheNames) {
          const cache = await caches.open(cacheName);
          const requests = await cache.keys();
          entries.push({
            name: cacheName,
            urls: requests.map(r => r.url)
          });
        }

        setCacheEntries(entries);
      }
    }

    checkCaches();
  }, []);
  console.log("4")
  console.log("Cache Images" ,cacheEntries);

  return (
    <div style={{ padding: "1rem", fontFamily: "sans-serif" }}>
      <h1>🧪 PWA Cache Test</h1>
      <p>Below are the files currently cached by your PWA:</p>
      {cacheEntries.map((cache, i) => (
        <div key={i} style={{ marginBottom: "1rem" }}>
          <h2>{cache.name}</h2>
          <ul>
            {cache.urls.map((url, j) => (
              <li key={j}>{url}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
