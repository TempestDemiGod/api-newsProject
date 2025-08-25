class NotFoundError extends Error {
    constructor(message){
        super(message);
        this.statusCode = 404;
        this.name = 'NotFoundError'
    }
} 
class BadRequestError extends Error{
    constructor(message, fields){
        super(message);
        this.statusCode = 400;
        this.name = 'BadRequestError'
        this.invalidFields = fields
    }
}
class UnauthorizedError extends Error{
    constructor(message){
        super(message);
        this.statusCode = 401;
        this.name = 'UnauthorizedError'
    }
}
export {
    NotFoundError,
    BadRequestError,
    UnauthorizedError
}