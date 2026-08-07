import { Composition } from "remotion";
import React from 'react';
import { DefaultComposition } from './composition/Composition.tsx';
import { calculateMetadata } from "./helpers/calculateMetadata.ts";

const RemotionRoot: React.FC = () => {
    return (
        <Composition
            id="default"
            component={DefaultComposition}
            width={1080}
            height={1920}
            calculateMetadata={calculateMetadata}
            defaultProps={{
                style: {
                    fill: { color: '#FFFFFF' },
                    case: 'normal',
                    font: { family: 'Poppins', file: "https://fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLBT5V1tvFP-KUEg.ttf" },
                    font_size: 55.0667,
                    highlight: { color: '#FFFF00', enabled: true },
                    background: { color: '#FFFF00', enabled: true },
                    shadow: { color: '#000000', blur: 1, enabled: true },
                    stroke: { color: '#000000', width: 20, enabled: true }
                },
                project: {
                    caption: [],
                    metadata: { thumbnail_src: '', video_src: '' },
                    project_name: '',
                    template_id: ''
                },
            }}
        />
    )
};

export { RemotionRoot };