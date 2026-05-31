import * as React from 'react';
import { scrollToTopVariants } from './ScrollToTop.styles';

export interface ScrollToTopProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  threshold?: number;
}

export const ScrollToTop = React.forwardRef<HTMLButtonElement, ScrollToTopProps>(
  ({ threshold = 400, className, ...props }, ref) => {
    const [isVisible, setIsVisible] = React.useState(false);

    React.useEffect(() => {
      function handleScroll() {
        setIsVisible(window.scrollY > threshold);
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }, [threshold]);

    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
      <button
        ref={ref}
        type="button"
        className={scrollToTopVariants({ visible: isVisible, className })}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        {...props}
      >
        <svg width="20" height="20" viewBox="0 0 15 15" fill="none" className="h-5 w-5">
          <path d="M7.14645 2.14645C7.34171 1.95118 7.65829 1.95118 7.85355 2.14645L11.8536 6.14645C12.0488 6.34171 12.0488 6.65829 11.8536 6.85355C11.6583 7.04882 11.3417 7.04882 11.1464 6.85355L8 3.70711V12.5C8 12.7761 7.77614 13 7.5 13C7.22386 13 7 12.7761 7 12.5V3.70711L3.85355 6.85355C3.65829 7.04882 3.34171 7.04882 3.14645 6.85355C2.95118 6.65829 2.95118 6.34171 3.14645 6.14645L7.14645 2.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    );
  }
);
ScrollToTop.displayName = 'ScrollToTop';
