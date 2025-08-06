export type Role = "ADMIN" | "PROJECT_LEAD" | "DEVELOPER";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl: string;
  // This is now handled by Firebase Auth and should not be stored here
  // password?: string; 
};

export type ProjectDocument = {
  id: string;
  name: string;
  url: string;
  uploadedBy: string; // User ID
  uploadedAt: string; // ISO Date string
};

export type Project = {
  id: string;
  name: string;
  description: string;
  deadline: string; // ISO Date string
  status: "Active" | "Completed";
  projectLeadId: string; // User ID
  teamIds: string[]; // User IDs
  documents: ProjectDocument[];
};
