import type { TikTokPage } from "@remotion/captions";
import { AbsoluteFill } from "remotion";
import { Page } from "./subtitle";
import { StylesCaption } from '../../../../types/index';
import React from 'react';

const SubtitlePage = ({ page, style }: { page: TikTokPage; style: StylesCaption }) => {

    return (
        <AbsoluteFill>
            <Page
                style={style}
                page={page}
            />
        </AbsoluteFill>
    )
};

export { SubtitlePage };