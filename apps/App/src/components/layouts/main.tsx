import type React from "react";
import { Layout } from ".";

const Main = ({ children }: { children: React.ReactNode }) => {

    return (
        <main className="inset-0 fixed">
            <div className="flex w-full h-full p-3 pb-2.5 flex-col items-start justify-start">
                <Layout.Part.Sidebar />
                {children}
            </div>
        </main>
    )
};

export { Main };