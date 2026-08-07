import { styles } from "@/constants/_test";
import type { Template } from "@/types";
import { create } from "zustand";

interface Properties {
    templates: Template[] | undefined,
    template_id: string;
    template_selected: Template;
};

interface Methods {
    changeStyle: <K extends keyof Template>(
        key: K,
        value: Template[K]
    ) => void;
    setTemplate: (data: Partial<Properties>) => void;
};

const useTemplateEditor = create<Methods & Properties>((set) => ({
    templates: undefined,
    template_id: '',
    template_selected: styles,

    changeStyle: (key, value) => set((old) => ({ ...old, template_selected: { ...old.template_selected, [key]: value } })),
    setTemplate: (data) => set((old) => ({ ...old, ...data }))
}));


export { useTemplateEditor };