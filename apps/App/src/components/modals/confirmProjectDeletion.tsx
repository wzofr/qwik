import { useState } from "react";
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "../ui";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import type { ProjectType } from "@/types";
import { toast } from "react-hot-toast";
import { useUser } from "@/hooks";

const ConfirmProjectDeletion = NiceModal.create(({ data: { _id } }: { data: ProjectType }) => {

    const [loading, setLoading] = useState(false);

    const { deleteProject } = useUser();

    const modal = useModal();

    const handleDelete = async () => {
        setLoading(true);

        fetch(`/api/i/projects/delete/${_id}`, { method: 'POST', credentials: 'include' })
            .then((res) => {
                if (!res.ok) throw Error;

                deleteProject(_id);

                toast('Project successfully deleted');
            })
            .catch((error) => { toast('Error deleting the project. Please try again later.'); console.error('Error: ', error) })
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
                    Delete this project?
                </DialogTitle>
                <DialogDescription>
                    This action cannot be undone.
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

export { ConfirmProjectDeletion };