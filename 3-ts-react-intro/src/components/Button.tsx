import type { FC } from "react";
import type { ButtonProps, ButtonVariant } from "../types/PropTypes";


const variantClasses: Record<ButtonVariant, string> = {
  plane: "",
  solid: "bg-sky-600 text-white border border-sky-600",
  outline: "bg-transparent border border-sky-600 text-sky-600",
};

const Button: FC<ButtonProps> = ({
  children,
  className = "",
  variant = "plane",
  ...rest
}) => {
  return (
    <button
      className={`px-4 py-2 duration-100 active:scale-95 ${variantClasses[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;

// import type { FC, HTMLAttributes, ReactNode } from "react";

// type BtnVaraint = "solid" | "outline" | "plane";
// type ButtonProp = {
//   className?: string;
//   children?: ReactNode;
//   varaint?: BtnVaraint;
// } & HTMLAttributes<HTMLButtonElement>;
// const Button: FC<ButtonProp> = ({ children, varaint, className = "" }) => {
//   let btnClass = "px-3 py-2 ";

//   if (varaint == "plane") {
//     btnClass += "";
//   } else if (varaint == "solid") {
//     btnClass += "bg-sky-500 text-black border-2 border-sky-700";
//   } else if (varaint == "outline") {
//     btnClass += "bg-transparent text-sky-500 border-2 border-sky-700";
//   }

//   return <button className={`${btnClass} ${className}`}>{children}</button>;
// };

// export default Button;
