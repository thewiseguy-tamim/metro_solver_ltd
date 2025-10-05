import React from 'react';
import clsx from 'clsx';

/**
 * DesktopSection
 * Renders its children only on lg+ screens.
 *
 * Usage:
 * <DesktopSection>
 *   <DesktopHero />
 * </DesktopSection>
 */
export default function DesktopSection({
  as: Component = 'section',
  className,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      data-variant="desktop"
      className={clsx('hidden lg:block', className)}
    >
      {children}
    </Component>
  );
}