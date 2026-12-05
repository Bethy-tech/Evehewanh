"use client";

import { useState } from "react";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  ChevronDown,
  Gavel,
  Hand,
  HeartHandshake,
  Scale,
  Shield,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LEARNING_CATEGORIES, type LearningCategory } from "@/data/learningContent";

const categoryIcons: Record<string, LucideIcon> = {
  gbv: Activity,
  types: Shield,
  rights: Scale,
  consent: Hand,
  wellbeing: HeartHandshake,
  support: Gavel,
  digital: Smartphone,
  supporting: Users,
};

export function LearningView() {
  const [selectedCategory, setSelectedCategory] = useState<LearningCategory | null>(null);
  const [expandedTopicId, setExpandedTopicId] = useState<string | null>(null);

  const selectCategory = (category: LearningCategory | null) => {
    setSelectedCategory(category);
    setExpandedTopicId(null);
  };

  if (selectedCategory) {
    const Icon = categoryIcons[selectedCategory.id];

    return (
      <Container className="py-8 sm:py-12">
        <button
          type="button"
          onClick={() => selectCategory(null)}
          className="inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-medium text-[#315D40] hover:text-[#1E5E42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All learning categories
        </button>

        <div className="mt-6 flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E8F3EB] text-[#1E5E42]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-[#183D2A] sm:text-3xl">
            {selectedCategory.title}
          </h1>
        </div>

        <div className="mt-6 max-w-3xl space-y-3">
          {selectedCategory.topics.map((topic) => {
            const expanded = expandedTopicId === topic.id;
            const triggerId = `learning-topic-${topic.id}`;
            const panelId = `learning-panel-${topic.id}`;

            return (
              <section
                key={topic.id}
                className="overflow-hidden rounded-2xl border border-[#DCEADF] bg-white"
              >
                <h2>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setExpandedTopicId(expanded ? null : topic.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold text-[#183D2A] hover:bg-[#F6FAF7] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1E5E42] sm:px-5 sm:text-base"
                  >
                    <span>{topic.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#53715E] transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h2>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!expanded}
                  className="border-t border-[#E8F0E9] px-4 py-4 text-sm leading-7 text-[#40574A] sm:px-5"
                >
                  {topic.answer}
                </div>
              </section>
            );
          })}
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F3EB] text-[#1E5E42]">
          <BookOpen className="h-5 w-5" aria-hidden="true" />
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-[#183D2A] sm:text-3xl">
          Learn About GBV
        </h1>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LEARNING_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category.id];
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => selectCategory(category)}
              className="flex min-h-24 items-center gap-4 rounded-2xl border border-[#DCEADF] bg-white p-4 text-left transition-colors hover:border-[#9DBDA5] hover:bg-[#F6FAF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5E42]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EB] text-[#1E5E42]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-semibold leading-snug text-[#183D2A]">
                {category.title}
              </span>
            </button>
          );
        })}
      </div>
    </Container>
  );
}
