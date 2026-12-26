
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL:
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000",

  plugins: [
    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
        },
        isActive: {
          type: "boolean",
          required: false,
        },
        phone: {
          type: "string",
          required: false,
        },
        location: {
          type: "string",
          required: false,
        },
      },
    }),
  ],
});
