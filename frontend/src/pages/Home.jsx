import ProductCard from "../components/ProductCard";

function Home() {
  return (
    <div>

      {/* Hero Section */}

      <section className="h-[80vh] flex items-center justify-center px-6">

        <div className="text-center max-w-5xl">

          <p className="text-blue-400 mb-4 text-xl font-medium">
            Premium MERN E-Commerce
          </p>

          <h1 className="text-6xl md:text-7xl font-bold leading-tight mb-8">

            Modern Shopping <br />

            Experience

          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed">

            Internship-Level Full Stack MERN Project with
            modern UI, authentication, cart system,
            admin dashboard, and order management.

          </p>

          <div className="flex justify-center gap-6">

            <button className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-2xl text-lg font-semibold transition shadow-lg">

              Shop Now

            </button>

            <button className="border border-gray-500 hover:border-white px-8 py-4 rounded-2xl text-lg transition">

              Explore

            </button>

          </div>

        </div>

      </section>

      {/* Featured Products */}

      <section className="px-10 pb-24">

        <div className="flex justify-between items-center mb-12">

          <h1 className="text-4xl font-bold">
            Featured Products
          </h1>

          <button className="text-blue-400 hover:text-blue-300">
            View All
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          <ProductCard
            image="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
            title="Nike Air Max"
            price="4999"
          />

          <ProductCard
            image="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
            title="Apple Watch"
            price="15999"
          />

          <ProductCard
            image="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
            title="Premium Headphones"
            price="2999"
          />

        </div>

      </section>

      {/* Promotional Banner */}

      <section className="px-10 pb-24">

        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-12 flex flex-col md:flex-row justify-between items-center">

          <div>

            <h1 className="text-5xl font-bold mb-4">
              Summer Sale
            </h1>

            <p className="text-xl text-gray-200">
              Up to 50% Off on Premium Products
            </p>

          </div>

          <button className="mt-6 md:mt-0 bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">

            Shop Deals

          </button>

        </div>

      </section>

    </div>
  );
}

export default Home;