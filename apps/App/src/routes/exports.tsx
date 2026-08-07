import { Card } from "@/components/cards";
import { useDocumentTitle, useExport } from "@/hooks";
import type { ExportType } from "@/types/export";
import { Loader2Icon } from "lucide-react";
import { useEffect } from "react";

const Exports = () => {

    // routes.post('/me/exports', Controller.Render.GetExportsFromUser);
    // routes.get('/export/:exportId', Controller.Render.GetExportsFromUser);

    const { exports, set } = useExport();

    useEffect(() => {

        const fetchExports = async () => {
            try {
                const result = await fetch('/api/me/exports', {
                    credentials: 'include'
                });

                if (!result.ok) throw new Error('An error has occurred. Please try again later.');

                const response = (await result.json() as ExportType[]);
                set(response);
            } catch (err) {
                console.error(err);
                // alert('Error occurred !!');
            }
        };

        fetchExports();
    }, []);

    useDocumentTitle('Qwik | History Exports')

    return (
        <section className="mt-3.5 h-full w-full">
            <div className="flex items-center justify-between w-full">
                <div className="w-fit">
                    <h3 className="text-lg font-medium text-nowrap">History Exports</h3>
                </div>
            </div>
            <div className="w-full relative mt-3.5 mb-8 grid grid-cols-1 gap-1 overflow-y-auto max-h-full pb-5 no-scrollbar">
                {!exports &&
                    <div className="col-span-full mt-8 h-full flex items-center justify-center">
                        <Loader2Icon className="animate-spin" />
                    </div>
                }

                {(exports && exports.length <= 0) &&
                    <div className="flex items-end justify-center col-span-full">
                        <span className="text-muted-foreground text-xs">There are no exports yet</span>
                    </div>
                }

                {exports?.map((data, n) => (
                    <Card.Export
                        data={data}
                        key={n}
                    />
                ))}
            </div>

        </section>
    )
};

export { Exports };