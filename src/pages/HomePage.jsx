import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const BuildingIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 12h.01" />
    <path d="M12 12h.01" />
    <path d="M8 12h.01" />
    <path d="M16 16h.01" />
    <path d="M12 16h.01" />
    <path d="M8 16h.01" />
    <path d="M21 10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />
    <path d="M12 2v20" />
  </svg>
);
const MapPinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);
const DollarSignIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="1" x2="12" y2="23"></line>
    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

export default function HomePage({ navigate }) {
  const featuredProperties = [
    {
      id: 1,
      name: "Oceanfront Villa",
      location: "Malibu, California",
      price: "5,250,000",
      image:
        "https://www.bonaireoceanfrontvillas.com/sites/default/files/villa_slideshow_images/1_cr13.jpg",
      bids: 12,
      endsIn: "2 days",
    },
    {
      id: 2,
      name: "Modern Downtown Loft",
      location: "New York, New York",
      price: "1,800,000",
      image:
        "https://a0.muscache.com/im/pictures/5615088/b34ddaa6_original.jpg?im_w=720",
      bids: 8,
      endsIn: "5 days",
    },
    {
      id: 3,
      name: "Cozy Mountain Cabin",
      location: "Aspen, Colorado",
      price: "950,000",
      image:
        "https://i.pinimg.com/originals/d5/38/c9/d538c9f69f7e0289f64709196fb582f7.jpg",
      bids: 21,
      endsIn: "1 day",
    },
  ];

  const backgroundImages = [
    "https://wallpaperaccess.com/full/1899360.jpg",
    "https://wallpaperaccess.com/full/659774.jpg",
    "https://wallpaperaccess.com/full/5296127.jpg",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [backgroundImages.length]);

  return (
    <>
      {!selectedProperty ? (
        <>
          <section
            className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white transition-all duration-500"
            style={{
              backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
            }}
          >
            <div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-center p-4">
              <h1 className="text-slate-50 text-4xl md:text-6xl font-bold mb-4">
                Exclusive Global Property Auctions
              </h1>
              <p className=" text-slate-50  font-bold text-lg md:text-xl mb-8 max-w-2xl">
                Find your dream home at auction, anywhere in the world.
              </p>
              <button
                className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105"
                onClick={() => navigate("browse-auctions")}
              >
                Browse Auctions
              </button>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-6">
              <h2 className="text-3xl font-bold text-center mb-2">
                Featured Properties
              </h2>
              <p className="text-center text-gray-600 mb-12">
                Explore our handpicked selection of exclusive properties up for
                auction.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
                  >
                    <img
                      src={prop.image}
                      alt={prop.name}
                      className="w-full h-56 object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          "https://placehold.co/600x400/cccccc/ffffff?text=Image+Error";
                      }}
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{prop.name}</h3>
                      <p className="text-gray-600 mb-4 flex items-center">
                        <MapPinIcon className="w-4 h-4 mr-2 text-gray-500" />{" "}
                        {prop.location}
                      </p>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-2xl font-bold text-blue-600">
                          ${prop.price}
                        </span>
                        <span className="text-sm text-gray-500">
                          {prop.bids} Bids
                        </span>
                      </div>
                      <div className="text-sm text-red-600 font-semibold mb-4">
                        Auction ends in: {prop.endsIn}
                      </div>
                      <button
                        className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition-colors duration-300"
                        onClick={() => setSelectedProperty(prop)}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <div className="p-8 max-w-3xl mx-auto">
          <button
            className="mb-6 bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
            onClick={() => setSelectedProperty(null)}
          >
            ← Back
          </button>
          <img
            src={selectedProperty.image}
            alt={selectedProperty.name}
            className="w-full h-80 object-cover rounded-lg mb-6"
          />
          <h2 className="text-3xl font-bold mb-4">{selectedProperty.name}</h2>
          <p className="text-gray-600 mb-2 flex items-center">
            <MapPinIcon className="w-5 h-5 mr-2 text-gray-500" />{" "}
            {selectedProperty.location}
          </p>
          <p className="text-2xl text-blue-600 font-bold mb-4">
            ${selectedProperty.price}
          </p>
          <p className="text-gray-700 mb-2">Bids: {selectedProperty.bids}</p>
          <p className="text-red-600 font-semibold mb-6">
            Auction ends in: {selectedProperty.endsIn}
          </p>
        </div>
      )}
    </>
  );
}










// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";

