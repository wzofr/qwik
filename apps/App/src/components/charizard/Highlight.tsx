import { PanelItem, PanelSector, Switch, TextInput } from "../ui";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";

const Highlight = () => {

    const { template_selected, changeStyle} = useTemplateEditor();

    return (
        <PanelSector panel_id="#highlight">
            <PanelItem name="Highlight" preventItem={false}>
                <div className="flex items-center gap-2 justify-center w-fit shrink-0">
                    <TextInput
                        value={template_selected.highlight.color}
                        disabled={!template_selected.highlight.enabled}
                        onValueChange={({ hex }) => { changeStyle('highlight', { color: hex, enabled: template_selected.highlight.enabled }) }}
                    >
                        <div className="w-5 h-5 rounded-lg" style={{ background: template_selected.highlight.color }}></div>
                    </TextInput>
                    <Switch
                        checked={template_selected.highlight.enabled}
                        onCheckedChange={(checked) => changeStyle('highlight', { ...template_selected.highlight, enabled: checked })}
                    />
                </div>
            </PanelItem>
        </PanelSector>
    )
};

export { Highlight };