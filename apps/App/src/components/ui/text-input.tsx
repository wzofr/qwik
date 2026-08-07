import { cn } from "@/lib/utils";
import React from "react";
import { useRef } from "react";

interface TextInputProps {
    children: React.ReactNode;
    className?: string;
    disabled?: boolean;
    value: string;
    onValueChange: (color: { hex: string, rgb: number[] }) => void;
};

const TextInput = (
    {
        children,
        value,
        onValueChange,
        className = '',
        disabled = false,
    }: TextInputProps
) => {

    const reference = useRef<HTMLInputElement | null>(null);

    return (
        <>
            <input
                type="color"
                className={cn(
                    'sr-only',
                    className
                )}
                onChange={({ target: { value } }) => {
                    onValueChange({
                        hex: value,
                        rgb: [
                            parseInt(value.substring(1, 3), 16),
                            parseInt(value.substring(3, 5), 16),
                            parseInt(value.substring(5, 7), 16)
                        ]
                    });
                }}
                value={value}
                ref={reference}
            />
            {
                React.cloneElement(children as React.ReactElement<any>, {
                    onClick: () => {
                        if (reference.current && !disabled) reference.current.click();
                    },
                    className: cn(
                        (children as React.ReactElement<{ className?: string }>).props?.className,
                        '[&_*]:cursor-pointer',
                        disabled && 'opacity-50'
                    )
                })
            }
        </>
    );
};

export { TextInput };