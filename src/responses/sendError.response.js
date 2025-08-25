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
    res.status(statusCode).json(responseError);
}

export default sendErrorResponse;
