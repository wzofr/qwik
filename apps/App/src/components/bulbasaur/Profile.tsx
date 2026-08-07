import { useUser } from "@/hooks";
import { Sector, SectorField, SectorItem, SectorLabel, SectorTitle } from "./ui";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui";
import { ChevronDownIcon } from "lucide-react";


const Profile = () => {
    const { user } = useUser();

    return (
        <Sector>
            <SectorTitle>
                Profile
            </SectorTitle>

            <SectorField>
                <SectorLabel>
                    Avatar
                </SectorLabel>
                <SectorItem className="underline decoration-dotted underline-offset-3 decoration-muted-foreground/50 hover:decoration-white cursor-pointer">
                    <div className="w-8 h-8 rounded-full border overflow-hidden">
                        <img
                            src={user?.picture}
                            alt=""
                            style={{ width: '100%', height: '100%' }}
                        />
                    </div>
                </SectorItem>
            </SectorField>

            <SectorField>
                <SectorLabel>
                    Username
                </SectorLabel>
                <SectorItem className="underline decoration-dotted underline-offset-3 decoration-muted-foreground/50 hover:decoration-white cursor-auto">
                    john
                </SectorItem>
            </SectorField>

            <SectorField>
                <SectorLabel>
                    Email
                </SectorLabel>
                <SectorItem disabled>
                    {user?.email ?? '@'}
                </SectorItem>
            </SectorField>

            <SectorField>
                <SectorLabel>
                    Language
                </SectorLabel>
                <SectorItem>
                    <Tooltip>
                        <TooltipTrigger>
                            <div className="flex items-center cursor-not-allowed justify-center p-1.5 select-none rounded-lg group-hover/sector-item:bg-muted-foreground/20 bg-muted [&_svg]:size-4">
                                en-EN
                                <ChevronDownIcon />
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            Not available in current version
                        </TooltipContent>
                    </Tooltip>
                </SectorItem>
            </SectorField>
        </Sector>
    );
}

export { Profile };