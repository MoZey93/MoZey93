"use client";

export default function Hero() {
  const scrollToFittingRoom = () => {
    document.getElementById('fitting-room')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent opacity-30"></div>
      
      {/* LEO Logo with Gold Glow */}
      <div className="relative z-10 mb-12">
        <h1 className="text-9xl md:text-[12rem] font-bebas tracking-wider text-gold gold-glow-lg animate-pulse-slow">
          LEO
        </h1>
        <div className="absolute inset-0 blur-3xl bg-gold/30 -z-10"></div>
      </div>

      {/* Main Title */}
      <h2 className="text-3xl md:text-5xl font-playfair font-bold text-center text-gold mb-4 text-shadow-gold">
        LEO AI Fashion Virtual Fitting Room
      </h2>

      {/* Subtitle */}
      <p className="text-xl md:text-2xl font-playfair italic text-gold-light text-center mb-12 max-w-2xl">
        Crafted by AI, Worn By Kings
      </p>

      {/* CTA Button */}
      <button
        onClick={scrollToFittingRoom}
        className="group relative px-8 py-4 bg-transparent border-2 border-gold text-gold font-playfair text-lg font-semibold tracking-wide transition-all duration-300 hover:bg-gold hover:text-black hover:shadow-gold-glow-lg overflow-hidden"
      >
        <span className="relative z-10">Start Your Virtual Experience</span>
        <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left -z-0"></div>
      </button>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 bg-gold rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-3 h-3 bg-gold rounded-full animate-pulse delay-100"></div>
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 bg-gold rounded-full animate-pulse delay-200"></div>
      <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-gold rounded-full animate-pulse delay-300"></div>
    </section>
  );
}
