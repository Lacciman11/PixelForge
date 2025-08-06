"use client";
import Link from "next/link";
import { format, formatDistanceToNow, parseISO } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useData } from "../../contexts/data-context";
import type { Project, User } from "../../lib/types";
import { Button } from "../ui/button";
import { useAuth } from "../../contexts/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { MoreVertical, UserPlus, Upload, CheckCircle, RotateCcw } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  onAssignClick?: (project: Project) => void;
  onUploadClick?: (project: Project) => void;
  onSetStatus?: (projectId: string, status: "Active" | "Completed") => void;
}

export function ProjectCard({ project, onAssignClick, onUploadClick, onSetStatus }: ProjectCardProps) {
  const { user } = useAuth();
  const { findUserById } = useData();

  const projectLead = findUserById(project.projectLeadId);
  const teamMembers = project.teamIds.map(findUserById).filter(Boolean) as User[];
  const deadline = parseISO(project.deadline);
  const now = new Date();
  const totalDuration = deadline.getTime() - now.getTime() + 100 * 24 * 60 * 60 * 1000;
  const timePassed = now.getTime() - (now.getTime() - 50 * 24 * 60 * 60 * 1000);
  const progress = project.status === 'Completed' ? 100 : Math.max(0, Math.min(100, (timePassed / totalDuration) * 100));


  const getAvatarFallback = (name: string) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <Card className="flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <Badge variant={project.status === "Active" ? "default" : "secondary"} className={project.status === 'Completed' ? 'bg-green-600 text-white' : 'bg-primary'}>
              {project.status}
            </Badge>
            <CardTitle className="mt-2 text-xl">
              <Link href={`/projects/${project.id}`} className="hover:underline">
                {project.name}
              </Link>
            </CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </div>
          {(user?.role === 'ADMIN' && onSetStatus) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {project.status === 'Active' ? (
                  <DropdownMenuItem onClick={() => onSetStatus(project.id, 'Completed')}>
                    <CheckCircle className="mr-2 h-4 w-4"/>
                    Mark as Completed
                  </DropdownMenuItem>
                ) : (
                   <DropdownMenuItem onClick={() => onSetStatus(project.id, 'Active')}>
                     <RotateCcw className="mr-2 h-4 w-4"/>
                    Mark as Active
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Deadline</p>
            <p className="font-semibold">{format(deadline, "MMMM d, yyyy")}</p>
            <p className="text-xs text-muted-foreground">{formatDistanceToNow(deadline, { addSuffix: true })}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Progress</p>
            <Progress value={progress} />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Team</p>
            <div className="flex items-center space-x-2">
              {projectLead && (
                 <Avatar className="h-8 w-8 border-2 border-accent">
                    <AvatarImage src={projectLead.avatarUrl} />
                    <AvatarFallback>{getAvatarFallback(projectLead.name)}</AvatarFallback>
                  </Avatar>
              )}
               <div className="flex -space-x-2 overflow-hidden">
                {teamMembers.map(member => (
                  <Avatar key={member.id} className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={member.avatarUrl} />
                    <AvatarFallback>{getAvatarFallback(member.name)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
         {user?.role === 'PROJECT_LEAD' && onAssignClick && (
            <Button variant="outline" size="sm" onClick={() => onAssignClick(project)}>
              <UserPlus className="mr-2 h-4 w-4"/> Assign
            </Button>
          )}
         {(user?.role === 'PROJECT_LEAD' || user?.role === 'ADMIN') && onUploadClick && (
            <Button variant="outline" size="sm" onClick={() => onUploadClick(project)}>
              <Upload className="mr-2 h-4 w-4"/> Upload
            </Button>
          )}
      </CardFooter>
    </Card>
  );
}
