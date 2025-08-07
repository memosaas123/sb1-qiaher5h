import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';

interface PromoState {
  showBanner: boolean;
  showModal: boolean;
  hasSeenWelcome: boolean;
  lastPromoDate: string | null;
}

export function usePromo() {
  const [promoState, setPromoState] = useLocalStorage<PromoState>('promo-state', {
    showBanner: true,
    showModal: false,
    hasSeenWelcome: false,
    lastPromoDate: null
  });

  const [shouldShowSpotlight, setShouldShowSpotlight] = useState(false);

  useEffect(() => {
    // Show welcome modal for new users after a short delay
    if (!promoState.hasSeenWelcome) {
      const timer = setTimeout(() => {
        setPromoState(prev => ({ ...prev, showModal: true }));
      }, 2000);
      return () => clearTimeout(timer);
    }

    // Show feature spotlight periodically
    const lastPromo = promoState.lastPromoDate ? new Date(promoState.lastPromoDate) : null;
    const daysSinceLastPromo = lastPromo ? 
      Math.floor((Date.now() - lastPromo.getTime()) / (1000 * 60 * 60 * 24)) : 999;
    
    if (daysSinceLastPromo > 7) {
      setShouldShowSpotlight(true);
    }
  }, [promoState.hasSeenWelcome, promoState.lastPromoDate, setPromoState]);

  const closeBanner = () => {
    setPromoState(prev => ({ ...prev, showBanner: false }));
  };

  const openModal = () => {
    setPromoState(prev => ({ 
      ...prev, 
      showModal: true,
      lastPromoDate: new Date().toISOString()
    }));
  };

  const closeModal = () => {
    setPromoState(prev => ({ 
      ...prev, 
      showModal: false, 
      hasSeenWelcome: true 
    }));
  };

  const dismissSpotlight = () => {
    setShouldShowSpotlight(false);
    setPromoState(prev => ({ 
      ...prev, 
      lastPromoDate: new Date().toISOString() 
    }));
  };

  return {
    showBanner: promoState.showBanner,
    showModal: promoState.showModal,
    shouldShowSpotlight,
    closeBanner,
    openModal,
    closeModal,
    dismissSpotlight
  };
}