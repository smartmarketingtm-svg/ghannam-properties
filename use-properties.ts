import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type errorSchemas } from "@shared/routes";
import { type InsertProperty } from "@shared/schema";
import { z } from "zod";

// Helper to validate API errors
async function handleResponse<T>(res: Response, schema: z.ZodSchema<T>): Promise<T> {
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    if (res.status === 404) throw new Error("لم يتم العثور على العنصر");
    if (res.status === 400) throw new Error(errorData.message || "بيانات غير صالحة");
    throw new Error("حدث خطأ غير متوقع");
  }
  return schema.parse(await res.json());
}

export function useProperties() {
  return useQuery({
    queryKey: [api.properties.list.path],
    queryFn: async () => {
      const res = await fetch(api.properties.list.path, { credentials: "include" });
      return handleResponse(res, api.properties.list.responses[200]);
    },
  });
}

export function useProperty(id: number) {
  return useQuery({
    queryKey: [api.properties.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.properties.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      return handleResponse(res, api.properties.get.responses[200]);
    },
    enabled: !!id,
  });
}

export function useCreateProperty() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertProperty) => {
      const validated = api.properties.create.input.parse(data);
      const res = await fetch(api.properties.create.path, {
        method: api.properties.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      return handleResponse(res, api.properties.create.responses[201]);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.properties.list.path] });
    },
  });
}
