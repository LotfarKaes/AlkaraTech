import { useEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn.js';

export function FaqItem({ question, answer, open, onToggle }) {
  const innerRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState(0);

  useEffect(() => {
    if (open && innerRef.current) {
      setMaxHeight(innerRef.current.scrollHeight);
    } else {
      setMaxHeight(0);
    }
  }, [open, answer]);

  return (
    <div className={cn('faq', open && 'open')}>
      <button type="button" className="faq-q" aria-expanded={open} onClick={onToggle}>
        {question}
        <span className="fq-ico" aria-hidden="true" />
      </button>
      <div className="faq-a" style={{ maxHeight }}>
        <div className="faq-a-inner" ref={innerRef}>
          {answer}
        </div>
      </div>
    </div>
  );
}