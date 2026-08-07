
const deleteProject = async (projectId: string) => {
    try {
        const res = await fetch(`/api/i/projects/delete/${projectId}`, {
            method: 'POST',
            credentials: 'include',
        });
        if (!res.ok) throw new Error;

        return true;
    } catch (err) {
        console.error('Error: ', err);
        throw err;
    }
};

export { deleteProject };