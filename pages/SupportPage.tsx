
import React, { useState, useEffect } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import { useToastStore } from '../store/useToastStore';
import * as api from '../services/api';
import type { FaqItem } from '../types';

const FaqAccordionItem: React.FC<{ item: FaqItem }> = ({ item }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-[var(--border)]">
            <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-left p-4 hover:bg-[var(--elevated)]/50">
                <span className="font-semibold">{item.question}</span>
                <svg className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && (
                <div className="p-4 text-[var(--muted)]">
                    <p>{item.answer}</p>
                </div>
            )}
        </div>
    );
};

const SupportPage: React.FC = () => {
    const [faq, setFaq] = useState<FaqItem[]>([]);
    const [isLoadingFaq, setIsLoadingFaq] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const addToast = useToastStore(state => state.addToast);
    
    useEffect(() => {
        const fetchFaq = async () => {
            try {
                const data = await api.getFAQ();
                setFaq(data);
            } catch (error) {
                addToast('Failed to load FAQ.', 'error');
            } finally {
                setIsLoadingFaq(false);
            }
        };
        fetchFaq();
    }, [addToast]);

    const handleTicketSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);
        const subject = formData.get('subject') as string;
        const message = formData.get('message') as string;
        try {
            await api.createTicket(subject, message);
            addToast('Support ticket created successfully!', 'success');
            e.currentTarget.reset();
        } catch (error) {
            addToast('Failed to create ticket. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold brand-gradient-text">Support Center</h1>
                <p className="mt-2 text-lg text-[var(--muted)]">We're here to help you on your creative journey.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section>
                    <h2 className="text-2xl font-bold mb-4">Create a Ticket</h2>
                    <Card>
                        <form onSubmit={handleTicketSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="subject" className="block text-sm font-semibold mb-1 text-[var(--muted)]">Subject</label>
                                <input type="text" id="subject" name="subject" required className="w-full p-3 rounded-lg bg-[var(--elevated)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-semibold mb-1 text-[var(--muted)]">Message</label>
                                <textarea id="message" name="message" rows={5} required className="w-full p-3 rounded-lg bg-[var(--elevated)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-[var(--a1)]"></textarea>
                            </div>
                            <Button type="submit" isLoading={isSubmitting}>Submit Ticket</Button>
                        </form>
                    </Card>
                    <div className="mt-6 text-center text-sm text-[var(--muted)]">
                        <p>Or contact us directly:</p>
                        <p>Telegram: <a href="https://t.me/ReelGenix-Help" className="text-[var(--a3)] hover:underline">@ReelGenix-Help</a></p>
                        <p>Email: <a href="mailto:reelgenix@gmail.com" className="text-[var(--a3)] hover:underline">reelgenix@gmail.com</a></p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
                    <Card className="p-0">
                        {isLoadingFaq ? <div className="p-6 text-center"><Spinner/></div> : (
                            faq.map(item => <FaqAccordionItem key={item.id} item={item} />)
                        )}
                    </Card>
                </section>
            </div>
        </div>
    );
};

export default SupportPage;
