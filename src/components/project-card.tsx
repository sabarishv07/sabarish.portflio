"use client";

import { cn } from "@/lib/utils";
import Markdown from "react-markdown";

interface Props {
  title: string;
  description: string;
  className?: string;
}

export function ProjectCard({
  title,
  description,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-200",
        className
      )}
    >
      <h3 className="font-semibold text-lg mb-2">{title}</h3>

      <div className="text-sm text-muted-foreground prose max-w-full dark:prose-invert">
        <Markdown>{description}</Markdown>
      </div>
    </div>
  );
}