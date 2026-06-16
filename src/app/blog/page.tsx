import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Coming soon.",
};

const BLUR_FADE_DELAY = 0.04;

export default function BlogPage() {
  return (
    <section id="blog">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Blog
          </h1>

          <p className="text-muted-foreground text-lg max-w-xl">
            Articles and technical write-ups will be published here soon.
          </p>
        </div>
      </BlurFade>
    </section>
  );
}