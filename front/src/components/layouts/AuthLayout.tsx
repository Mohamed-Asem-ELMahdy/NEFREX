import React from "react";
import { useTranslation } from "react-i18next";
import logo from "/Nefrex_Logo.png";

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
    linkText: string;
    linkHref: string;
    linkLabel: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
    title,
    subtitle,
    children,
    linkText,
    linkHref,
    linkLabel,
}) => {
    const { t: _ } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-[1280px] min-h-[850px] bg-white rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col md:flex-row overflow-hidden relative border border-gray-100 p-2 sm:p-3">
                {/* Form Container */}
                <div className="w-full md:w-[45%] flex flex-col justify-between p-8 sm:p-12 lg:p-16 relative">
                    {/* Header: Logo */}
                    <div className="flex items-center gap-2 mb-12 sm:mb-0 sm:absolute sm:top-12 sm:start-12">
                        <img src={logo} className="lg:w-20 xl:w-35 2xl:w-46" alt="Logo" />
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-grow flex flex-col justify-center max-w-sm w-full mx-auto mt-8 sm:mt-16 md:mt-0">
                        <div className="mb-2 text-center">
                            <h2 className="text-[36px] font-bold text-gray-900 leading-tight mb-3 tracking-tight">
                                {_(title)}
                            </h2>
                            <p className="text-gray-500 text-[15px] font-medium px-4">
                                {_(subtitle)}
                            </p>
                        </div>

                        <div className="w-full">{children}</div>

                        <div className="flex items-center gap-2 justify-center mt-6">
                            <span className="text-sm text-gray-500">{_(linkLabel)}</span>
                            <a
                                href={linkHref}
                                className="text-sm font-medium text-[#3B3EF4] hover:text-[#2B2EC4] transition-colors"
                            >
                                {_(linkText)}
                            </a>
                        </div>
                    </div>

                    {/* Footer Links */}
                    <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-12 sm:mt-16 sm:absolute sm:bottom-10 sm:start-12 sm:w-[calc(100%-6rem)] max-w-sm mx-auto sm:max-w-none text-xs text-gray-400 font-medium gap-4 sm:gap-0">
                        <span>{_("copyright")}</span>
                        <a href="#" className="hover:text-gray-600 transition-colors">
                            {_("privacy_policy")}
                        </a>
                    </div>
                </div>

                {/* Graphic Panel */}
                <div className="hidden md:flex flex-grow p-1.5 ps-0">
                    <div className="w-full h-full bg-gradient-to-br from-[#4A4DF6] to-[#2B2EC4] rounded-xl flex flex-col relative overflow-hidden shadow-inner">
                        {/* Decorative background shapes */}
                        <div className="absolute top-0 end-0 w-96 h-96 bg-white/5 rounded-full blur-3xl ltr:translate-x-1/2 rtl:-translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 start-0 w-[500px] h-[500px] bg-[#1E20A1]/40 rounded-full blur-3xl ltr:-translate-x-1/3 rtl:translate-x-1/3 translate-y-1/3"></div>

                        {/* Subtle pattern / grid */}
                        <div
                            className="absolute inset-0 opacity-[0.04]"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle at 2px 2px, white 1.5px, transparent 0)",
                                backgroundSize: "48px 48px",
                                backgroundPosition: "center",
                            }}
                        ></div>

                        {/* Content */}
                        <div className="relative z-10 pt-24 px-20 text-white max-w-2xl">
                            <h2 className="text-[44px] font-bold leading-[1.15] tracking-tight mb-6 pe-8">
                                {_("headline")}
                            </h2>
                        </div>

                        {/* Image / Dashboard Graphic */}
                        <div className="relative z-10 flex-grow mt-12 mb-10 mx-auto w-full max-w-[85%] flex items-center justify-center">
                            <img
                                src="/dashboard_mockup.png"
                                alt="CRM Dashboard"
                                className="w-[600px] h-auto object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.35)] rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
