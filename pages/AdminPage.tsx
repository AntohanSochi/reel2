
import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Spinner from '../components/Spinner';
import { useToastStore } from '../store/useToastStore';
import * as api from '../services/api';
import type { AdminStats, Generation } from '../types';
import dayjs from 'dayjs';
import { Icon } from '../components/Icon';

const AdminStatCard: React.FC<{ label: string, value: string | number, icon: React.ReactNode, colorClass?: string }> = ({ label, value, icon, colorClass = 'text-[var(--a3)]' }) => (
    <Card className="flex items-center gap-4">
        <div className={`w-12 h-12 flex-shrink-0 flex items-center justify-center bg-[var(--elevated)] rounded-full ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm text-[var(--muted)]">{label}</p>
        </div>
    </Card>
);

const AdminPage: React.FC = () => {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const addToast = useToastStore(state => state.addToast);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await api.getAdminStats();
                setStats(data);
            } catch (error) {
                addToast('Failed to load admin statistics.', 'error');
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, [addToast]);
    
    if (isLoading) {
        return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    }

    if (!stats) {
        return <div className="text-center text-[var(--muted)]">Could not load admin data.</div>;
    }

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AdminStatCard label="Total Users" value={stats.totalUsers} icon={<Icon name="users" />} />
                <AdminStatCard label="Monthly Revenue" value={`₽${stats.monthlyRevenue}`} icon={<Icon name="diamond" />} colorClass="text-[var(--success)]" />
                <AdminStatCard label="Active Subs" value={stats.activeSubscriptions} icon={<Icon name="zap" />} />
                <AdminStatCard label="Generations Today" value={stats.generationsToday} icon={<Icon name="grid" />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Recent Generations</h2>
                    <Card className="p-0 max-h-96 overflow-y-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="sticky top-0 bg-[var(--surface)]">
                                <tr>
                                    <th className="p-3">Product</th>
                                    <th className="p-3">Result Preview</th>
                                    <th className="p-3">Time</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--border)]">
                                {stats.recentGenerations.map(gen => (
                                    <tr key={gen.id} className="hover:bg-[var(--elevated)]/50">
                                        <td className="p-3 font-semibold">{gen.product}</td>
                                        <td className="p-3 text-[var(--muted)] max-w-xs truncate">{gen.result}</td>
                                        <td className="p-3 text-[var(--muted)] whitespace-nowrap">{dayjs(gen.createdAt).fromNow()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </Card>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-4">System Status</h2>
                    <Card className="space-y-3">
                        <div className="flex justify-between"><span>Frontend Version:</span> <span className="font-mono">{stats.systemStatus.frontendVersion}</span></div>
                        <div className="flex justify-between"><span>API Version:</span> <span className="font-mono">{stats.systemStatus.apiVersion}</span></div>
                        <div className="flex justify-between"><span>API Ping:</span> <span className="text-[var(--success)] font-mono">{stats.systemStatus.apiPing}ms</span></div>
                        <div className="flex justify-between"><span>Errors (24h):</span> <span className={`${stats.systemStatus.errors24h > 0 ? 'text-[var(--danger)]' : 'text-[var(--success)]'} font-mono`}>{stats.systemStatus.errors24h}</span></div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
