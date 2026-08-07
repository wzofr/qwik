import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Input } from "../ui";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";
import type { ProjectType } from "@/types";
import { Project } from "@/services";
import { useUser } from "@/hooks";

const renameProject = NiceModal.create(({ data }: { data: ProjectType }) => {
    const modal = useModal();
    const { updateProject } = useUser();

    const [nameToChange, setNameToChange] = useState(data.project_name);
    const [messageError, setMessageError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    return (
        <Dialog
            open={modal.visible}
            onOpenChange={(open) => {
                if (!open) { modal.hide(); setNameToChange(''); return; }
                setNameToChange(data.project_name);
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Rename Project</DialogTitle>
                </DialogHeader>
                < div className="w-full" >
                    <Input
                        placeholder="Rename..."
                        value={nameToChange}
                        onChange={(e) => {
                            setNameToChange(e.target.value.trimStart());
                            if (e.target.value.trimStart().replaceAll(' ', '') === '') {
                                setMessageError('The template name cannot be empty');
                                return;
                            };

                            setMessageError(null);
                        }}
                        className="rounded-xl text-sm! font-light!"
                        onKeyDown={(e) => {
                            if (e.code === 'Enter') modal.hide();
                        }}
                    />
                    < div className={
                        cn(
                            "text-left px-1.5 mt-1.5 text-muted-foreground text-xs",
                            messageError && 'text-red-500'
                        )}>
                        {messageError ?? 'To apply the changes, you need to save.'}
                    </div>
                </div>
                < DialogFooter >
                    <Button
                        variant={'ghost'}
                        disabled={!!messageError}
                        className={'font-light!'}
                        onClick={() => {
                            if (messageError || !nameToChange) return;

                            setLoading(true);

                            Project.update(data._id, { project_name: nameToChange })
                                .then(() => {
                                    setLoading(false);
                                    toast('Renamed successfully');
                                    modal.hide();
                                    updateProject(data._id, {
                                        project_name: nameToChange
                                    });
                                })
                                .finally(() => { setLoading(false); })
                        }}
                        loader={loading}
                    >
                        Save changes
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
});
export { renameProject };