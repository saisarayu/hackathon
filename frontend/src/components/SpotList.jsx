import { useState, useEffect } from "react";
import axios from "axios";

export default function SpotList({ isHeroPreview = false, limit = 0 }) {
    const [spots, setSpots] = useState([]);
    const [loading, setLoading] = useState(true);
    const baseUrl = import.meta.env.VITE_API_BASE_URL;
    const rootUrl = baseUrl.replace("/api", "");


    useEffect(() => {
        const fetchSpots = async () => {
            try {
                const response = await axios.get(`${baseUrl}/spots`);
                let data = response.data;
                if (limit > 0) data = data.slice(0, limit);
                setSpots(data);
            } catch (error) {
                console.error("Error fetching spots:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchSpots();
    }, [limit]);

    if (loading) {
        return (
            <div className={`flex justify-center items-center ${isHeroPreview ? 'py-4' : 'py-20'} ${isHeroPreview ? '' : 'bg-slate-900'}`}>
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-sky-500"></div>
            </div>
        );
    }

    if (isHeroPreview) {
        if (spots.length === 0) return null;
        return (
            <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar max-w-full px-4 scroll-smooth">
                {spots.map((spot, index) => (
                    <div
                        key={spot._id}
                        className="flex-shrink-0 w-72 glass-card glass-card-hover rounded-2xl overflow-hidden animate-fade-in-up group"
                        style={{ animationDelay: `${index * 150}ms` }}
                    >
                        <div className="h-40 relative overflow-hidden">
                            {spot.imageUrl ? (
                                <img
                                    src={`${rootUrl}${spot.imageUrl}`}
                                    alt={spot.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            ) : (
                                <div className="w-full h-full bg-slate-800 flex items-center justify-center text-2xl">📸</div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-3 left-3">
                                <span className="bg-sky-500/80 backdrop-blur-md text-[10px] font-black px-2.5 py-1 rounded-full text-white uppercase tracking-tighter">
                                    {spot.location}
                                </span>
                            </div>
                        </div>
                        <div className="p-4">
                            <h4 className="text-white font-bold text-base truncate group-hover:text-sky-400 transition-colors">{spot.title}</h4>
                            <p className="text-gray-400 text-xs line-clamp-2 italic mt-2 leading-relaxed">"{spot.review}"</p>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <section className="py-24 bg-gradient-to-b from-[#0f172a] to-black relative">
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="mb-16 text-center animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4 uppercase tracking-tighter">
                        Recent <span className="text-sky-400">Experiences</span>
                    </h2>
                    <div className="w-24 h-1 bg-sky-500 mx-auto rounded-full mb-6"></div>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium text-lg">
                        Discover the latest hidden gems and travel stories shared by our community of explorers.
                    </p>
                </div>

                {spots.length === 0 ? (
                    <div className="text-center py-16 glass-card rounded-3xl animate-fade-in-up">
                        <p className="text-gray-400 font-bold text-xl">No experiences shared yet. Be the first to share yours!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {spots.map((spot, index) => (
                            <div
                                key={spot._id}
                                className="group glass-card glass-card-hover rounded-3xl overflow-hidden animate-fade-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="relative h-72 overflow-hidden">
                                    {spot.imageUrl ? (
                                        <img
                                            src={`${rootUrl}${spot.imageUrl}`}
                                            alt={spot.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                                            <span className="text-5xl animate-pulse-slow">📸</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
                                    <div className="absolute bottom-5 left-5">
                                        <span className="bg-sky-500/90 backdrop-blur-md text-white text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter shadow-lg">
                                            {spot.location}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-8">
                                    <h3 className="text-2xl font-black text-white mb-4 group-hover:text-sky-400 transition-colors tracking-tight">
                                        {spot.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed mb-8 italic font-medium opacity-80 group-hover:opacity-100 transition-opacity">
                                        "{spot.review}"
                                    </p>
                                    <div className="flex items-center justify-between pt-6 border-t border-white/5 text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">
                                        <span className="flex items-center gap-2.5">
                                            <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
                                            Community
                                        </span>
                                        <span className="text-gray-400">{new Date(spot.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
