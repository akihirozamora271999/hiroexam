import React from "react";

export default function ImageGrid({ images, loading }) {
  return (
    <div className="mb-12">
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-red-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="group relative rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700 hover:border-red-500/50 transition-all aspect-square"
            >
              <img
                src={image.urls.small}
                alt={image.alt_description}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
