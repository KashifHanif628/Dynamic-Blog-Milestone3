'use client';

import { usePathname } from "next/navigation";
import { blogs } from "../../lib/data";
import CommentSection from "../../components/CommentSection";

const BlogPost = () => {
  const pathname = usePathname(); // Get the current URL path
  const slug = pathname.split("/").pop(); // Extract the slug from the URL

  const blog = blogs.find((blog) => blog.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <h1 className="text-2xl font-bold text-red-500">Blog Not Found!</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto p-4 ">
        <img
          src={blog.Image}
          alt={blog.title}
          width={800} height={22}
          className=" object-cover rounded"
        />
        <h1 className="text-3xl font-bold mt-4 text-white">{blog.title}</h1>
        <p className="mt-4 text-white">{blog.content}</p>
        <CommentSection />
      </div>
    </div>
  );
};

export default BlogPost;
