import { Card } from "@/components/cards";
import { Button } from "@/components/ui";
import { styles } from "@/constants/_test";
import { useDocumentTitle } from "@/hooks";
import { useTemplateEditor } from "@/hooks/useTemplateEditor";
import type { Template } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { ChevronRightIcon } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Templates = () => {

    const { isPending, data } = useQuery({
        queryKey: ['templates'],
        queryFn: () => fetch('/api/templates', { credentials: 'include' }).then((res) => res.json()),
        refetchOnWindowFocus: false,
        retry: false
    });

    const { setTemplate, templates } = useTemplateEditor();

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
    }, [data]);

    useDocumentTitle('Qwik | Templates')

    return (
        <section className="mt-3.5 h-full w-full">
            <div className="flex items-center justify-between w-full">
                <div className="w-fit">
                    <h3 className="text-lg font-medium text-nowrap">Templates</h3>
                </div>
                <div>
                    <Button
                        variant={'link'}
                        size={'sm'}
                        className={'relative font-normal'}
                    >
                        Customize
                        <ChevronRightIcon />
                        <Link to={'/templates/editor'} className="absolute inset-0 cursor-pointer" />
                    </Button>
                </div>
            </div>
            <div className="w-full relative mt-3.5 mb-8 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 gap-3 md:gap-1.5">
                {(templates && templates.length <= 0) &&
                    <div className="flex items-end justify-center col-span-full">
                        <span className="text-muted-foreground text-xs">There are no templates yet</span>
                    </div>
                }

                {templates?.map((i, n) => (
                    <Card.TemplateVisualizer
                        {...i}
                        key={n}
                    />
                ))}

                {/*  */}
            </div>

        </section >
    )
};

export { Templates };