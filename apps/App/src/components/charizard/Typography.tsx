import { Input, PanelConditionalItem, PanelItem, PanelSector, Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui";
import { useEffect, useState } from "react";
import { getFonts, type Fonts } from "@/utils";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";

const Typography = () => {
    const { template_selected, changeStyle } = useTemplateEditor();
    const [fontsAvailable, setFontsAvailable] = useState<Fonts[]>([]);

    useEffect(() => {

        (async () => {
            await getFonts()
                .then(setFontsAvailable);
        })();

    }, []);

    return (
        <PanelSector panel_id="typography">
            <PanelItem name="Typography" hiddeInExpanded preventItem={false}>
                <span className="text-xs text-zinc-300 select-none">
                    {template_selected.font.family} · {template_selected.font_size}
                </span>
            </PanelItem>
            <PanelConditionalItem>
                <div className="w-full grid grid-cols-1 h-fit">
                    <Select value={template_selected.font.family}>
                        <SelectTrigger className={'w-full'} >
                            <SelectValue placeholder="Font" className={'text-xs'} />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                {fontsAvailable.map((font, n) => "800" in font.files && (
                                    <SelectItem
                                        key={n}
                                        value={font.family}
                                        className={'text-sm'}
                                        onClick={() => { changeStyle('font', { family: font.family, file: font.files['700'] }); }}
                                    >
                                        {font.family}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <div className="w-full grid grid-cols-2 items-center justify-center gap-1 h-fit mt-2">
                        <Input value={template_selected.font_size} type="number" onChange={(e) => changeStyle('font_size', Number(e.target.value))} min={1} max={120} className="text-xs!" />
                        <div className="w-full grid grid-cols-2 bg-input/50 select-none px-3 py-1.5 rounded-full items-center justify-center">
                            <div
                                data-selected={template_selected.case === 'uppercase'}
                                onClick={() => { changeStyle('case', 'uppercase') }}
                                className="w-full flex cursor-pointer items-center text-xs justify-center rounded-xl data-[selected=false]:text-zinc-400 data-[selected=false]:hover:text-white data-[selected=true]:bg-input/40 py-1">AA</div>
                            <div
                                data-selected={template_selected.case === 'normal'}
                                onClick={() => { changeStyle('case', 'normal') }}
                                className="w-full flex cursor-pointer items-center text-xs justify-center rounded-xl data-[selected=false]:text-zinc-400 data-[selected=false]:hover:text-white data-[selected=true]:bg-input/40 py-1">Aa</div>
                        </div>
                    </div>
                </div>
            </PanelConditionalItem>
        </PanelSector>
    )
};

export { Typography };