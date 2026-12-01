import TawkMessengerReact from '@tawk.to/tawk-messenger-react';
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react';
import { resolveChatConsent } from '../../lib/chatConsent.js';
import { getTawkIds } from '../../lib/tawkConfig.js';

/**
 * Live chat (tawk.to). Renders nothing without env IDs or without consent.
 * Ref: maximize, minimize, toggle, onLoad, isReady.
 */
export const TawkChat = forwardRef(function TawkChat(
  { hasConsent, onReady, onLoad: onLoadProp },
  parentRef,
) {
  const messengerRef = useRef(null);
  const [ready, setReady] = useState(false);
  const ids = getTawkIds();
  const allowed = resolveChatConsent(hasConsent);

  useImperativeHandle(parentRef, () => ({
    maximize: () => messengerRef.current?.maximize?.(),
    minimize: () => messengerRef.current?.minimize?.(),
    toggle: () => messengerRef.current?.toggle?.(),
    onLoad: () => messengerRef.current?.onLoaded?.(),
    isReady: () => ready,
    api: messengerRef.current,
  }));

  const handleLoad = useCallback(() => {
    setReady(true);
    onLoadProp?.();
    onReady?.();
  }, [onLoadProp, onReady]);

  if (!ids || !allowed) return null;

  return (
    <TawkMessengerReact
      ref={messengerRef}
      propertyId={ids.propertyId}
      widgetId={ids.widgetId}
      onLoad={handleLoad}
    />
  );
});