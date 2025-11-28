"use client";

import React from "react";

/* ============================
   PRODUCT DATA
============================ */
const products = [
  { id: "gs-night-cream", name: "GlowSkin Deep Hydration Night Cream", price: "Rs. 1,350", size: "50g", description: "A lightweight, fast-absorbing night moisturizer that hydrates, firms, and brightens skin overnight.", ingredients: ["Hyaluronic Acid","Retinol","Vitamin E","Shea Butter","Collagen Peptides"], precautions: ["May cause mild dryness due to retinol","Use sunscreen during daytime","Patch test if you have sensitive skin"], batch: "GS-NC-2025-007", mfg: "March 2025", exp: "March 2027", image: "/products/glowskin-night-cream.jpg" },
  { id: "fg-vitc-facewash", name: "FreshGlow Vitamin C Brightening Face Wash", price: "Rs. 850", size: "120 ml", description: "Gently cleanses while brightening dull skin, reducing dark spots and controlling oil.", ingredients: ["Vitamin C","Aloe Vera","Niacinamide","Lemon Extract"], precautions: ["Avoid contact with eyes","Stop if irritation occurs"], batch: "FG-VC-2025-012", mfg: "10 July 2025", exp: "10 July 2027", image: "/products/products.jpg" }
];

/* ============================
   GALLERY IMAGES
============================ */
const galleryImages = ["/gallery/gallery1.jpg","/gallery/gallery3.jpg","/gallery/gallery4.jpg","/gallery/gallery5.jpg","/gallery/gallery6.jpg","/gallery/gallery7.jpg"];

/* ============================
   IMAGE SPECIAL EFFECT
============================ */
const fancyImages = ["https://picsum.photos/id/1015/300/300","https://picsum.photos/id/1016/300/300"];

/* ============================
   NAVBAR
============================ */
function Nav() {
  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <div className="text-xl font-bold">Laiba Codes</div>
        <nav className="space-x-4">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#products" className="hover:underline">Products</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}

/* ============================
   HERO SECTION
============================ */
function Hero() {
  return (
    <section id="home" className="min-h-[60vh] flex items-center bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-6 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Professional Skincare Products — Clean & Trusted
          </h1>
          <p className="text-lg opacity-90 mb-6">
            Shop curated, lab-tested skincare made for everyday use. Browse product details, gallery, and contact us for bulk orders.
          </p>
          <a href="#products" className="inline-block px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold shadow-lg">
            View Products
          </a>
        </div>
        <div className="rounded-lg overflow-hidden shadow-2xl">
          <img src={products[0].image} alt={products[0].name} className="w-full h-72 object-cover" />
        </div>
      </div>
    </section>
  );
}

/* ============================
   ABOUT SECTION WITH BLUE HOVER
============================ */
function About() {
  return (
    <section id="about" className="bg-gray-900 text-white py-12 hover:text-[#1E90FF] transition-colors duration-300">
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-4">About the Brand</h2>
        <p className="leading-relaxed">
          GlowSkin & FreshGlow are focused on clean formulations and visible results. Our products are developed with dermatologists and tested for safety.
        </p>
        <ul className="mt-4 space-y-2">
          <li>• Dermatologist tested</li>
          <li>• Cruelty-free</li>
          <li>• No harmful parabens or sulfates</li>
        </ul>
      </div>
    </section>
  );
}

/* ============================
   PRODUCT CARD
============================ */
interface ProductType {
  id: string; name: string; price: string; size: string; description: string;
  ingredients: string[]; precautions: string[]; batch: string; mfg: string; exp: string; image: string;
}

function ProductCard({ product }: { product: ProductType }) {
  return (
    <article className="bg-gray-800 text-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
      <img src={product.image} alt={product.name} className="w-full md:w-48 h-48 object-cover" />
      <div className="p-4 flex-1">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="text-sm opacity-80 mt-2">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm">{product.size}</div>
          <div className="font-bold">{product.price}</div>
        </div>
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-medium">More details</summary>
          <div className="mt-2">
            <p className="font-semibold">Ingredients:</p>
            <ul className="list-disc list-inside">
              {product.ingredients.map((item,index)=><li key={index}>{item}</li>)}
            </ul>
            <p className="mt-2 font-semibold">Precautions:</p>
            <ul className="list-disc list-inside">
              {product.precautions.map((p,index)=><li key={index}>{p}</li>)}
            </ul>
            <p className="mt-2 text-xs opacity-70">
              Batch: {product.batch} — MFG: {product.mfg} — EXP: {product.exp}
            </p>
          </div>
        </details>
      </div>
    </article>
  );
}

/* ============================
   PRODUCTS SECTION
============================ */
function ProductsSection() {
  return (
    <section id="products" className="py-12 bg-gray-900">
      <div className="max-w-6xl mx-auto p-6 grid gap-6">
        <h2 className="text-3xl font-bold text-white">Products</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {products.map((p: ProductType)=><ProductCard product={p} key={p.id}/>)}
        </div>
      </div>
    </section>
  );
}

/* ============================
   GALLERY SECTION WITH FANCY IMAGES
============================ */
function Gallery() {
  return (
    <section id="gallery" className="bg-gray-800 py-12 text-white">
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6">Gallery</h2>
        <div className="flex gap-6 justify-center mb-10">
          {fancyImages.map((src,index)=>(
            <img key={index} src={src} alt="fancy" className={index===1?"round-img":""} />
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((src,i)=>(
            <div key={i} className="rounded-lg overflow-hidden shadow">
              <img src={src} alt={`Gallery ${i+1}`} className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>
      </div>
      <style>
        {`img { --s:250px; --b:8px; --g:14px; --c:#4ECDC4; width:var(--s); aspect-ratio:1; outline:calc(var(--s)/2) solid #0009; outline-offset:calc(var(--s)/-2); cursor:pointer; transition:.3s; } img:hover { outline: var(--b) solid var(--c); outline-offset: var(--g); } .round-img { border-radius:50%; }`}
      </style>
    </section>
  );
}

/* ============================
   CONTACT SECTION WITH BLUE HOVER
============================ */
function Contact() {
  return (
    <section id="contact" className="py-12 bg-gray-900 text-white hover:text-[#1E90FF] transition-colors duration-300">
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-4">Contact</h2>
        <p className="mb-4">Send us a message for wholesale orders or inquiries.</p>
        <form className="grid gap-3">
          <input className="p-3 rounded bg-gray-800 border border-gray-700" placeholder="Your name" />
          <input className="p-3 rounded bg-gray-800 border border-gray-700" placeholder="Email" />
          <textarea className="p-3 rounded bg-gray-800 border border-gray-700" placeholder="Message" rows={4}></textarea>
          <button type="button" className="px-5 py-3 bg-white text-gray-900 rounded">Send Message</button>
        </form>
      </div>
    </section>
  );
}

/* ============================
   FOOTER
============================ */
function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center opacity-80">
      © {new Date().getFullYear()} Laiba Codes — All rights reserved.
    </footer>
  );
}

/* ============================
   DEFAULT EXPORT PAGE
============================ */
export default function Page() {
  return (
    <div className="min-h-screen font-sans bg-gray-900 text-white">
      <Nav />
      <main>
        <Hero />
        <About />
        <ProductsSection />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}