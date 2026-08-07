import { Sector, SectorField, SectorItem, SectorLabel, SectorTitle } from "./ui";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, Tooltip, TooltipContent, TooltipTrigger } from "../ui";
import { CheckIcon, ChevronDownIcon, Loader2Icon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import type { Template } from "@/types";
import { toast } from "react-hot-toast";
import { service } from "@/services";
import { useThemeContext } from "@/hooks";

export type PreferencesType = {
    template_id: string;
    caption_lang_code: 'es' | 'en';
};

const Preferences = () => {

    const [selectedTemplate, setSelectedTemplate] = useState<Template | undefined>(undefined);
    const [preferences, setPreferences] = useState<PreferencesType | null>(null);

    const { theme, setTheme } = useThemeContext();

    const templatesQuery = useQuery({
        queryKey: ['templates'],
        queryFn: () => fetch('/api/templates', { credentials: 'include' }).then((res) => res.json()),
        refetchOnWindowFocus: false,
        retry: false
    });

    const preferencesQuery = useQuery({
        queryKey: ['preferences'],
        queryFn: () => fetch('/api/me/preferences', { credentials: 'include' }).then((res) => res.json()),
        refetchOnWindowFocus: false,
        retry: false,
    });

    useEffect(() => {
        if (preferencesQuery.data && templatesQuery.data) {
            const templatesQueryData = templatesQuery.data?.templates as Template[];

            const preferencesQueryData = preferencesQuery.data.preferences as PreferencesType;

            const templateName = templatesQueryData.filter((i) => i._id === preferencesQueryData.template_id);

            if (templateName.length <= 0 || !templateName[0].template_name) {
                toast('Error Unexpected: Template length is NULL');
                return;
            };

            setPreferences(preferencesQueryData);

            setSelectedTemplate(templateName[0]);
        }
    }, [preferencesQuery.data, templatesQuery.data])

    if (preferencesQuery.error || templatesQuery.error || !templatesQuery.data || !("templates" in templatesQuery.data)) return (<><div className="mx-auto w-fit mt-5">Unexpected Error</div></>);

    if (templatesQuery.isPending || preferencesQuery.isPending || !preferences || !selectedTemplate) return (<><div className="w-fit mx-auto mt-5"><Loader2Icon className="animate-spin" color="var(--color-muted-foreground)" /></div></>)

    const templates = templatesQuery.data.templates as Template[];

    return (
        <Sector>
            <SectorTitle>
                Preferences
            </SectorTitle>

            <SectorField>
                <SectorLabel>
                    Appearence
                </SectorLabel>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <SectorItem>
                            <Tooltip>
                                <TooltipTrigger>
                                    <div className="flex items-center cursor-pointer justify-center gap-1.5 p-1.5 px-2 select-none rounded-lg [&_svg]:size-4 capitalize">
                                        {theme}
                                        <ChevronDownIcon />
                                    </div>
                                </TooltipTrigger>
                            </Tooltip>
                        </SectorItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        <DropdownMenuItem
                            aria-selected={false}
                            className={'group inline-flex w-full items-center justify-between aria-selected:bg-muted-foreground/20'}
                            onClick={() => { setTheme('system') }}
                        >
                            System
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            aria-selected={false}
                            className={'group inline-flex w-full items-center justify-between aria-selected:bg-muted-foreground/20'}
                            onClick={() => { setTheme('light') }}
                        >
                            Light
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SectorField>
            <SectorField>
                <SectorLabel>
                    Template
                </SectorLabel>
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <SectorItem>
                            <Tooltip>
                                <TooltipTrigger>
                                    <div className="flex items-center cursor-pointer justify-center gap-1.5 p-1.5 px-2 select-none rounded-lg [&_svg]:size-4">
                                        {selectedTemplate.template_name}
                                        <ChevronDownIcon />
                                    </div>
                                </TooltipTrigger>
                            </Tooltip>
                        </SectorItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {templates.map((i, n) => (
                            <DropdownMenuItem
                                key={n}
                                onClick={async () => {
                                    if (selectedTemplate._id === i._id) return;
                                    service.updatePreferences({
                                        caption_lang_code: preferences.caption_lang_code,
                                        template_id: i._id ?? ''
                                    })
                                        .then(() => {
                                            setSelectedTemplate(i);
                                        });
                                }}
                                aria-selected={selectedTemplate._id === i._id}
                                className={'group inline-flex w-full items-center justify-between aria-selected:bg-muted-foreground/20'}
                            >
                                {i.template_name}
                                <CheckIcon className="group-aria-selected:visible invisible" />
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </SectorField>
            <SectorField>
                <SectorLabel>
                    Language
                </SectorLabel>
                <SectorItem>
                    <Tooltip>
                        <TooltipTrigger>
                            <div className="flex items-center cursor-not-allowed justify-center p-1.5 px-2 select-none rounded-lg group-hover/sector-item:bg-muted-foreground/20 bg-muted [&_svg]:size-4">
                                en-EN
                                <ChevronDownIcon />
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            Not available in current version
                        </TooltipContent>
                    </Tooltip>
                </SectorItem>
            </SectorField>
            <div className="text-xs! text-left px-3 mt-2.5 text-muted-foreground">
                The established parameters apply to new creations
            </div>
        </Sector >
    );
}

export { Preferences };