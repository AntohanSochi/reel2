import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { Icon } from '../components/Icon';
import { useTelegram } from '../hooks/useTelegram';
import { useToastStore } from '../store/useToastStore';
import * as api from '../services/api';
import type { PricingData, SubscriptionPlan, PackagePlan } from '../types';

const PlanCard: React.FC<{ plan: SubscriptionPlan | PackagePlan, isSubscription: boolean, onAction: (id: string, isSub: boolean) => void }> = ({ plan, isSubscription, onAction }) => {
    const isPopular = plan.name === 'Pro';
    return (
        <Card className={`flex flex-col relative ${isPopular ? 'border-2 border-[var(--a1)] shadow-[0_0_30px_rgba(162,89,255,0.3)]' : ''}`}>
            {isPopular && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[var(--a1)] text-white px-3 py-1 text-xs font-bold rounded-full uppercase">Popular</div>}
            <h3 className="text-2xl font-bold">{plan.name}</h3>
            <p className="text-4xl font-extrabold my-4">
                {plan.price === 0 ? 'Free' : `₽${plan.price}`}
                {isSubscription && plan.price > 0 && <span className="text-base font-normal text-[var(--muted)]">/mo</span>}
            </p>
            <ul className="space-y-2 text-[var(--muted)] mb-6 flex-grow">
                {'features' in plan ? (
                    plan.features.map(feature => (
                        <li key={feature} className="flex items-center gap-2">
                            <Icon name="checkCircle" className="w-5 h-5 text-[var(--success)]" />
                            <span>{feature}</span>
                        </li>
                    ))
                ) : (
                    <li className="flex items-center gap-2">
                        <Icon name="zap" className="w-5 h-5 text-[var(--a4)]" />
                        <span>{'generations' in plan && `${plan.generations} Generations`}</span>
                    </li>
                )}
            </ul>
            <Button variant={isPopular ? 'primary' : 'secondary'} onClick={() => onAction(plan.id, isSubscription)}>
                {isSubscription ? 'Subscribe' : 'Buy Package'}
            </Button>
        </Card>
    );
}

const PricingPage: React.FC = () => {
    const [pricing, setPricing] = useState<PricingData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const { openLink } = useTelegram();
    const addToast = useToastStore(state => state.addToast);

    useEffect(() => {
        const fetchPricing = async () => {
            try {
                const data = await api.getPricing();
                setPricing(data);
            } catch (error) {
                addToast('Failed to load pricing plans.', 'error');
            } finally {
                setIsLoading(false);
            }
        };
        fetchPricing();
    }, [addToast]);
    
    const handleAction = async (id: string, isSubscription: boolean) => {
        if (isSubscription) {
            openLink((import.meta.env?.VITE_BOOSTY_SUB_URL) || 'https://boosty.to/');
        } else {
            try {
                const { redirect_url } = await api.orderPack(id);
                openLink(redirect_url);
            } catch (error) {
                addToast('Could not process package order. Please try again.', 'error');
            }
        }
    };
    
    if (isLoading) {
        return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    }

    if (!pricing) {
        return <div className="text-center text-[var(--muted)]">Could not load pricing information.</div>;
    }

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold brand-gradient-text">Find Your Perfect Plan</h1>
                <p className="mt-2 text-lg text-[var(--muted)]">Choose a plan that fits your creative workflow and goals.</p>
            </div>

            <section>
                <h2 className="text-2xl font-bold text-center mb-8">Subscriptions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pricing.subscriptions.map(plan => (
                        <PlanCard key={plan.id} plan={plan} isSubscription={true} onAction={handleAction} />
                    ))}
                </div>
            </section>
            
            <section>
                <h2 className="text-2xl font-bold text-center mb-8">One-time Packages</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {pricing.packages.map(plan => (
                        <PlanCard key={plan.id} plan={plan} isSubscription={false} onAction={handleAction} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default PricingPage;