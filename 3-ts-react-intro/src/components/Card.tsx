import type { FC } from "react";
import type { CardProps } from "../types/PropTypes";


const Card: FC<CardProps> = ({
  heading,
  description,
  children,
  className = "",
}) => {
  const baseClasses =
    "container mx-auto rounded-md bg-white shadow shadow-sm p-5";

  return (
    <article className={`${baseClasses} ${className}`.trim()}>
      {heading && <h1 className="text-3xl font-bold mb-3">{heading}</h1>}
      {description && <p className="text-sm mb-3">{description}</p>}
      {children}
    </article>
  );
};

export default Card;