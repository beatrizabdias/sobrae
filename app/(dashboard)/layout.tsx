import type { ReactNode } from "react";
import DashboardLayoutClient from "./DashboardLayoutClient";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <DashboardLayoutClient >
      {children}
    </DashboardLayoutClient>
  );
}