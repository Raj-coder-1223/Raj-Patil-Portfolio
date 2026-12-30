import { portfolioData } from "../data/portfolio";

export default function Footer() {
    const { personal } = portfolioData;
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-800/80 bg-[#0b1120] py-6 text-center">
            <p className="text-sm text-slate-400">
                &copy; {year}{" "}
                <span className="font-medium text-cyan-400">{personal.name}</span>. All
                rights reserved.
            </p>
        </footer>
    );
}