import type { TikTokPage } from "@remotion/captions";
import { fitText } from "@remotion/layout-utils";
import React from "react";
import type { StylesCaption } from './../../../../types/index';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const container: React.CSSProperties = {
    justifyContent: 'center',
    alignItems: 'center',
    top: '75%',
    height: 150
};

const Page = ({ page, style }: { page: TikTokPage; style: StylesCaption }) => {
    const frame = useCurrentFrame();
    const { width, fps } = useVideoConfig();
    const timeInMs = (frame / fps) * 1000;

    const fontSize = width * (style.font_size / 1000); //0.05;
    
    return (
        <AbsoluteFill style={container}>
            <div style={{
                fontSize,
                fontFamily: style.font.family,
                textTransform: style.case === 'normal' ? '' : 'uppercase',
                userSelect: 'none',
                borderRadius: '16.8px',
                boxDecorationBreak: 'clone',
                padding: '11.2px 28px',
                margin: '-11.2px -28px',
                backgroundColor: style.background.enabled ? style.background.color : undefined
            }}>
                <span>
                    {page.tokens.map((t) => {
                        const startRelativeToSequence = t.fromMs - page.startMs;
                        const endRelativeToSequence = t.toMs - page.startMs;

                        const active =
                            startRelativeToSequence <= timeInMs &&
                            endRelativeToSequence > timeInMs;

                        return (
                            <span
                                key={t.fromMs+Math.random()}
                                style={{
                                    display: 'inline',
                                    whiteSpace: 'pre',
                                    WebkitTextStroke: style.stroke.enabled ? `0.2em ${style.stroke.color}` : undefined,
                                    paintOrder: style.stroke.enabled ? 'stroke' : undefined,
                                    color: style.highlight.enabled ? (active ? style.highlight.color : style.fill.color) : style.fill.color,
                                    textShadow: style.shadow.enabled ? `${style.shadow.color} 0.1em 0.1em 0.5em` : undefined
                                }}
                            >
                                {t.text}
                            </span>
                        )
                    })}
                </span>
            </div>
        </AbsoluteFill >
    )
};

export { Page };