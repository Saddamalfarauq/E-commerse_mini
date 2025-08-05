import React from 'react';

const ProductList = ({ products, addToCart }) => {
  return (
    <>
      {products.map(product => (
        <div key={product._id} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
          <div className="relative">
            <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
            <div className="absolute top-2 right-2">
              <button className="bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-all">
                <svg className="h-5 w-5 text-gray-600 hover:text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
            </div>
          </div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-800 mb-2">{product.name}</h3>
            <p className="text-sm text-gray-600 mb-3">{product.description}</p>
            <div className="flex items-center mb-3">
              <div className="flex text-yellow-400">
                {'★'.repeat(Math.floor(product.rating || 0))}{ '☆'.repeat(5 - Math.floor(product.rating || 0))}
              </div>
              <span className="text-sm text-gray-600 ml-2">({product.rating || 0})</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">Rp {product.price}</span>
              <button onClick={() => addToCart(product._id)} className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-all flex items-center space-x-2">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"></path>
                </svg>
                <span>Add</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default ProductList;
