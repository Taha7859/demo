"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { client } from "@/sanity/lib/client";
import GraphicButem from "@/component/style/button";

type GraphicItem = {
  _id: string;
  title: string;
  imageUrl: string;
  price: number;
  category: string;
  subType: string;
};

const categories = ["Logo", "Banners", "Stream Pack", "Alerts", "emotes"];

export default function GraphicsPage() {
  const [activeCategory, setActiveCategory] = useState("Logo");
  const [activeSub, setActiveSub] = useState<"static" | "animated">("static");
  const [items, setItems] = useState<GraphicItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const query = `*[_type=="streamgraphics" &&
      lower(category) == lower($cat) &&
      lower(subType) == lower($sub)
    ]{
      _id,
      title,
      "imageUrl": image.asset->url,
      price,
      category,
      subType,
      slug
    }`;

    client
      .fetch(query, { cat: activeCategory, sub: activeSub })
      .then((data) => {
        setItems(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Sanity fetch error:", err);
        setLoading(false);
      });
  }, [activeCategory, activeSub]);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    setActiveSub("static");
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <h1 className="text-4xl font-bold text-center mb-4">Stream Graphics</h1>

      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
              activeCategory === cat
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {(activeCategory === "Logo" || activeCategory === "Stream Pack" || activeCategory == "Alerts" || activeCategory == "emotes") && (
        <div className="flex justify-center gap-3 mb-10">
          <button
            onClick={() => setActiveSub("static")}
            className={`px-3 py-1 rounded-md border text-sm transition ${
              activeSub === "static"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Static {activeCategory}
          </button>
          <button
            onClick={() => setActiveSub("animated")}
            className={`px-3 py-1 rounded-md border text-sm transition ${
              activeSub === "animated"
                ? "bg-black text-white"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
          >
            Animated {activeCategory}
          </button>
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-500">Loading…</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="border rounded-lg overflow-hidden shadow"
            >
              
              <Image
                src={item.imageUrl}
                alt={item.title}
                width={600}
                height={400}
                className="w-full h-48 sm:h-56 lg:h-64 object-cover xl:h-80"
                unoptimized        
                priority

              />
              
            </div>
          ))}

          {items.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No {activeSub} {activeCategory} found
            </p>
          )}
        </div>
      )}
      <div className="flex justify-center mt-16">
      <GraphicButem></GraphicButem>
       
</div>

    </div>
  );
}


// "use client";
// import { useState } from "react";
// import GraphicsGallery from "./GraphicsGallery";
// import Link from "next/link";
// import { Pencil } from "lucide-react";

// const categories = [
//   "Logo",
//   "Banners",
//   "Stream Pack",
//   "Alerts",
//   "emotes",
// ];

// export default function Home() {
//   const [activeCategory, setActiveCategory] = useState("Banners");
//   const [showLogoDropdown, setShowLogoDropdown] = useState(false);

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-2">Stream Graphics</h1>
//       <p className="text-center text-gray-500 mb-6">
//         Eye-catching banners, overlays, and alerts to level up stream
//       </p>

//       {/* Category Buttons */}
//       <div className="flex flex-wrap justify-center gap-3 mb-10">
//         {categories.map((category) => {
//           const isLogo = category === "Logo";
//           return (
//             <div
//               key={category}
//               className="relative"
//               onMouseEnter={() => isLogo && setShowLogoDropdown(true)}
//               onMouseLeave={() => isLogo && setShowLogoDropdown(false)}
//             >
//               <button
//                 onClick={() => setActiveCategory(category)}
//                 className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
//                   activeCategory === category
//                     ? "bg-black text-white"
//                     : "bg-white border-gray-300 text-gray-700 hover:bg-gray-100"
//                 }`}
//               >
//                 {category}
//               </button>

//               {/* Dropdown only for Logo */}
//               {isLogo && showLogoDropdown && (
//                 <div className="absolute left-0 mt-2 w-40 rounded-md border bg-white shadow-lg z-20">
//                   <Link
//                     href="/logo/animated"
//                     className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
//                   >
//                     Animated Logo
//                   </Link>
//                 </div>
//               )}
//             </div>
//           );
//         })}
//       </div>

//       {/* Gallery Component */}
//       <GraphicsGallery activeCategory={activeCategory} />

//       {/* Customize Button */}
      // <Link
      //   href="/recuirment"
      //   className="flex overflow-hidden items-center text-sm font-medium
      //              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
      //              disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
      //              hover:bg-black/90 h-9 px-4 py-2 max-w-60 whitespace-pre md:flex group relative w-full
      //              justify-center gap-2 rounded-md transition-all duration-300 ease-out
      //              hover:ring-2 hover:ring-black hover:ring-offset-2"
      // >
//         <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
//         <Pencil />
//         <span className="ml-1 font-semibold">Customize Your Own Design</span>
//       </Link>
//     </div>
//   );
// }


// "use client"
// import { useState } from 'react';
// import GraphicsGallery from './GraphicsGallery';
// import Link from 'next/link';
// import { Pencil } from 'lucide-react';



// const categories = [
//   'Logo',
//   'Banners',
//   'Stream Pack',
//   'Alerts',
//   'emotes'
// ];

// export default function Home() {
//   const [activeCategory, setActiveCategory] = useState('Banners');

//   return (
//     <div className="min-h-screen bg-white p-6">
//       <h1 className="text-4xl font-bold text-center mb-2">Stream Graphics</h1>
//       <p className="text-center text-gray-500 mb-6">
//         Eye-catching banners, overlays, and alerts to level up stream
//       </p>

//       <div className="flex flex-wrap justify-center gap-3 mb-10">
//         {categories.map((category) => (
//           <button
//             key={category}
//             onClick={() => setActiveCategory(category)}
//             className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
//               activeCategory === category
//                 ? 'bg-black text-white'
//                 : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//       </div>
      

//       <GraphicsGallery activeCategory={activeCategory} />
      
      

//          <Link
//       href="/recuirment"
//       className="flex overflow-hidden items-center text-sm font-medium
//                  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring
//                  disabled:pointer-events-none disabled:opacity-50 bg-black text-white shadow
//                  hover:bg-black/90 h-9 px-4 py-2 max-w-60 whitespace-pre md:flex group relative w-full
//                  justify-center gap-2 rounded-md transition-all duration-300 ease-out
//                  hover:ring-2 hover:ring-black hover:ring-offset-2"
//     >
//       <span className="absolute right-0 -mt-12 h-32 w-8 translate-x-12 rotate-12 bg-white opacity-10 transition-all duration-1000 ease-out group-hover:-translate-x-40"></span>
//        <Pencil />
//       <span className="ml-1 font-semibold">Customize Your Own Design</span>
//     </Link>
//     </div>
//   );
// }


// src/app/logos/page.tsx  (agar aap app router use kar rahe ho)

// export default async function LogosPage() {
//   const logos = await client.fetch(`*[_type == "streamgraphics"]{
//   image,
//   price,
//   category,
//   "imageUrl": image.asset->url,
//   slug
// }`)


//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
//       {logos.map((item:any) => (
//         <div key={item.slug.current} className="border p-4 rounded">
//           <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover" />
//           <h2 className="text-xl font-semibold mt-2">{item.name}</h2>
//           <p className="text-gray-600">Price: ${item.price}</p>
//         </div>
//       ))}
      
//     </div>
//   )
// }
