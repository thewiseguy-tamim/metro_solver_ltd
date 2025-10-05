import React from 'react';
import clsx from 'clsx';

/**
 * MobileSection
 * Renders its children on base–md screens.
 *
 * Usage:
 * <MobileSection>
 *   <MobileHero />
 * </MobileSection>
 */
export default function MobileSection({
  as: Component = 'section',
  className,
  children,
  ...props
}) {
  return (
    <Component
      {...props}
      data-variant="mobile"
      className={clsx('block lg:hidden', className)}
    >
      {children}
    </Component>
  );
}