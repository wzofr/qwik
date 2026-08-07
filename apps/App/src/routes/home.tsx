import { Card } from "@/components/cards";
import { If } from "@/components/ui";
import { useDocumentTitle, useUser } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { Loader2Icon, PlusIcon } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
    const user = useUser((c) => c);

    const { isPending, data } = useQuery({
        queryKey: ['projects'],
        queryFn: () =>
            fetch('/api/projects', { credentials: 'include' }).then((res) =>
                res.json(),
            ),
        retry: false,
        refetchOnWindowFocus: false,
    });

    useEffect(() => {
        if (data && !isPending) {
            user.set('projects', data.projects);
        }
    }, [data, isPending]);
    
    useDocumentTitle('Qwik | Videos');

    return (
        <section className="mt-3.5 h-full w-full">
            <div className="flex items-center justify-between w-full">
                <div className="w-fit">
                    <h3 className="text-lg font-medium text-nowrap">Your Videos</h3>
                </div>
            </div>
            <div className="w-full relative mt-3.5 mb-8 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-5 gap-3 md:gap-6">
                {(!user.projects || isPending) &&
                    <div className="col-span-full mt-8 h-full flex items-center justify-center">
                        <Loader2Icon className="animate-spin" />
                    </div>
                }
                {user.projects &&
                    <>
                        <If condition={user.projects.length > 0}>
                            <div
                                className="bg-muted-foreground/20 p-2 relative rounded-2xl cursor-pointer flex items-center justify-center [&_svg]:text-muted-foreground hover:opacity-87 ease-in transition-all"
                            >
                                <Link to={'/v2'} className="absolute inset-0" />
                                <PlusIcon />
                            </div>
                            {user.projects && user.projects.map((i, n) =>
                                <Card.Project
                                    data={i}
                                    key={n}
                                />
                            )}
                        </If>

                        <If condition={user.projects.length <= 0}>
                            <div className="col-span-full mt-9">
                                <div className="flex-col flex items-center justify-center">
                                    <span className="text-muted-foreground text-xs">There is no project yet</span>
                                    <Link
                                        to={'/compose/start'}
                                        className="text-xs mt-1.5 underline decoration-dotted underline-offset-3 decoration-muted-foreground/50 hover:decoration-white"
                                    >
                                        Start a project
                                    </Link>
                                </div>
                            </div>
                        </If>
                    </>
                }
            </div>

        </section>
    )
};

export { Home };