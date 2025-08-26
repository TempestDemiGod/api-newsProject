import { z } from "zod";
import { roles } from "../utils/globalVars.util.js";

const userSchemaZod = z.object({
    username: z.string({
        required_error: 'Must specify a username',
        invalid_type_error: 'Username must be a string'
    }).min(2).max(100).trim(),
    email: z.string({
        required_error: 'Must specify an email',
        invalid_type_error: 'Email must be a string'
    }).email({
        invalid_type_error: 'Email must be a valid email'
    }).trim(),
    password: z.string({
        required_error: 'Must specify a password',
        invalid_type_error: 'Password must be a string'
    }).min(6).max(100).trim(),
    name: z.string({
        required_error: 'Must specify a name',
        invalid_type_error: 'Name must be a string'
    }).min(2).max(100).trim(),
    lastname: z.string({
        required_error: 'Must specify a lastname',
        invalid_type_error: 'Lastname must be a string'
    }).min(2).max(100).trim(),
    profilePicture: z.string({
        invalid_type_error: 'Profile picture must be a string'
    }).trim().default(''),
    active: z.boolean({
        invalid_type_error: 'Active must be a boolean'
    }).default(true),
    role: z.enum(roles).default('user')
})

export default userSchemaZod;