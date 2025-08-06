"use client";

import { useData } from "../../contexts/data-context";
import { useAuth } from "../../contexts/auth-context";
import { ProjectCard } from "../projects/project-card";
import type { Project } from "../../lib/types";
import { useState } from "react";
import { AssignDeveloperDialog } from "../projects/assign-developer-dialog";
import { UploadDocumentDialog } from "../projects/upload-document-dialog";

export function ProjectLeadView() {
  const { user } = useAuth();
  const { projects } = useData();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isAssignOpen, setAssignOpen] = useState(false);
  const [isUploadOpen, setUploadOpen] = useState(false);

  if (!user) return null;

  const ledProjects = projects.filter((p) => p.projectLeadId === user.id && p.status === 'Active');

  const handleAssignClick = (project: Project) => {
    setSelectedProject(project);
    setAssignOpen(true);
  };

  const handleUploadClick = (project: Project) => {
    setSelectedProject(project);
    setUploadOpen(true);
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight mb-4">My Led Projects</h2>
      {ledProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ledProjects.map((project: Project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onAssignClick={handleAssignClick}
              onUploadClick={handleUploadClick}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px]">
          <h3 className="text-xl font-semibold tracking-tight">No projects to lead</h3>
          <p className="text-sm text-muted-foreground mt-2">You are not currently leading any active projects.</p>
        </div>
      )}

      {selectedProject && (
        <>
          <AssignDeveloperDialog
            project={selectedProject}
            isOpen={isAssignOpen}
            setIsOpen={setAssignOpen}
          />
          <UploadDocumentDialog
            project={selectedProject}
            isOpen={isUploadOpen}
            setIsOpen={setUploadOpen}
          />
        </>
      )}
    </div>
  );
}
