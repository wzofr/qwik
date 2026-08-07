import { Dropdown } from "@/components/dropdowns";
import { Button, If } from "@/components/ui";
import { CONSTANTS } from "@/constants";
import { useUser } from "@/hooks";
import React from "react";
import { Link, matchPath, useLocation, useNavigate } from "react-router-dom";
import Logo from "../../../assets/logo.svg?react";
import { useIsMobile } from "@/hooks/useIsMobile";
import { MenuMobile } from "@/components/mobile";

const Sidebar = () => {
    const { pathname } = useLocation();
    const { user } = useUser();
    const navigate = useNavigate();
    const { isMobile } = useIsMobile();

    if (!user) return;

    // Disable the sidebar for routes that do not need it.
    if (CONSTANTS.ROUTES_WITHOUT_SIDEBAR.some((routePath) => matchPath({ path: routePath, end: true }, pathname))) return;

    return (
        <nav className="w-full">
            <div className="w-full flex items-center justify-between">
                <div className="w_fit_h_fit">
                    <div className="[&_svg]:size-10 relative">
                        <Logo />
                        <Link to={'/'} className="inset-0 absolute cursor-pointer" />
                    </div>
                </div>

                <div className="flex items-center justify-center">
                    {!isMobile && CONSTANTS.SIDEBAR_ITEM.map((i, n) => (
                        <React.Fragment
                            key={n}
                        >
                            <Button
                                variant={'ghost'}
                                className={'rounded-lg border-none outline-none'}
                                aria-selected={i.pathname.includes(pathname)}
                                onClick={() => {
                                    navigate(i.pathname[0])
                                }}
                            >
                                {i.name}
                            </Button>
                            {CONSTANTS.SIDEBAR_ITEM.length - 1 !== n &&
                                <div className="w-1 h-1 bg-input dark:bg-muted rounded-full mx-2" />
                            }
                        </React.Fragment>
                    ))}
                </div>

                <div className="w-fit h-fit">
                    <If condition={!isMobile}>
                        <Dropdown.User>
                            <Button className="w-8 h-8 p-0 hover:ring-3 ring-input/79 border-none outline-none rounded-full border overflow-hidden">
                                <img
                                    src={user.picture}
                                    alt=""
                                    style={{ width: '100%', height: '100%' }}
                                />
                            </Button>
                        </Dropdown.User>
                    </If>
                    <If condition={isMobile}>
                        <MenuMobile
                            currentPath={pathname}
                            user={user}
                        />
                    </If>
                </div>
            </div>
        </nav>
    );
};
export { Sidebar };