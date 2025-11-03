"use client";

import { useState } from "react";

interface ColorAdvice {
  recommendedColors: string[];
  bestOutfits: string[];
  avoidColors: { color: string; reason: string }[];
  recommendedMetal: string;
}

export default function ColorAdvisor() {
  const [formData, setFormData] = useState({
    skinTone: "",
    hairColor: "",
    eyeColor: "",
    style: "",
  });
  const [advice, setAdvice] = useState<ColorAdvice | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/color-advisor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to get color advice');
      }

      const data = await response.json();
      setAdvice(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bebas text-gold mb-4 tracking-wider">
            AI COLOR ADVISOR
          </h2>
          <p className="text-xl font-playfair text-gold-light italic">
            Discover Your Perfect Colors
          </p>
        </div>

        {!advice ? (
          /* Form */
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto border-2 border-gold/30 p-8 md:p-12 hover:border-gold transition-all duration-300 hover:shadow-gold-glow">
            {/* Skin Tone */}
            <div className="mb-8">
              <label className="block text-gold font-playfair text-lg mb-3">
                Skin Tone
              </label>
              <select
                value={formData.skinTone}
                onChange={(e) => setFormData({ ...formData, skinTone: e.target.value })}
                required
                className="w-full bg-black border-2 border-gold/50 text-gold px-4 py-3 font-playfair focus:border-gold focus:outline-none transition-all duration-300"
              >
                <option value="">Select your skin tone</option>
                <option value="light">Light</option>
                <option value="medium">Medium</option>
                <option value="olive">Olive</option>
                <option value="dark">Dark</option>
              </select>
            </div>

            {/* Hair Color */}
            <div className="mb-8">
              <label className="block text-gold font-playfair text-lg mb-3">
                Hair Color
              </label>
              <input
                type="text"
                value={formData.hairColor}
                onChange={(e) => setFormData({ ...formData, hairColor: e.target.value })}
                required
                placeholder="e.g., Black, Brown, Blonde, Red"
                className="w-full bg-black border-2 border-gold/50 text-gold px-4 py-3 font-playfair focus:border-gold focus:outline-none transition-all duration-300 placeholder-gold/40"
              />
            </div>

            {/* Eye Color */}
            <div className="mb-8">
              <label className="block text-gold font-playfair text-lg mb-3">
                Eye Color
              </label>
              <input
                type="text"
                value={formData.eyeColor}
                onChange={(e) => setFormData({ ...formData, eyeColor: e.target.value })}
                required
                placeholder="e.g., Brown, Blue, Green, Hazel"
                className="w-full bg-black border-2 border-gold/50 text-gold px-4 py-3 font-playfair focus:border-gold focus:outline-none transition-all duration-300 placeholder-gold/40"
              />
            </div>

            {/* Style Preference */}
            <div className="mb-8">
              <label className="block text-gold font-playfair text-lg mb-3">
                Preferred Style
              </label>
              <select
                value={formData.style}
                onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                required
                className="w-full bg-black border-2 border-gold/50 text-gold px-4 py-3 font-playfair focus:border-gold focus:outline-none transition-all duration-300"
              >
                <option value="">Select your style</option>
                <option value="casual">Casual</option>
                <option value="formal">Formal</option>
                <option value="old-money">Old Money</option>
                <option value="street">Street</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full px-8 py-4 bg-gold text-black font-playfair text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-gold-light hover:shadow-gold-glow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Get My Color Advice'}
            </button>
          </form>
        ) : (
          /* Results */
          <div className="space-y-8">
            {/* Recommended Colors */}
            <div className="border-2 border-gold p-8 shadow-gold-glow">
              <h3 className="text-3xl font-playfair text-gold mb-6 text-center">
                Your Perfect Colors
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {advice.recommendedColors.map((color, index) => (
                  <div key={index} className="text-center">
                    <div
                      className="w-full h-24 mb-2 border-2 border-gold/50"
                      style={{ backgroundColor: color }}
                    ></div>
                    <p className="text-gold-light font-playfair text-sm">{color}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Outfits */}
            <div className="border-2 border-gold/30 p-8 hover:border-gold transition-all duration-300">
              <h3 className="text-3xl font-playfair text-gold mb-6 text-center">
                Best Outfits For You
              </h3>
              <div className="space-y-4">
                {advice.bestOutfits.map((outfit, index) => (
                  <div key={index} className="border-l-4 border-gold pl-4">
                    <p className="text-gold-light font-playfair text-lg">{outfit}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors to Avoid */}
            <div className="border-2 border-gold/30 p-8 hover:border-gold transition-all duration-300">
              <h3 className="text-3xl font-playfair text-gold mb-6 text-center">
                Colors to Avoid
              </h3>
              <div className="space-y-4">
                {advice.avoidColors.map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div
                      className="w-16 h-16 flex-shrink-0 border-2 border-gold/50"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <div>
                      <p className="text-gold font-playfair font-semibold">{item.color}</p>
                      <p className="text-gold-light font-playfair text-sm">{item.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Metal */}
            <div className="border-2 border-gold p-8 shadow-gold-glow text-center">
              <h3 className="text-3xl font-playfair text-gold mb-4">
                Recommended Metal
              </h3>
              <p className="text-4xl font-bebas text-gold-light tracking-wider">
                {advice.recommendedMetal}
              </p>
            </div>

            {/* Try Again Button */}
            <div className="text-center">
              <button
                onClick={() => {
                  setAdvice(null);
                  setFormData({ skinTone: "", hairColor: "", eyeColor: "", style: "" });
                }}
                className="px-8 py-3 border-2 border-gold text-gold font-playfair hover:bg-gold hover:text-black transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
