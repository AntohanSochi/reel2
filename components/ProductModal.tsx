
import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';
import Spinner from './Spinner';
import Card from './Card';
import { Icon } from './Icon';
import type { FormField, Product } from '../types';
import * as api from '../services/api';
import { useToastStore } from '../store/useToastStore';
import { useTelegram } from '../hooks/useTelegram';
import { downloadTextFile } from '../utils/helpers';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
}

type ModalState = 'form' | 'loading' | 'result';

const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product }) => {
  const [modalState, setModalState] = useState<ModalState>('form');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [result, setResult] = useState('');
  const [isCopying, setIsCopying] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const addToast = useToastStore((state) => state.addToast);
  const { hapticFeedback, openLink } = useTelegram();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalState('loading');
    try {
      const generatedResult = await api.generate(product.key, formData);
      setResult(generatedResult);
      setModalState('result');
      hapticFeedback.notificationOccurred('success');
    } catch (error) {
      addToast('Generation failed. Please try again.', 'error');
      setModalState('form');
    }
  };
  
  const handleTryAgain = () => {
    setResult('');
    setModalState('form');
  };
  
  const handleCopy = () => {
    setIsCopying(true);
    navigator.clipboard.writeText(result)
      .then(() => {
        addToast('Result copied to clipboard!', 'success');
        hapticFeedback.impactOccurred('light');
      })
      .catch(() => {
        addToast('Failed to copy text.', 'error');
      })
      .finally(() => {
        setTimeout(() => setIsCopying(false), 400);
      });
  };
  
  const handleDownload = () => {
    setIsDownloading(true);
    try {
        downloadTextFile(result, `${product.key}_result.txt`);
        hapticFeedback.impactOccurred('light');
    } catch (e) {
        addToast('Download failed.', 'error');
    } finally {
        setTimeout(() => setIsDownloading(false), 400);
    }
  };
  
  const handleShare = () => {
    setIsSharing(true);
    try {
        const text = `Check out what I created with ReelGenixBloggerKit:\n\n"${result.substring(0, 100)}..."`;
        const url = `https://t.me/share/url?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(text)}`;
        openLink(url);
        hapticFeedback.impactOccurred('light');
    } catch (e) {
        addToast('Could not open share link.', 'error');
    } finally {
        setTimeout(() => setIsSharing(false), 400);
    }
  };

  const renderField = (field: FormField) => {
    const commonProps = "w-full p-3 rounded-lg bg-[var(--elevated)] border border-[var(--border)] focus:ring-2 focus:ring-[var(--a1)] focus:border-[var(--a1)] focus:outline-none transition-colors";
    
    switch (field.type) {
      case 'textarea':
        return <textarea name={field.name} placeholder={field.placeholder} required={field.required} onChange={handleInputChange} rows={4} className={commonProps} />;
      case 'select':
        return (
          <select name={field.name} required={field.required} onChange={handleInputChange} className={commonProps}>
            <option value="">Select {field.label}</option>
            {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        );
      case 'text':
      default:
        return <input type="text" name={field.name} placeholder={field.placeholder} required={field.required} onChange={handleInputChange} className={commonProps} />;
    }
  };

  const renderContent = () => {
    const anActionIsLoading = isCopying || isDownloading || isSharing;

    switch (modalState) {
      case 'loading':
        return (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Spinner />
            <p className="mt-6 text-lg font-semibold text-[var(--muted)] animate-pulse">Generating magic...</p>
          </div>
        );
      case 'result':
        return (
          <div className="space-y-6">
            <Card className="bg-[var(--elevated)]">
              <p className="whitespace-pre-wrap text-white">{result}</p>
            </Card>
            <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" onClick={handleCopy} isLoading={isCopying} disabled={anActionIsLoading}><Icon name="copy" className="w-4 h-4"/>Copy</Button>
                <Button variant="secondary" onClick={handleDownload} isLoading={isDownloading} disabled={anActionIsLoading}><Icon name="download" className="w-4 h-4"/>Download</Button>
                <Button variant="secondary" onClick={handleShare} isLoading={isSharing} disabled={anActionIsLoading}><Icon name="share" className="w-4 h-4"/>Share</Button>
                <Button variant="primary" onClick={handleTryAgain} disabled={anActionIsLoading}>Generate Again</Button>
            </div>
          </div>
        );
      case 'form':
      default:
        return (
          <form onSubmit={handleGenerate} className="space-y-4">
            {product.fields.map(field => (
              <div key={field.name}>
                <label className="block text-sm font-semibold mb-1 text-[var(--muted)]">{field.label}</label>
                {renderField(field)}
              </div>
            ))}
            <div className="pt-4">
              <Button type="submit">Generate</Button>
            </div>
          </form>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={product.name}>
      {renderContent()}
    </Modal>
  );
};

export default ProductModal;
