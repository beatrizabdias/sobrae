import type { ReactNode, Ref} from "react";
import Icon from "../../ui/Icon";
import Button from "../../ui/Button";

type HeaderProps = {
  children: ReactNode;
  onToggle: () => void;
  isSidebarOpen: boolean;
  menuToggleRef: Ref<HTMLButtonElement>;
};

export default function Header({
  children,
  onToggle,
  isSidebarOpen,
  menuToggleRef,
}: HeaderProps) {
  return (
    <header>
      <div 
        className="h-15 
        flex 
        justify-between 
        items-center 
        border-b 
        border-gray-200 
        py-3 px-5 "
      >

        <div className="flex gap-4 items-center">
          <Button
          ref={menuToggleRef}
          type="button" 
          onClick={onToggle} 
          className="md:hidden" 
          ariaLabel={isSidebarOpen ? "Fechar menu lateral" : "Abrir menu lateral"}
          ariaExpanded={isSidebarOpen}
          ariaControls="sidebar-menu"
          >
            <Icon name="menu" color="text-green-700"/>
          </Button>
          <div className="flex gap-2">
            <span className="text-xs text-gray-600">Sobraê</span>
            <span className="text-xs" aria-hidden="true">/</span>
            <p className="text-xs text-gray-900">{children}</p>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <div className="w-8 h-8 flex justify-center items-center rounded-full border border-gray-300 bg-green-50">
            <span className="text-xs text-green-900">B</span>
          </div>
          <Button 
            type="button" 
            ariaLabel="Deslogar"
          >
            <div className="w-8 h-8 border border-gray-100 rounded-sm flex items-center justify-center">
              <Icon name="logout"/>
            </div>
          </Button>
        </div>
      </div>
    </header>

  );
}