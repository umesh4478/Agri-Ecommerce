import {  useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "./redux/slices/cartSlice"; // adjust path as needed


import React, { useState } from "react";
import {
  Leaf,
  ShieldCheck,
  Heart,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Star,
} from "lucide-react";


export default function NaturalStorefront() {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const features = [
    {
      icon: <Leaf className="w-6 h-6 text-emerald-600" />,
      title: "100% Organic",
      desc: "Sourced directly from certified earth-friendly family farms.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      title: "Zero Toxins",
      desc: "Completely free from parabens, synthetic fragrances, and chemicals.",
    },
    {
      icon: <Heart className="w-6 h-6 text-emerald-600" />,
      title: "Small-Batch Crafted",
      desc: "Handmade with love to preserve raw, botanical potency.",
    },
  ];

  const products = [
    {
      id: 1,
      name: "Wildflower Honey & Oats Soap",
      category: "Skincare",
      price: 20,
      rating: 5,

      // CHANGED: actual image URL instead of https://unsplash.com
      image: '/images/plant1.jpg'
    },
    {
      id: 2,
      name: "Revitalizing Herbal Face Serum",
      category: "Facial Care",
      price: 100,
      rating: 5,

      // CHANGED
      image: '/images/serum.jpg',
    },
    {
      id: 3,
      name: "Eucalyptus Calm Bath Salts",
      category: "Body & Bath",
      price:250,
      rating: 4,

      // CHANGED
      image: 'images/soap.jpg',
    },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-[#FBFBFA] text-stone-800 font-sans selection:bg-emerald-100 selection:text-emerald-900">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden bg-gradient-to-br from-amber-50/60 via-stone-50 to-emerald-50/40">

        <div className="absolute inset-0 z-0 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-200/50 blur-3xl"></div>

          <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-amber-100/60 blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-sm font-medium tracking-wide text-emerald-800 rounded-full bg-emerald-100/60 backdrop-blur-sm border border-emerald-200/50">
            <Sparkles className="w-4 h-4" />
            Freshly Handmade in Small Batches
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-stone-900 tracking-tight leading-[1.1] mb-6">
            Nourish your body with
            <br className="hidden sm:inline" />

            <span className="italic text-emerald-800 font-medium">
              pure, raw nature
            </span>
            .
          </h1>

          <p className="max-w-xl mx-auto text-base sm:text-lg text-stone-600 mb-10 leading-relaxed">
            Skip the synthetic fillers. Experience toxic-free, artisanal
            skincare and wellness crafted by hand in our country kitchen.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

            <button className="w-full sm:w-auto px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white font-medium rounded-lg shadow-xl shadow-stone-900/10 transition-all flex items-center justify-center gap-2 group">
              Explore Our Collection

              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-stone-50 text-stone-800 font-medium rounded-lg border border-stone-200 transition-colors shadow-sm">
              Our Crafting Story
            </button>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-20 px-4 max-w-7xl mx-auto border-t border-stone-100">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 ">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center rounded-4xl p-5  bg-green-200  p-4"
            >

              <div className="w-14 m-2 h-14 rounded-full bg-emerald-50 flex items-center justify-center mb-5 border border-emerald-100">
                {feature.icon}
              </div>

              <h3 className="text-xl font-serif text-stone-900 mb-2">
                {feature.title}
              </h3>

              <p className="text-stone-600 leading-relaxed max-w-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="py-24 px-4 bg-stone-50 border-y border-stone-200/60">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row items-baseline justify-between mb-16 gap-4">

            <div>
              <span className="text-xs font-bold tracking-widest text-emerald-800 uppercase block mb-2">
                Customer Favorites
              </span>

              <h2 className="text-3xl sm:text-4xl font-serif text-stone-950">
                Shop the Kitchen Counter
              </h2>
            </div>

            <a
              href="#all-products"
              className="text-sm font-semibold text-emerald-800 hover:text-emerald-950 underline underline-offset-4 decoration-emerald-800/30 transition-colors"
            >
              View all products ({products.length})
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {products.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden border border-stone-200/60 hover:shadow-xl transition-all duration-300 flex flex-col"
              >

                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-stone-700 rounded-md border border-stone-200/40">
                    {product.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">

                  <div>

                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i < product.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-stone-200"
                            }`}
                        />
                      ))}
                    </div>

                    <h3 className="font-serif text-lg text-stone-900 group-hover:text-emerald-800 transition-colors mb-2">
                      {product.name}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-100">

                    <span className="text-xl font-medium text-stone-900">
                      {product.price}
                    </span>

                    <button
                      onClick={() => dispatch(addToCart(product))}
                      className="p-2.5 bg-emerald-50 hover:bg-emerald-800 text-emerald-800 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="py-24 px-4 max-w-4xl mx-auto text-center">

        <div className="flex justify-center mb-6 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>

        <blockquote className="text-xl sm:text-2xl font-serif italic text-stone-900 leading-relaxed mb-6">
          "The herbal face serum completely transformed my dry patches within
          a week. You can literally smell the freshness of the botanicals the
          minute you open the glass bottle."
        </blockquote>

        <cite className="not-italic text-sm font-semibold tracking-wider text-stone-500 uppercase">
          — Eleanor R., Verified Buyer
        </cite>
      </section>

      {/* ================= NEWSLETTER ================= */}
     
<section className="pb-24 px-4 max-w-4xl mx-auto">
  <div className="bg-emerald-950 rounded-2xl p-8 sm:p-12 text-center text-white shadow-xl">

    <div className="max-w-xl mx-auto">

      <div className="text-4xl mb-5">💬</div>

      <p className="text-emerald-300 text-sm uppercase tracking-widest mb-3">
        Get In Touch
      </p>

      <h2 className="text-3xl sm:text-4xl font-serif mb-4">
        Let's Chat on WhatsApp
      </h2>

      <p className="text-emerald-100/80 text-sm sm:text-base mb-8">
        Have a question or need assistance? We're just a message away.
        Contact us directly on WhatsApp and we'll be happy to help!
      </p>

      <a
       href="https://wa.me/919805690461?text=Hello!%20I%20visited%20your%20website%20and%20have%20a%20query.%20Could%20you%20please%20help%20me%3F"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-400 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.48 0 .13 5.35.13 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92a11.86 11.86 0 0 0-3.46-8.42ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9a9.84 9.84 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
        </svg>

        Chat with Us on WhatsApp
      </a>

      <p className="text-emerald-200/60 text-xs mt-5">
        Usually replies within a short time
      </p>

    </div>
  </div>
</section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="pb-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">

          <div className="flex justify-center mb-5">
            <Leaf className="w-8 h-8 text-emerald-700" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif text-stone-900 mb-4">
            Simple ingredients. Honest products.
          </h2>

          <p className="text-stone-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Everything we make starts with carefully selected natural
            ingredients and ends with something we are proud to put on our
            own skin.
          </p>

          <button className="inline-flex items-center gap-2 px-7 py-3.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-lg transition-colors">
            Discover More
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

