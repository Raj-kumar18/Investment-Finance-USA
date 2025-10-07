import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import client from "../api/client";
import UnlockForm from "../components/UnlockForm";
import LoadingScreen from "../components/LoadingScreen";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function VideoPage() {
  const { slug } = useParams();
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVideo() {
      const { data, error } = await client
        .from("videos")
        .select("*")
        .eq("slug", slug)
        .single();
      if (error) console.error(error);
      else setVideo(data);
      setLoading(false);
    }
    fetchVideo();
  }, [slug]);

  if (loading) return <LoadingScreen />;
  if (!video) return <p className="text-center mt-10 text-gray-500">Video not found</p>;

  const youtubeEmbed = video.youtube_url.replace("watch?v=", "embed/");

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />

      <main className="max-w-5xl mx-auto p-6 md:p-10">
        {/* Video Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            {video.title}
          </h1>

          {/* YouTube Video - Decent Size */}
          <div className="w-full h-[300px] md:h-[500px] mb-6 rounded-xl overflow-hidden shadow-lg">
            <iframe
              src={youtubeEmbed}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          {/* Video Description */}
          <p className="text-gray-700 mb-6 leading-relaxed">
            {video.description}
          </p>

          {/* Unlock Resources */}
          <UnlockForm videoId={video.id} assets={video.assets} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
