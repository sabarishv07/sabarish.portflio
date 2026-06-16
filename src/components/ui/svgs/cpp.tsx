import type { ImgHTMLAttributes } from "react";

export const Cpp = (props: ImgHTMLAttributes<HTMLImageElement>) => (
  <img
    src="/ISO_C++_Logo.svg"
    alt="C++"
    {...props}
  />
);

export default Cpp;
