import { useUser } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import type React from "react";
import { useEffect } from "react";
import { Navigate } from "react-router-dom";

const RoutesProtected = ({ children }: { children: React.ReactNode }) => {
    const { set } = useUser();

    const { isPending, isError, data } = useQuery({
        queryKey: ['session'],
        queryFn: async () => {
            const res = await fetch('/api/session', {
                method: 'POST',
                credentials: 'include'
            });

            if (!res.ok) {
                throw new Error('No autenticado');
            }

            const json = await res.json();
            const { _info, email } = json._data;

            return { ..._info, email };
        },
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 1,
        retry: false,
    });

    useEffect(() => {
        if (data) {
            set('user', data);
        }
    }, [data, set]);

    if (isPending) {
        return (
            <main className="fixed inset-0 flex items-start justify-start p-2.5">
                <span className="font-light text-sm">...</span>
            </main>
        );
    }

    if (isError) {
        return <Navigate to="/i/login" replace />;
    }

    return children;
};

export { RoutesProtected };