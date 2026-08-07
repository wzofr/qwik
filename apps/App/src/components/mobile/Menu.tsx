import {  MenuIcon, SettingsIcon } from "lucide-react";
import { Button, Sheet, SheetContent, SheetFooter, SheetHeader, SheetTrigger } from "../ui";
import Logo from "../../assets/logo.svg?react";
import { CONSTANTS } from "@/constants";
import { Dropdown } from "../dropdowns";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

interface MenuMobileProps {
    currentPath: string;
    user: {
        displayName: string;
        picture: string;
        email: string;
    };
};

const MenuMobile = ({ currentPath, user }: MenuMobileProps) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <>
            <Sheet
                onOpenChange={setOpen}
                open={open}
            >
                <SheetTrigger>
                    <Button
                        variant={'ghost'}
                        className="w-8 h-8 p-0 rounded-full ring-none border-none outline-none overflow-hidden"
                        size={'icon-lg'}
                    >
                        <MenuIcon />
                    </Button>
                </SheetTrigger>
                <SheetContent
                    side="left"
                    className={'pr-0'}
                >
                    <SheetHeader>
                        <div className="w_fit_h_fit flex items-center justify-center">
                            <div className="[&_svg]:size-13 relative">
                                <Logo />
                                <Link to={'/'} className="inset-0 absolute cursor-pointer"/>
                            </div>
                        </div>
                    </SheetHeader>

                    <div className="h-full">
                        <ul className="w-full [&_li]:w-full">
                            {CONSTANTS.SIDEBAR_ITEM.map((i, n) => (
                                <li
                                    key={n}
                                >
                                    <Button
                                        variant={'ghost'}
                                        className={'w-full border-none rounded-none justify-start font-light p-5'}
                                        aria-selected={i.pathname.includes(currentPath)}
                                        onClick={() => {
                                            navigate(i.pathname[0]);
                                            setOpen(false);
                                        }}
                                    >
                                        {i.name}
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <SheetFooter className="px-2.5">
                        <Dropdown.User>
                            <div className="flex items-center justify-center w-full bg-muted p-3 rounded-xl">
                                <div className="flex items-center justify-center gap-1.5 mr-auto">
                                    <Button className="w-8 h-8 p-0 hover:ring-3 ring-input/79 border-none outline-none rounded-full border overflow-hidden">
                                        <img
                                            src={user.picture}
                                            alt=""
                                            style={{ width: '100%', height: '100%' }}
                                        />
                                    </Button>
                                    <div>
                                        <span>{user.displayName}</span>
                                    </div>
                                </div>
                                <div className="[&_svg]:size-4 [&_svg]:text-muted-foreground">
                                    <SettingsIcon />
                                </div>
                            </div>
                        </Dropdown.User>
                        <div>
                        </div>
                    </SheetFooter>
                </SheetContent>
            </Sheet>
        </>
    );
};

export { MenuMobile };