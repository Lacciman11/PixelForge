"use client";

import { useData } from "../../contexts/data-context";
import { useAuth } from "../../contexts/auth-context";
import { ProjectCard } from "../projects/project-card";
import type { Project } from "../../lib/types";

export function DeveloperView() {
  const { user } = useAuth();
  const { projects } = useData();

  if (!user) return null;

  const assignedProjects = projects.filter(
    (p) => p.status === "Active" && p.teamIds.includes(user.id)
  );

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-4">My Active Projects</h2>
      {assignedProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {assignedProjects.map((project: Project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px]">
          <h3 className="text-xl font-semibold tracking-tight">No active projects</h3>
          <p className="text-sm text-muted-foreground mt-2">You are not currently assigned to any active projects.</p>
        </div>
      )}
    </div>
  );
}
