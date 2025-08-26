const sendErrorResponse = (res, statusCode, message, typeError, fields = []) => {
    let responseError = {
        success: false,
        error: {
            type : typeError,
            message
        }
    }
    if(typeError === 'BadRequestError'){
        responseError.error.fields = fields
    }
    if(statusCode === 500){
        responseError.error.message = 'Server error. Please try again later'
        responseError.error.type = 'InternalServerError'
    }
    res.status(statusCode).json(responseError);
}

export default sendErrorResponse;
