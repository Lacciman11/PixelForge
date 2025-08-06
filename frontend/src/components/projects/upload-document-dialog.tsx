"use client";

import { useData } from "../../contexts/data-context";
import { useAuth } from "../../contexts/auth-context";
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
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { doc, updateDoc, arrayUnion, serverTimestamp } from "firebase/firestore";
import { db, storage } from "../../lib/firebase";

interface UploadDocumentDialogProps {
  project: Project;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export function UploadDocumentDialog({ project, isOpen, setIsOpen }: UploadDocumentDialogProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
        setSelectedFile(event.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile || !user) {
        toast({ title: "No file selected", description: "Please select a file to upload.", variant: "destructive" });
        return;
    }

    setIsUploading(true);
    const storageRef = ref(storage, `projects/${project.id}/${Date.now()}_${selectedFile.name}`);

    try {
        const snapshot = await uploadBytes(storageRef, selectedFile);
        const downloadURL = await getDownloadURL(snapshot.ref);

        const newDocument = {
            id: `doc-${Date.now()}`,
            name: selectedFile.name,
            url: downloadURL,
            uploadedBy: user.id,
            uploadedAt: new Date().toISOString(),
        };

        const projectRef = doc(db, "projects", project.id);
        await updateDoc(projectRef, {
            documents: arrayUnion(newDocument)
        });

        toast({
            title: "Document Uploaded",
            description: `${selectedFile.name} has been uploaded to ${project.name}.`,
        });
        setIsOpen(false);
        setSelectedFile(null);
    } catch (error) {
        console.error("Error uploading file: ", error);
        toast({ title: "Upload Failed", description: "There was a problem uploading your file.", variant: "destructive" });
    } finally {
        setIsUploading(false);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) {
        setSelectedFile(null);
      }
    }}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload Document to {project.name}</DialogTitle>
          <DialogDescription>Select a document to upload to the project assets.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="document" className="sr-only">Document</Label>
                <div className="flex items-center justify-center w-full">
                    <label htmlFor="document-upload" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-muted">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                            <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                            <p className="text-xs text-muted-foreground">Any project document (PDF, DOCX, ZIP, etc.)</p>
                        </div>
                        <Input id="document-upload" type="file" className="hidden" onChange={handleFileChange} disabled={isUploading} />
                    </label>
                </div>
            </div>
            {selectedFile && <p className="text-sm text-center text-muted-foreground">Selected file: {selectedFile.name}</p>}
        </div>
        <div className="flex justify-end pt-4">
          <Button onClick={handleSubmit} disabled={!selectedFile || isUploading}>
            {isUploading ? "Uploading..." : "Upload File"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
