import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui";
import { useQuery } from "@tanstack/react-query";
import type { Template } from "@/types";
import { useState } from "react";

const SelectorTemplate = ({ value, onChangeValue }: { value: string, onChangeValue: (template_id: string) => void }) => {
    const [templateName, setTemplateName] = useState(value);

    const { isPending, data } = useQuery({
        queryKey: ['templates'],
        queryFn: () => fetch('/api/templates', { credentials: 'include' }).then((res) => res.json()),
        refetchOnWindowFocus: false,
        retry: false
    });

    if (isPending) return;

    const templates = data.templates as Template[];

    return (
        <>
            <div className="section">
                <div className="label"><label>Select Template <span className="text-red-500">*</span></label></div>

                <Select
                    value={templateName}
                >
                    <SelectTrigger
                        className={cn(
                            'w-full flex items-center justify-between',
                            'bg-muted hover:bg-input/80 cursor-pointer p-3 text-sm rounded-lg'
                        )}
                    >
                        <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent
                    >
                        <SelectGroup>
                            {templates.map((i, n) => (
                                <SelectItem
                                    key={n}
                                    checkIcon={false}
                                    className={'text-sm font-light'}
                                    onClick={() => { onChangeValue(i._id ?? ''); setTemplateName(i.template_name ?? ''); }}
                                >
                                    {i.template_name}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>


        </>
    );
};

export { SelectorTemplate };