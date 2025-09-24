import Image from "next/image";

export default function HomePage() {
  return (
    <div id="home" className="text-center">
      {/* Hero Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-extrabold text-red-500">
            Cosmic AI Hub
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Explore cosmic AI, cyber technology, and futuristic innovations with Mubashar Hassan.
          </p>
          <button className="mt-6 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full text-lg font-bold shadow-lg hover:scale-105 transition">
            🚀 Explore the Galaxy
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-900">
        <h3 className="text-3xl font-bold text-center mb-12 text-pink-400">
          Our Cosmic Focus
        </h3>
        <div className="grid gap-8 md:grid-cols-3 container mx-auto px-6">
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:rotate-1 hover:scale-105 transition border border-pink-500">
            <h4 className="text-xl font-bold text-pink-400">Artificial Intelligence</h4>
            <p className="mt-2 text-gray-300">
              Innovative AI models and cosmic solutions shaping the future.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:-rotate-1 hover:scale-105 transition border border-yellow-500">
            <h4 className="text-xl font-bold text-yellow-400">Cyber Technology</h4>
            <p className="mt-2 text-gray-300">
              Cutting-edge cyber technologies for tomorrow’s world.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-lg hover:rotate-2 hover:scale-105 transition border border-blue-500">
            <h4 className="text-xl font-bold text-blue-400">Futuristic Innovation</h4>
            <p className="mt-2 text-gray-300">
              Building the bridge between imagination and cosmic reality.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-black">
        <h3 className="text-3xl font-bold text-center mb-12 text-purple-400">
          Featured Projects
        </h3>
        <div className="grid gap-8 md:grid-cols-2 container mx-auto px-6">
          <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
            <Image
              src="/hassan.jpg"
              alt="AI Project"
              width={600}
              height={400}
              className="rounded-lg"
            />
            <h4 className="text-xl font-bold mt-4">AI Automation</h4>
            <p className="text-gray-400 mt-2">Smart systems for industries.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
            <Image
              src="/malik.jpg"
              alt="Cosmic Project"
              width={600}
              height={400}
              className="rounded-lg"
            />
            <h4 className="text-xl font-bold mt-4">Cosmic Research</h4>
            <p className="text-gray-400 mt-2">Exploring galaxies with AI insights.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-center">
        <h3 className="text-3xl font-bold text-pink-400">Contact Me</h3>
        <p className="mt-4 text-gray-300">I’d love to collaborate on futuristic ideas 🚀</p>
        <div className="mt-6 space-y-3">
          <p>📧 <span className="text-pink-400">Email:</span> hassanmubashar101@gmail.com</p>
          <p>📱 <span className="text-green-400">WhatsApp:</span> 03472750600</p>
        </div>
      </section>
    </div>
  );
}
