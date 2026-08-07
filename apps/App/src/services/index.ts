import { createTemplate } from './create-template';
import { prepareMultiPartUpload } from './prepare-multipart-upload';
import { updatePreferences } from './update-preference';

export { Project } from './projects';

const service = {
    // createProject,
    // exportProject,
    // deleteProject,
    prepareMultiPartUpload,
    createTemplate,
    updatePreferences
};

export { service };