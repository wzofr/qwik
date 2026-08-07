import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, Input } from "../ui";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { toast } from "react-hot-toast";

const renameTemplate = NiceModal.create(() => {
    const modal = useModal();
    const { template_selected, setTemplate } = useTemplateEditor();
    const [nameToChange, setNameToChange] = useState(template_selected.template_name);
    const [messageError, setMessageError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSave = async () => {
        try {
            const result = await fetch(`/api/i/template/edit/${template_selected._id}`, {
                method: 'POST',
                credentials: 'include',
                body: JSON.stringify({ template_name: nameToChange }),
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!result.ok) throw Error;

            await result.json();

            toast('Renamed successfully');

        } catch (err) {

        };
    };
    
    return (
        <Dialog
            open={modal.visible}
            onOpenChange={(open) => {
                if (!open) { modal.hide(); setNameToChange(''); return; }
                setNameToChange(template_selected.template_name ?? '');
            }}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Rename Template </DialogTitle>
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
                            if (messageError || !nameToChange ) return;

                            setLoading(true);

                            handleSave()
                                .then(() => {
                                    setLoading(false);
                                    setTemplate({
                                        template_selected: {
                                            ...template_selected,
                                            template_name: nameToChange.trim()
                                        }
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
export { renameTemplate };