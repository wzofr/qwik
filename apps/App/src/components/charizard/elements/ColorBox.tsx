import { Button, If, InputGroup, InputGroupAddon, InputGroupInput, TextInput } from "@/components/ui";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { MinusIcon, PlusIcon } from "lucide-react";

type ColorBoxProps = {
    type: 'shadow' | 'stroke' | 'fill' | 'background'
};

const ColorBox = ({ type }: ColorBoxProps) => {
    const { changeStyle, template_selected } = useTemplateEditor();

    return (
        <div className="w-full flex items-center justify-start text-xs min-h-9">
            <div className="flex flex-col z-10 min-w-20 truncate">
                <span className="text-zinc-300 capitalize">{type}</span>
            </div>
            <div className="w-full flex items-center justify-center gap-0.5">
                <div className="w-full min-h-7">
                    <If condition={'enabled' in template_selected[type] ? (template_selected[type].enabled ? true : false) : true}>
                        <TextInput
                            value={template_selected[type].color}
                            onValueChange={({ hex }) => { changeStyle(type, { ...template_selected[type], color: hex }) }}
                        >
                            <InputGroup className="relative">
                                <InputGroupInput
                                    placeholder="FFFFFF"
                                    className="cursor-pointer text-xs!"
                                    value={template_selected[type].color}
                                />
                                <InputGroupAddon>

                                    <div className="w-5 h-5 rounded-lg" style={{ background: template_selected[type].color }}></div>
                                </InputGroupAddon>
                            </InputGroup>
                        </TextInput>
                    </If>
                </div>
                <Button
                    data-st={'enabled' in template_selected[type] ? (template_selected[type].enabled ? 'enabled' : 'disabled') : 'enabled'}
                    variant={'ghost'}
                    size={'icon-sm'}
                    className={'hover:bg-zinc-700/20! group/brah'}
                    onClick={() => { if ('enabled' in template_selected[type]) changeStyle(type, { ...template_selected[type], enabled: !template_selected[type].enabled }) }}
                    disabled={!('enabled' in template_selected[type])}
                >
                    <PlusIcon className="group-data-[st=enabled]/brah:hidden" />
                    <MinusIcon className="group-data-[st=disabled]/brah:hidden" />
                </Button>
            </div>
        </div>
    )
};

export { ColorBox };