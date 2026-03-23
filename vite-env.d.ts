/// <reference types="vite/client" />

declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "sito-container" {
  import { FC, CSSProperties, ReactNode } from "react";

  interface SitoContainerProps {
    children?: ReactNode;
    className?: string;
    ignoreDefault?: boolean;
    justifyContent?: string;
    alignItems?: string;
    flexDirection?: string;
    sx?: CSSProperties;
    [key: string]: unknown;
  }

  const SitoContainer: FC<SitoContainerProps>;
  export default SitoContainer;
}
