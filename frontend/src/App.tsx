import React, { useEffect, useState } from "react";
import { getWishlist, addWishlist } from "./api/wishlist";
import { uploadFile } from "./api/upload";
import WishlistItem from "./components/WishlistItem";
import { PlusCircleIcon, HeartIcon, PhotoIcon, SparklesIcon } from "@heroicons/react/24/solid";

interface Wishlist {
  id: number;
  title: string;
  image: string;
  link: string;
  status: string;
}

export default function App() {
  const [wishlists, setWishlists] = useState<Wishlist[]>([]);
  const [form, setForm] = useState({
    title: "",
    image: "",
    link: "",
    status: "Belum dibeli",
  });
  const [file, setFile] = useState<File | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [preview, setPreview] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"all" | "pending" | "completed">("all");

  const fetchData = async () => {
    const data = await getWishlist();
    setWishlists(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async () => {
    if (!form.title.trim()) return alert("Sayang, judulnya jangan kosong ya! 💕");

    setIsAdding(true);

    let imageUrl = form.image;

    if (file) {
      imageUrl = await uploadFile(file);
    }

    await addWishlist({
      ...form,
      image: imageUrl,
    });

    setForm({ title: "", image: "", link: "", status: "Belum dibeli" });
    setFile(null);
    setPreview("");
    await fetchData();
    setIsAdding(false);
  };

  const handleDelete = (id: number) => {
    setWishlists(wishlists.filter((w) => w.id !== id));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      setPreview(URL.createObjectURL(file));
      setForm({ ...form, image: "" });
    }
  };

  const filteredWishlists = wishlists.filter(item => {
    if (activeTab === "all") return true;
    if (activeTab === "pending") return item.status === "Belum dibeli";
    if (activeTab === "completed") return item.status === "Sudah dibeli";
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100 flex items-center justify-center px-3 sm:px-4 py-4 sm:py-8 relative overflow-hidden">
      
      {/* Background Elements - Responsive */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Mobile - fewer elements */}
        <div className="absolute top-4 left-4 w-4 h-4 bg-emerald-300 rounded-full opacity-20 animate-pulse sm:top-10 sm:left-10 sm:w-6 sm:h-6"></div>
        <div className="absolute top-8 right-8 w-5 h-5 bg-teal-300 rounded-full opacity-30 animate-bounce sm:top-20 sm:right-20 sm:w-8 sm:h-8"></div>
        <div className="absolute bottom-16 left-8 w-6 h-6 bg-green-300 rounded-full opacity-20 animate-pulse delay-1000 sm:bottom-20 sm:left-20 sm:w-10 sm:h-10"></div>
        <div className="absolute bottom-6 right-6 w-7 h-7 bg-emerald-400 rounded-full opacity-10 animate-bounce delay-500 sm:bottom-10 sm:right-10 sm:w-12 sm:h-12"></div>
        
        {/* Floating Hearts - Responsive positioning */}
        <div className="absolute top-3 left-1/5 animate-float sm:top-5 sm:left-1/4">
          <HeartIcon className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-400" />
        </div>
        <div className="absolute top-6 right-1/5 animate-float delay-1000 sm:top-10 sm:right-1/4">
          <HeartIcon className="w-3 h-3 sm:w-4 sm:h-4 text-teal-400" />
        </div>
        <div className="absolute bottom-14 left-1/4 animate-float delay-500 sm:bottom-20 sm:left-1/3">
          <HeartIcon className="w-3 h-3 sm:w-5 sm:h-5 text-green-400" />
        </div>
      </div>

      {/* Main Container - Responsive sizing */}
      <div className="w-full max-w-4xl bg-white/90 backdrop-blur-sm shadow-2xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 mx-auto relative z-10 border border-emerald-100 my-4 sm:my-8">
        
        {/* Romantic Header - Responsive text and spacing */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center mb-3 sm:mb-4">
            <div className="relative">
              <HeartIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-emerald-500 animate-pulse" />
              <SparklesIcon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-yellow-400 absolute -top-1 -right-1 sm:-top-2 sm:-right-2 animate-spin" />
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2 px-2">
            Untuk Zaskia, Cintaku 💚
          </h1>
          
          <p className="text-gray-600 text-xs sm:text-sm md:text-base mb-3 sm:mb-4">
            Dari Kevin yang selalu menyayangimu 🌿
          </p>
          
          <div className="bg-gradient-to-r from-emerald-100 to-teal-100 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-emerald-200 max-w-2xl mx-auto">
            <p className="text-emerald-700 text-xs sm:text-sm italic leading-relaxed">
              "Setiap keinginanmu adalah petualangan indah yang ingin kita wujudkan bersama. 
              Aku akan berusaha membuat semua harapanmu menjadi nyata, Sayangku Zaskia 🌟"
            </p>
          </div>
        </div>

        {/* Wishlist Form - Responsive layout */}
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border border-emerald-200 shadow-sm">
          <h2 className="text-lg sm:text-xl md:text-xl font-semibold text-emerald-700 mb-3 sm:mb-4 text-center">
            Tambahkan Impian Kita 🌈
          </h2>

          {/* Title and Link - Stack on mobile, side by side on larger screens */}
          <div className="grid gap-3 mb-3">
            <input
              type="text"
              placeholder="Apa impianmu, Sayang?"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="border border-emerald-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm sm:text-base"
            />
            <input
              type="text"
              placeholder="Link beli (opsional)"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
              className="border border-emerald-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm sm:text-base"
            />
          </div>

          {/* Upload Section - Stack on mobile, row on larger screens */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-center mb-3">
            <div className="flex-1 w-full">
              <input
                type="text"
                placeholder="Atau masukkan URL gambar..."
                value={form.image}
                onChange={(e) => {
                  setForm({ ...form, image: e.target.value });
                  setPreview(e.target.value);
                  setFile(null);
                }}
                className="border border-emerald-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 w-full text-sm sm:text-base"
              />
            </div>

            <label className="flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 w-full sm:w-auto text-sm sm:text-base">
              <PhotoIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Pilih Gambar</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Image Preview - Responsive height */}
          {preview && (
            <div className="mt-3 sm:mt-4 mb-2 sm:mb-3">
              <img
                src={preview}
                alt="Preview"
                className="rounded-lg sm:rounded-xl w-full h-48 sm:h-56 md:h-64 object-cover shadow-md border border-emerald-200"
              />
            </div>
          )}

          {/* Status and Button - Stack on mobile, side by side on larger screens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 mb-2 sm:mb-4">
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="border border-emerald-300 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 sm:py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm sm:text-base"
            >
              <option>Belum dibeli</option>
              <option>Sudah dibeli</option>
            </select>

            <button
              onClick={handleAdd}
              disabled={isAdding}
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
            >
              <PlusCircleIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{isAdding ? "Menambah..." : "Tambah Impian"}</span>
            </button>
          </div>
        </div>

        {/* Filter Tabs - Responsive text and padding */}
        <div className="flex bg-emerald-100 rounded-xl sm:rounded-2xl p-1 mb-4 sm:mb-6">
          {[
            { key: "all", label: "Semua", emoji: "🌿", fullLabel: "Semua Impian" },
            { key: "pending", label: "Belum", emoji: "💫", fullLabel: "Belum Terwujud" },
            { key: "completed", label: "Sudah", emoji: "🎉", fullLabel: "Sudah Terwujud" }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-emerald-600 hover:text-emerald-700"
              }`}
            >
              <span className="sm:hidden">{tab.emoji} {tab.label}</span>
              <span className="hidden sm:inline">{tab.emoji} {tab.fullLabel}</span>
            </button>
          ))}
        </div>

        {/* Wishlist Items - Responsive grid */}
        <div className="space-y-3 sm:space-y-4">
          {filteredWishlists.length === 0 ? (
            <div className="text-center py-8 sm:py-12 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl sm:rounded-2xl border-2 border-dashed border-emerald-300">
              <HeartIcon className="w-12 h-12 sm:w-16 sm:h-16 text-emerald-300 mx-auto mb-3 sm:mb-4" />
              <p className="text-gray-500 text-base sm:text-lg mb-2 px-4">
                {activeTab === "all" 
                  ? "Belum ada impian nih, Sayangku Zaskia 😢"
                  : activeTab === "pending"
                  ? "Semua impian sudah terwujud! 🎉"
                  : "Belum ada impian yang terwujud yet 💫"
                }
              </p>
              <p className="text-gray-400 text-xs sm:text-sm px-4">
                {activeTab === "completed" 
                  ? "Ayo wujudkan impian-impian kita! 🌟"
                  : "Yuk, tambahkan impian kita di sini! 💚"
                }
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:gap-4">
              {filteredWishlists.map((item, index) => (
                <div 
                  key={item.id}
                  className="transform hover:scale-[1.01] transition-transform duration-300"
                >
                  <WishlistItem
                    id={item.id}
                    title={item.title}
                    image={item.image}
                    link={item.link}
                    status={item.status}
                    onDelete={handleDelete}
                    onUpdate={fetchData}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Romantic Footer - Responsive text */}
        <div className="text-center mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-emerald-200">
          <p className="text-gray-500 text-xs sm:text-sm">
            Dibuat dengan cinta oleh Kevin untuk Zaskia 💚
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Setiap momen bersamamu adalah harta karun terindah
          </p>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        /* Mobile optimizations */
        @media (max-width: 640px) {
          .animate-float {
            animation: float 4s ease-in-out infinite;
          }
        }
      `}</style>
    </div>
  );
}