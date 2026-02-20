// Libraries
import { useState } from "react";

// Components
import Text from "../components/ui/Text";
import Switch from "../components/ui/Switch";
import MenuButton from "@/components/ui/MenuButton";

// --- 1. CONFIG & CONSTANTS ---
const languages = [
    { label: "العربية", value: "ar" },
    { label: "English", value: "en" },
];

export default function Settings() {
    // --- 2. State Management ---
    const [isDark, setIsDark] = useState(() =>
        typeof document !== "undefined"
            ? document.documentElement.classList.contains("dark")
            : false
    );

    const [language, setLanguage] = useState(() =>
        typeof document !== "undefined" ? document.documentElement.lang || "ar" : "ar"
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

    const handleToggleLanguage = (newLang) => {
        setLanguage(newLang);
        const dir = newLang === "ar" ? "rtl" : "ltr";

        // Update DOM
        document.documentElement.dir = dir;
        document.documentElement.lang = newLang;

        // Persist for the NEXT reload (index.html will pick this up)
        localStorage.setItem("lang", newLang);
    };

    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300">
                <section className="flex justify-between items-center">
                    <div>
                        <Text align="right" variant="title1" weight="bold">
                            الإعدادات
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
                        المظهر الداكن :
                    </Switch>
                    <br />
                </section>
                <section className="flex items-center gap-3">
                    <Text variant="title3" weight="regular" className="whitespace-nowrap">
                        اللغة :
                    </Text>
                    <MenuButton
                        variant="primary"
                        size="s"
                        shape="circle"
                        options={languages}
                        label={language === "ar" ? "العربية" : "English"}
                        value={language}
                        onClick={(e) => handleToggleLanguage(e.target.value)}
                    />
                </section>
            </div>
        </div>
    );
}
