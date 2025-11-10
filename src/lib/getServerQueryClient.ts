import { QueryClient } from '@tanstack/react-query';

// Create a fresh instance per request (no singleton!)
export function getServerQueryClient() {
  return new QueryClient();
}