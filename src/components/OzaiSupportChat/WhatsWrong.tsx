// IssuePickerScreen.tsx
import React, { useEffect, useMemo, useState } from "react";

type Issue = {
    id: string;
    title: string;
    subtitle: string;
};
type Props = {
    onSelect: (issueId: string) => void;
    greeting?: string; // full text to type out
    issues?: Issue[];
};

export default function IssuePickerScreen({
                                              onSelect,
                                              greeting = "Great, how can I help?",
                                              issues = [
                                                  { id: "wrong-item", title: "Wrong item logged", subtitle: "Logged the wrong item without being in validation" },
                                                  { id: "wrong-customer", title: "Wrong customer logged", subtitle: "The order logged wrong without being in validation" },
                                                  { id: "feature-not-working", title: "Feature not working", subtitle: "A specific feature or function is not working as expected" },
                                                  { id: "performance", title: "Performance issues", subtitle: "Slow loading times, crashes, or other performance problems" },
                                                  { id: "other", title: "Other", subtitle: "Whatever it is, let’s sort it out" }
                                              ]
                                          }: Props) {
    // Typing animation
    const [typed, setTyped] = useState("");
    useEffect(() => {
        let i = 0;
        const speed = 20; // ms per char
        const id = setInterval(() => {
            i++;
            setTyped(greeting.slice(0, i));
            if (i >= greeting.length) clearInterval(id);
        }, speed);
        return () => clearInterval(id);
    }, [greeting]);

    // Waterfall reveal
    const [visible, setVisible] = useState<boolean[]>(() => issues.map(() => false));
    const [mounted, setMounted] = useState(false);

    // Ensure component is mounted first
    useEffect(() => {
        setMounted(true);
    }, []);

    // Start waterfall animation after mount
    useEffect(() => {
        if (!mounted) return;
        
        const timers: number[] = [];
        // Reset visibility first
        setVisible(issues.map(() => false));
        
        issues.forEach((_, idx) => {
            timers.push(
                window.setTimeout(
                    () => setVisible(prev => {
                        const newVisible = [...prev];
                        newVisible[idx] = true;
                        return newVisible;
                    }),
                    200 + (150 * idx) // stagger ms with initial delay
                )
            );
        });
        return () => timers.forEach(clearTimeout);
    }, [mounted, issues.length]);

    const items = useMemo(() => issues, [issues]);

    return (
        <div
            className="
    fixed right-6 bottom-6 z-[1100]
    w-[420px] md:w-[460px] max-w-[92vw]
    transition-all duration-200 opacity-100 translate-y-0
  "
        >
            <div
                className="
      relative rounded-[28px] bg-white shadow-2xl ring-1 ring-black/10
      p-6 md:p-7 pb-8                 /* ⬅ extra bottom padding */
      min-h-[560px] md:min-h-[620px]  /* ⬅ a touch taller for that bottom cushion */
    "
            >
                <button
                    onClick={() => onSelect("close")}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
                >
                    ×
                </button>

                <div className="flex h-full flex-col">
                    <div className="text-base font-medium text-sky-700">
                        <span role="img" aria-label="wave">👋</span>{" "}
                        <span>{typed}</span>
                        <span className="inline-block w-[10px] animate-pulse">|</span>
                    </div>

                    <div className="mt-6 text-[17px] md:text-[18px] font-semibold text-neutral-900 leading-snug">
                        Select the issue that best describes your problem
                    </div>

                    {/* ⬇️ removed flex-1 so the list doesn't stretch to the bottom */}
                    <div className="mt-4 space-y-3">
                        {items.map((it, i) => (
                            <button
                                key={it.id}
                                onClick={() => onSelect(it.id)}
                                className={[
                                    "w-full text-left rounded-xl border px-4 py-3",
                                    "border-neutral-200 bg-white shadow-sm",
                                    "hover:border-neutral-300 hover:shadow",
                                    "transition-transform duration-300",
                                    visible[i] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                                ].join(" ")}
                                style={{ transitionDelay: `${i * 40}ms` }}
                            >
                                <div className="text-[15px] font-semibold text-neutral-900">{it.title}</div>
                                <div className="text-xs text-neutral-500">{it.subtitle}</div>
                            </button>
                        ))}
                    </div>

                    {/* ⬇️ spacer creates the big blank area below the last button */}
                    <div className="grow" />
                </div>
            </div>
        </div>

    );
}
