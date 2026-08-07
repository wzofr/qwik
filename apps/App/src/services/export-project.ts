import type { ExportType } from "@/types/export";
import { toast } from "react-hot-toast";

const exportProject = async (project_id: string) => {
    try {
        const body = JSON.stringify({
            id: project_id,
        });

        const result = await fetch(`/api/export/${project_id}`,{
            method: 'POST',
            body,
            headers: {
                "Content-Type": "application/json",
            }
        });

        if(!result.ok) throw new Error;

        const response = await result.json() as ExportType;
        return response._id;
    } catch (err) {
        toast('Error. Please try again later.')
        console.error('Error: ', err);
        throw err;
    }
};

export { exportProject };