import { blogs } from "../lib/data";
import Link from "next/link";
import Image from "next/image";

const BlogList = () => (
  <div className="min-h-screen bg-gray-100">
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">My Blog</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {blogs.map((blog) => (
          <div key={blog.slug} className="bg-white shadow rounded p-4">
            <Image
              src={blog.Image}
              alt={blog.title}
              width={500} height={400}
              className=" object-cover rounded"
            />
            <h2 className="text-xl font-semibold mt-2">{blog.title}</h2>
            <p className="text-gray-600 mt-1">{blog.content.slice(0, 50)}...</p>
            <Link href={`/blog/${blog.slug}`}>
              <span className="text-blue-500 mt-2 inline-block hover:underline">
                Read More
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default BlogList;
