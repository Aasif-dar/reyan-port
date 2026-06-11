"use client";

import Link from "next/link";

interface Project {
  _id: string;
  slug: string;
  title: string;
  thumbnail: string;
  description: string;
  year: number;
  featured: boolean;
}

interface ProjectTableProps {
  projects: Project[];
  onRefresh: () => void;
}

export default function ProjectTable({
  projects,
  onRefresh,
}: ProjectTableProps) {
  async function remove(slug: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      const res = await fetch(`/api/projects/${slug}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete project");
      }

      onRefresh();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
  }

  return (
    <table className="w-full border border-collapse">
      <thead>
        <tr className="border-b">
          <th className="p-3 text-left">Thumbnail</th>
          <th className="p-3 text-left">Title</th>
          <th className="p-3 text-left">Year</th>
          <th className="p-3 text-left">Featured</th>
          <th className="p-3 text-left">Edit</th>
          <th className="p-3 text-left">Delete</th>
        </tr>
      </thead>

      <tbody>
        {projects.map((project) => (
          <tr key={project._id} className="border-b">
            <td className="p-3">
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-20 h-20 object-cover rounded"
              />
            </td>

            <td className="p-3">{project.title}</td>

            <td className="p-3">{project.year}</td>

            <td className="p-3">
              {project.featured ? "Yes" : "No"}
            </td>

            <td className="p-3">
              <Link
                href={`/admin/projects/${project.slug}/edit`}
                className="text-blue-500"
              >
                Edit
              </Link>
            </td>

            <td className="p-3">
              <button
                onClick={() => remove(project.slug)}
                className="text-red-500"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}