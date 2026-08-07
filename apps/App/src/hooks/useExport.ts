import type { ExportType } from "@/types/export";
import { create } from "zustand";

interface Properties {
    exports: ExportType[] | undefined;
};

interface Methods {
    set: (data: ExportType[]) => void;
    changeExport: (id: string, data: Partial<Omit<ExportType, 'id' | 'created_at'>>) => void;
};

const useExport = create<Properties & Methods>((set) => ({
    exports: undefined,
    set: (data) => {
        set((old) => ({
            ...old,
            exports: data
        }))
    },
    changeExport: (id, data) => {
        set((old) => ({
            ...old,
            exports: old.exports?.map((i) => {
                if (i._id !== id) return i;
                return {
                    ...i,
                    ...data
                };
            })
        }));
    }
}));

export { useExport };