import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Wireless Noise Cancelling Headphones",
    price: 89.99,
    description: "Premium sound with 30-hour battery life and active noise cancellation.",
    image: "/images/headphones.jpg",
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 149.99,
    description: "Fitness tracking, heart rate monitor, and 7-day battery life.",
    image: "/images/smartwatch.jpg",
  },
  {
    id: 3,
    name: "Minimalist Leather Backpack",
    price: 59.99,
    description: "Water-resistant, spacious with laptop compartment.",
    image: "/images/backpack.jpg",
  },
  {
    id: 4,
    name: "4K Webcam Pro",
    price: 79.99,
    description: "Ultra clear video with built-in microphone and ring light.",
    image: "/images/webcam.jpg",
  },
];

export default function Body() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <div className="relative h-137.5 bg-linear-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-white overflow-hidden">
        <div className="text-center z-10 px-6">
          <h1 className="text-6xl font-bold mb-6">Summer Sale is Live</h1>
          <p className="text-2xl mb-8">Up to 50% off on everything</p>
          <button className="bg-white text-indigo-600 px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
            Shop Now
          </button>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">Featured Products</h2>
          <p className="text-gray-600 mt-3">Handpicked premium items just for you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="relative h-64 bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-indigo-600">
                    ${product.price}
                  </span>
                  <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition font-medium">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}