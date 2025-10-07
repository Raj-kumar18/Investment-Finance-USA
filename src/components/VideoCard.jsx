import { Link } from "react-router-dom";

export default function VideoCard({ video }) {
  return (
    <div className="group relative bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-1">
      
      {/* Thumbnail */}
      <div className="overflow-hidden rounded-xl mb-4 shadow-sm">
        <img
          src={`https://img.youtube.com/vi/${video.youtube_url.split("v=")[1]}/hqdefault.jpg`}
          alt={video.title}
          className="w-full h-48 object-cover rounded-xl transform group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Title */}
      <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-blue-600 transition-colors">
        {video.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {video.description.slice(0, 100)}...
      </p>

      {/* Button */}
      <Link to={`/video/${video.slug}`}>
        <button className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 px-5 py-2.5 rounded-xl text-white font-semibold shadow-md hover:shadow-lg transition-all">
          Watch Now
        </button>
      </Link>
    </div>
  );
}
