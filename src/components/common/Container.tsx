import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`relative z-10 mx-auto max-w-[1100px] px-7 ${className}`.trim()}>
      {children}
    </div>
  );
}
