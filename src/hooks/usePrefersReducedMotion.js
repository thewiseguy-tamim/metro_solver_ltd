// src/hooks/usePrefersReducedMotion.js
import useMediaQuery from './useMediaQuery';

/**
 * usePrefersReducedMotion
 * Returns true when the user has enabled "Reduce Motion" in OS/browser settings.
 * Used to reduce/disable Lottie, transitions, parallax, etc.
 *
 * Example:
 * const prefersReducedMotion = usePrefersReducedMotion();
 */
export default function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}