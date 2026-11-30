import type {ReactNode} from "react"

type ButtonProps = {
  children: ReactNode;
  type: "button" | "reset" | "submit"
};

export default function Button ({ children , type} : ButtonProps) {
  return (
    <button type={type}>{children}</button>
  );
}