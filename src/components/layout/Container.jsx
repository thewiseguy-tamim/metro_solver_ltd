import React from 'react';
import clsx from 'clsx';

/**
 * Container
 * Centers content and constrains width with consistent horizontal padding.
 *
 * Defaults:
 * - Mobile max-w: 640px
 * - Desktop max-w: 1200px
 * - Padding: px-4 sm:px-6 lg:px-8
 *
 * Props:
 * - as: string | React component (default: 'div')
 * - size: 'default' | 'narrow' | 'wide'
 * - bleed: boolean (remove horizontal padding for edge-to-edge sections)
 * - className: string
 */
export default function Container({
  as: Component = 'div',
  size = 'default',
  bleed = false,
  className,
  children,
  ...props
}) {
  const sizeMap = {
    default: 'max-w-[640px] lg:max-w-[1200px]',
    narrow: 'max-w-[560px] lg:max-w-[1024px]',
    wide: 'max-w-[720px] lg:max-w-[1320px]',
  };

  return (
    <Component
      {...props}
      className={clsx(
        'w-full mx-auto',
        bleed ? 'px-0' : 'px-4 sm:px-6 lg:px-8',
        sizeMap[size],
        className
      )}
    >
      {children}
    </Component>
  );
}