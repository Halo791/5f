"use client";

import { useAuth } from "@/hooks/use-auth";
import { userProfile } from "@/lib/data";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { User as UserIcon } from "lucide-react";
import LoadingSpinner from "@/components/loading-spinner";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const avatarImage = PlaceHolderImages.find(p => p.id === 'user-avatar');

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <p>Please log in to view your profile.</p>;
  }
  
  const userInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : <UserIcon className="h-8 w-8" />;
  const userAvatarUrl = user.photoURL || avatarImage?.imageUrl;


  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          Member Profile
        </h1>
        <p className="text-muted-foreground">
          View and manage your personal information.
        </p>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
          <CardDescription>
            Your information as a member of the cooperative.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
             <Avatar className="h-20 w-20">
              {userAvatarUrl &&
                <AvatarImage src={userAvatarUrl} alt={user.displayName || 'User Avatar'} data-ai-hint={avatarImage?.imageHint} />
              }
              <AvatarFallback className="text-3xl">{userInitial}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1.5">
              <h2 className="text-2xl font-semibold font-headline">{user.displayName}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <Separator />
          
          <div className="grid gap-6 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="memberId">Member ID</Label>
              <Input id="memberId" value={userProfile.memberId} readOnly />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="joinDate">Join Date</Label>
              <Input id="joinDate" value={new Date(userProfile.joinDate).toLocaleDateString()} readOnly />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" value={userProfile.phone} readOnly />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" value={userProfile.address} readOnly />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
