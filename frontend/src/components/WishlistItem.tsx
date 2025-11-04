import React, { useState } from "react";
import { updateWishlist, deleteWishlist } from "../api/wishlist";
import { 
  PencilSquareIcon, 
  TrashIcon, 
  CheckIcon, 
  XMarkIcon,
  HeartIcon,
  LinkIcon,
  PhotoIcon
} from "@heroicons/react/24/outline";
import { SparklesIcon } from "@heroicons/react/24/solid";

interface WishlistItemProps {
  id: number;
  title: string;
  image: string;
  link: string;
  status: string;
  onDelete: (id: number) => void;
  onUpdate: () => void;
}

export default function WishlistItem({ 
  id, 
  title, 
  image, 
  link, 
  status, 
  onDelete, 
  onUpdate 
}: WishlistItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title,
    image,
    link,
    status
  });

  const handleUpdate = async () => {
    await updateWishlist(id, editForm);
    setIsEditing(false);
    onUpdate();
  };

  const handleDelete = async () => {
    if (window.confirm("Yakin ingin menghapus impian ini, Sayang? 💔")) {
      await deleteWishlist(id);
      onDelete(id);
    }
  };

  const handleCancelEdit = () => {
    setEditForm({ title, image, link, status });
    setIsEditing(false);
  };

  const getStatusColor = (status: string) => {
    return status === "Sudah dibeli" 
      ? "bg-emerald-100 text-emerald-700 border-emerald-300"
      : "bg-amber-100 text-amber-700 border-amber-300";
  };

  return (
    <div className="bg-gradient-to-r from-white to-emerald-50 rounded-2xl p-6 border border-emerald-200 shadow-sm hover:shadow-md transition-all duration-300 group">
      {/* Status Badge */}
      <div className="flex justify-between items-start mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(status)}`}>
          {status === "Sudah dibeli" ? "🎉 Terwujud!" : "💫 Menunggu"}
        </span>
        
        {/* Action Buttons */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {!isEditing ? (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all transform hover:scale-110"
                title="Edit impian"
              >
                <PencilSquareIcon className="w-4 h-4" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-all transform hover:scale-110"
                title="Hapus impian"
              >
                <TrashIcon className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleUpdate}
                className="p-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-all transform hover:scale-110"
                title="Simpan perubahan"
              >
                <CheckIcon className="w-4 h-4" />
              </button>
              <button
                onClick={handleCancelEdit}
                className="p-2 bg-gray-400 hover:bg-gray-500 text-white rounded-xl transition-all transform hover:scale-110"
                title="Batal edit"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Image Section */}
        <div className="flex-shrink-0">
          {image ? (
            <div className="relative">
              <img
                src={image}
                alt={title}
                className="w-full lg:w-48 h-48 object-cover rounded-2xl shadow-md border border-emerald-200"
              />
              <div className="absolute top-2 right-2">
                <SparklesIcon className="w-5 h-5 text-yellow-400 animate-pulse" />
              </div>
            </div>
          ) : (
            <div className="w-full lg:w-48 h-48 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-2xl border-2 border-dashed border-emerald-300 flex items-center justify-center">
              <PhotoIcon className="w-12 h-12 text-emerald-300" />
            </div>
          )}
        </div>

        {/* Details Section */}
        <div className="flex-1">
          {isEditing ? (
            <div className="space-y-3">
              <input
                type="text"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                className="w-full border border-emerald-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-gray-800 font-medium"
                placeholder="Judul impian..."
              />
              
              <input
                type="text"
                value={editForm.image}
                onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                className="w-full border border-emerald-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm"
                placeholder="URL gambar..."
              />
              
              <input
                type="text"
                value={editForm.link}
                onChange={(e) => setEditForm({ ...editForm, link: e.target.value })}
                className="w-full border border-emerald-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm"
                placeholder="Link produk..."
              />
              
              <select
                value={editForm.status}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                className="w-full border border-emerald-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 bg-white/70 text-sm"
              >
                <option>Belum dibeli</option>
                <option>Sudah dibeli</option>
              </select>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Title */}
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <HeartIcon className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                {title}
              </h3>

              {/* Link */}
              {link && (
                <div className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 text-emerald-500" />
                  <a 
                    href={link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-emerald-600 hover:text-emerald-700 text-sm truncate"
                  >
                    {link}
                  </a>
                </div>
              )}

              {/* Status Message */}
              <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${
                status === "Sudah dibeli" 
                  ? "bg-emerald-50 text-emerald-700" 
                  : "bg-amber-50 text-amber-700"
              }`}>
                {status === "Sudah dibeli" ? (
                  <>
                    <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                    Impian ini sudah terwujud! 🎉
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
                    Menunggu untuk diwujudkan... ✨
                  </>
                )}
              </div>

              {/* Romantic Note */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200">
                <p className="text-emerald-700 text-sm italic">
                  {status === "Sudah dibeli" 
                    ? "Terima kasih sudah mewujudkan impian kita bersama! 💚" 
                    : "Aku tidak sabar untuk mewujudkan impian ini bersamamu! 🌟"
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit Mode Actions - Bottom */}
      {isEditing && (
        <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-emerald-200">
          <button
            onClick={handleCancelEdit}
            className="px-4 py-2 border border-emerald-300 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-all"
          >
            Batal
          </button>
          <button
            onClick={handleUpdate}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:shadow-lg transition-all transform hover:scale-105"
          >
            Simpan Perubahan
          </button>
        </div>
      )}
    </div>
  );
}