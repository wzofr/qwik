import type { ProjectType } from '@/types';
import { create } from 'zustand';

interface Properties {
  user: { displayName: string; picture: string; email: string; } | undefined;
  projects: ProjectType[] | undefined;
}

interface Methods {
  set: <K extends keyof Properties>(key: K, data: Properties[K]) => void;
  updateProject: (projectId: string, data: Partial<Omit<ProjectType, '_id'>>) => void;
  deleteProject: (projectId: string) => void;
}

const useUser = create<Properties & Methods>((set) => ({
  user: undefined,
  projects: undefined,
  set: (key, data) => {
    set((old) => ({ ...old, [key]: data }));
  },
  updateProject: (id, data) => {
    set((old) => {
      if (!old.projects) return old;
      return {
        ...old,
        projects: old.projects.map((item) =>
          item._id === id ? { ...item, ...data } : item
        ),
      };
    });
  },
  deleteProject: (projectId) => set((old) => ({ ...old, projects: old.projects?.filter((i) => i._id !== projectId) }))
}));

export { useUser };
