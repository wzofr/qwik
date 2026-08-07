import { authController } from "./authController";
import { projectController } from "./projectController";
import { templateController } from "./templateController";
import { storageController } from "./storageController";
import { userController } from "./userController";
import { renderingController } from "./renderingController";

const Controller = {
    Project: projectController,
    Template: templateController,
    Auth: authController,
    Storage: storageController,
    User: userController,
    Render: renderingController
};

export { Controller };