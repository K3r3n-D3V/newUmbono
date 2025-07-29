// const GallerySection = () => {
//   return (
//     <section id="gallery" className="py-16 bg-brand-light">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
//           Gallery
//         </h2>
        
//         <div className="bg-gray-200 rounded-lg p-24 text-center">
//           <p className="text-gray-600 text-lg">
//             Gallery content coming soon...
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GallerySection;

// const GallerySection = () => {
//   return (
//     <section id="gallery" className="py-16 bg-brand-light">
//       <div className="container mx-auto px-4">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
//           Gallery
//         </h2>
        
//         <div className="bg-gray-200 rounded-lg p-24 text-center">
//           <p className="text-gray-600 text-lg">
//             Gallery content coming soon...
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default GallerySection;


import Marquee from "react-fast-marquee";
import pic1 from "@/assets/pic1.jpg"
import pic2 from "@/assets/pic2.jpg"
import pic3 from "@/assets/pic3.jpg"
import pic4 from "@/assets/pic4.jpg"
import pic5 from "@/assets/gerold-hinzen-WoZs8gGyQBY-unsplash.jpg"

const GallerySection = () => {
  const galleryImages = [
    pic1,
    pic2,
    pic3,
    pic4,
    pic5,
  ];

  return (
    <section id="gallery" className="py-16 bg-brand-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Gallery
        </h2>

        <div className="bg-gray-100 rounded-lg py-12 px-4">
          <Marquee gradient={false} speed={60} pauseOnHover>
            {galleryImages.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Gallery ${index + 1}`}
                className="mx-6 h-48 w-auto rounded-lg shadow-lg object-cover"
              />
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
