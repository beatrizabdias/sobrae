import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";


type SidebarLogoProps = {
  onClose: () => void;
}

export default function SidebarLogo({ onClose }: SidebarLogoProps) {
  return (
    <div className="flex justify-between items-center pr-6">
      <div className="flex gap-2 items-center justify-center">
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-green-200 p-1">
          <Icon name="logo" />
        </div>
        <span className="text-2xl font-bold font-serif">
          sobra<span className="text-green-800">ê</span>
        </span>
      </div>
      <div className="md:hidden">
        <Button 
          type="button" 
          onClick={onClose} 
          ariaLabel="Fechar sidebar"
          ariaControls="sidebar-menu"
        >
          <Icon name="close"></Icon>
        </Button>
      </div>
    </div>
  );
}