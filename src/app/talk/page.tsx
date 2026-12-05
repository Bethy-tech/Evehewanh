import type { Metadata } from "next";
import { NavigatorView } from "@/components/ai/NavigatorView";

export const metadata: Metadata = {
  title: "Talk to EVE",
  description: "Speak or type with EVE for calm, local guidance in English, Amharic, or Afaan Oromoo.",
};

export default function TalkPage() {
  return <NavigatorView />;
}
