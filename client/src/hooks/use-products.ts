import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useProducts() {
  return useQuery({
    queryKey: [api.products.list.path],
    queryFn: async () => {
      const res = await fetch(api.products.list.path, { credentials: "include" });
      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await res.json();
      
      const parsed = api.products.list.responses[200].safeParse(data);
      if (!parsed.success) {
        console.error("[Zod] Product list validation failed:", parsed.error.format());
        throw new Error("Invalid product data received");
      }
      
      return parsed.data;
    },
  });
}
