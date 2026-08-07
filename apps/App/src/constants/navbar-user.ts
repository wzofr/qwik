import { SettingsIcon, UserIcon } from "lucide-react";

const NAVBAR_USER = [
    {
        id: 'profile',
        label: 'Profile',
        icon: UserIcon
    },
    {
        id: 'preferences',
        label: 'Preferences',
        icon: SettingsIcon
    }
] as const;

type NAVBAR_KEYS = typeof NAVBAR_USER[number]['id'];

export { NAVBAR_USER, type NAVBAR_KEYS };