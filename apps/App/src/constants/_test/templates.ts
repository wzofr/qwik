import type { Template } from "@/types";
import { styles } from "./style";

const templates: Template[] = [
    {
        template_name: 'Blank Template',
        ...styles
    },
    {
        template_name: 'Kick Template',
        ...styles
    },
    {
        template_name: 'MrBeast Template',
        ...styles
    }
];

export { templates };