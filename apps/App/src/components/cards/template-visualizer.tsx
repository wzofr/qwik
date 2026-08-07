import { useIsMobile } from "@/hooks/useIsMobile";
import type { Template } from "@/types";
import { Link } from "react-router-dom";

const TemplateVisualizer = (data: Template) => {

    const { template_name, _id, ...styles } = data;
    const { isMobile} = useIsMobile();

    return (
        <>
            <style>
                {`
                @font-face {
                 font-family: ${styles.font.family};
                 src: url(${styles.font.file});
                }
                
                `}
            </style>
            <Link
                className="group w-full flex items-center cursor-pointer justify-center p-5 hover:bg-muted-foreground/25 bg-muted-foreground/30 backdrop-blur-2xl ease-in transition-all rounded-xl min-h-30"
                to={`/templates/editor?to=${data._id}`}
            >
                <div className="w-fit mx-auto text-lg group-hover:opacity-85">
                    <div style={{
                        fontSize: isMobile ? 16 : 18,
                        fontFamily: styles.font.family,
                        textTransform: styles.case === 'normal' ? '' : 'uppercase',
                        userSelect: 'none',
                        borderRadius: '16.8px',
                        boxDecorationBreak: 'clone',
                        padding: '10px 13px',
                        margin: '-11.2px -28px',
                        backgroundColor: styles.background.enabled ? styles.background.color : undefined
                    }}
                        className="flex gap-1.5"
                    >
                        <span
                            style={{
                                display: 'inline',
                                whiteSpace: 'pre',
                                WebkitTextStroke: styles.stroke.enabled ? `0.2em ${styles.stroke.color}` : undefined,
                                paintOrder: styles.stroke.enabled ? 'stroke' : undefined,
                                color: styles.highlight.enabled ? (false ? styles.highlight.color : styles.fill.color) : styles.fill.color,
                                textShadow: styles.shadow.enabled ? `${styles.shadow.color} 0.1em 0.1em 0.5em` : undefined
                            }}>
                            A
                        </span>
                        <span
                            style={{
                                display: 'inline',
                                whiteSpace: 'pre',
                                WebkitTextStroke: styles.stroke.enabled ? `0.2em ${styles.stroke.color}` : undefined,
                                paintOrder: styles.stroke.enabled ? 'stroke' : undefined,
                                color: styles.highlight.enabled ? (true ? styles.highlight.color : styles.fill.color) : styles.fill.color,
                                textShadow: styles.shadow.enabled ? `${styles.shadow.color} 0.1em 0.1em 0.5em` : undefined
                            }}>
                            SUBLIME
                        </span>
                        <span
                            style={{
                                display: 'inline',
                                whiteSpace: 'pre',
                                WebkitTextStroke: styles.stroke.enabled ? `0.2em ${styles.stroke.color}` : undefined,
                                paintOrder: styles.stroke.enabled ? 'stroke' : undefined,
                                color: styles.highlight.enabled ? (false ? styles.highlight.color : styles.fill.color) : styles.fill.color,
                                textShadow: styles.shadow.enabled ? `${styles.shadow.color} 0.1em 0.1em 0.5em` : undefined
                            }}>
                            TEXT
                        </span>
                    </div>
                </div>
            </Link>
        </>
    )
};
export { TemplateVisualizer };