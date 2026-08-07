import { Button, Dialog, DialogContent } from "../ui";
import { NAVBAR_USER, type NAVBAR_KEYS } from "@/constants/navbar-user";
import { useState } from "react";
import { Bulbasur } from "../bulbasaur";
import NiceModal, { useModal } from "@ebay/nice-modal-react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";

const UserSetting = NiceModal.create(() => {
    const [tabFocus, setTabFocus] = useState<NAVBAR_KEYS>('profile');
    const modal = useModal();
    const { isMobile } = useIsMobile();

    return (
        <Dialog
            open={modal.visible}
            onOpenChange={() => { modal.hide(); setTabFocus('profile'); }}
        >
            <DialogContent
                className={cn(
                    'group/interface h-[calc(100%-5rem)] max-h-[45em] overflow-hidden flex',
                    !isMobile && 'min-w-4xl', // desktop screen
                )}
                data-mobile="true"
            >
                <div className={cn(
                    "w-full h-full flex items-center justify-center",
                    isMobile && 'flex-col items-start justify-start',
                    !isMobile && 'pr-3'
                )}>
                    <div
                        className={cn(
                            !isMobile && 'flex-2',
                            'h-full mr-3',
                            isMobile && 'w-full h-fit mt-10'
                        )}
                        data-slot="navbar"
                    >
                        <ul className={cn(
                            isMobile && 'flex items-center justify-center'
                        )}>
                            {NAVBAR_USER.map((i) => (
                                <li key={i.id} className="w-full">
                                    <Button
                                        variant={'ghost'}
                                        className={cn(
                                            'w-full justify-start font-light py-5.5! rounded-2xl aria-selected:font-normal aria-selected:bg-muted',
                                            isMobile && 'items-center justify-center'
                                        )}
                                        aria-selected={tabFocus === i.id}
                                        onClick={() => { setTabFocus(i.id) }}
                                    >
                                        <i.icon />
                                        {i.label}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={cn(
                        !isMobile && 'flex-4 border-l border-l-muted',
                        'h-full overflow-hidden',
                        isMobile && 'h-fit w-full mt-1.5'
                    )}>
                        {tabFocus === 'profile' && <Bulbasur.Profile />}
                        {tabFocus === 'preferences' && <Bulbasur.Preferences />}
                    </div>

                </div>
            </DialogContent >
        </Dialog >
    );
});

export { UserSetting };
