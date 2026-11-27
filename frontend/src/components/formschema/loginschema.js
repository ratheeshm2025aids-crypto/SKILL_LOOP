import z from "zod"
export const loginschema=z.object({
email:z.string().email("Must be valid emai"),
password:z.string().min(8,"Minimum passwprd must be of 8 characters")
})