"use client";

import { useAuth } from "../../../contexts/auth-context";
import { UserTable } from "../../../components/users/user-table";
import { Button } from "../../../components/ui/button";
import { PlusCircle } from "lucide-react";
import { useState } from "react";
import { AddUserDialog } from "../../../components/users/add-user-dialog";

export default function UserManagementPage() {
  const { user } = useAuth();
  const [isAddUserOpen, setAddUserOpen] = useState(false);

  if (user?.role !== "ADMIN") {
    return (
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold">Access Denied</h1>
        <p>You do not have permission to view this page.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
            <p className="text-muted-foreground">Add, edit, and manage user accounts.</p>
        </div>
        <Button onClick={() => setAddUserOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add User
        </Button>
      </div>
      
      <UserTable />
      <AddUserDialog isOpen={isAddUserOpen} setIsOpen={setAddUserOpen} />
    </div>
  );
}
