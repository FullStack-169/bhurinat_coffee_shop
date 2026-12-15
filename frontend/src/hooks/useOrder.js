import { useState, useEffect } from 'react';
import { orderApi } from '../api/orderApi';

export function useOrder(orderId) {
  const [view, setView] = useState({ phase: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    orderApi.get(orderId, { signal: controller.signal })
      .then((order) => setView({ phase: "success", order }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setView({ phase: "error", error });
        }
      });
    return () => controller.abort();
  }, [orderId]);

  return view;
}
