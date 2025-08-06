"use client";

import { useData } from "../../../../contexts/data-context";
import { notFound } from "next/navigation";
import { format, parseISO } from "date-fns";
import { Calendar, CheckCircle, Loader2 } from "lucide-react";
import { Badge } from "../../../../components/ui/badge";
import { TeamMembers } from "../../../../components/projects/team-members";
import { DocumentList } from "../../../../components/projects/document-list";
import type { User } from "../../../../lib/types";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const { findProjectById, findUserById } = useData();
  const project = findProjectById(params.id);

  if (!project) {
    return notFound();
  }

  const projectLead = findUserById(project.projectLeadId);
  const teamMembers = project.teamIds.map(findUserById).filter(Boolean) as User[];

  return (
    <div className="container mx-auto">
      <div className="space-y-4 mb-8">
        <Badge variant={project.status === "Active" ? "default" : "secondary"} className={`w-fit ${project.status === 'Completed' ? 'bg-green-600 text-white' : 'bg-primary'}`}>
          {project.status === "Active" ? 
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 
            <CheckCircle className="mr-2 h-4 w-4" />
          }
          {project.status}
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">{project.name}</h1>
        <p className="text-lg text-muted-foreground">{project.description}</p>
        <div className="flex items-center text-muted-foreground">
          <Calendar className="mr-2 h-4 w-4" />
          <span>Deadline: {format(parseISO(project.deadline), "PPP")}</span>
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <DocumentList documents={project.documents} />
        </div>
        <div className="space-y-8">
          {projectLead && <TeamMembers lead={projectLead} members={teamMembers} />}
        </div>
      </div>
    </div>
  );
}
