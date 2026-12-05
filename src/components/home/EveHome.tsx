"use client";

import Link from "next/link";
import { BookOpen, FilePlus2, Mic } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function EveHome() {
  const { t } = useApp();

  return (
    <section className="flex min-h-[calc(100svh-4.5rem)] items-center bg-white py-8 sm:py-12">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/report"
            className="group flex min-h-56 items-center justify-center rounded-[2rem] border border-[#DCEADF] bg-[#F3F8F5] px-6 py-8 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#BFD8C8] hover:bg-[#EDF6F1] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] motion-reduce:transform-none sm:min-h-64"
          >
            <span className="flex flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1E5E42] text-white transition group-hover:scale-105">
                <FilePlus2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="mt-5 text-2xl font-bold text-[#1E5E42] sm:text-3xl">
                {t.eveHome.reportTitle}
              </span>
            </span>
          </Link>

          <Link
            href="/talk"
            className="group flex min-h-56 items-center justify-center rounded-[2rem] border border-[#DCEADF] bg-white px-6 py-8 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#BFD8C8] hover:bg-[#EDF6F1] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] motion-reduce:transform-none sm:min-h-64"
          >
            <span className="flex flex-col items-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2E7D5B] text-white transition group-hover:scale-105">
                <Mic className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="mt-5 text-2xl font-bold text-[#1E5E42] sm:text-3xl">
                {t.eveHome.talkTitle}
              </span>
            </span>
          </Link>
        </div>

        <Link
          href="/learn"
          className="group mt-4 flex min-h-28 w-full items-center justify-center rounded-[2rem] bg-[#1E5E42] px-6 py-6 text-white shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#267350] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42] motion-reduce:transform-none sm:px-8"
        >
          <span className="flex items-center gap-4 text-left">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <BookOpen className="h-7 w-7" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold sm:text-2xl">{t.eveHome.learnTitle}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
