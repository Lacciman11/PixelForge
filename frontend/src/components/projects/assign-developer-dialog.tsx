"use client";

import { useData } from "../../contexts/data-context";
import { useToast } from "../../hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import type { Project } from "../../lib/types";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { useState, useEffect } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

interface AssignDeveloperDialogProps {
  project: Project;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const getAvatarFallback = (name: string) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

export function AssignDeveloperDialog({ project, isOpen, setIsOpen }: AssignDeveloperDialogProps) {
  const { users } = useData();
  const { toast } = useToast();
  const [selectedDevs, setSelectedDevs] = useState<string[]>(project.teamIds);

  useEffect(() => {
    setSelectedDevs(project.teamIds);
  }, [project]);

  const developers = users.filter((u) => u.role === "DEVELOPER");

  const handleToggleDev = (devId: string) => {
    setSelectedDevs(prev => prev.includes(devId) ? prev.filter(id => id !== devId) : [...prev, devId]);
  }

  const handleSubmit = async () => {
    const projectRef = doc(db, "projects", project.id);
    try {
        await updateDoc(projectRef, { teamIds: selectedDevs });
        toast({
            title: "Team Updated",
            description: `The team for ${project.name} has been updated.`,
        });
        setIsOpen(false);
    } catch (error) {
        console.error("Error updating team: ", error);
        toast({
            title: "Error",
            description: "Failed to update the team. Please try again.",
            variant: "destructive",
        })
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Assign Developers to {project.name}</DialogTitle>
          <DialogDescription>Select developers to add to this project.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4 max-h-96 overflow-y-auto">
            {developers.map(dev => (
                <div key={dev.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-secondary">
                    <Checkbox
                        id={`dev-${dev.id}`}
                        checked={selectedDevs.includes(dev.id)}
                        onCheckedChange={() => handleToggleDev(dev.id)}
                    />
                    <Label htmlFor={`dev-${dev.id}`} className="flex-1 cursor-pointer">
                       <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={dev.avatarUrl} alt={dev.name} />
                            <AvatarFallback>{getAvatarFallback(dev.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-medium">{dev.name}</p>
                            <p className="text-sm text-muted-foreground">{dev.email}</p>
                        </div>
                    </div>
                    </Label>
                </div>
            ))}
        </div>
        <div className="flex justify-end pt-4">
          <Button onClick={handleSubmit}>Save Changes</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
