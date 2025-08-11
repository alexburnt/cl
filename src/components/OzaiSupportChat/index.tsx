import React, { useState, lazy, Suspense } from "react";

/* --- Edge Tab --- */
const OzaiEdgeTab: React.FC<{
    title?: string;
    subtitle?: string;
    offset?: string;              // e.g., "bottom-4"
    side?: "right" | "left";
    onClick?: () => void;
}> = ({ title = "OZAI", subtitle = "Support", offset = "bottom-6", side = "right", onClick }) => {
    const sideClasses =
        side === "right"
            ? "right-0 -translate-x-2 rounded-r-none group-hover:translate-x-2"
            : "left-0 translate-x-2 rounded-l-none group-hover:-translate-x-2";

    return (
        <button
            type="button"
            onClick={onClick}
            className={`fixed ${offset} ${side === "right" ? "right-0" : "left-0"} z-[1000] group focus:outline-none`}
            aria-label={`${title} ${subtitle}`}
        >
            <div className={`flex items-center gap-2 rounded-xl bg-emerald-900 text-white px-3 py-2 shadow-lg ring-1 ring-black/10 transition ${sideClasses}`}>
                <div className="leading-tight">
                    <div className="text-xs font-bold tracking-wide">{title}</div>
                    <div className="text-[10px] text-emerald-100">{subtitle}</div>
                </div>
            </div>
        </button>
    );
};

/* --- Chatbox (lazy loaded) --- */
const OzaiChatbox = lazy(() =>
    import("./chatbox").then(mod => ({ default: mod.OzaiChatbox }))
);

/* If you don't want a separate file, you can inline the Chatbox component
   and skip React.lazy; just conditionally render it with {open && <Chatbox .../>}. */

const OzaiSupportWidget: React.FC<{
    tabOffset?: string;
    onPrimary?: () => void;
}> = ({ tabOffset = "bottom-6", onPrimary }) => {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Only show the edge tab when chatbox is NOT open */}
            {!open && (
                <OzaiEdgeTab
                    offset={tabOffset}
                    onClick={() => setOpen(true)}
                    title="OZAI"
                    subtitle="Support"
                />
            )}

            {/* Mount chatbox ONLY after click */}
            {open && (
                <Suspense fallback={null}>
                    <OzaiChatbox
                        onClose={() => setOpen(false)}
                        onPrimary={onPrimary}
                    />
                </Suspense>
            )}
        </>
    );
};

export default OzaiSupportWidget;
