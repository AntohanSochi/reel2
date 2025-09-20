
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import { useAuthStore } from '../store/useAuthStore';
import { PRODUCTS_DATA } from '../constants/products';
import ProductModal from '../components/ProductModal';
import type { Product } from '../types';
import { Icon } from '../components/Icon';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

const QUICK_ACTIONS = [
    { key: 'trendpulse', icon: <Icon name="zap" className="text-[var(--a1)]"/> },
    { key: 'contentforge', icon: <Icon name="grid" className="text-[var(--a2)]"/> },
    { key: 'scriptforge', icon: <Icon name="user" className="text-[var(--a3)]"/> },
    { key: 'ai_critic', icon: <Icon name="checkCircle" className="text-[var(--a4)]"/> },
    { key: 'engagemax', icon: <Icon name="users" className="text-[var(--success)]"/> },
    { key: 'monetizemind', icon: <Icon name="diamond" className="text-[var(--warn)]"/> },
];

const HomePage: React.FC = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const quickActionProducts = QUICK_ACTIONS.map(qa => 
    PRODUCTS_DATA.find(p => p.key === qa.key)
  ).filter(Boolean) as Product[];

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const recentGenerations = Array.from({ length: 5 }).map((_, i) => ({
      id: `gen_recent_${i}`,
      product: PRODUCTS_DATA[i].name,
      createdAt: dayjs().subtract(i * 3 + 2, 'hour').toISOString(),
  }));

  if (!user) return null;

  return (
    <div className="space-y-12">
      {/* Hero Block */}
      <section className="text-center py-10">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          Welcome, <span className="brand-gradient-text">{user.tgUser.first_name}</span>!
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-[var(--muted)]">
          Automation powerhouse: Generation, Trends, Autoposting, Monetization. Let's create something amazing today.
        </p>
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickActionProducts.map((product, i) => (
            <Card key={product.key} interactive onClick={() => handleProductClick(product)} className="flex flex-col items-center justify-center text-center p-4">
               <div className="w-12 h-12 flex items-center justify-center bg-[var(--elevated)] rounded-full mb-3">
                  {QUICK_ACTIONS[i].icon}
               </div>
               <h3 className="font-semibold text-sm">{product.name}</h3>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent Generations */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Recent Generations</h2>
        <Card className="p-0">
            <ul className="divide-y divide-[var(--border)]">
                {recentGenerations.map((gen) => (
                    <li key={gen.id} className="p-4 flex justify-between items-center hover:bg-[var(--elevated)]/50 transition-colors">
                        <div>
                            <p className="font-semibold">{gen.product}</p>
                            <p className="text-sm text-[var(--muted)]">{dayjs(gen.createdAt).fromNow()}</p>
                        </div>
                        <button className="px-3 py-1.5 text-xs font-bold rounded-full bg-[var(--elevated)] border border-[var(--border)] hover:bg-[var(--a1)] hover:border-[var(--a1)] transition-colors">
                            View
                        </button>
                    </li>
                ))}
            </ul>
        </Card>
      </section>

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

export default HomePage;
