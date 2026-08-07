import type React from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui";
import type { ProjectType } from "@/types";
import { showModal } from "../modals";

const DropdownGallery = ({ children, data }: { children: React.ReactNode, data: ProjectType }) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger nativeButton>
                {children}
            </DropdownMenuTrigger>
            <DropdownMenuContent className={'light scheme-light'}>
                <DropdownMenuItem onClick={() => showModal('rename-project', { data })}>Rename</DropdownMenuItem>
                <DropdownMenuItem onClick={() => showModal('confirm-project-deletion', { data })} variant="destructive">Delete</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
};

export { DropdownGallery };