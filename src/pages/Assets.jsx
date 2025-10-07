import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import client from "../api/client";
import VideoCard from "../components/VideoCard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LoadingScreen from "../components/LoadingScreen";

export default function Assets() {
    const [videos, setVideos] = useState([]);
    const [filteredVideos, setFilteredVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // Fetch all videos
    useEffect(() => {
        async function fetchVideos() {
            const { data, error } = await client.from("videos").select("*");
            if (error) console.error(error);
            else {
                setVideos(data);
                setFilteredVideos(data);
            }
            setLoading(false);
        }
        fetchVideos();
    }, []);

    // Filter videos based on search input
    useEffect(() => {
        const filtered = videos.filter(
            (video) =>
                video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                video.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredVideos(filtered);
    }, [searchTerm, videos]);

    if (loading) return <LoadingScreen />;

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />

            {/* Hero / Search */}
            <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center py-16 px-6 rounded-b-3xl shadow-md">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                    Explore Our Video Library
                </h1>
                <p className="mb-8 max-w-2xl mx-auto text-lg md:text-xl">
                    Discover curated financial knowledge and investment strategies to grow your wealth.
                </p>

                {/* Search Bar */}
                <div className="relative w-full md:w-1/2 mx-auto group">
                    <Search
                        size={20}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-white-400 pointer-events-none transition-opacity duration-300 group-focus-within:opacity-0"
                    />
                    <input
                        type="text"
                        placeholder="Search videos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 shadow-md text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-white-500 text-white transition"
                    />
                </div>
            </section>

            {/* Video Grid */}
            <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredVideos.length > 0 ? (
                    filteredVideos.map((video) => <VideoCard key={video.id} video={video} />)
                ) : (
                    <p className="text-center text-gray-500 col-span-full mt-10">
                        No videos found.
                    </p>
                )}
            </main>

            <Footer />
        </div>
    );
}
