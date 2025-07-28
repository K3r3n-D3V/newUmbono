// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';
// import 'swiper/css';
// import 'swiper/css/autoplay';

// const AboutSection = () => {
//   return (
//     <section id="about" className="min-h-[70vh] py-16 bg-brand-light border border-blue-500">
//        <Swiper
//       modules={[Autoplay]}
//       spaceBetween={20}
//       slidesPerView={1}
//       loop={true}
//       autoplay={{
//         delay: 3000, 
//         disableOnInteraction: false,
//       }}
//       className="w-full h-[300px]"
//     >
//       <SwiperSlide>
//         <div className="bg-red-400 w-full h-full flex justify-center items-center text-white text-xl">
//           Slide 1
//         </div>
//       </SwiperSlide>
//       <SwiperSlide>
//         <div className="bg-blue-400 w-full h-full flex justify-center items-center text-white text-xl">
//           Slide 2
//         </div>
//       </SwiperSlide>
//       <SwiperSlide>
//         <div className="bg-green-400 w-full h-full flex justify-center items-center text-white text-xl">
//           Slide 3
//         </div>
//       </SwiperSlide>
//     </Swiper>
//       <div className="container mx-auto px-4">
//         <div className="max-w-4xl mx-auto">
//           {/* <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8">
//             About Us
//           </h2>
//           <p className="text-lg text-gray-700 leading-relaxed">
            // Umbono Eco-Developments is a premium construction and home improvement company committed to sustainability, community empowerment, and cutting-edge design. Our mission is to revolutionize traditional construction by fusing natural aesthetics with high-end, eco-conscious practices while empowering local youth through upskilling and development.
//           </p> */}
          
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import constructionWork from "@/assets/construction-work.jpg";

const AboutSection = () => {
  const aboutBanners = [
    {
      title: "Foundation & Concrete",
      image: constructionWork,
      description:
        "Professional foundation laying and concrete work for lasting structures.",
    },
    {
      title: "Water-proofing",
      image: constructionWork,
      description:
        "Complete waterproofing solutions to protect your property.",
    },
    {
      title: "Wall Cladding",
      image: constructionWork,
      description:
        "Modern wall cladding systems for aesthetic and protective finishes.",
    },
    {
      title: "Tiling",
      image: constructionWork,
      description:
        "Expert tiling services for floors, walls, and outdoor spaces.",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-[70vh] w-full"
    >
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        className="w-full h-[70vh]"
      >
        {aboutBanners.map((about, index) => (
          <SwiperSlide key={index} className="h-full">
            <div className="relative w-full h-full">
              {/* Background Image */}
              <img
                src={about.image}
                alt={about.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-80" />
              {/* Text Content */}
              <div className="relative z-10 flex items-end h-full px-6 md:px-12 pb-10">
                <div className="max-w-4xl text-white">
                  <h2 className="text-2xl md:text-4xl font-bold mb-4">
                   Umbono Eco-Developments
                  </h2>
                  <p className="text-1x1 md:text-1xl leading-relaxed">
                    Umbono Eco-Developments is a premium construction and home improvement company committed to sustainability, community empowerment, and cutting-edge design. Our mission is to revolutionize traditional construction by fusing natural aesthetics with high-end, eco-conscious practices while empowering local youth through upskilling and development.
                  </p>
                  <button className="bg-gradient-to-r from-brand-blue to-brand-green text-white py-3 px-8 rounded-md mt-6 hover:opacity-90 transition-opacity">
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AboutSection;
