// BASED IN: 
// https://medium.com/@herbertmoroni/from-net-to-node-js-mastering-express-error-handling-3dcd57f08b84

class AppError extends Error {
    statusCode: number;
    status: 'fail' | 'error';
    messageVisible?: boolean;

    constructor(message: string, statusCode: number, messageVisible?: boolean) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.messageVisible = messageVisible;
        Error.captureStackTrace(this, this.constructor);
    }
};

export { AppError };