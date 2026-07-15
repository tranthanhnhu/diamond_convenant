import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const siteConfig = {
  name: "Covenant",
  tagline: "Spend the least that still succeeds.",
  description:
    "Covenant is a microkernel AI agent that works under a budget and a contract — routing every turn, verifying results, and proving what it saved. One runtime across CLI, Web UI, and chat.",
  url: "https://covenant.dev",
  command: "covenant",
  github: "https://github.com/your-org/covenant",
};
