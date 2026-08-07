import type { PreferencesType } from "@/components/bulbasaur/Preferences";
import { toast } from "react-hot-toast";

const updatePreferences = async (preferences: PreferencesType) => {
    try {
        const body = JSON.stringify(preferences);

        const result = await fetch('/api/me/preferences', {
            body,
            method: 'POST',
            credentials: 'include',
            headers: {
                "Content-Type": "application/json",
            }
        });

        if (!result.ok) throw Error;

        const response = await result.json();

        toast('Successfully saved');
        return response;
    } catch (err) {
        toast('Error saving preferences. Please try again later.')
        throw err;
    }
};

export { updatePreferences };