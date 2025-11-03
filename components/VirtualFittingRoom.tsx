"use client";

import { useState, useRef } from "react";

export default function VirtualFittingRoom() {
  const [personImage, setPersonImage] = useState<string | null>(null);
  const [outfitImage, setOutfitImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const personInputRef = useRef<HTMLInputElement>(null);
  const outfitInputRef = useRef<HTMLInputElement>(null);

  const handlePersonUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPersonImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOutfitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOutfitImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTryOn = async () => {
    if (!personImage || !outfitImage) {
      setError("Please upload both your photo and an outfit photo");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      
      // Convert base64 to blob
      const personBlob = await fetch(personImage).then(r => r.blob());
      const outfitBlob = await fetch(outfitImage).then(r => r.blob());
      
      formData.append('person', personBlob, 'person.jpg');
      formData.append('outfit', outfitBlob, 'outfit.jpg');
      formData.append('tx', '0');
      formData.append('ty', '0');
      formData.append('scale', '1.0');
      formData.append('rot', '0');

      const response = await fetch('/api/try-on', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to process images');
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setResultImage(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="fitting-room" className="min-h-screen py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bebas text-gold mb-4 tracking-wider">
            AI FITTING ROOM
          </h2>
          <p className="text-xl font-playfair text-gold-light italic">
            Upload your photo and try on any outfit with AI precision
          </p>
        </div>

        {/* Upload Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Person Upload */}
          <div className="border-2 border-gold/30 p-8 hover:border-gold transition-all duration-300 hover:shadow-gold-glow">
            <h3 className="text-2xl font-playfair text-gold mb-4 text-center">
              Upload Your Photo
            </h3>
            <div
              onClick={() => personInputRef.current?.click()}
              className="cursor-pointer aspect-[3/4] border-2 border-dashed border-gold/50 flex items-center justify-center hover:border-gold transition-all duration-300 bg-gold/5 hover:bg-gold/10"
            >
              {personImage ? (
                <img src={personImage} alt="Your photo" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-gold font-playfair">Click to upload your photo</p>
                  <p className="text-gold-light text-sm mt-2">Front-facing, clear image recommended</p>
                </div>
              )}
            </div>
            <input
              ref={personInputRef}
              type="file"
              accept="image/*"
              onChange={handlePersonUpload}
              className="hidden"
            />
          </div>

          {/* Outfit Upload */}
          <div className="border-2 border-gold/30 p-8 hover:border-gold transition-all duration-300 hover:shadow-gold-glow">
            <h3 className="text-2xl font-playfair text-gold mb-4 text-center">
              Upload Outfit Photo
            </h3>
            <div
              onClick={() => outfitInputRef.current?.click()}
              className="cursor-pointer aspect-[3/4] border-2 border-dashed border-gold/50 flex items-center justify-center hover:border-gold transition-all duration-300 bg-gold/5 hover:bg-gold/10"
            >
              {outfitImage ? (
                <img src={outfitImage} alt="Outfit" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  <p className="text-gold font-playfair">Click to upload outfit</p>
                  <p className="text-gold-light text-sm mt-2">Shirt, dress, jacket, or full outfit</p>
                </div>
              )}
            </div>
            <input
              ref={outfitInputRef}
              type="file"
              accept="image/*"
              onChange={handleOutfitUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Try On Button */}
        <div className="text-center mb-12">
          <button
            onClick={handleTryOn}
            disabled={loading || !personImage || !outfitImage}
            className="px-12 py-4 bg-gold text-black font-playfair text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-gold-light hover:shadow-gold-glow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : 'Try On Outfit'}
          </button>
          {error && (
            <p className="text-red-400 mt-4 font-playfair">{error}</p>
          )}
        </div>

        {/* Result Display */}
        {resultImage && (
          <div className="max-w-2xl mx-auto border-2 border-gold p-8 shadow-gold-glow-lg">
            <h3 className="text-3xl font-playfair text-gold mb-6 text-center">
              Your Virtual Try-On Result
            </h3>
            <img src={resultImage} alt="Try-on result" className="w-full h-auto" />
            <div className="flex gap-4 mt-6 justify-center">
              <a
                href={resultImage}
                download="leo-ai-tryon.png"
                className="px-6 py-3 border-2 border-gold text-gold font-playfair hover:bg-gold hover:text-black transition-all duration-300"
              >
                Download
              </a>
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'LEO AI Fashion Try-On',
                      text: 'Check out my virtual try-on from LEO AI Fashion!',
                    });
                  }
                }}
                className="px-6 py-3 border-2 border-gold text-gold font-playfair hover:bg-gold hover:text-black transition-all duration-300"
              >
                Share
              </button>
            </div>
          </div>
        )}

        {/* Social Media Links */}
        <div className="mt-12 text-center">
          <p className="text-gold-light font-playfair mb-4">Follow us for outfit inspiration:</p>
          <div className="flex gap-6 justify-center">
            <a
              href="https://www.instagram.com/leo.ai.fashion?igsh=ZHRldmx1MnY5N3B6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors duration-300"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61571968506213"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors duration-300"
            >
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
