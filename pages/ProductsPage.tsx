
import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import ProductModal from '../components/ProductModal';
import * as api from '../services/api';
import type { Product } from '../types';
import Spinner from '../components/Spinner';

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await api.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch products", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-8">
       <div className="text-center">
        <h1 className="text-4xl font-extrabold brand-gradient-text">Creator's Toolbox</h1>
        <p className="mt-2 text-lg text-[var(--muted)]">Explore our suite of AI-powered tools to elevate your content.</p>
       </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.key} interactive onClick={() => setSelectedProduct(product)} className="flex flex-col">
            <h3 className="text-xl font-bold mb-2 text-white">{product.name}</h3>
            <p className="text-[var(--muted)] flex-grow">{product.description}</p>
          </Card>
        ))}
      </div>

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductsPage;
