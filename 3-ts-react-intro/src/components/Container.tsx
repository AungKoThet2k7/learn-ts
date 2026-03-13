import type { FC } from "react";
import type { ContainerProps } from "../types/PropTypes";

const Container: FC<ContainerProps> = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <div className={`${className}`} {...props}>
      {children}
    </div>
  );
};

export default Container;
