
'use client';
import Image from "next/image";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import React, { useContext, useEffect } from "react";
import { useRouter } from 'next/navigation';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { users } from "@/lib/data";
import { AddUserDialog } from "@/components/add-user-dialog";
import { EditUserDialog } from "@/components/edit-user-dialog";
import type { User } from "@/lib/types";
import { AuthContext } from "@/contexts/auth-context";

const roleVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
    'facility-manager': "default",
    technician: "secondary",
    "super-user": "destructive",
};

export default function AdminPage() {
    const [isAddUserDialogOpen, setIsAddUserDialogOpen] = React.useState(false);
    const [isEditUserDialogOpen, setIsEditUserDialogOpen] = React.useState(false);
    const [selectedUser, setSelectedUser] = React.useState<User | null>(null);
    const [userList, setUserList] = React.useState<User[]>(users);
    const authContext = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (authContext?.user?.role === 'technician') {
            router.push('/dashboard');
        }
    }, [authContext?.user, router]);


    if (authContext?.user?.role === 'technician') {
        return <p>Unauthorized</p>;
    }

    const handleUserAdded = (newUser: User) => {
        setUserList(prevUsers => [...prevUsers, newUser]);
    };

    const handleUserUpdated = (updatedUser: User) => {
        setUserList(userList.map(user => user.uid === updatedUser.uid ? updatedUser : user));
    }

    const openEditDialog = (user: User) => {
        setSelectedUser(user);
        setIsEditUserDialogOpen(true);
    }

  return (
    <div className="flex flex-col gap-4">
        <AddUserDialog 
            isOpen={isAddUserDialogOpen}
            onClose={() => setIsAddUserDialogOpen(false)}
            onUserAdded={handleUserAdded}
        />
        {selectedUser && (
            <EditUserDialog
                isOpen={isEditUserDialogOpen}
                onClose={() => setIsEditUserDialogOpen(false)}
                user={selectedUser}
                onUserUpdated={handleUserUpdated}
            />
        )}
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">User Management</h1>
        <div className="ml-auto flex items-center gap-2">
            <Button size="sm" className="h-8 gap-1" onClick={() => setIsAddUserDialogOpen(true)}>
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add User
                </span>
            </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>
            Manage your team and their roles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Avatar</span>
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userList.map((user) => (
                <TableRow key={user.uid}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt="User avatar"
                      className="aspect-square rounded-full object-cover"
                      height="40"
                      src={user.avatar}
                      width="40"
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    {user.name}
                  </TableCell>
                  <TableCell>
                    {user.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant={roleVariant[user.role] || "outline"} className="capitalize">
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openEditDialog(user)}>Edit User</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Remove User
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter>
          <div className="text-xs text-muted-foreground">
            Showing <strong>1-{userList.length}</strong> of <strong>{userList.length}</strong>{" "}
            users
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
