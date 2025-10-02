import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 animate-pulse" />
      
      <div className="relative z-10 text-center space-y-8">
        {/* Logo */}
        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}>
          <img 
            src={logo} 
            alt="CABSSA Logo" 
            className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 drop-shadow-2xl hover:scale-110 transition-transform duration-300"
          />
        </div>

        {/* Main Title */}
        <h1 
          className={`text-6xl md:text-8xl lg:text-9xl font-black gradient-text transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          CABSSA
        </h1>

        {/* Tagline */}
        <p 
          className={`text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          Computer Science and Business Systems Student Association
        </p>

        {/* Scroll Indicator */}
        <div 
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-600 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <ChevronDown className="w-8 h-8 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
