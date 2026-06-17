import { useState } from 'react';

const photos = [
  { id: 1, src: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Sunset moment', span: 2 },
  { id: 2, src: 'https://images.pexels.com/photos/1024606/pexels-photo-1024606.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Coffee together', span: 1 },
  { id: 3, src: 'https://images.pexels.com/photos/1111368/pexels-photo-1111368.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'City lights', span: 1 },
  { id: 4, src: 'https://images.pexels.com/photos/1693095/pexels-photo-1693095.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Beach walk', span: 1 },
  { id: 5, src: 'https://images.pexels.com/photos/1472732/pexels-photo-1472732.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Morning light', span: 2 },
  { id: 6, src: 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800', alt: 'Rainy day', span: 1 },
];

interface PhotoGalleryProps {
  isActive: boolean;
}

export default function PhotoGallery({ isActive }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const openLightbox = (photoId: number) => {
    setSelectedPhoto(photoId);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setTimeout(() => setSelectedPhoto(null), 300);
  };

  const currentPhoto = photos.find((p) => p.id === selectedPhoto);

  return (
    <section className={`relative py-24 px-6 transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-0'}`}>
      <div className="max-w-6xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl gradient-text mb-4">
            Precious Moments
          </h2>
          <p className="font-body text-lg text-soft-white/70">
            Every picture tells a story of us
          </p>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02] ${
                photo.span === 2 ? 'md:col-span-2 row-span-2' : ''
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
              onClick={() => openLightbox(photo.id)}
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple to-pink rounded-2xl opacity-0 group-hover:opacity-60 blur-lg transition-opacity duration-500 z-0" />

              {/* Image container */}
              <div className="relative aspect-[4/3] w-full h-full overflow-hidden rounded-2xl">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

                {/* Hover content */}
                <div className="absolute inset-0 flex items-end justify-center p-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <span className="font-handwritten text-2xl text-soft-white">
                    {photo.alt}
                  </span>
                </div>

                {/* Heart icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink to-purple flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
          isLightboxOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeLightbox}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-dark/95 backdrop-blur-md" />

        {/* Close button */}
        <button
          className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full glassmorphism flex items-center justify-center text-soft-white hover:text-pink transition-colors"
          onClick={closeLightbox}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Image */}
        {currentPhoto && (
          <div
            className={`relative max-w-5xl max-h-[90vh] mx-4 transition-transform duration-300 ${
              isLightboxOpen ? 'scale-100' : 'scale-90'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-center">
              <p className="font-handwritten text-xl text-soft-white">{currentPhoto.alt}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