// // ICON COMPONENTS
// const BuildingIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M16 12h.01" />
//     <path d="M12 12h.01" />
//     <path d="M8 12h.01" />
//     <path d="M16 16h.01" />
//     <path d="M12 16h.01" />
//     <path d="M8 16h.01" />
//     <path d="M21 10V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />
//     <path d="M12 2v20" />
//   </svg>
// );
// const MapPinIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
//     <circle cx="12" cy="10" r="3" />
//   </svg>
// );
// const SearchIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <circle cx="11" cy="11" r="8" />
//     <path d="m21 21-4.3-4.3" />
//   </svg>
// );
// const DollarSignIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <line x1="12" y1="1" x2="12" y2="23"></line>
//     <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
//   </svg>
// );

// export default function HomePage({ navigate }) {
//   const featuredProperties = [
//     {
//       id: 1,
//       name: "Oceanfront Villa",
//       location: "Malibu, California",
//       price: "5,250,000",
//       image:
//         "https://www.bonaireoceanfrontvillas.com/sites/default/files/villa_slideshow_images/1_cr13.jpg",
//       bids: 12,
//       endsIn: "2 days",
//     },
//     {
//       id: 2,
//       name: "Modern Downtown Loft",
//       location: "New York, New York",
//       price: "1,800,000",
//       image:
//         "https://a0.muscache.com/im/pictures/5615088/b34ddaa6_original.jpg?im_w=720",
//       bids: 8,
//       endsIn: "5 days",
//     },
//     {
//       id: 3,
//       name: "Cozy Mountain Cabin",
//       location: "Aspen, Colorado",
//       price: "950,000",
//       image:
//         "https://i.pinimg.com/originals/d5/38/c9/d538c9f69f7e0289f64709196fb582f7.jpg",
//       bids: 21,
//       endsIn: "1 day",
//     },
//   ];

//   const backgroundImages = [
//     "https://wallpaperaccess.com/full/1899360.jpg",
//     "https://wallpaperaccess.com/full/659774.jpg",
//     "https://wallpaperaccess.com/full/5296127.jpg",
//   ];

//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentImageIndex(
//         (prevIndex) => (prevIndex + 1) % backgroundImages.length
//       );
//     }, 5000);

//     return () => clearInterval(interval); // Cleanup interval on component unmount
//   }, [backgroundImages.length]);

//   return (
//     <>
//       <section
//         className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white transition-all duration-500"
//         style={{
//           backgroundImage: `url('${backgroundImages[currentImageIndex]}')`,
//         }}
//       >
//         <div className="absolute inset-0 bg-opacity-50 flex flex-col items-center justify-center text-center p-4">
//           <h1 className="text-slate-50 text-4xl md:text-6xl font-bold mb-4">
//             Exclusive Global Property Auctions
//           </h1>
//           <p className=" text-slate-50  font-bold text-lg md:text-xl mb-8 max-w-2xl">
//             Find your dream home at auction, anywhere in the world.
//           </p>
//           <button
//             className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-transform duration-300 transform hover:scale-105"
//             onClick={() => navigate("browse-auctions")}
//           >
//             Browse Auctions
//           </button>
//         </div>
//       </section>

//       <section className="py-16">
//         <div className="container mx-auto px-6">
//           <h2 className="text-3xl font-bold text-center mb-2">
//             Featured Properties
//           </h2>
//           <p className="text-center text-gray-600 mb-12">
//             Explore our handpicked selection of exclusive properties up for
//             auction.
//           </p>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {featuredProperties.map((prop) => (
//               <div
//                 key={prop.id}
//                 className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300"
//               >
//                 <img
//                   src={prop.image}
//                   alt={prop.name}
//                   className="w-full h-56 object-cover"
//                   onError={(e) => {
//                     e.target.onerror = null;
//                     e.target.src =
//                       "https://placehold.co/600x400/cccccc/ffffff?text=Image+Error";
//                   }}
//                 />
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-2">{prop.name}</h3>
//                   <p className="text-gray-600 mb-4 flex items-center">
//                     <MapPinIcon className="w-4 h-4 mr-2 text-gray-500" />{" "}
//                     {prop.location}
//                   </p>
//                   <div className="flex justify-between items-center mb-4">
//                     <span className="text-2xl font-bold text-blue-600">
//                       ${prop.price}
//                     </span>
//                     <span className="text-sm text-gray-500">
//                       {prop.bids} Bids
//                     </span>
//                   </div>
//                   <div className="text-sm text-red-600 font-semibold mb-4">
//                     Auction ends in: {prop.endsIn}
//                   </div>
//                   <button className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900 transition-colors duration-300">
//                     View Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
