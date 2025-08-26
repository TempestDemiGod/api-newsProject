import { z } from "zod";


const commentSchemaZod = z.object({
    content: z.string({
        required_error: 'Must specify content',
        invalid_type_error: 'Content must be a string'
    }).min(2).max(500).trim(),
    author: z.string({
        required_error: 'Must specify an author',
        invalid_type_error: 'Author must be a string'
    }).max(100).min(10).trim()
})


export default commentSchemaZod;