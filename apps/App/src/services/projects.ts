import type { ProjectType } from "@/types";
import type { ExportType } from "@/types/export";
import { handleAsync } from "@/utils";

interface IProject {
    create(data: { path: string, lang_code: string, template_id: string }): Promise<ProjectType>;
    export(projectId: string): Promise<string>;
    delete(projectId: string): void;
    update(projectId: string, data: Partial<Omit<ProjectType, '_id'>>): void;
};

class CProject implements IProject {

    async create(data: { path: string; lang_code: string; template_id: string; }): Promise<ProjectType> {
        return await handleAsync(async (): Promise<ProjectType> => {
            const body = JSON.stringify(data);
            const res = await fetch('/api/i/projects/start', {
                method: 'POST',
                body,
                credentials: 'include',
                headers: {
                    "Content-Type": "application/json",
                }
            });
            if (!res.ok) throw new Error;
            const result = await res.json() as ProjectType;
            return result;
        });
    }

    async export(projectId: string): Promise<string> {
        return await handleAsync(async () => {
            const body = JSON.stringify({
                id: projectId,
            });

            const result = await fetch(`/api/export/${projectId}`, {
                method: 'POST',
                body,
                headers: {
                    "Content-Type": "application/json",
                }
            });

            if (!result.ok) throw new Error;

            const response = await result.json() as ExportType;
            return response._id;
        });
    }

    async delete(projectId: string): Promise<void> {
        return await handleAsync(async () => {
            const res = await fetch(`/api/i/projects/delete/${projectId}`, {
                method: 'POST',
                credentials: 'include'
            });
            if (!res.ok) throw new Error;
        });
    }

    async update(projectId: string, data: Partial<Omit<ProjectType, '_id'>>): Promise<void> {
        return await handleAsync(async () => {
            const res = await fetch(`api/i/projects/edit/${projectId}`, {
                method: 'POST',
                body: JSON.stringify({ ...data }),
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            if (!res.ok) throw new Error;
        });
    }
};

const Project = new CProject();

export { Project };