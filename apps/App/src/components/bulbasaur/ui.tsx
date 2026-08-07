import { cn } from "@/lib/utils";

type CommonSectorProps = React.ComponentPropsWithoutRef<'div'> & { disabled?: boolean };

const Sector = ({ children, className }: CommonSectorProps) => {

    return (
        <div className="overflow-hidden w-full h-full group/sector px-0 xl:px-3.5 lg:px-3.5 **:text-sm">
            <div className={cn(
                'h-full flex-1 overflow-y-auto scrollbar-none flex flex-col items-start justify-start',
                className
            )}
            >
                {children}
            </div>
        </div>
    );
};

const SectorTitle = ({ children }: CommonSectorProps) => {
    return (
        <div
        className="w-full group-data-[mobile=true]/interface:hidden"
        >
            <div className="px-3 pb-1.5 w-fit mr-auto">
                <span className="text-xl! select-none text-left">{children}</span>
            </div>
        </div>
    )
};

const SectorField = ({ children }: CommonSectorProps) => {
    return (
        <div className="w-full flex group/sector-item items-center justify-center">
            <div className={cn(
                "w-full px-3 py-3.5 flex items-center justify-between",
                'hover:bg-muted rounded-xl'
            )}>
                {children}
            </div>
        </div>
    )
};

const SectorLabel = ({ children }: CommonSectorProps) => {
    return (
        <div className="w-fit">
            <span className="text-center select-none font-light">{children}</span>
        </div>
    )
};

const SectorItem = ({ children, className, disabled }: CommonSectorProps) => {
    return (
        <div className="w-fit group/sector-item">
            <div className={cn(
                'flex items-center justify-center font-light gap-0.5 [&_svg]:size-3.5 [&_svg]:stroke-zinc-300',
                className,
                disabled && 'opacity-60 cursor-auto'
            )}>
                {children}
            </div>
        </div>
    )
};

export {
    Sector,
    SectorTitle,
    SectorField,
    SectorLabel,
    SectorItem
};