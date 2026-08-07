const durationCache: Record<string, number> = {};
const pendingRequests: Record<string, Promise<number>> = {};

const getVideoDuration = async (urlPath: string): Promise<number> => {
    if (urlPath in durationCache) {
        return durationCache[urlPath];
    }

    if (urlPath in pendingRequests) {
        return pendingRequests[urlPath];
    }

    const promise = new Promise<number>((resolve, reject) => {
        const video = document.createElement('video');
        video.src = urlPath;
        video.preload = 'metadata';
        video.muted = true

        const cleanUp = () => {
            video.remove();
            delete pendingRequests[urlPath];
        };

        video.addEventListener('loadedmetadata', () => {
            const duration = video.duration;
            durationCache[urlPath] = duration;
            cleanUp();
            resolve(duration);
        });

        video.addEventListener('error', () => {
            cleanUp();
            reject(new Error(`Error al cargar el video: ${urlPath}`));
        });
    });

    pendingRequests[urlPath] = promise;

    return Number((await promise).toFixed());
};

export { getVideoDuration };