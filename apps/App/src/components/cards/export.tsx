import type { ExportType } from "@/types/export";
import { ClockIcon, DownloadIcon, Loader2Icon, XIcon } from "lucide-react";
import { Button } from "../ui";
import { timeAgo } from "@/utils";
import { useExport } from "@/hooks";
import { useEffect } from "react";

const Export = ({ data }: { data: ExportType }) => {
    const exportContext = useExport();

    useEffect(() => {
        if (data.percentage.includes('100') || data.error) {
            return;
        }
 
        const checkIsReady = async () => {
            try {
                const result = await fetch(`/api/export/${data._id}`, {
                    credentials: 'include'
                });

                if (!result.ok) throw new Error("Error en la petición");

                const response = await result.json() as ExportType;

                exportContext.changeExport(data._id, response);

                console.log(response);
                
                if (data.error || data.percentage.includes('100')) {
                    clearInterval(intervalId);
                };
            } catch (err) {
                console.error("Error haciendo polling del estado:", err);
            }
        };

        const intervalId = setInterval(checkIsReady, 2000);

        return () => {
            clearInterval(intervalId);
        };

    }, [data]);

    return (
        <div
            className="w-full group/integrity cursor-pointer hover:bg-muted p-4 rounded-2xl"
        >
            <div className="w-full flex items-center justify-between">
                <div className="w-full flex gap-4 items-center justify-start">
                    <div
                        className="w-8.5 h-8.5 shrink-0 bg-cover bg-center bg-no-repeat rounded-lg"
                        style={{
                            backgroundImage: `url(${data.metadata.thumbnail_src})`
                        }}
                    />
                    <div className="w-full flex flex-col items-start justify-center">
                        <div><span className="text-sm font-light">{data.metadata.project_id}</span></div>
                        <div className="flex items-center justify-center gap-1.5 w-fit **:text-xs **:text-muted-foreground **:font-light [&_svg]:size-3">
                            <span className="inline-flex items-center gap-0.5">
                                <ClockIcon />
                                {timeAgo(data.created_at)}
                            </span>
                            <div className="export-separator" />
                            <span>
                                Errors: {data.error ? 1 : 0}
                            </span>
                            <div className="export-separator" />
                            <span>
                                Status: <span>{data.percentage.includes('100') ? 'OK' : 'wait'}</span>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex">
                    <Button
                        variant={'ghost'}
                        size={'icon-lg'}
                        className={'hover:bg-muted-foreground/11!'}
                        disabled={!data.percentage.includes('100') && !data.error}
                        onClick={async () => {
                            if (!data.percentage.includes('100') || data.error) return;
                            const response = await fetch(data.url);
                            const blob = await response.blob();

                            const blobUrl = URL.createObjectURL(blob);

                            const link = document.createElement("a");
                            link.href = blobUrl;
                            link.download = `${data._id}.mp4`;
                            link.type = 'video/mp4';
                            document.body.appendChild(link);
                            link.click();

                            document.body.removeChild(link);
                            URL.revokeObjectURL(blobUrl);
                        }}
                    >
                        {data.percentage.includes('100') && <DownloadIcon />}
                        {(!data.error && !data.percentage.includes('100')) && <span className="mr-1.5 font-normal">{data.percentage}</span>}
                        {(!data.error && !data.percentage.includes('100')) && <Loader2Icon className="animate-spin" />}
                        {data.error && <XIcon />}
                    </Button>
                </div>
            </div>
        </div>
    )
};

export { Export };