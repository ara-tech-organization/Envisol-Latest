import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export default function FeaturedProducts() {
  const scrollRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;

    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1; // speed
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0; // loop reset
        }
      }
      animationRef.current = requestAnimationFrame(scroll);
    };

    // Duplicate content for seamless infinite scroll
    if (scrollContainer && scrollContainer.children.length > 0) {
      scrollContainer.innerHTML += scrollContainer.innerHTML;
    }

    // Start scrolling
    animationRef.current = requestAnimationFrame(scroll);

    // Stop on hover/touch
    const stopScroll = () => cancelAnimationFrame(animationRef.current);
    const startScroll = () => {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = requestAnimationFrame(scroll);
    };

    scrollContainer.addEventListener("mouseenter", stopScroll);
    scrollContainer.addEventListener("mouseleave", startScroll);
    scrollContainer.addEventListener("touchstart", stopScroll);
    scrollContainer.addEventListener("touchend", startScroll);

    return () => {
      cancelAnimationFrame(animationRef.current);
      scrollContainer.removeEventListener("mouseenter", stopScroll);
      scrollContainer.removeEventListener("mouseleave", startScroll);
      scrollContainer.removeEventListener("touchstart", stopScroll);
      scrollContainer.removeEventListener("touchend", startScroll);
    };
  }, []);

  const products = [
    {
      title: "Biodegradable Carry Bags",
      desc: "Retail, groceries, shopping",
      img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
    },
    {
      title: "Compostable Food Packaging",
      desc: "Cups, plates, trays, boxes",
      img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
    },
    {
      title: "Eco-Friendly Cutlery & Straws",
      desc: "Events, catering, restaurants",
      img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
    },
    {
      title: "Agricultural Films",
      desc: "Eco-farming solutions",
      img: "https://images.jdmagicbox.com/quickquotes/images_main/-ovj7n0fr.jpg",
    },
  ];

  return (
    <section className="py-20 px-6 md:px-16 lg:px-24 bg-white relative">
      <div className="container mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Featured Products
          </h2>
          <Link
            to="/products"
            className="text-green-600 font-semibold hover:text-green-700 transition"
          >
            Explore Full Product Range &gt;
          </Link>
        </div>
        <div className="w-20 h-1 bg-green-600 mb-6 rounded"></div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden no-scrollbar py-4 whitespace-nowrap"
        >
          {products.map((item, i) => (
            <div
              key={i}
              className="inline-block min-w-[280px] bg-green-50 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="aspect-square w-full overflow-hidden rounded-t-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
