import { cn } from "@/lib/utils";
import { service } from "@/services";
import { CheckIcon, Loader2Icon, UploadCloudIcon } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { If } from "../ui";

const UploadVideo = (
    {
        onUpload
    }
        :
        {
            onUpload: (path: string) => void;
        }
) => {
    const [loading, setLoading] = useState(false);
    const [uploaded, setUploaded] = useState(false);

    const inputFile = useRef<HTMLInputElement | null>(null);

    return (
        <>
            <div
                onClick={() => {
                    if (!inputFile.current || loading || uploaded) return;
                    inputFile.current.files = null; // empty
                    inputFile.current.click();
                }}
                className="section group"
                aria-disabled={loading}
            >
                <div className="w-full flex items-center justify-between">
                    <div className="label"><label>Upload Video</label></div>

                    <If condition={uploaded}>
                        <div className="">
                            <CheckIcon className="size-4 text-green-500" />
                        </div>
                    </If>
                </div>
                <If
                    condition={!uploaded}
                >
                    <div className={cn(
                        'w-full flex flex-col items-center justify-center gap-1.5 bg-muted p-3.5 rounded-xl',
                        'cursor-pointer hover:bg-input/80',
                        'group-aria-disabled:cursor-auto group-aria-disabled:select-none group-aria-disabled:opacity-75 group-aria-disabled:pointer-events-none group-aria-disabled:relative group-aria-disabled:overflow-hidden group-aria-disabled:skeleton'
                    )}>
                        <If condition={!loading}>
                            <UploadCloudIcon />
                            <div className="w-fit h-fit flex flex-col items-center justify-center">
                                <div>
                                    <span className="text-sm">Choose a file</span>
                                </div>
                                <div>
                                    <span className="font-light text-xs text-muted-foreground">MP4, WMV, MKV and MOV, up to 50MB</span>
                                </div>
                            </div>
                        </If>
                        <If condition={loading}>
                            <div className="[&_svg]:size-4 [&_svg]:animate-spin py-3.3">
                                <Loader2Icon />
                            </div>
                        </If>
                    </div>
                </If>
                <input
                    type="file"
                    ref={inputFile}
                    accept="video/mp4"
                    hidden
                    onChange={({ target }) => {
                        if (!target.files || target.files.length <= 0) return;
                        setLoading(true);
                        const file = target.files[0];
                        service.prepareMultiPartUpload(file)
                            .then((path) => { toast('Uploaded successfully'); setUploaded(true); onUpload(path); })
                            .catch(() => { toast('Error. Please try again.'); })
                            .finally(() => { setLoading(false); })
                    }}
                />
            </div>
        </>
    );
};

export { UploadVideo };