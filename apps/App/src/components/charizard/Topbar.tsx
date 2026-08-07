import { ChevronDownIcon, EllipsisVerticalIcon, Loader2Icon, PlusIcon } from "lucide-react";
import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, PanelSector } from "../ui";
import { service } from "@/services";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { Dropdown } from "../dropdowns";
import { toast } from "react-hot-toast";

const Topbar = () => {

    const { templates, template_selected, template_id, setTemplate } = useTemplateEditor();

    if (!templates) return;

    return (
        <PanelSector
            className="w-full flex-row items-center justify-between pb-3.5"
            panel_id="#header"
        >
            <DropdownMenu>
                <DropdownMenuTrigger className={'group'}>
                    <div className="text-sm -ml-2 flex items-center justify-center gap-1.5 [&_svg]:size-4 hover:bg-zinc-600/30 px-2 py-1.5 cursor-pointer rounded-lg">
                        {template_selected.template_name ?? 'Template not Selected'}
                        <ChevronDownIcon className="invisible group-hover:visible" />
                    </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className={'w-fit aria-disabled:opacity-90 aria-disabled:pointer-events-auto aria-disabled:cursor-auto!'} aria-disabled={!templates}>
                    <DropdownMenuGroup>
                        <DropdownMenuLabel>Templates</DropdownMenuLabel>
                        {!templates &&
                            <div className="w-full flex items-center justify-center">
                                <Loader2Icon className="animate-spin text-muted-foreground size-4" />
                            </div>
                        }
                        {templates &&
                            templates.map((i, n) => (
                                <DropdownMenuItem
                                    key={n}
                                    className={'text-xs font-normal rounded-lg'}
                                    onClick={() => {
                                        setTemplate({
                                            template_id: i._id,
                                            template_selected: i
                                        })
                                    }}
                                >
                                    {i.template_name}
                                </DropdownMenuItem>
                            ))
                        }

                        <DropdownMenuItem
                            className={'text-xs flex items-center justify-center gap-0.5 cursor-pointer'}
                            onClick={async () => {
                                service.createTemplate()
                                    .then((res) => {
                                        setTemplate({
                                            templates: [...templates, res],
                                            template_id: res._id,
                                            template_selected: res
                                        });
                                        toast('Template successfully created');
                                    })
                                    .catch(() => { toast('Error starting the template. Please try again later.') })
                            }}
                        >
                            Create your first template <PlusIcon />
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>

            <Dropdown.Template.Options
                templateId={template_id ?? ''}
            >
                <Button
                    variant={'ghost'}
                    size={'icon-sm'}
                    className={'hover:bg-zinc-600/30! text-xs spy-3.5! font-light rounded-full'}
                >
                    <EllipsisVerticalIcon />
                </Button>
            </Dropdown.Template.Options>
        </PanelSector>
    )
};

export { Topbar };