import Image from "next/image";

const Home = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-100 to-green-100">
    {/* Header Section */}
    <div className="container mx-auto p-8 text-center">
      <h1 className="text-5xl font-extrabold text-green-800 mb-6">
        Welcome to My Nature Blog
      </h1>
      <p className="text-xl text-gray-700 max-w-2xl mx-auto">
        Discover breathtaking landscapes, explore serene beaches, towering
        mountains, and lush forests. Dive into the wonders of nature and stay
        inspired.
      </p>
    </div>

    {/* Highlighted Categories */}
    <div className="container mx-auto p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Explore the Beauty of Nature
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Forest Section */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <Image
            src="/images/lush-green-forest.jpg"
            alt="Forest"
            width={200} height={52}
            className="w-full  object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-green-700">Lush Forests</h3>
            <p className="text-gray-600 mt-2">
              Discover the calming and magical beauty of green forests, filled
              with life and tranquility.
            </p>
          </div>
        </div>

        {/* Beach Section */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <Image
            src="/images/Serene-Beaches.jpg"
            alt="Beach"
            width={200} height={52}
            className="w-full  object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-blue-700">Serene Beaches</h3>
            <p className="text-gray-600 mt-2">
              Feel the soft sand under your feet and listen to the gentle waves
              of the ocean on pristine beaches.
            </p>
          </div>
        </div>

        {/* Mountain Section */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <Image
            src="/images/Majestic-Mountains.jpg"
            alt="Mountain"
            width={200} height={52}
            className="w-full  object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800">Majestic Mountains</h3>
            <p className="text-gray-600 mt-2">
              Explore towering peaks and immerse yourself in the majestic
              beauty of rugged mountain landscapes.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Footer Section */}
    <div className="bg-green-700 text-white py-4 mt-12">
      <div className="container mx-auto text-center">
        <p className="text-lg">
          &copy; {new Date().getFullYear()} Nature Blog. All Rights Reserved.
        </p>
      </div>
    </div>
  </div>
);

export default Home;
