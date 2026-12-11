import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-[100] min-h-screen flex items-center justify-center overflow-hidden px-6 pt-16 sm:pt-24 pb-12"
      style={{
        background:
          "radial-gradient(ellipse 85% 60% at 50% 40%, oklch(0.94 0.035 145) 0%, oklch(0.97 0.015 155) 50%, var(--background) 80%)",
      }}
    >
      <div className="relative text-center w-full max-w-lg mx-auto">
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-gold text-lg sm:text-xl mb-2 leading-relaxed"
        >
          بسم الله الرحمن الرحيم
        </p>
        <p className="font-display italic text-2xl sm:text-3xl text-foreground/85 mb-2 tracking-tight">
          Valima
        </p>
        <p className="text-[10px] tracking-[0.45em] uppercase text-muted-foreground mb-8 sm:mb-10">
          Opening the doors
        </p>

        {/* Same stack as DoorGate, including the button, so the doors do not jump */}
        <div className="flex flex-col items-center w-full max-w-[min(100%,420px)] mx-auto">
          <div className="relative w-full">
          <div
            className="relative w-full aspect-[3/4] max-h-[min(56vh,440px)] mb-16"
            aria-hidden
          >
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden shadow-luxe"
              style={{
                background:
                  "linear-gradient(180deg, oklch(0.78 0.05 150), oklch(0.62 0.06 170))",
                padding: 10,
              }}
            >
              <div
                className="relative h-full w-full rounded-xl overflow-hidden"
                style={{
                  background: "oklch(0.28 0.04 175)",
                  boxShadow: "inset 0 0 0 1px oklch(0.75 0.08 90 / 0.35)",
                }}
              >
                <div
                  className="absolute inset-y-0 left-0 w-1/2"
                  style={{
                    background:
                      "linear-gradient(115deg, oklch(0.94 0.025 145) 0%, oklch(0.88 0.04 155) 100%)",
                    borderRight: "1px solid oklch(0.72 0.08 90 / 0.45)",
                  }}
                >
                  <div
                    className="absolute inset-3 rounded-md"
                    style={{
                      border: "1px solid oklch(0.7 0.08 90 / 0.4)",
                      boxShadow: "inset 0 0 0 6px oklch(0.9 0.03 150 / 0.35)",
                    }}
                  />
                </div>
                <div
                  className="absolute inset-y-0 right-0 w-1/2"
                  style={{
                    background:
                      "linear-gradient(245deg, oklch(0.94 0.025 145) 0%, oklch(0.88 0.04 155) 100%)",
                    borderLeft: "1px solid oklch(0.72 0.08 90 / 0.45)",
                  }}
                >
                  <div
                    className="absolute inset-3 rounded-md"
                    style={{
                      border: "1px solid oklch(0.7 0.08 90 / 0.4)",
                      boxShadow: "inset 0 0 0 6px oklch(0.9 0.03 150 / 0.35)",
                    }}
                  />
                </div>

                <motion.div
                  className="absolute left-1/2 top-[46%] z-20 -translate-x-1/2 -translate-y-1/2 size-12 sm:size-14 rounded-full flex items-center justify-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 28%, oklch(0.82 0.1 90), oklch(0.55 0.1 165))",
                    boxShadow:
                      "0 6px 20px oklch(0.4 0.06 170 / 0.45), inset 0 -2px 6px oklch(0.3 0.05 175 / 0.35)",
                  }}
                  animate={{ opacity: [0.88, 1, 0.88] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="font-arabic text-cream text-lg sm:text-xl">و</span>
                </motion.div>
              </div>
            </div>
          </div>
          </div>
          <div className="envelope-cta mt-20 invisible pointer-events-none" aria-hidden>
            <Sparkles className="size-3.5 opacity-80" />
            <span>Open the doors</span>
            <Sparkles className="size-3.5 opacity-80" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
