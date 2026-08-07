import { Kadabra } from "@/components/kadabra";
import { Button, If, Topbar, TopbarChevron, TopbarItem } from "@/components/ui";
import { useDocumentTitle } from "@/hooks";
import { useIsMobile } from "@/hooks/useIsMobile";
import { cn } from "@/lib/utils";
import { Project } from "@/services";
import { CircleCheckIcon, Loader2Icon } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

type FormType = { path: string | null; lang_code: string | null; template_id: string | null; };
const Test = () => {
    const { isMobile } = useIsMobile();

    const navigate = useNavigate();

    const [form, setForm] = useState<FormType>({ lang_code: null, path: null, template_id: null });
    const [loading, setLoading] = useState(false);

    const changeForm = <K extends keyof FormType>(key: K, value: FormType[K]) => setForm((old) => ({ ...old, [key]: value }));

    useDocumentTitle('Qwik | Project');
    
    return (
        <section className={cn(
            "h-full w-full pb-12.5 fixed inset-0 flex flex-col items-center justify-start",
            isMobile && 'pb-0'
        )}>
            <Topbar className={cn(
                'pt-3.5',
                isMobile && 'mb-1.5'
            )}>
                <TopbarChevron redirectTo="/" />
                <TopbarItem
                >
                    Create your video
                </TopbarItem>
            </Topbar>

            <div className={cn(
                'w-full h-full flex items-start justify-center',
                'relative animate-made-in'
            )}>
                <If condition={loading}>
                    <div className="w-full flex-col">
                        <div className="relative w-full flex items-center justify-center">
                            <div className={cn(
                                "flex gap-1.5 items-center justify-center [&_svg]:animate-spin [&_svg]:size-4",
                                'bg-input rounded-lg p-2.5',
                                'text-sm',
                                'absolute animate-popup'
                            )}>
                                <Loader2Icon />
                                <div><span>This will take a moment</span></div>
                            </div>
                        </div>
                        <div className="h-full w-full flex items-center justify-center">
                            <div
                                className="w-[320px] h-full flex items-center justify-center aspect-9/16 bg-muted rounded-4xl skeleton"
                            >
                                <Loader2Icon
                                    className="animate-spin opacity-30"
                                />
                            </div>
                        </div>
                    </div>
                </If>
                <If condition={!loading}>
                    <div
                        data-slot="form"
                        className={cn(
                            'w-xl p-3.5 rounded-2xl _border border-input/80',
                            'flex flex-col items-center justify-start gap-2.5',
                            'text-sm',
                            '[&_.label]:mb-1.5',
                            '[&_.section]:w-full [&_.section]:flex [&_.section]:flex-col [&_.section]:items-start [&_.section]:justify-start'
                        )}
                    >
                        <Kadabra.UploadVideo
                            onUpload={(path) => { changeForm('path', path); }}
                        />
                        <Kadabra.SelectorTemplate
                            value={form.template_id ?? ''}
                            onChangeValue={(template_id) => { changeForm('template_id', template_id); }}
                        />
                        <Kadabra.ChooseLanguage
                            value={form.lang_code ?? ''}
                            onChangeValue={(lang_code) => { changeForm('lang_code', lang_code); }}
                        />
                        <div className="my-1.5" />
                        <Button
                            className={'w-full'}
                            disabled={!(form.lang_code && form.path && form.template_id)}
                            loader={loading}
                            onClick={() => {
                                if (!(form.lang_code && form.path && form.template_id)) return;
                                setLoading(true);

                                //@ts-ignore-error The only difference regarding typing is the possibility of NULL
                                Project.create(form)
                                    .then(() => {
                                        toast(<div className="w-full flex items-center justify-center gap-1.5"><CircleCheckIcon fill={'white'} color="#32a852" /> Project created</div>, {
                                            className: 'bg-[#32a852]! text-white! text-sm! rounded-xl!'
                                        });
                                        navigate('/?oven=true')
                                    })
                                    .catch(() => { toast('Error starting project. Please try again later.') })
                                    .finally(() => { setLoading(false); })
                            }}
                        >
                            Generate
                        </Button>

                        <div className="w-full p-2.5 text-xs">
                            You don't have any templates? <Link to={'/templates/editor'} className="underline decoration-dotted underline-offset-3 decoration-muted-foreground/50 hover:decoration-muted-foreground/95">Create one here.</Link>
                        </div>
                    </div>
                </If>
            </div>
        </section >
    );
};

export { Test };