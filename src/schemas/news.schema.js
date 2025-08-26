import { z } from "zod";


const newsSchemaZod = z.object({
    title: z.string({
        required_error: 'Must specify a title',
        invalid_type_error: 'Title must be a string'
    }).trim(),
    source: z.string({
        required_error: 'Must specify a source',
        invalid_type_error: 'Source must be a string'
    }).trim(),
    cover: z.string({
        required_error: 'Must have a cover image',
        invalid_type_error: 'Cover must be a string'
    }).trim(),
    article: z.string({
        required_error: 'Must have an article',
        invalid_type_error: 'Article must be a string'
    }).trim(),
    subtitle: z.string({
        invalid_type_error: 'Subtitle must be a string'
    }).trim().optional(),
    summary: z.string({
        invalid_type_error: 'Summary must be a string'
    }).trim().optional(),
    author: z.string({
        invalid_type_error: 'Author must be a string'
    }).trim(),
    language: z.string({
        invalid_type_error: 'Language must be a string'
    }).trim().default('en'),
    published: z.boolean({
        invalid_type_error: 'Published must be a boolean'
    }).default(false),
    deleted: z.boolean({
        invalid_type_error: 'Deleted must be a boolean'
    }).default(false),
    hidden: z.boolean({
        invalid_type_error: 'Hidden must be a boolean'
    }).default(false),
    keywords: z.array(z.string({
        invalid_type_error: 'Keyword must be a string'
    }).trim()).default([]),
    tags: z.array(z.string({
        invalid_type_error: 'Tag must be a string'
    }).trim()).default([]),
    exclusiveContent: z.boolean({
        invalid_type_error: 'Exclusive content must be a boolean'
    }).default(false),
})

export default newsSchemaZod;