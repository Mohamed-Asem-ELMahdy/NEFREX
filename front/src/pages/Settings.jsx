// Libraries
import { useState } from "react";

// Components
import Text from "../components/ui/Text";
import Switch from "../components/ui/Switch";
import MenuButton from "@/components/ui/MenuButton";
import LanguageSwitcher from "@/components/domain/LanguageSwitcher";
import { useTranslation } from "react-i18next";

// --- 1. CONFIG & CONSTANTS ---

export default function Settings() {
    const { t: _ } = useTranslation();
    // --- 2. State Management ---
    const [isDark, setIsDark] = useState(() =>
        typeof document !== "undefined"
            ? document.documentElement.classList.contains("dark")
            : false
    );

    // --- 3. Handlers ---
    function handleToggleMode() {
        setIsDark((prevIsDark) => {
            const nextIsDark = !prevIsDark;

            if (nextIsDark) {
                document.documentElement.classList.add("dark");
                localStorage.setItem("theme", "dark");
            } else {
                document.documentElement.classList.remove("dark");
                localStorage.setItem("theme", "light");
            }
            return nextIsDark;
        });
    }

    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300">
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold">
                            {_("settings")}
                        </Text>
                    </div>
                </section>
                <section className="w-full">
                    <Switch
                        variant="ios"
                        size="s"
                        value={true}
                        selected={isDark}
                        onClick={handleToggleMode}
                    >
                        {_("dark_mode")}:
                    </Switch>
                    <br />
                </section>
                <section className="flex items-center gap-3">
                    <Text variant="title3" weight="regular" className="whitespace-nowrap">
                        {_("language")}:
                    </Text>
                    <LanguageSwitcher />
                </section>
            </div>
        </div>
    );
}
