"use client";

import type { ProjectDocument } from "../../lib/types";
import { useData } from "../../contexts/data-context";
import { formatDistanceToNow, parseISO } from "date-fns";
import { FileText, FileArchive, File, Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

interface DocumentListProps {
  documents: ProjectDocument[];
}

const getFileIcon = (fileName: string) => {
  if (fileName.endsWith(".pdf")) return <FileText className="h-6 w-6 text-red-500" />;
  if (fileName.endsWith(".zip")) return <FileArchive className="h-6 w-6 text-yellow-500" />;
  if (fileName.endsWith(".docx")) return <FileText className="h-6 w-6 text-blue-500" />;
  return <File className="h-6 w-6 text-gray-500" />;
};

export function DocumentList({ documents }: DocumentListProps) {
  const { findUserById } = useData();
  
  if (documents.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">No documents have been uploaded for this project yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {documents.map((doc) => {
            const uploader = findUserById(doc.uploadedBy);
            return (
              <li key={doc.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary">
                <div className="flex items-center gap-4">
                  {getFileIcon(doc.name)}
                  <div>
                    <p className="font-semibold">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">
                      Uploaded by {uploader?.name || "Unknown"}{" "}
                      {formatDistanceToNow(parseISO(doc.uploadedAt), { addSuffix: true })}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <a href={doc.url} download>
                    <Download className="h-4 w-4" />
                  </a>
                </Button>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}
