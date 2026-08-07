
/**
 * Executes an asynchronous function within a try/catch block.
 * @param fn Asynchronous function to execute.
 * @param cb Callback that executes only if an error occurs.
 * @returns The result of the function `fn`, or `undefined` if it failed.
 */
const handleAsync = async <T extends (...args: any) => Promise<any>>(
    fn: T,
    cb?: (error: unknown) => void
): Promise<Awaited<ReturnType<T>>> => {
    try {
        return await fn();
    } catch (err) {
        if (cb) cb(err);
        throw err;
    }
};

export { handleAsync };