"use client";
import SocialLinks from "../helpers/SocialLinks";
import ThemeSwitch from "@/app/components/ui/helpers/ThemeSwitch";
type Props = Record<string, never>;
export default function Header({}: Props) {
    return (
        <header className="sticky top-0 flex justify-between items-center p-2 h-12 max-w-7xl mx-auto">
            <SocialLinks />
            <ThemeSwitch />
        </header>
    );
}
