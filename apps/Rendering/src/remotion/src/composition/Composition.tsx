import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { AbsoluteFill, OffthreadVideo, Sequence, useVideoConfig } from "remotion";
import { SubtitlePage } from "./elements/subtitlePage.tsx";
import { loadFont } from "./../helpers/loadFont.ts";
import { useMemo } from "react";
import React from 'react';
import { InputProps } from "../../../types/index.ts";

const combineTokensWithinMilliseconds = 500;

const DefaultComposition = ({
    project,
    style
}: InputProps) => {
    const { caption, metadata } = project;

    // Convert Caption[] to TikTokCaptions[]
    const { pages } = useMemo(() => {
        return createTikTokStyleCaptions({
            captions: caption,
            combineTokensWithinMilliseconds
        })
    }, [combineTokensWithinMilliseconds])

    const { fps } = useVideoConfig();

    // Load the font recibed from the <Player />
    loadFont(style.font);

    return (
        <AbsoluteFill style={{ backgroundImage: 'rgb(33, 33, 33)' }}>
            <AbsoluteFill>
                <OffthreadVideo
                    src={metadata.video_src}
                />
            </AbsoluteFill>

            {pages.map((page, n) => {
                const nextPage = pages[n + 1] ?? null;
                const subtitleStartFrame = (page.startMs / 1000) * fps;
                const subtitleEndFrame = Math.min(
                    nextPage ? (nextPage.startMs / 1000) * fps : Infinity,
                    subtitleStartFrame + 500
                );

                const durationInFrames = subtitleEndFrame - subtitleStartFrame;

                if (durationInFrames <= 0) return null;

                return (
                    <Sequence
                        key={n}
                        from={subtitleStartFrame}
                        durationInFrames={durationInFrames}
                    >
                        <SubtitlePage
                            page={page}
                            style={style}
                        />
                    </Sequence>
                )
            })}
        </AbsoluteFill>
    );
};

export { DefaultComposition };