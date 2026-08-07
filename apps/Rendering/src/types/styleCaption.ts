type Fonts = {
    family: string;
    file: string;
};

type StylesCaption = {
    template_name?: string;
    _id?: string;
    case: 'uppercase' | 'normal';
    shadow: {
        blur: number;
        color: string;
        enabled: boolean;
    };
    stroke: {
        color: string;
        width: number; // 0.2 per default
        enabled: boolean;
    };
    fill: { color: string };
    font: Omit<Fonts, 'files'> & { file: string };
    font_size: number;
    highlight: {
        color: string;
        enabled: boolean;
    };
    background: {
        color: string;
        enabled: boolean;
    };
};

export type { StylesCaption, Fonts };