// import Project from "@/models/Project";
// import connectDB from "@/lib/db";

// export const getProjects = async () => {
//   await connectDB();

//   return await Project.find().sort({ createdAt: -1 });
// };

// export const getProjectBySlug = async (slug: string) => {
//   await connectDB();

//   return await Project.findOne({ slug });
// };

// export const createProject = async (data: any) => {
//   await connectDB();

//   return await Project.create(data);
// };

// export const updateProject = async (
//   slug: string,
//   data: any
// ) => {
//   await connectDB();

//   return await Project.findOneAndUpdate(
//     { slug },
//     data,
//     { new: true }
//   );
// };

// export const deleteProject = async (slug: string) => {
//   await connectDB();

//   return await Project.findOneAndDelete({ slug });
// };