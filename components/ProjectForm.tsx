"use client";

import { useState } from "react";

interface GalleryItem {
  image: string;
  title: string;
  description: string;
  alt: string;
}

export default function ProjectForm({
  onSuccess,
}: {
  onSuccess: () => void;
}) {
  const initialGalleryItem: GalleryItem = {
    image: "",
    title: "",
    description: "",
    alt: "",
  };

  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    slug: "",
    title: "",
    thumbnail: "",
    description: "",
    year: new Date().getFullYear(),
    featured: false,
    gallery: [initialGalleryItem],
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        setIsLoading(false);
        return;
      }

      setForm({
        slug: "",
        title: "",
        thumbnail: "",
        description: "",
        year: new Date().getFullYear(),
        featured: false,
        gallery: [initialGalleryItem],
      });

      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  function updateGallery(
    index: number,
    field: keyof GalleryItem,
    value: string
  ) {
    const gallery = [...form.gallery];
    gallery[index] = {
      ...gallery[index],
      [field]: value,
    };
    setForm({ ...form, gallery });
  }

  function addGalleryItem() {
    setForm({
      ...form,
      gallery: [...form.gallery, { ...initialGalleryItem }],
    });
  }

  function removeGalleryItem(index: number) {
    if (form.gallery.length === 1) return;
    setForm({
      ...form,
      gallery: form.gallery.filter((_, i) => i !== index),
    });
  }

  // Helper class for standardized inputs
  const inputClassName =
    "w-full px-4 py-2 mt-1 text-gray-900 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow";
  const labelClassName = "block text-sm font-medium text-gray-700";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl mx-auto p-8 space-y-8 bg-white border border-gray-200 rounded-2xl shadow-sm"
    >
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Create New Project</h1>
        <p className="text-sm text-gray-500 mb-6">Fill in the details below to add a new project to your portfolio.</p>
      </div>

      {/* Main Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="title" className={labelClassName}>Project Title</label>
          <input
            id="title"
            required
            className={inputClassName}
            placeholder="e.g. E-Commerce Platform"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="slug" className={labelClassName}>URL Slug</label>
          <input
            id="slug"
            required
            className={inputClassName}
            placeholder="e.g. e-commerce-platform"
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="thumbnail" className={labelClassName}>Thumbnail URL</label>
          <input
            id="thumbnail"
            type="url"
            className={inputClassName}
            placeholder="https://example.com/image.jpg"
            value={form.thumbnail}
            onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="description" className={labelClassName}>Description</label>
          <textarea
            id="description"
            required
            className={inputClassName}
            rows={4}
            placeholder="Describe the project..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="year" className={labelClassName}>Year</label>
          <input
            id="year"
            type="number"
            required
            className={inputClassName}
            value={form.year}
            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
          />
        </div>

        <div className="flex items-center mt-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            <span className="text-sm font-medium text-gray-900">Feature this project on the homepage</span>
          </label>
        </div>
      </div>

      <hr className="border-gray-200" />

      {/* Gallery Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Gallery Images</h2>
            <p className="text-sm text-gray-500">Add images to showcase the project.</p>
          </div>
          <button
            type="button"
            onClick={addGalleryItem}
            className="px-4 py-2 text-sm font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
          >
            + Add Image
          </button>
        </div>

        <div className="space-y-4">
          {form.gallery.map((item, index) => (
            <div
              key={index}
              className="relative p-6 bg-gray-50 border border-gray-200 rounded-xl space-y-4 transition-all hover:border-gray-300"
            >
              {form.gallery.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeGalleryItem(index)}
                  className="absolute top-4 right-4 text-sm font-medium text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors"
                >
                  Remove
                </button>
              )}
              
              <h3 className="text-sm font-medium text-gray-700 mb-2">Image {index + 1}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelClassName}>Image URL</label>
                  <input
                    type="url"
                    className={inputClassName}
                    placeholder="https://example.com/gallery-img.jpg"
                    value={item.image}
                    onChange={(e) => updateGallery(index, "image", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClassName}>Title</label>
                  <input
                    className={inputClassName}
                    placeholder="Image Title"
                    value={item.title}
                    onChange={(e) => updateGallery(index, "title", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClassName}>Alt Text</label>
                  <input
                    className={inputClassName}
                    placeholder="Screen reader description"
                    value={item.alt}
                    onChange={(e) => updateGallery(index, "alt", e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClassName}>Caption / Description</label>
                  <textarea
                    className={inputClassName}
                    rows={2}
                    placeholder="Brief description of this image"
                    value={item.description}
                    onChange={(e) => updateGallery(index, "description", e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className={`px-8 py-3 font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? "Creating Project..." : "Create Project"}
        </button>
      </div>
    </form>
  );
}