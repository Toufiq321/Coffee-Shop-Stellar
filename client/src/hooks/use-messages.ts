import { useMutation } from "@tanstack/react-query";
import { api, type MessageInput } from "@shared/routes";

export function useCreateMessage() {
  return useMutation({
    mutationFn: async (data: MessageInput) => {
      // Validate before sending
      const validated = api.messages.create.input.parse(data);
      
      const res = await fetch(api.messages.create.path, {
        method: api.messages.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      const responseData = await res.json();

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.messages.create.responses[400].parse(responseData);
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to send message");
      }

      return api.messages.create.responses[201].parse(responseData);
    },
  });
}
