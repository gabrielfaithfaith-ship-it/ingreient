import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "main" | "header" | "footer";
  id?: string;
};

export function Container({ children, className = "", as = "div", id }: ContainerProps) {
  const Tag = as;
  return (
    <Tag
      id={id}
      className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-16 xl:px-20 ${className}`}
    >
      {children}
    </Tag>
  );
}
