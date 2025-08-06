import type { User, Project, Role } from "./types";

// This data is now for reference and seeding, not used directly by the app.
// The app will fetch data from Firestore.

export const users: User[] = [
  {
    id: "user-1",
    name: "Alex Draco",
    email: "admin@pixelforge.dev",
    role: "ADMIN",
    avatarUrl: "https://placehold.co/100x100/A020F0/FFFFFF/png?text=AD",
  },
  {
    id: "user-2",
    name: "Brynn Luna",
    email: "lead@pixelforge.dev",
    role: "PROJECT_LEAD",
    avatarUrl: "https://placehold.co/100x100/4B0082/FFFFFF/png?text=BL",
  },
  {
    id: "user-3",
    name: "Caleb Voss",
    email: "dev1@pixelforge.dev",
    role: "DEVELOPER",
    avatarUrl: "https://placehold.co/100x100/6A0DAD/FFFFFF/png?text=CV",
  },
  {
    id: "user-4",
    name: "Dana Solaris",
    email: "dev2@pixelforge.dev",
    role: "DEVELOPER",
    avatarUrl: "https://placehold.co/100x100/8A2BE2/FFFFFF/png?text=DS",
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    name: "Project Chronos",
    description: "A time-bending puzzle adventure game.",
    deadline: new Date(new Date().setDate(new Date().getDate() + 60)).toISOString(),
    status: "Active",
    projectLeadId: "user-2",
    teamIds: ["user-3", "user-4"],
    documents: [
      {
        id: "doc-1",
        name: "Game Design Document v1.pdf",
        url: "#",
        uploadedBy: "user-2",
        uploadedAt: new Date(new Date().setDate(new Date().getDate() - 10)).toISOString(),
      },
      {
        id: "doc-2",
        name: "Character Concepts.zip",
        url: "#",
        uploadedBy: "user-1",
        uploadedAt: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
      },
    ],
  },
  {
    id: "proj-2",
    name: "Project Nebula",
    description: "A sci-fi RPG set in a distant galaxy.",
    deadline: new Date(new Date().setDate(new Date().getDate() + 120)).toISOString(),
    status: "Active",
    projectLeadId: "user-2",
    teamIds: ["user-4"],
    documents: [
       {
        id: "doc-3",
        name: "World-building Bible.docx",
        url: "#",
        uploadedBy: "user-2",
        uploadedAt: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
      },
    ],
  },
  {
    id: "proj-3",
    name: "Arcade Overload",
    description: "A collection of retro-style mini-games.",
    deadline: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
    status: "Completed",
    projectLeadId: "user-2",
    teamIds: ["user-3"],
    documents: [],
  },
];
