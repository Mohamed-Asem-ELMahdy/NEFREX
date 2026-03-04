const baseClasses = "max-w-7xl mx-auto px-4 md:px-8 py-6 space-y-8 transition-all duration-300";
const dimmedClasses = "blur-sm scale-[0.98] pointer-events-none";
const normalClasses = "blur-0 scale-100";

/**
 * Shared page content wrapper: max width, padding, spacing, and optional
 * "dimmed" state when a modal is open (blur + scale + pointer-events-none).
 *
 * @param {React.ReactNode} children
 * @param {boolean} [isModalOpen=false] - When true, applies blur/scale and disables pointer events.
 * @param {string} [className] - Extra Tailwind classes merged onto the wrapper.
 */
export default function PageContent({
    children,
    isModalOpen = false,
    className = "",
}: {
    children: React.ReactNode;
    isModalOpen?: boolean;
    className?: string;
}) {
    return (
        <div>
            <div
                className={`${baseClasses} ${isModalOpen ? dimmedClasses : normalClasses} ${className}`}
            >
                {children}
            </div>
        </div>
    );
}
