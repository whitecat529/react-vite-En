import React, { useEffect, useState } from 'react';

export default function Lazy({ fn }) {
  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const result = await fn();
        if (!cancelled) {
          setContent(result);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [fn]);

  if (loading) return <div>loading.....</div>;
  if (error) return <div style={{ color: 'red' }}>加载出错：{String(error)}</div>;
  return <>{content}</>;
}
