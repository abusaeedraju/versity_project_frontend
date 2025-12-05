import DashboardLayout from "@/components/layout/DashboardLayout/DashboardLayout";
import WithSubAdmin from "@/role-wrappers/WithSubAdmin";
import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    <WithSubAdmin>
      <DashboardLayout>{children}</DashboardLayout>
    </WithSubAdmin>
  );
};

export default layout;
