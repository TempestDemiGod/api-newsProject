import { NotFoundError } from "../errors/index.errors.js";

const notFoundHandler = (req, res, next) => {
    next(new NotFoundError(`Route ${req.method} ${req.url} not found`))
}

export default notFoundHandler;