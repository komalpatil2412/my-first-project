import { z } from "zod";

export const customerSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
     .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  email: z
    .string()
    .email("Invalid email address"),

  phone: z
    .string()
    .min(10, "Phone must be 10 digits")
    .max(10, "Phone must be 10 digits"),

  address: z
    .string()
    .min(1, "Address is required"),

  status: z.enum(["Active", "Inactive"]),
});

export type CustomerFormData = z.infer<
  typeof customerSchema
>;