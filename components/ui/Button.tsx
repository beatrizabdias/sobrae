import type {ReactNode} from "react";

type ButtonProps = {
  children: ReactNode;
  type: "button" | "reset" | "submit";
  onClick?: () => void;
  className? : string;
  ariaLabel: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
};

export default function Button ({ 
  children, 
  type, 
  onClick, 
  className,
  ariaLabel,
  ariaExpanded,
  ariaControls,
} : ButtonProps) {
  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={className} 
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
    >
      {children}
    </button>
  );
}