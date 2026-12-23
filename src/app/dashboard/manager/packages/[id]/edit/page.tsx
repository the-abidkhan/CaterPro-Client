
import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import EditPackageForm from "@/components/dashboard/manager/EditPackageForm";

type EditPackagePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPackagePage({
  params,
}: EditPackagePageProps) {
  const { id } = await params;

  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <EditPackageForm packageId={id} />
        </div>
      </main>
    </div>
  );
}
