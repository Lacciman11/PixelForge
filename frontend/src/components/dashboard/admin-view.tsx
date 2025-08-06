"use client";

import { useData } from "../../contexts/data-context";
import type { Project } from "../../lib/types";
import { ProjectCard } from "../projects/project-card";
import { Button } from "../ui/button";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { AddProjectDialog } from "../projects/add-project-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

export function AdminView() {
  const { projects } = useData();
  const [isAddProjectOpen, setAddProjectOpen] = useState(false);

  const activeProjects = projects.filter((p) => p.status === "Active");
  const completedProjects = projects.filter((p) => p.status === "Completed");

  const handleSetStatus = async (projectId: string, status: "Active" | "Completed") => {
    const projectRef = doc(db, "projects", projectId);
    await updateDoc(projectRef, { status });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">All Projects</h2>
        <Button onClick={() => setAddProjectOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      </div>

      <Tabs defaultValue="active">
        <TabsList>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="active">
          {activeProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-4">
              {activeProjects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} onSetStatus={handleSetStatus} />
              ))}
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px] mt-4">
              <h3 className="text-xl font-semibold tracking-tight">No active projects</h3>
              <p className="text-sm text-muted-foreground mt-2">Create a new project to get started.</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="completed">
           {completedProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-4">
              {completedProjects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} onSetStatus={handleSetStatus} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center h-[400px] mt-4">
              <h3 className="text-xl font-semibold tracking-tight">No completed projects</h3>
              <p className="text-sm text-muted-foreground mt-2">Mark an active project as complete.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      <AddProjectDialog isOpen={isAddProjectOpen} setIsOpen={setAddProjectOpen} />
    </div>
  );
}
