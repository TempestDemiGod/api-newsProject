import { BadRequestError } from "../errors/index.errors";


const validateSchema = (schema) => (req, res , next) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        const fields = error.errors.map(err => err.message);
        next(new BadRequestError(fields));
    }
}