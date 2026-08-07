import { Router } from "express";
import { Controller } from "../controllers";
import { Middleware } from "../middlewares";
import multer from "multer";

const routes = Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 100 * 1024 * 1024 // 100 MB
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('video/')) {
            cb(null, true);
        } else {
            cb(new Error('Only video file are allowed!'));
        }
    }
});

routes.use(Middleware.AuthMiddleware);

// Project Routes
routes.post('/i/projects/start', Controller.Project.CreateProject);
routes.post('/i/projects/delete/:id', Controller.Project.RemoveProject);
routes.post('/i/projects/edit/:id', Controller.Project.UpdateProject);

// Templates Route
routes.post('/i/template/start', Controller.Template.CreateTemplate);
routes.post('/i/template/delete/:id', Controller.Template.RemoveTemplate);
routes.post('/i/template/edit/:id', Controller.Template.UpdateTemplate);

// Auth Routes
routes.post('/session', Controller.Auth.Session);
routes.get('/logout', Controller.Auth.LogOut);

// Upload Routes
routes.post('/upload/prepareMultiPartUpload', upload.single('video'), Controller.Storage.PrepareMultiPartUpload);

// User Personal Routes
routes.get('/projects', Controller.Project.GetProjectsFromUser);
routes.get('/templates', Controller.Template.GetTemplatesFromUser);
routes.get('/me/preferences', Controller.User.GetUserPreferences);

// Mutate user data
routes.post('/me/preferences', Controller.User.UpdateUserPreferences);
routes.get('/me/exports', Controller.Render.GetExportsFromUser);

// Rendering media
routes.post('/export/:projectId', Controller.Render.ExportVideo);
routes.get('/export/:exportId', Controller.Render.TrackingExport);

export default routes;