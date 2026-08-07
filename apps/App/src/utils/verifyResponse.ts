
const isResponseJSON = (response: Response) => {
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        return response.json().then(data => {return data });
    } else {
        return [];
    }
};

export { isResponseJSON };