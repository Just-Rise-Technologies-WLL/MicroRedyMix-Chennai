import React, { createContext, useContext, useState, useCallback } from 'react';

const QuoteModalContext = createContext({
  isOpen: false,
  prefillData: null,
  openQuoteModal: () => {},
  closeQuoteModal: () => {}
});

export function QuoteModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefillData, setPrefillData] = useState(null);

  const openQuoteModal = useCallback((data = null) => {
    setPrefillData(data);
    setIsOpen(true);
  }, []);

  const closeQuoteModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <QuoteModalContext.Provider value={{ isOpen, prefillData, openQuoteModal, closeQuoteModal }}>
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  return useContext(QuoteModalContext);
}
