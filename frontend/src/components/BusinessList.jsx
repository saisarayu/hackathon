import { useState, useEffect } from "react";
import axios from "axios";

export default function BusinessList() {
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const baseUrl = import.meta.env.VITE_API_BASE_URL;


    useEffect(() => {
        const fetchBusinesses = async () => {
            try {
                const response = await axios.get(`${baseUrl}/business`);
                setBusinesses(response.data);
            } catch (error) {
                console.error("Error fetching businesses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBusinesses();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20 bg-black">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500"></div>
            </div>
        );
    }

    return (
        <section className="py-20 bg-gradient-to-b from-slate-900 to-black">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12 text-center">
                    <h2 className="text-4xl font-bold text-white mb-4">Featured Local Businesses</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Support the heart of our community. Explore top-rated local spots, services, and shops.
                    </p>
                </div>

                {businesses.length === 0 ? (
                    <div className="text-center py-10 bg-white/5 rounded-2xl border border-white/10 glass-card animate-fade-in-up">
                        <p className="text-gray-400 font-medium">No business promotions yet. Grow your business with us!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {businesses.map((biz, index) => (
                            <div
                                key={biz._id}
                                className="group glass-card glass-card-hover rounded-2xl overflow-hidden animate-fade-in-up"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="relative h-64 overflow-hidden">
                                    {biz.imageUrl ? (
                                        <img
                                            src={`${baseUrl.replace("/api", "")}${biz.imageUrl}`}
                                            alt={biz.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                                            <span className="text-5xl animate-pulse-slow">🏢</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                                    <div className="absolute top-4 right-4">
                                        <span className="bg-amber-500/90 backdrop-blur-md text-black text-[11px] font-black px-3 py-1.5 rounded-full uppercase tracking-tighter shadow-lg">
                                            {biz.category}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 left-4">
                                        <div className="flex items-center text-amber-400 text-sm font-bold drop-shadow-md">
                                            <span className="mr-1.5 text-lg">📍</span>
                                            {biz.location}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-2xl font-black text-white mb-3 group-hover:text-amber-400 transition-colors tracking-tight">
                                        {biz.name}
                                    </h3>
                                    <p className="text-gray-400 text-sm line-clamp-3 mb-6 leading-relaxed font-medium">
                                        {biz.description}
                                    </p>

                                    <div className="flex items-center justify-between pt-5 border-t border-white/10">
                                        <div className="text-xs text-gray-500">
                                            <p className="uppercase tracking-[0.2em] mb-1 text-[9px] font-bold text-gray-400">Contact</p>
                                            <p className="text-gray-300 font-bold">{biz.contact}</p>
                                        </div>
                                        <button className="bg-white/10 hover:bg-amber-500 hover:text-black text-white px-5 py-2.5 rounded-xl text-xs font-black transition-all duration-300 uppercase tracking-widest border border-white/5 hover:border-amber-400">
                                            Details
                                        </button>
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
