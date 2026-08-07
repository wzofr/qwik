import { useState } from "react";
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../ui";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import type { Template } from "@/types";
import { toast } from "react-hot-toast";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { data } from "react-router-dom";

const ConfirmTemplateDeletion = NiceModal.create(({ ...data }: Template) => {

    const [loading, setLoading] = useState(false);

    const { setTemplate, templates } = useTemplateEditor();

    const modal = useModal();

    const handleDelete = async () => {
        setLoading(true);
        
        fetch(`/api/i/template/delete/${data._id}`, { method: 'POST', credentials: 'include' })
            .then((res) => {
                if (!res.ok) throw Error;

                const templatesWithoutCurrent = templates?.filter((i) => i._id !== data._id);
                const previousTemplate = (templatesWithoutCurrent && templatesWithoutCurrent.length > 0) ? templatesWithoutCurrent[0] : undefined;

                setTemplate({
                    templates: templatesWithoutCurrent,
                    template_selected: previousTemplate,
                    template_id: previousTemplate ? previousTemplate._id : ''
                });
                toast('Template successfully deleted');
            })
            .catch((error) => { toast('Error deleting the template. Please try again later.'); console.error('Error: ', error) })
            .finally(() => { setLoading(false); modal.hide(); });
    };

    return (
        <Dialog
            onOpenChange={() => {
                if (loading) return;
                modal.hide();
            }}
            open={modal.visible}
        >
            <DialogContent>
                <DialogTitle>
                    Delete this template?
                </DialogTitle>
                <DialogDescription>
                    Projects using it will automatically switch to a default template. This action cannot be undone.
                </DialogDescription>

                <DialogFooter>
                    <Button
                        variant={'ghost'}
                        size={'sm'}
                        onClick={modal.hide}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant={'destructive'}
                        size={'sm'}
                        loader={loading}
                        onClick={handleDelete}
                    >
                        Confirm
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
});

export { ConfirmTemplateDeletion };