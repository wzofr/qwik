import { Charizard } from "@/components/charizard";
import { Player } from "@/components/remotion";
import { Panel, PanelContent, Topbar, TopbarChevron, TopbarItem } from "@/components/ui";
import { captions, styles, VIDEO_SAMPLE } from "@/constants/_test";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import { cn } from "@/lib/utils";
import type { Template } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

const TemplateEditor = () => {

    const { isPending, error, data } = useQuery({
        queryKey: ['templates'],
        queryFn: () => fetch('/api/templates', { credentials: 'include' }).then((res) => res.json()),
        refetchOnWindowFocus: false,
        retry: false
    });

    const { isMobile, isLoading: isPendingMobile } = useIsMobile();

    const {
        template_selected,
        setTemplate
    } = useTemplateEditor();

    useEffect(() => {
        // Each time we obtain the data value, we restore
        if (data && !isPending) {
            const _data = data.templates as Template[];

            setTemplate({
                templates: data.templates as Template[],
                template_id: _data.length > 0 ? _data[0]._id : '',
                template_selected: _data.length > 0 ? _data[0] : styles,
            });
        }
    }, [data])

    useEffect(() => {

        const blockWheel = (e: WheelEvent) => e.ctrlKey && e.preventDefault();
        const blockKeys = (e: KeyboardEvent) => e.ctrlKey && (e.key === '+' || e.key === '-' || e.key === '=') && e.preventDefault();

        window.addEventListener('wheel', blockWheel, { passive: false });
        window.addEventListener('keydown', blockKeys);

        return () => {
            window.removeEventListener('wheel', blockWheel);
            window.removeEventListener('keydown', blockKeys);
        };

    }, []);

    if (isPending || isPendingMobile) return <>cargando...</>;
    if (error) return <>{error}</>;

    return (
        <section className={cn(
            "h-full w-full pb-12.5 fixed inset-0",
            isMobile && 'pb-0'
        )}>
            <Topbar className={cn(
                'pt-3.5',
                isMobile && 'mb-1.5'
            )}>
                <TopbarChevron redirectTo="/templates" />
                <TopbarItem
                >
                    Template Editor
                </TopbarItem>
            </Topbar>

            <div className={cn(
                "col-span-full h-full flex items-start justify-center",
                !isMobile && 'pb-5.5'
            )}>
                <div className={cn(
                    'w-full h-full flex items-start justify-center',
                    isMobile && 'flex flex-col h-full w-full gap-4'
                )}>
                    <div className={cn(
                        'w-full h-full relative flex items-center justify-center',
                        isMobile && 'flex-initial h-auto mt-4.5 max-h-[45vh]'
                    )}>
                        <div className="relative w-fit rounded-2xl overflow-hidden ring-8 hover:ring-10 ease-in transition-all ring-muted">
                            <Player
                                durationInSeconds={33}
                                data={{
                                    captions: captions,
                                    style: template_selected,
                                    video_src: VIDEO_SAMPLE
                                }}
                            />
                        </div>
                    </div>
                    <div className={cn(
                        'pb-10 h-full pr-10',
                        isMobile && 'p-0 mt-3.5 w-full flex-1 min-h-0 overflow-y-auto'
                    )}
                    >
                        <Panel
                            mobile={isMobile}
                        >
                            <Charizard.Topbar />
                            <PanelContent>
                                <Charizard.Typography />
                                <Charizard.Highlight />
                                <Charizard.Palette />
                            </PanelContent>
                        </Panel>
                    </div>
                </div>
            </div>
        </section>
    );
};

export { TemplateEditor };