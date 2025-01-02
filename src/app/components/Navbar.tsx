import Link from "next/link";

const Navbar = () => (
  <nav className="bg-gradient-to-r from-blue-500 to-green-500 text-white py-4 shadow-md">
    <div className="container mx-auto flex justify-between items-center">
      {/* Logo */}
      <h1 className="text-2xl font-extrabold tracking-wide">
        🌿 My Blog Website
      </h1>

      {/* Navigation Links */}
      <div className="space-x-6">
        <Link
          href="/"
          className="text-lg font-medium hover:text-yellow-300 transition duration-300"
        >
          Home
        </Link>
        <Link
          href="/blog"
          className="text-lg font-medium hover:text-yellow-300 transition duration-300"
        >
          My Blog
        </Link>
      </div>
    </div>
  </nav>
);

export default Navbar;
