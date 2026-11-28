import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BookingDrawer } from '../components/overlays/BookingDrawer.jsx';
import { ScopeModal } from '../components/overlays/ScopeModal.jsx';
import { Toast } from '../components/overlays/Toast.jsx';

const UiActionsContext = createContext(null);

const TOAST_MS = 3400;

export function UiActionsProvider({ children }) {
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [scopeOpen, setScopeOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastVisible(false), TOAST_MS);
  }, []);

  const openScope = useCallback(() => setScopeOpen(true), []);
  const closeScope = useCallback(() => setScopeOpen(false), []);
  const openBooking = useCallback(() => setBookingOpen(true), []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const value = useMemo(
    () => ({ showToast, openScope, openBooking, closeScope, closeBooking }),
    [showToast, openScope, openBooking, closeScope, closeBooking],
  );

  return (
    <UiActionsContext.Provider value={value}>
      {children}
      <Toast message={toastMessage} visible={toastVisible} />
      <ScopeModal open={scopeOpen} onClose={closeScope} onToast={showToast} />
      <BookingDrawer open={bookingOpen} onClose={closeBooking} onToast={showToast} />
    </UiActionsContext.Provider>
  );
}

export function useUiActions() {
  const ctx = useContext(UiActionsContext);
  if (!ctx) {
    throw new Error('useUiActions must be used within UiActionsProvider');
  }
  return ctx;
}