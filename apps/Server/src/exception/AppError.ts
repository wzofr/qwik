// BASED IN: 
// https://medium.com/@herbertmoroni/from-net-to-node-js-mastering-express-error-handling-3dcd57f08b84

class AppError extends Error {
    statusCode: number;
    status: 'fail' | 'error';
    visible?: boolean;

    /**
     * AppError Constructor
     * @param message Error message (will be sent as a response to the client if `visible` is true)
     * @param statusCode Request status code
     * @param visible If the message value is to be sent to the client as a response (default false)
     */
    constructor(message: string, statusCode: number, visible?: boolean) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.visible = visible;
        Error.captureStackTrace(this, this.constructor);
    }
};

export { AppError };