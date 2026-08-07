import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { Button, Dialog, DialogContent, DialogHeader, DialogTitle, If } from "../ui";
import { DownloadIcon, Loader2Icon } from "lucide-react";
import type { ProjectType, Template } from "@/types";
import { Player } from "../remotion";
import { getVideoDuration, timeAgo } from "@/utils";
import { useEffect, useState } from "react";
import { Project } from "@/services";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useIsMobile";

interface SeeProjectProps {
    data: ProjectType & {
        language?: string;
        caption_style?: string;
        caption_position?: string;
        processing_time?: string;
        file_size?: string;
        created_at?: string;
    };
}

const SeeProject = NiceModal.create(({ data }: SeeProjectProps) => {
    const modal = useModal();
    const navigate = useNavigate();
    const { isMobile } = useIsMobile();

    const [duration, setDuration] = useState(0);
    const [exporting, setExporting] = useState(false);

    const getTemplateData = async (): Promise<Template> => {
        const res = await fetch(`/api/templates?select=${data.template_id}`);

        if (!res.ok) {
            throw new Error("Failed to fetch template");
        }

        const json = await res.json();
        return json.template;
    };

    const { data: style } = useQuery({
        queryKey: ["template", data.template_id],
        queryFn: getTemplateData,
        refetchOnMount: "always",
        refetchOnWindowFocus: false,
        retry: false,
    });

    const handleOpenChange = (open: boolean) => {
        if (!open) {
            modal.hide();
        }
    };

    useEffect(() => {
        getVideoDuration(data.metadata.video_src).then(setDuration);
    }, [data]);

    if (!style) return;

    return (
        <Dialog open={modal.visible} onOpenChange={handleOpenChange}>
            <DialogContent
                className={cn(
                    'w-full',
                    !isMobile && 'min-w-3xl'
                )}
                onAnimationEnd={() => !modal.visible && modal.remove()}
            >
                <DialogHeader>
                    <DialogTitle className="text-xl font-normal tracking-tight">
                        {data.project_name}
                    </DialogTitle>
                </DialogHeader>

                <div className="w-full flex flex-col md:flex-row items-center md:items-stretch justify-center gap-6 mt-2">
                    <div className="rounded-2xl shrink-0 overflow-hidden w-fit md:w-auto flex items-center justify-center border border-border/50 mr-0.5 aspect-9/16 max-h-95">
                        <Player
                            durationInSeconds={
                                duration <= 0 ? 1 : Math.round(duration)
                            }
                            data={{
                                captions: data.caption,
                                style,
                                video_src: data.metadata.video_src
                            }}
                        />
                    </div>

                    <div className={cn(
                        'flex flex-col justify-between flex-1 w-full gap-5',
                    )}>
                        <If condition={!isMobile}>
                            <div className="space-y-3">
                                <div>
                                    <h4 className="text-xs font-normal tracking-wider text-muted-foreground uppercase">
                                        Details
                                    </h4>
                                </div>

                                <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border/50 pt-3 text-sm">
                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">Duration</div>
                                        <div className="font-normals text-foreground mt-0.5">{Math.round(duration)} <span className="font-light text-xs text-muted-foreground">seconds</span></div>
                                    </div>

                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">Language detected</div>
                                        <div className="font-normals text-foreground mt-0.5 uppercase">
                                            {data.language || "es"}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">Caption style</div>
                                        <div className="flex items-center gap-1.5 font-normals text-foreground mt-0.5">
                                            <span
                                                style={{
                                                    backgroundColor: style.highlight.enabled ? style.highlight.color : style.fill.color
                                                }}
                                                className="inline-block w-3 h-3 rounded-full border border-zinc-300" />
                                            {style.template_name}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">Caption position</div>
                                        <div className="font-normals text-foreground mt-0.5">
                                            {"75%"}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">Processing time</div>
                                        <div className="font-normals text-foreground mt-0.5">
                                            {"N/A"}
                                        </div>
                                    </div>

                                    <div>
                                        <div className="font-light text-muted-foreground text-xs">File size</div>
                                        <div className="font-normals text-foreground mt-0.5">
                                            {"N/C"} <span className="font-light text-xs text-muted-foreground">(not calculated)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-border/30 pt-2.5">
                                    <div className="font-light text-muted-foreground text-xs">Created</div>
                                    <div className="text-xs font-normal text-foreground/90 mt-0.5">
                                        {timeAgo(data.created_at)}
                                    </div>
                                </div>
                            </div>

                        </If>
                        <div className="w-full mt-auto">
                            <Button
                                className="w-full gap-2"
                                size="lg"
                                disabled={exporting}
                                onClick={async () => {
                                    setExporting(true);
                                    await Project.export(data._id)
                                        .then((id) => {
                                            navigate(`/history-exports?focus=${id}`);
                                            modal.hide();
                                        })
                                        .finally(() => {
                                            setExporting(false);
                                        })
                                }}
                            >
                                {exporting && <Loader2Icon className="animate-spin" />}
                                {!exporting &&
                                    <>
                                        Export
                                        <DownloadIcon className="h-4 w-4" />
                                    </>
                                }

                            </Button>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog >
    );
});

export { SeeProject };