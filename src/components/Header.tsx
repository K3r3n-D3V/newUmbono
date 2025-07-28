import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import umbonoLogo from "@/assets/umbono-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="w-full bg-gradient-to-r from-brand-blue to-brand-green text-white">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl md:text-3xl font-bold">
              Umbono Eco-Developments
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <img 
              src={umbonoLogo} 
              alt="Umbono Eco-Developments Logo" 
              className="w-16 h-16 bg-white rounded-lg p-2"
            />
            
            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-6">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => scrollToSection("about")}
              >
                About
              </Button>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => scrollToSection("services")}
              >
                Services
              </Button>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => scrollToSection("gallery")}
              >
                Gallery
              </Button>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => scrollToSection("testimonials")}
              >
                Testimonials
              </Button>
              <Button
                variant="ghost"
                className="text-white hover:bg-white/20"
                onClick={() => scrollToSection("contact")}
              >
                Contact
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-2">
            <Button
              variant="ghost"
              className="w-full text-left text-white hover:bg-white/20"
              onClick={() => scrollToSection("about")}
            >
              About
            </Button>
            <Button
              variant="ghost"
              className="w-full text-left text-white hover:bg-white/20"
              onClick={() => scrollToSection("services")}
            >
              Services
            </Button>
            <Button
              variant="ghost"
              className="w-full text-left text-white hover:bg-white/20"
              onClick={() => scrollToSection("gallery")}
            >
              Gallery
            </Button>
            <Button
              variant="ghost"
              className="w-full text-left text-white hover:bg-white/20"
              onClick={() => scrollToSection("testimonials")}
            >
              Testimonials
            </Button>
            <Button
              variant="ghost"
              className="w-full text-left text-white hover:bg-white/20"
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;