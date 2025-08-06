"use client";

import { useAuth } from "../../../contexts/auth-context";
import { DeveloperView } from "../../../components/dashboard/developer-view";
import { ProjectLeadView } from "../../../components/dashboard/project-lead-view";
import { AdminView } from "../../../components/dashboard/admin-view";

export default function ProjectsPage() {
  const { user } = useAuth();

  const renderProjects = () => {
    switch (user?.role) {
      case "ADMIN":
        return <AdminView />;
      case "PROJECT_LEAD":
        return <ProjectLeadView />;
      case "DEVELOPER":
        return <DeveloperView />;
      default:
        return <div>Invalid user role.</div>;
    }
  };

  return (
    <div className="container mx-auto">
       <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Browse and manage all projects you have access to.</p>
        </div>
      {renderProjects()}
    </div>
  );
}
