import { forwardRef } from 'react';
import { useUiActions } from '../../app/UiActionsProvider.jsx';
import { Button } from './Button.jsx';

/**
 * Maps static `data-open` / `data-toast` CTAs to React UI actions.
 */
export const ActionButton = forwardRef(function ActionButton(
  {
    open = 'scope',
    toastMessage,
    onClick,
    children,
    ...props
  },
  ref,
) {
  const { openScope, openBooking, showToast } = useUiActions();

  const handleClick = (e) => {
    if (open === 'scope') openScope();
    else if (open === 'booking') openBooking();
    else if (open === 'toast' && toastMessage) showToast(toastMessage);
    onClick?.(e);
  };

  return (
    <Button ref={ref} type="button" onClick={handleClick} {...props}>
      {children}
    </Button>
  );
});