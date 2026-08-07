import { PanelConditionalItem, PanelItem, PanelSector } from "../ui";
import { ColorBox } from "./elements/ColorBox";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";

const Palette = () => {
    const { template_selected } = useTemplateEditor();

    return (
        <PanelSector panel_id="colors">
            <PanelItem name="Colors" hiddeInExpanded preventItem={false}>
                <div className="flex items-center justify-center gap-0.5">
                    <div className="w-6 h-6 rounded-sm" style={{ background: template_selected.fill.color }}></div>
                    {template_selected.background.color !== '' && <div className="w-6 h-6 rounded-sm -ml-2" style={{ background: template_selected.background.color }}></div>}
                    {template_selected.shadow.color !== '' && <div className="w-6 h-6 rounded-sm -ml-2" style={{ background: template_selected.shadow.color }}></div>}
                </div>
            </PanelItem>
            <PanelConditionalItem>
                <div className="w-full grid grid-cols-1 gap-1 h-fit">
                    <ColorBox type="fill" />
                    <ColorBox type="stroke" />
                    <ColorBox type="background" />
                    <ColorBox type="shadow" />
                </div>
            </PanelConditionalItem>
        </PanelSector>
    )
};

export { Palette };