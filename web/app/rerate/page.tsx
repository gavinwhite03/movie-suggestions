import type { Metadata } from "next";
import Rerate from "@/components/Rerate";

export const metadata: Metadata = {
  title: "Rerate · Movie Suggestions",
  description: "Rerate your whole Letterboxd history and export a CSV that changes ratings only. Your diary stays as it is.",
};

export default function ReratePage() {
  return <Rerate />;
}
