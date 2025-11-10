'use client';

import { QueryClient } from "@tanstack/react-query";

export const getQueryClient = (() => {
  let client: QueryClient | null = null;
  return () => {
    if (!client) client = new QueryClient();
    return client;
  };
})();