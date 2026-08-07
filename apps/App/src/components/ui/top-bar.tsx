import { cn } from "@/lib/utils";
import { Button } from "./button";
import { ChevronLeftIcon } from "lucide-react";
import { Link } from "react-router-dom";

type divProps = React.ComponentPropsWithoutRef<'div'>;

interface TopbarProps extends divProps {
    children: React.ReactNode;
}
const Topbar = ({ children, className, ...props }: TopbarProps) => {
    return (
        <header className="w-full select-none -mt-0.5">
            <div
                className={cn(
                    'w-full pb-1 px-1 pt-0 mb-2.5 flex items-center justify-start',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        </header>
    );
};

const TopbarChevron = ({ redirectTo = '/' }: { redirectTo?: string }) => {
    return (
        <Button
            variant={'ghost'}
            size={'icon-sm'}
            onClick={() => {
                const el = document.querySelector(`a[href="${redirectTo}"]`) as HTMLAnchorElement;
                if (el) el.click()
            }}
            className={'mr-2'}
        >
            <ChevronLeftIcon />
            <Link to={redirectTo}></Link>
        </Button>
    )
};

const TopbarItem = ({
    children,
    position,
    width,
    className,
    ...props
}: {
    children: React.ReactNode,
    position?: 'center' | 'start' | 'end',
    width?: string
} & divProps
) => {

    return (
        <div
            className={cn(
                `flex justify-center items-center`,
                'text-sm font-light',
                position ? `justify-${position}` : '',
                className
            )}
            style={{
                width
            }}
            {...props}
        >
            {children}
        </div>
    );
};
export {
    Topbar,
    TopbarItem,
    TopbarChevron
};