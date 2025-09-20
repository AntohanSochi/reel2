
import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Spinner from '../components/Spinner';
import Button from '../components/Button';
import { Icon } from '../components/Icon';
import { useToastStore } from '../store/useToastStore';
import { useTelegram } from '../hooks/useTelegram';
import * as api from '../services/api';
import type { ReferralData } from '../types';

const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
    <Card className="text-center">
        <div className="w-12 h-12 flex items-center justify-center bg-[var(--elevated)] rounded-full mx-auto mb-3">
            {icon}
        </div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-sm text-[var(--muted)]">{label}</p>
    </Card>
);

const ReferralsPage: React.FC = () => {
    const [referralData, setReferralData] = useState<ReferralData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const addToast = useToastStore(state => state.addToast);
    const { openLink, hapticFeedback } = useTelegram();

    useEffect(() => {
        const fetchReferralData = async () => {
            try {
                const data = await api.getReferral();
                setReferralData(data);
            } catch (error) {
                addToast('Failed to load referral data.', 'error');
            } finally {
                setIsLoading(false);
            }
        };
        fetchReferralData();
    }, [addToast]);
    
    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        addToast('Copied to clipboard!', 'success');
        hapticFeedback.impactOccurred('light');
    };
    
    const handleShare = () => {
        if (!referralData) return;
        const text = `Join me on ReelGenixBloggerKit and get exclusive AI tools for content creators! Use my link to sign up:`;
        const url = `https://t.me/share/url?url=${encodeURIComponent(referralData.link)}&text=${encodeURIComponent(text)}`;
        openLink(url);
    };

    if (isLoading) {
        return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    }

    if (!referralData) {
        return <div className="text-center text-[var(--muted)]">Could not load referral information.</div>;
    }

    return (
        <div className="max-w-4xl mx-auto space-y-10">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold brand-gradient-text">Invite Friends, Earn Rewards</h1>
                <p className="mt-2 text-lg text-[var(--muted)]">Share your unique link and earn when your friends join.</p>
            </div>

            <Card>
                <div className="flex flex-col md:flex-row gap-4 items-center">
                    <input
                        type="text"
                        readOnly
                        value={referralData.link}
                        className="w-full p-3 rounded-lg bg-[var(--elevated)] border border-[var(--border)] text-center md:text-left"
                    />
                    <div className="flex gap-2 w-full md:w-auto">
                        <Button onClick={() => handleCopy(referralData.link)} className="w-full"><Icon name="copy" className="w-5 h-5"/> Copy</Button>
                        <Button onClick={handleShare} variant="secondary" className="w-full"><Icon name="share" className="w-5 h-5"/> Share</Button>
                    </div>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard icon={<Icon name="users" className="text-[var(--a3)]"/>} label="Friends Invited" value={referralData.invitedCount} />
                <StatCard icon={<Icon name="diamond" className="text-[var(--success)]"/>} label="Total Earnings" value={`₽${referralData.earnings}`} />
            </div>
        </div>
    );
};

export default ReferralsPage;
