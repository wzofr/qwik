import { cn } from "@/lib/utils";
import { ChevronDownIcon, ChevronRightIcon } from "lucide-react";
import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";

type divProps = React.ComponentPropsWithoutRef<'div'>;

type panelsExpanded = { panel_id: string, expanded: boolean };

const PanelContext = createContext<{
    get: (panel_id: string) => boolean,
    change: (panel_id: string, expanded: boolean) => void
} | null>(null);

const Panel = (
    {
        className,
        mobile = false,
        ...props
    }
        :
        &
        divProps & { mobile?: boolean }
) => {
    const [panelsExpanded, setPanelsExpanded] = useState<panelsExpanded[]>([]);

    function changeValuePanel(panel_id: string, expanded: boolean) {
        setPanelsExpanded((old) => ([
            ...old.filter((i) => i.panel_id !== panel_id),
            { panel_id, expanded }
        ]))
    };

    function getValuePanel(panel_id: string): boolean {
        const c = panelsExpanded.filter((i) => i.panel_id === panel_id);
        if (c.length <= 0) return false;
        return c[0].expanded;
    };

    return (
        <PanelContext.Provider
            value={{
                get: getValuePanel,
                change: changeValuePanel,
            }}
        >
            <div
                className={
                    cn(
                        'w-90 flex flex-col h-full bg-muted rounded-3xl overflow-hidden py-3 flex-1 text-sm font-light transition-all duration-200',
                        className,
                        mobile && 'rounded-b-none w-full'
                    )
                }
                {...props}
            />
        </PanelContext.Provider>
    )
};



const PanelContent = (
    {
        children,
        ...props
    }
        :
        divProps
) => {

    return (
        <div className="flex flex-col scrollbar-thumb-muted items-start pb-10 justify-start overflow-x-hidden overflow-y-auto">
            {children}
        </div>
    );
};

const PanelSector = (
    {
        className,
        panel_id,
        ...props
    }: { panel_id?: string } & divProps
) => {
    const usePanel = useContext(PanelContext);

    if (!usePanel) throw new Error('<PanelSector /> must be a child of <Panel />');

    useEffect(() => {
        if (panel_id && !panel_id.includes('#')) {
            usePanel.change(panel_id, false);
        };
    }, [panel_id]);

    return (
        <div
            data-expanded={(panel_id && !panel_id.includes('#')) ? usePanel.get(panel_id) : 'default'}
            className={cn(
                'group flex items-center justify-center flex-col w-full h-fit py-0.5 old_border-zinc-700 px-3 transition-all duration-200',
                (panel_id && !panel_id.includes('#')) && 'hover:bg-zinc-700/10 cursor-pointer',
                className
            )}
            onClick={() => {
                if (!panel_id) return;
                usePanel.change(panel_id, !usePanel.get(panel_id));
            }}
            {...props}
        />
    )
};

const PanelItem = (
    {
        name,
        className,
        preventItem = true,
        hiddeInExpanded = false,
        children
    }
        :
        {
            name: string,
            preventItem?: boolean,
            hiddeInExpanded?: boolean,
        } & divProps
) => {

    return (
        <div className={cn(
            'w-full flex items-center justify-between py-1.5',
            className
        )}>
            <div className="flex items-center justify-center gap-0.5">
                <span className="text-xs font-light select-none">
                    {name}
                </span>
                <div className="group-data-[expanded=default]:hidden opacity-0 group-hover:opacity-100">
                    <ChevronRightIcon size={15} className="group-data-[expanded=true]:hidden" />
                    <ChevronDownIcon size={15} className="group-data-[expanded=false]:hidden" />
                </div>
            </div>

            <div className={cn(
                'w-fit text-sm flex items-center justify-center gap-1.5',
                preventItem ? 'cursor-auto' : 'cursor-pointer',
                hiddeInExpanded && 'group-data-[expanded=true]:hidden'
            )} onClick={(e) => { if (preventItem) e.stopPropagation() }}>
                {children}
            </div>
        </div>
    )
};

const PanelConditionalItem = (
    {
        className,
        ...props
    }
        :
        divProps
) => {

    return (
        <div className={cn(
            'w-full h-fit px-0.5 flex flex-col items-start justify-start cursor-auto pb-2.5',
            'group-data-[expanded=false]:hidden',
            className
        )}
            onClick={(e) => { e.stopPropagation(); }}
            {...props}
        />
    )
}

export {
    Panel,
    PanelContent,
    PanelSector,
    PanelItem,
    PanelConditionalItem,
};
