"use client";

import type { User, Role } from "../../lib/types";
import { useData } from "../../contexts/data-context";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { MoreHorizontal } from "lucide-react";
import { useToast } from "../../hooks/use-toast";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";

const getAvatarFallback = (name: string) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

// const roleColors: { [key in Role]: string } = {
//     ADMIN: "bg-red-500 text-white",
//     PROJECT_LEAD: "bg-accent text-accent-foreground",
//     DEVELOPER: "bg-primary text-primary-foreground",
// };
const roleColors: { [key in Role]: string } = {
  ADMIN: "bg-green-600 text-white", // strong and attention-grabbing
  PROJECT_LEAD: "bg-yellow-500 text-black", // high visibility, leadership feel
  DEVELOPER: "bg-blue-600 text-white", // calm and trustworthy
};


export function UserTable() {
  const { users } = useData();
  const { toast } = useToast();

  const handleRoleChange = async (userId: string, role: Role) => {
    const userRef = doc(db, "users", userId);
    try {
        await updateDoc(userRef, { role });
        toast({
            title: "User Role Updated",
            description: `The user role has been successfully changed to ${role}.`
        });
    } catch(error) {
        toast({ title: "Error", description: "Failed to update user role.", variant: "destructive" });
    }
  };

  const handleDeleteUser = async (userId: string) => {
    // Note: This only deletes the user from Firestore, not from Firebase Auth.
    // A complete solution would involve a Cloud Function to delete the auth user.
     const userRef = doc(db, "users", userId);
     try {
        await deleteDoc(userRef);
        toast({
            title: "User Deleted",
            description: "The user has been successfully deleted from Firestore.",
            variant: "destructive",
        });
     } catch(error) {
        toast({ title: "Error", description: "Failed to delete user.", variant: "destructive" });
     }
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>{getAvatarFallback(user.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                </div>
              </TableCell>
              <TableCell>
                <Badge className={roleColors[user.role]}>{user.role}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'ADMIN')}>Set as Admin</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'PROJECT_LEAD')}>Set as Project Lead</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleRoleChange(user.id, 'DEVELOPER')}>Set as Developer</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-500" onClick={() => handleDeleteUser(user.id)}>Delete User</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
