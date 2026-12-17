import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export default function SidebarUser () {
  return (
    <footer className="flex justify-between">
      <div className="flex justify-center items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-400 bg-green-50">
          <span className="text-[10px] text-green-800">B</span>
        </div>

        <div className="flex justify-between gap-6">
          <div className="flex flex-col gap-0">
            <span className="text-[11px] font-bold">bia</span>
            <span className="text-[9px] text-gray-600">Seu espaço financeiro</span>
          </div>
          <Button 
            type="button"   
            ariaLabel="Mostrar mais informações"
          >
            <Icon name="more"/>
          </Button>
        </div>
      </div>
    </footer>
  );
}