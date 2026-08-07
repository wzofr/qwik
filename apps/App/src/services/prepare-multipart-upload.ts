// export type ResponseBody = {
//     message: string;
//     path: string;
//     url: string;
// };

// router.post('/prepareMultiPartUpload

const prepareMultiPartUpload = async (file: File) => {
    try {
        const formData = new FormData();
        formData.append('video', file);

        const result = await fetch('/api/upload/prepareMultiPartUpload', {
            method: 'POST',
            credentials: 'include',
            body: formData,
        });

        const response = await result.json() as { path: string };
        return response.path;
    } catch (err) {
        console.error('Error: ', err);
        throw err;
    }
};
export { prepareMultiPartUpload };