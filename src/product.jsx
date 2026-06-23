import { useState } from 'react';

const allProductsList = [
  { id: 1, name: 'high-back bench', price: 9.99, category: 'Ikea', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 2, name: 'albany table', price: 79.99, category: 'Marcos', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 3, name: 'accent chair', price: 25.99, category: 'Caressa', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 4, name: 'wooden table', price: 45.99, category: 'Liddy', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 5, name: 'dining table', price: 6.99, category: 'Ikea', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 6, name: 'sofa set', price: 69.99, category: 'Marcos', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 7, name: 'modern bookshelf', price: 8.99, category: 'Caressa', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 8, name: 'emperor bed', price: 21.99, category: 'Liddy', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 9, name: 'utopia sofa', price: 39.95, category: 'Ikea', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 10, name: 'entertainment center', price: 29.98, category: 'Marcos', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 11, name: 'albany sectional', price: 10.99, category: 'Caressa', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' },
  { id: 12, name: 'leather sofa', price: 9.99, category: 'Liddy', image: 'https://images.pexels.com/photos/3757055/pexels-photo-3757055.jpeg?auto=compress&cs=tinysrgb&w=600' }
];

const Products = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [price, setPrice] = useState(80);

  const categories = ['All', 'Ikea', 'Marcos', 'Caressa', 'Liddy'];

  const filteredProducts = allProductsList.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    const matchesPrice = product.price <= price;
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="w-full  min-h-screen bg-white font-sans">
      <div className="w-full bg-[#f1f5f8] py-14 px-8 md:px-32 mb-16">
        <h5 className="text-[#243a52] font-semibold tracking-widest text-xl">
          Home / Products
        </h5>
      </div>

      <div className="flex flex-col md:flex-row gap-16 px-8 md:px-32 pb-20">
        <div className="w-full md:w-64 flex-shrink-0">
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#f1f5f8] px-4 py-2 text-sm rounded outline-none text-[#102a42] placeholder-[#617d98] mb-10"
          />

          <h6 className="font-bold text-[#102a42] mb-4 text-base tracking-wide">
            Company
          </h6>
          <div className="flex flex-col gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`text-left text-sm tracking-wide capitalize transition-colors duration-200 outline-none ${
                  category === cat ? 'text-[#ba5d2c] font-semibold' : 'text-[#617d98] hover:text-[#ba5d2c]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <h6 className="font-bold text-[#102a42] mb-4 text-base tracking-wide">
            Price
          </h6>
          <div className="w-11/12 mb-2">
            <input
              type="range"
              min="0"
              max="100"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full h-1.5 bg-[#dde2e5] rounded-lg appearance-none cursor-pointer accent-[#617d98]"
            />
          </div>
          <p className="text-[#486581] text-sm font-medium">
            Value : ${price.toFixed(2)}
          </p>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative h-48 bg-[#f1f5f8] rounded overflow-hidden cursor-pointer mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="bg-[#ba5d2c] p-3 rounded-full color-white shadow-lg hover:bg-[#a04e24]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                      </svg>
                    </div>
                  </div>
                </div>
                <h4 className="text-[#102a42] font-normal tracking-wide text-base capitalize text-left mb-1">
                  {product.name}
                </h4>
                <p className="text-[#617d98] font-bold tracking-wide text-sm text-left">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;