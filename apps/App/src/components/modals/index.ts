import NiceModal from "@ebay/nice-modal-react";
import { SeeProject } from "./seeProject";
import { renameTemplate } from "./renameTemplate";
import { UserSetting } from "./userSettings";
import { renameProject } from "./renameProject";
import { ConfirmProjectDeletion } from "./confirmProjectDeletion";
import { ConfirmTemplateDeletion } from "./confirmTemplateDeletion";

const modals = [
    {
        id: 'see-project',
        component: SeeProject
    },
    {
        id: 'rename-template',
        component: renameTemplate
    },
    {
        id: 'rename-project',
        component: renameProject
    },
    {
        id: 'confirm-project-deletion',
        component: ConfirmProjectDeletion
    },
    {
        id: 'user-settings',
        component: UserSetting
    },
    {
        id: 'confirm-template-deletion',
        component: ConfirmTemplateDeletion
    }
] as const;

const showModal = (
    id: typeof modals[number]["id"],
    args?: Record<string, unknown>
) => {
    NiceModal.show(id, args);
};

modals.map((i) => {
    NiceModal.register(i.id, i.component);
});

export { showModal };