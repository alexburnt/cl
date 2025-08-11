import React, { useMemo, useState, useEffect } from "react";

type Props = {
    issueTitle: string;                     // e.g. "Feature not working"
    onClose: () => void;
    onScreenshot?: () => void;
    onRecord?: () => void;
    onVoice?: () => void;
    onSend?: (msg: string) => void;
};

export default function IssueChatScreen({
                                            issueTitle,
                                            onClose,
                                            onScreenshot,
                                            onRecord,
                                            onVoice,
                                            onSend,
                                        }: Props) {
    const [msg, setMsg] = useState("");

    // small type-on header polish
    const header = useMemo(
        () => `I see you're having issues with "${issueTitle}". Tell me more.`,
        [issueTitle]
    );
    const [typed, setTyped] = useState("");
    useEffect(() => {
        setTyped("");
        let i = 0;
        const id = setInterval(() => {
            i++;
            setTyped(header.slice(0, i));
            if (i >= header.length) clearInterval(id);
        }, 16);
        return () => clearInterval(id);
    }, [header]);

    return (
        <div
            className="
        fixed right-6 bottom-6 z-[1100]
        w-[420px] md:w-[460px] max-w-[92vw]
        transition-all duration-200
      "
        >
            <div
                className="
          relative rounded-[28px] bg-white shadow-2xl ring-1 ring-black/10
          p-6 md:p-7 pb-6
          min-h-[560px] md:min-h-[620px]
          flex flex-col
        "
            >
                {/* close */}
                <button
                    onClick={onClose}
                    aria-label="Close"
                    className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
                >
                    ×
                </button>

                {/* header */}
                <div className="text-[15px] md:text-base font-semibold text-neutral-900 pr-8">
          <span className="bg-gradient-to-r from-sky-600 to-violet-600 bg-clip-text text-transparent">
            {typed}
          </span>
                    <span className="inline-block w-[8px] translate-y-[-1px] animate-pulse">|</span>
                </div>

                {/* helper copy */}
                <div className="mt-3 text-[13px] text-sky-700">
                    You can describe your problem below, or use the media tools to show me what’s happening.
                </div>

                {/* conversation area (empty for now) */}
                <div className="mt-4 grow rounded-2xl bg-neutral-50/40 border border-neutral-200/60 p-3 overflow-auto">
                    {/* render chat bubbles here later */}
                </div>

                {/* bottom toolbar */}
                <div className="mt-3 flex items-center gap-2">
                    <button
                        onClick={onScreenshot}
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] font-medium
             hover:border-neutral-300 hover:shadow-sm"
                    >
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">📸</span>
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">
    Screenshot
  </span>
                    </button>

                    <button
                        onClick={onRecord}
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] font-medium
             hover:border-neutral-300 hover:shadow-sm"
                    >
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">🎥</span>
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">
    Record
  </span>
                    </button>

                    <button
                        onClick={onVoice}
                        className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] font-medium
             hover:border-neutral-300 hover:shadow-sm"
                    >
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">🎙️</span>
                        <span className="bg-gradient-to-r from-[rgba(135,79,255,1)] to-[rgba(84,108,154,1)] bg-clip-text text-transparent">
    Voice
  </span>
                    </button>


                </div>

                {/* message input */}
                <div className="mt-2 flex items-center gap-2">
                    <input
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        placeholder="Tell me what’s wrong..."
                        className="flex-1 rounded-full border border-neutral-200 bg-white px-4 py-2 text-[13px] outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                        onClick={() => {
                            if (!msg.trim()) return;
                            onSend?.(msg.trim());
                            setMsg("");
                        }}
                        className="h-9 w-9 shrink-0 rounded-full bg-neutral-900 text-white hover:bg-neutral-800"
                        aria-label="Send"
                    >
                        ↑
                    </button>
                </div>
            </div>
        </div>
    );
}
