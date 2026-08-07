
type Fonts = {
    family: string;
    files: {
        "700": string
    };
};
const getFonts = async (): Promise<Fonts[]> => {
    try {
        if (!import.meta.env.VITE_GOOGLE_FONTS_API_KEY) throw new Error('Credential not available')
        const result = await fetch(`https://www.googleapis.com/webfonts/v1/webfonts?sort=popularity&category=sans-serif&key=${import.meta.env.VITE_GOOGLE_FONTS_API_KEY}`)
        const response = await result.json();
        const fonts = (response.items as Fonts[]).slice(0, 100);
        console.debug('Fonts successfully obtained')
        return fonts;
    } catch (err) {
        console.error(err);
        throw err;
    }
};
export {
    getFonts,
    type Fonts
};