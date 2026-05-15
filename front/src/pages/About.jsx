import React from "react";
import { useTranslation } from "react-i18next";
import {
    ShieldUser,
    Goal,
    Code2,
    Handshake,
    Globe,
    Users,
    UserRound,
    Briefcase,
    UserRoundCog,
} from "lucide-react";

// --- CONFIGURATION DATA ---

// System Info
const systemInfo = [
    { label: "version", value: "1.0.0" },
    { label: "last_update", value: "2026-4-30" },
    { label: "localization", value: "localization_value" },
];

// Team Data
const teamMembers = [
    { name: "name_of_professor", job: "job_of_professor", role: "role_of_professor" },
    { name: "name_of_grad_student", job: "job_of_grad_student", role: "role_of_grad_student" },
    {
        name: "name_of_student_1",
        job: "job_of_student",
        role: "Front-end Developer & UI/UX Designer",
    },
    { name: "name_of_student_2", job: "job_of_student", role: "Product Engineer" },
    { name: "name_of_student_3", job: "job_of_student", role: "Software Engineer" },
    { name: "name_of_student_4", job: "job_of_student", role: "Computer Systems Engineer" },
];

const features = [
    {
        icon: Globe,
        title: "multi_language",
        desc: "multi_language_description",
        color: "text-sky-500 bg-sky-50 dark:bg-sky-900/20",
    },
    {
        icon: Handshake,
        title: "collaborative",
        desc: "collaborative_description",
        color: "text-green-500 bg-green-50 dark:bg-green-900/20",
    },
    {
        icon: ShieldUser,
        title: "admin_ready",
        desc: "admin_ready_description",
        color: "text-orange-500 bg-orange-50 dark:bg-orange-900/20",
    },
];

export default function About() {
    const { t: _ } = useTranslation();

    // --- UI RENDER ---
    return (
        <div className="p-6 max-w-5xl mx-auto space-y-12">
            {/* Header Section */}
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-brand-text-main">NEFREX</h1>
                <p className="text-lg text-slate-500">{_("about_short_description")}</p>
            </div>

            {/* Main Content Grid (Mission & Specs) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Project Mission Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm ring-neutral-300/75">
                    <div className="flex items-center gap-3 mb-4 text-blue-500">
                        <Goal size={24} />
                        <h2 className="font-semibold text-lg text-brand-text-main">
                            {_("our_objective")}{" "}
                        </h2>
                    </div>
                    <p className="text-slate-500 leading-relaxed">{_("our_objective_def")}</p>
                </div>

                {/* Technical Specs Card */}
                <div className="bg-white p-6 rounded-xl shadow-sm ring-neutral-300/75">
                    <div className="flex items-center gap-3 mb-4 text-purple-500">
                        <Code2 size={24} />
                        <h2 className="font-semibold text-lg text-brand-text-main">
                            {_("system_info")}
                        </h2>
                    </div>
                    <div className="space-y-3">
                        {systemInfo.map((info, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                                <span className="text-slate-500">{_(info.label)}</span>
                                <span className="font-mono text-slate-500">{_(info.value)}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features/Values Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <div key={index} className="flex flex-col items-center p-4 text-center">
                            <div className={`p-3 rounded-full mb-2 ${feature.color}`}>
                                <Icon size={22} />
                            </div>
                            <h3 className="font-medium text-brand-text-main">{_(feature.title)}</h3>
                            <p className="text-xs text-slate-500">{_(feature.desc)}</p>
                        </div>
                    );
                })}
            </div>

            {/* --- NEW: Team Members Section --- */}
            <div className="space-y-12">
                <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 pb-4">
                    <Users className="text-primary-500" size={28} />
                    <h2 className="text-2xl font-semibold text-brand-text-main">
                        {_("project_team")}
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className={`bg-white p-5 rounded-xl shadow-sm borde border-sky-200 dark:border-sky-800 flex items-start gap-4 transition-all hover:shadow-md`}
                        >
                            {/* Generic Avatar/Initials */}
                            <div
                                className={`shrink-0 flex items-center justify-center size-14 rounded-full font-bold text-xl bg-primary-500`}
                            >
                                <UserRound size={25} className="shrink-0" />
                            </div>

                            {/* Member Details */}
                            <div className="space-y-1">
                                <p className={`font-semibold text-brand-text-main`}>
                                    {_(member.name)}
                                </p>
                                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                    <Briefcase size={14} className="shrink-0" />
                                    <p>{_(member.job)}</p>
                                </div>
                                <div className="flex items-center gap-1.5 text-sm text-slate-500">
                                    <UserRoundCog size={14} className="shrink-0" />
                                    <p>{_(member.role)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer / Copyright */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-700 text-center text-sm text-slate-500">
                <p>{_("copyright")}</p>
            </div>
        </div>
    );
}
