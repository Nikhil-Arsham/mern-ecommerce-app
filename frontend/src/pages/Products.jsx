import { useEffect, useState } from "react";

import axios from "axios";

import ProductCard from "../components/ProductCard";

function Products() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const res = await axios.get(
          "http://localhost:8000/api/products"
        );

        setProducts(res.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchProducts();

  }, []);

  return (
    <div className="min-h-screen text-white px-10 py-10">

      <h1 className="text-5xl font-bold mb-10">
        Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

        {products.map((product) => (

          <ProductCard
            key={product._id}
            image={product.image}
            title={product.title}
            price={product.price}
            product={product}
          />

        ))}

      </div>

    </div>
  );
}

export default Products;