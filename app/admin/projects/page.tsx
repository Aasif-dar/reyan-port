"use client";

import { useEffect, useState } from "react";
import ProjectForm from "@/components/ProjectForm";
import ProjectTable from "@/components/ProjectTable";

export interface GalleryItem {
  image: string;
  title?: string;
  description?: string;
  alt?: string;
}

export interface Project {
  _id: string;
  slug: string;
  title: string;
  thumbnail: string;
  description: string;
  gallery: GalleryItem[];
  year: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchProjects() {
    try {
      setLoading(true);

      const res = await fetch("/api/projects", {
        cache: "no-store",
      });

      const data = await res.json();

      setProjects(data.data || []);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-10 space-y-10">
      <h1 className="text-4xl font-bold">
        Projects Admin
      </h1> 

      <ProjectForm onSuccess={fetchProjects} />

      {loading ? (
        <p>Loading projects...</p>
      ) : (
        <ProjectTable
          projects={projects}
          onRefresh={fetchProjects}
        />
      )}
    </div>
  );
}