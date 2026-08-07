import type { Template } from "@/types";

const createTemplate = async (): Promise<Template> => {
    try {
        const res = await fetch('/api/i/template/start', {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ _blank: '1' }),
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (!res.ok) throw new Error;

        const result = await res.json() as Template;
        return result;
    } catch (err) {
        console.error('Error: ', err);
        throw err;
    };
};

export { createTemplate };