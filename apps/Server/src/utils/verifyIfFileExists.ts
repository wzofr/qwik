const verifyIfFileExists = async (url: string): Promise<boolean> => {
    try {
        if (!url.toLowerCase().endsWith('.mp4')) {
            return false;
        }

        const response = await fetch(url, { method: 'HEAD' });

        if (!response.ok) {
            console.log(`El archivo no existe. Código de estado: ${response.status}`);
            return false;
        }

        const contentType = response.headers.get('content-type');
        if (!contentType || !contentType.includes('video/mp4')) {
            console.log(`El tipo de archivo no es válido: ${contentType}`);
            return false;
        }

        return true;
    } catch (error) {
        console.error('Error al verificar el archivo:', error);
        return false;
    }
};

export { verifyIfFileExists };