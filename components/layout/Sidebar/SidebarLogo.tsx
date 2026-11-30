import Icon from "@/components/ui/Icon";

export default function SidebarLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center justify-center rounded-full border border-green-200 p-1">
        <Icon name="logo" />
      </div>

      <h1 className="text-2xl font-bold font-serif">
        sobra<span className="text-green-800">ê</span>
      </h1>
    </div>
  );
}