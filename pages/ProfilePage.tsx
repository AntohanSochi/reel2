
import React from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuthStore } from '../store/useAuthStore';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { useTelegram } from '../hooks/useTelegram';
import { Icon } from '../components/Icon';
import { PRODUCTS_DATA } from '../constants/products';

const ProfilePage: React.FC = () => {
  const { user, logout: authLogout } = useAuthStore();
  const navigate = useNavigate();
  const { hapticFeedback, closeApp } = useTelegram();

  const handleLogout = () => {
    hapticFeedback.impactOccurred('heavy');
    authLogout();
    navigate('/login');
    // closeApp();
  };

  if (!user) {
    return null; // Or a loading state
  }

  const recentGenerations = Array.from({ length: 10 }).map((_, i) => ({
    id: `gen_profile_${i}`,
    product: PRODUCTS_DATA[i % 5].name,
    createdAt: dayjs().subtract(i * 5 + 1, 'hour').toISOString(),
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col items-center text-center">
        <img
          src={user.tgUser.photo_url || `https://picsum.photos/seed/${user.tgUser.id}/96`}
          alt="User Avatar"
          className="w-24 h-24 rounded-full border-4 border-[var(--surface)] shadow-lg"
        />
        <h1 className="text-3xl font-bold mt-4">{user.tgUser.first_name} {user.tgUser.last_name || ''}</h1>
        <p className="text-[var(--muted)]">@{user.tgUser.username}</p>
      </div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] text-center">
            <div className="p-4">
                <p className="text-sm text-[var(--muted)]">Current Plan</p>
                <p className="text-xl font-bold capitalize">{user.plan}</p>
            </div>
            <div className="p-4">
                <p className="text-sm text-[var(--muted)]">Generations Left</p>
                <p className="text-xl font-bold text-[var(--a4)]">{user.generationsLeft}</p>
            </div>
            <div className="p-4">
                <p className="text-sm text-[var(--muted)]">Subscription Ends</p>
                <p className="text-xl font-bold">{user.subscriptionEnds ? dayjs(user.subscriptionEnds).format('DD MMM YYYY') : 'N/A'}</p>
            </div>
        </div>
      </Card>
      
      <section>
        <h2 className="text-2xl font-bold mb-4">Generation History</h2>
        <Card className="p-0">
            <ul className="divide-y divide-[var(--border)]">
                {recentGenerations.map((gen) => (
                    <li key={gen.id} className="p-4 flex justify-between items-center hover:bg-[var(--elevated)]/50 transition-colors">
                        <div>
                            <p className="font-semibold">{gen.product}</p>
                            <p className="text-sm text-[var(--muted)]">{dayjs(gen.createdAt).fromNow()}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
      </section>

      <div className="text-center pt-4">
        <Button onClick={handleLogout} className="max-w-xs mx-auto bg-red-500/20 text-[var(--danger)] hover:bg-red-500/30">
            <Icon name="logout" /> Logout
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
