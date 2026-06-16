import type { ImgHTMLAttributes } from "react";

export const Claude = (props: ImgHTMLAttributes<HTMLImageElement>) => (
  <img
    src="/claude.tsx.svg"
    alt="Claude"
    {...props}
  />
);

export default Claude;