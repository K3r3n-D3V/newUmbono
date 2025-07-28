import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Testimonials
        </h2>
        
        {/* Single large testimonial card as requested */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 border-l-4 border-l-accent shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Avatar className="w-24 h-24 border-4 border-accent">
                  <AvatarFallback className="bg-accent text-accent-foreground text-2xl font-bold">
                    AD
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <blockquote className="text-xl md:text-2xl text-gray-700 mb-6 italic">
                  "Umbono transformed our home with incredible detail and professionalism. 
                  Highly recommended! They brought our vision to life with exceptional 
                  craftsmanship and eco-conscious practices."
                </blockquote>
                
                <div className="border-t pt-4">
                  <h4 className="font-bold text-lg text-gray-800">A. Dlamini</h4>
                  <p className="text-gray-600">Happy Homeowner</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Complete home renovation project • Johannesburg South
                  </p>
                </div>
              </div>
            </div>
          </Card>
          
          {/* Second testimonial for variety */}
          <Card className="p-8 border-l-4 border-l-primary shadow-lg mt-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <Avatar className="w-24 h-24 border-4 border-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                    NM
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <blockquote className="text-xl md:text-2xl text-gray-700 mb-6 italic">
                  "Reliable, affordable, and eco-conscious. They brought our vision to life 
                  with outstanding attention to detail and sustainable practices."
                </blockquote>
                
                <div className="border-t pt-4">
                  <h4 className="font-bold text-lg text-gray-800">N. Mokoena</h4>
                  <p className="text-gray-600">Satisfied Client</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Waterproofing & tiling project • Gauteng
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;