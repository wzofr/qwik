import type React from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui";
import { toast } from "react-hot-toast";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { showModal } from "../modals";

type TemplateOptionsProps = {
    children: React.ReactNode;
    templateId: string;
};

const TemplateOptions = ({ children, templateId }: TemplateOptionsProps) => {

    const { templates, template_selected } = useTemplateEditor();

    const handleSave = async () => {
        if (!templates || templates.length <= 0) return;

        const dataToSave = template_selected;
        if (!dataToSave) return;

        fetch(`/api/i/template/edit/${templateId}`, { method: 'POST', credentials: 'include', body: JSON.stringify(dataToSave), headers: { 'Content-Type': 'application/json' } })
            .then((res) => {
                if (!res.ok) throw Error;
                toast('Template successfully saved');
            })
            .catch((error) => { toast('Error updating the template. Please try again later.'); console.error('Error: ', error) })
    };

    return (
        <DropdownMenu disabled={templateId === ''}>
            <DropdownMenuTrigger nativeButton>
                {children}
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem
                    onClick={() => { showModal('rename-template') }}
                >
                    Rename
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={async () => { await handleSave() }}
                >
                    Save
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={async () => {
                        if (templates && templates.length === 1) {
                            toast('You need at least two templates to delete one')
                            return;
                        }
                        showModal('confirm-template-deletion', { ...template_selected })
                    }}
                    variant="destructive"
                >
                    Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
};

export { TemplateOptions };