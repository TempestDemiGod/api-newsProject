import { NODE_ENV } from "../config/environments.conf.js";
import sendErrorResponse from "../responses/sendError.response.js";

const errorHandler = (err, req, res, next) => {
    if(NODE_ENV === 'development'){
        console.error(`[ERROR] ${err.message} `)
        console.error(`[ERROR:stack] ${err.stack} `)
    }
    sendErrorResponse(res,err.statusCode || 500, err.message, err.name)
}

export default errorHandler;