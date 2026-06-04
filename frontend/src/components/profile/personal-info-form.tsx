"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { updateProfile } from "@/lib/mock/admin-profile";
import type { AdminProfile } from "@/types";

interface PersonalInfoFormProps {
  profile: AdminProfile;
}

export function PersonalInfoForm({ profile }: PersonalInfoFormProps) {
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [bio, setBio] = useState(profile.bio);
  const [jobTitle, setJobTitle] = useState(profile.jobTitle);
  const [department, setDepartment] = useState(profile.department);
  const [location, setLocation] = useState(profile.location);
  const [submitting, setSubmitting] = useState(false);

  // Sync external mutations (e.g., reset on parent change)
  useEffect(() => {
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setBio(profile.bio);
    setJobTitle(profile.jobTitle);
    setDepartment(profile.department);
    setLocation(profile.location);
  }, [profile]);

  const isDirty =
    firstName !== profile.firstName ||
    lastName !== profile.lastName ||
    email !== profile.email ||
    phone !== profile.phone ||
    bio !== profile.bio ||
    jobTitle !== profile.jobTitle ||
    department !== profile.department ||
    location !== profile.location;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    setSubmitting(true);
    updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      bio: bio.trim(),
      jobTitle: jobTitle.trim(),
      department: department.trim(),
      location: location.trim(),
    });
    setSubmitting(false);
    toast.success("Profile updated");
  };

  const handleReset = () => {
    setFirstName(profile.firstName);
    setLastName(profile.lastName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setBio(profile.bio);
    setJobTitle(profile.jobTitle);
    setDepartment(profile.department);
    setLocation(profile.location);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal information</CardTitle>
        <CardDescription>
          Update your personal details. Email is used for login and notifications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="firstName" label="First name">
              <Input
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                maxLength={50}
              />
            </Field>
            <Field id="lastName" label="Last name">
              <Input
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                maxLength={50}
              />
            </Field>
            <Field id="email" label="Email" hint="Used for sign-in and notifications">
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>
            <Field id="phone" label="Phone" hint="Optional, for SMS alerts">
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
              />
            </Field>
            <Field id="jobTitle" label="Job title">
              <Input
                id="jobTitle"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                maxLength={80}
              />
            </Field>
            <Field id="department" label="Department">
              <Input
                id="department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                maxLength={80}
              />
            </Field>
            <Field id="location" label="Location" className="sm:col-span-2">
              <Input
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City, Country"
                maxLength={120}
              />
            </Field>
          </div>

          <Field id="bio" label="Bio" hint="Short description visible on your profile">
            <Textarea
              id="bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              maxLength={280}
              className="resize-none"
              placeholder="Tell your team a bit about yourself..."
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              {bio.length}/280 characters
            </p>
          </Field>

          <div className="flex items-center justify-end gap-2 border-t pt-4">
            <Button
              type="button"
              variant="ghost"
              onClick={handleReset}
              disabled={!isDirty || submitting}
            >
              Discard changes
            </Button>
            <Button type="submit" disabled={!isDirty || submitting}>
              <Save className="mr-1.5 size-3.5" />
              {submitting ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({
  id,
  label,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="text-xs font-semibold">
        {label}
      </Label>
      <div className="mt-1.5">{children}</div>
      {hint && <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>}
    </div>
  );
}
