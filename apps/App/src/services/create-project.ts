import type { ProjectType } from "@/types";

const createProject = async ({ ...data }: { path: string | null, lang_code: string | null, template_id: string | null }) => {
    try {
        const body = JSON.stringify(data);

        const result = await fetch('/api/i/projects/start', {
            method: 'POST',
            body,
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            }
        });

        const response = await result.json() as ProjectType;
        return response;
    } catch (err) {
        console.error('Error: ', err);
        throw err;
    }
};

export { createProject };