import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "../ui";
import { useState } from "react";

const LANGAUGES_ALLOWED = [
    {
        label: 'Spanish',
        code: 'es'
    },
    {
        label: 'English',
        code: 'en'
    }
]

const ChooseLanguage = ({ value, onChangeValue }: { value: string, onChangeValue: (template_id: string) => void }) => {
    const [labelCode, setLabelCode] = useState(value);

    return (
        <>
            <div className="section">
                <div className="label"><label>Language <span className="text-red-500">*</span></label></div>

                <Select
                    value={labelCode}
                >
                    <SelectTrigger
                        className={cn(
                            'w-full flex items-center justify-between',
                            'bg-muted hover:bg-input/80 cursor-pointer p-3 text-sm rounded-lg'
                        )}
                    >
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent
                    >
                        <SelectGroup>
                            {LANGAUGES_ALLOWED.map((i, n) => (
                                <SelectItem
                                    key={n}
                                    checkIcon={false}
                                    className={'text-sm font-light'}
                                    onClick={() => { onChangeValue(i.code); setLabelCode(i.label); }}
                                >
                                    {i.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </>
    );
};

export { ChooseLanguage };