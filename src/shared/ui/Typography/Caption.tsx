import React from "react";
import clsx from "clsx";
import { TypographyProps } from ".";

type CaptionLevel = 1 | 2;

interface CaptionProps extends TypographyProps {
  level?: CaptionLevel;
};

export const Caption: React.FC<CaptionProps> = ({
  level = 1,
  children,
  className,
  ...props
}) => {

  const styles: Record<number, string> = {
    1: "text-2xl",
    2: "clamp(var(--text-sm), 5vw, var(--text-xl))" // text-sm -> text-xl
  };

  return (
    <p
      className={clsx(
        styles[level],
        "font-normal",
        className
      )}
      {...props}
      style={{
        fontSize: styles[level]
      }}
    >
      {children}
    </p>
  );

};
