import type { TikTokPage } from "@remotion/captions";
import { AbsoluteFill } from "remotion";
import { Page } from "./subtitle";
import type { Template } from "@/types";

const SubtitlePage = ({ page, style }: { page: TikTokPage; style: Template }) => {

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