import { EllipsisVerticalIcon } from "lucide-react";
import { Dropdown } from "../dropdowns";
import { Button } from "../ui";
import type { ProjectType } from "@/types";
import { timeAgo } from "@/utils";
import { showModal } from "../modals";

const Project = ({ data }: { data: ProjectType }) => {

    const handle = () => {
        showModal('see-project', { data });
        // setIn(data);
    }

    return (
        <>
            <div
                className="select-none group opacity-95 hover:opacity-100"
            >
                <div
                    className="cursor-pointer"
                    onClick={handle}
                >
                    <div className="bg-muted rounded-xl mb-3 relative overflow-hidden aspect-video card-hover flex items-center justify-center">
                        {(!data.metadata.thumbnail_src || data.metadata.thumbnail_src == '') && <span className="text-xs text-muted-foreground select-none">thumbnail not available</span>}
                        {(data.metadata.thumbnail_src && data.metadata.thumbnail_src !== '') &&
                            <>
                                <div className="z-50 absolute inset-0 flex items-center justify-center p-1">
                                    <img
                                        src={data.metadata.thumbnail_src}
                                        className="h-[98%] w-auto object-contain rounded-lg shadow-2xl shrink-0"
                                    />
                                </div>
                                <div className="absolute">
                                    <img
                                        src={data.metadata.thumbnail_src}
                                        className="h-[98%] blur-lg group-hover:blur-xl ease-in transition-all w-auto object-contain rounded-lg shadow-2xl shrink-0"
                                    />
                                </div>
                            </>
                        }
                    </div>
                </div>
                <div className="flex justify-between items-start w-full px-1">
                    <div className="flex-1 min-w-0 pr-2">
                        <div className="text-sm font-medium truncate">{data.project_name}</div>
                        <div className="text-xs text-muted-foreground">Created {timeAgo(data.created_at)}</div>
                    </div>
                    <div className="flex shrink-0">
                        <Dropdown.Gallery
                        data={data}
                        >
                            <Button variant={'ghost'} size={'icon-sm'}>
                                <EllipsisVerticalIcon />
                            </Button>
                        </Dropdown.Gallery>
                    </div>
                </div>
            </div>
        </>
    )
};


export { Project };