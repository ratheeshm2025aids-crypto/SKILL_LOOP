import z from "zod"

export const registerschema = z.object({
    name: z.string().min(3, "Name must contain 3 letters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password should be minimum 8 characters"),
    age: z.coerce.number().min(18, "Age should be minimum 18"),
    role: z.enum(["Teacher", "Learner", "Both"], {
    errorMap: () => ({ message: "Please select a role" })
}),
})