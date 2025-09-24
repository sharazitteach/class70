import Image from "next/image";

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-primary mb-4">Welcome to MyApp</h1>
        <p className="text-xl text-gray-700">Discover amazing things with us.</p>
      </div>
      <div className="flex justify-center">
        <Image
          src="/shari.jpg"
          alt="Hero image"
          width={600}
          height={400}
          className="rounded-lg shadow-lg"
          priority
        />
      </div>
    </div>
  );
};

export default Home;
