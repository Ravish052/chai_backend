class ApiResponse{
    constructor(statusCode, message, data = "Success"){
        this.stausCode = statusCode;
        this.message = message;
        this.data = data;
        this.success = statusCode;
    }
}

export {ApiResponse}