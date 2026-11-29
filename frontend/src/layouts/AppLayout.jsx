import { Outlet } from "react-router";

import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import Breadcrumbs from "../components/layout/Breadcrumbs";
import LegalLinks from "../components/LegalLinks";

export default function AppLayout() {
    return (
        <div className="flex min-h-screen flex-col bg-creme text-texto">
            <a href="#conteudo-principal" className="pular-conteudo"
                onClick={() => document.getElementById("conteudo-principal")?.focus()}>
                Pular para o conteúdo
            </a>
            <Header />

            <div className="flex flex-1 flex-col md:flex-row">
                <Sidebar />

                <main id="conteudo-principal" tabIndex={-1} className="min-w-0 flex-1 p-4 sm:p-6">
                    <div className="mx-auto max-w-6xl">
                        <Breadcrumbs />
                        <Outlet />
                        <LegalLinks />
                    </div>
                </main>
            </div>
        </div>
    );
}
