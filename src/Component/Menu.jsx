import React, { useEffect, useState } from "react";
import useDataStore from "../Zustand/GetData";
import ProductCard from "./ProductCard";
import { FiSearch } from "react-icons/fi";

const Menu = () => {
  const { data, init } = useDataStore();
  const [items, setItems] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Load data from store
  useEffect(() => {
    return init();
  }, [init]);

  // Update when store data changes
  useEffect(() => {
    if (data && data.length > 0) {
      setItems(data);
      setFilteredProducts(
        data.flatMap((cat) =>
          cat.items.map((item) => ({ ...item, category: cat.category }))
        )
      );
    }
  }, [data]);

  // Filter products
  useEffect(() => {
    let products = items.flatMap((cat) =>
      cat.items.map((item) => ({ ...item, category: cat.category }))
    );

    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }

    if (searchTerm.trim()) {
      const lower = searchTerm.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.tags?.some((tag) => tag.toLowerCase().includes(lower))
      );
    }

    setFilteredProducts(products);
  }, [selectedCategory, searchTerm, items]);

  return (
    <section className="w-full px-4 py-10 bg-[var(--primary-color)] min-h-screen">
      <div className="max-w-full mx-auto">
        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-bold text-[#2EF2FF] text-center mb-8">
          Explore Our Menu
        </h2>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-2 mb-8">
          {/* Search Bar */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search for dishes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-white/10 text-white border border-white/20 focus:outline-none focus:border-[#2EF2FF] placeholder-gray-300"
            />
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-300 text-lg" />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 rounded-full bg-white/10 cursor-pointer text-[var(--secondary-color)] border border-white/20 focus:outline-none focus:border-[#2EF2FF]"
          >
            <option value="All" className="cursor-pointer">
              All Categories
            </option>
            {items.map((cat, idx) => (
              <option key={idx} value={cat.category}>
                {cat.category}
              </option>
            ))}
          </select>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 place-items-center sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={idx} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-300 mt-10">No products found.</p>
        )}
      </div>
    </section>
  );
};

export default Menu;
