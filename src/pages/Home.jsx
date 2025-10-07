import { useState, useEffect } from "react";
import client from "../api/client";
import VideoCard from "../components/VideoCard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";
import { Users, FileText, TrendingUp, CheckCircle } from "lucide-react";

export default function Home() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVideos() {
      const { data, error } = await client.from("videos").select("*");
      if (error) console.error(error);
      else setVideos(data);
      setLoading(false);
    }
    fetchVideos();
  }, []);

  if (loading) return <LoadingScreen />;

  return (
    <div className="bg-gradient-to-b from-white via-blue-50 to-blue-100 min-h-screen">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
        <h2 className="text-5xl font-bold mb-6">Grow Your Wealth with Expert Investment Insights</h2>
        <p className="text-xl mb-8">Access videos, PDFs, and exclusive resources to make smart financial decisions.</p>
        <a href="#videos" className="bg-white text-blue-700 px-8 py-3 rounded-full font-semibold shadow hover:bg-gray-100 transition">
          Start Learning
        </a>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Why Choose <span className="text-blue-700">Investment & Finance USA</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide professional insights, reliable resources, and actionable guidance to elevate your investment journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Learn from Experts", desc: "Get insights from top investment professionals.", icon: <Users size={40} className="text-blue-600 mb-4" /> },
            { title: "Download PDFs", desc: "Exclusive resources available for each video.", icon: <FileText size={40} className="text-blue-600 mb-4" /> },
            { title: "Stay Updated", desc: "Regular updates on stock market trends.", icon: <TrendingUp size={40} className="text-blue-600 mb-4" /> },
            { title: "Trusted Insights", desc: "Reliable information backed by research.", icon: <CheckCircle size={40} className="text-blue-600 mb-4" /> },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-tr from-blue-50 to-white p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transform transition-all duration-300 border border-gray-100 flex flex-col items-center text-center"
            >
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* Videos Grid */}
      <main className="p-10 max-w-7xl mx-auto grid md:grid-cols-3 sm:grid-cols-2 gap-8">
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </main>

      {/* Call to Action */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-500 text-white text-center py-20 px-6 mt-16 rounded-3xl w-[95%] m-auto shadow-2xl overflow-hidden">
        {/* Optional decorative gradient circles */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full translate-x-1/3 translate-y-1/4"></div>

        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight drop-shadow-lg">
          Ready to Grow <span className="text-yellow-400">Your Wealth?</span>
        </h2>

        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
          Join thousands of professionals who trust us to guide their financial journey with confidence and clarity.
        </p>

        <button className="bg-white text-blue-700 font-semibold px-10 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:bg-blue-50 transition-all text-lg">
          Get Started
        </button>
      </section>


      {/* Footer */}
      <Footer />
    </div>
  );
}
