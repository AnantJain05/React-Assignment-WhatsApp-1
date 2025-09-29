/**
 * Smooth scroll to a specific element
 * @param elementRef - Reference to the DOM element to scroll to
 * @param behavior - Scroll behavior ('smooth' | 'instant' | 'auto')
 */
export const scrollToElement = (
  elementRef: React.RefObject<HTMLElement | null>, 
  behavior: ScrollBehavior = 'smooth'
): void => {
  elementRef.current?.scrollIntoView({ behavior })
}
