import React from "react";

export const OzaiChatbox: React.FC<{
    onClose: () => void;
    onPrimary?: () => void;
}> = ({ onClose, onPrimary }) => (
    <div
        className="
      fixed right-6 bottom-6 z-[1100]
      w-[420px] md:w-[460px] max-w-[92vw]
      transition-all duration-200
      opacity-100 translate-y-0
    "
    >
        <div
            className="
        relative rounded-[28px] bg-white shadow-2xl ring-1 ring-black/10
        p-6 md:p-7
        min-h-[520px] md:min-h-[560px]  /* 👈 makes it longer */
      "
        >
            {/* Close */}
            <button
                onClick={onClose}
                aria-label="Close Ozai"
                className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
            >
                ×
            </button>

            {/* Content */}
            <div className="flex h-full flex-col">
                <div className="text-base font-medium text-sky-700">
                    👋 Hi, Ozai here. Before we start…
                </div>

                <div className="mt-6 flex flex-1 flex-col items-center text-center">
                    <div className="text-[17px] md:text-[18px] font-semibold text-neutral-900 leading-snug">
                        Are you currently on the page where you’re
                        <br /> experiencing the problem?
                    </div>

                    <button
                        onClick={onPrimary}
                        className="
              mt-5 inline-flex h-10 items-center justify-center
              rounded-full bg-emerald-900 px-6
              text-sm font-semibold text-white
              hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500
            "
                    >
                        Yes, I’m on the problem page
                    </button>

                    <a
                        className="mt-3 text-[13px] text-sky-700 underline underline-offset-2"
                        href="#"
                    >
                        This helps us capture the exact location of the issue for faster resolution.
                    </a>

                    {/* spacer pushes the warning down so card feels taller */}
                    <div className="grow" />

                    <div className="mx-auto my-4 h-px w-4/5 bg-[rgb(134,151,121,1]" />

                    <div className="mx-auto mt-2 mb-4 h-px w-4/5 bg-neutral-200 shadow-[0_1px_2px_rgba(134,151,121,1)]" />



                    <div className="mt-4 text-[13px] leading-relaxed text-orange-500">
                        If no – go to the page where you’re experiencing the issue,
                        then come back and click “Yes, I’m on the problem page”.
                    </div>
                </div>
            </div>
        </div>
    </div>
);
