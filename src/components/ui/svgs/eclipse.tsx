import type { ImgHTMLAttributes } from "react";

export const Eclipse = (props: ImgHTMLAttributes<HTMLImageElement>) => (
  <img
    src="/Eclipse-Luna-Logo.svg"
    alt="Eclipse"
    {...props}
  />
);

export default Eclipse;
