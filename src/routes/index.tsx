import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DoorGate } from "@/components/DoorGate";
import { Invitation, EVENT_TITLE, EVENT_URDU } from "@/components/Invitation";
import { Particles } from "@/components/Particles";
import { AmbienceToggle } from "@/components/AmbienceToggle";
import { Loader } from "@/components/Loader";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Valima Invitation · Aarij Ahmed & Alina Tahir" },
      {
        name: "description",
        content:
          "Mr. & Mrs. Tanveer Ahmed invite you to the Valima of Aarij Ahmed & Alina Tahir — Saturday, 23rd January 2027 at Iconic Marquee. Gathering 1:30 PM · Lunch 2:30 PM.",
      },
      { property: "og:title", content: "Valima Invitation · Aarij Ahmed & Alina Tahir" },
      {
        property: "og:description",
        content:
          "Join us for the Valima Reception of Aarij Ahmed & Alina Tahir on Saturday, 23rd January 2027 at Iconic Marquee.",
      },
    ],
  }),
});

function Index() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [doorsOpening, setDoorsOpening] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.removeItem("wedding-theme");
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <AmbienceToggle playWhenReady />

      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="doors"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-16 sm:pt-24 pb-12"
          >
            <Particles count={28} />
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(ellipse 85% 60% at 50% 40%, oklch(0.94 0.035 145) 0%, oklch(0.97 0.015 155) 50%, var(--background) 80%)",
              }}
            />
            <div
              className="absolute inset-0 -z-10 opacity-40 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 15% 85%, oklch(0.86 0.05 95 / 0.45), transparent 42%), radial-gradient(circle at 90% 15%, oklch(0.84 0.05 175 / 0.3), transparent 38%)",
              }}
            />

            <div className="text-center w-full max-w-lg mx-auto">
              <motion.div
                animate={{
                  opacity: doorsOpening ? 0 : 1,
                  height: doorsOpening ? 0 : "auto",
                  marginBottom: doorsOpening ? 0 : undefined,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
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
                  Step through the doors
                </p>
              </motion.div>

              <DoorGate
                titleName={EVENT_TITLE}
                eventUrdu={EVENT_URDU}
                onOpening={() => setDoorsOpening(true)}
                onOpened={() => setOpened(true)}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Invitation />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
