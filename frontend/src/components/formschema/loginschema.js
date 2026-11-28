import z from "zod"
export const loginschema=z.object({
    email:z.string().email("Email must be valid"),
    password:z.string().min(8,"Password must be min of 8 characters")
})