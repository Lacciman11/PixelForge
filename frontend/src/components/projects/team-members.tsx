"use client";

import type { User } from "../../lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

interface TeamMembersProps {
  lead: User;
  members: User[];
}

const getAvatarFallback = (name: string) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

function UserAvatar({ user, isLead = false }: { user: User; isLead?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar className={`h-10 w-10 ${isLead ? 'border-2 border-accent' : ''}`}>
        <AvatarImage src={user.avatarUrl} alt={user.name} />
        <AvatarFallback>{getAvatarFallback(user.name)}</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-semibold">{user.name}</p>
        <p className="text-sm text-muted-foreground">{isLead ? "Project Lead" : user.role}</p>
      </div>
    </div>
  );
}

export function TeamMembers({ lead, members }: TeamMembersProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
            <UserAvatar user={lead} isLead />
            {members.map(member => (
                <UserAvatar key={member.id} user={member} />
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
