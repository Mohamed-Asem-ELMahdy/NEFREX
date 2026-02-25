import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    useEffect(() => {
        document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <div className="flex gap-2">
            <button
                onClick={() => changeLanguage("en")}
                className={`px-3 py-1 rounded transition-colors ${
                    i18n.language === "en"
                        ? "bg-primary-500 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
            >
                English
            </button>
            <button
                onClick={() => changeLanguage("ar")}
                className={`px-3 py-1 rounded transition-colors ${
                    i18n.language === "ar"
                        ? "bg-primary-500 text-white"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                }`}
            >
                العربية
            </button>
        </div>
    );
};

export default LanguageSwitcher;
