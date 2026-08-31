import * as React from 'react';

/**
 * Lightweight polymorphic component helper.
 * Usage:
 *   type MyProps = PolymorphicProps<'div', { custom: string }>;
 *   const MyComp = React.forwardRef(({ as: Component = 'div', ...props }: MyProps, ref) => (
 *     <Component ref={ref} {...props} />
 *   ));
 */
export type PolymorphicProps<
  C extends React.ElementType = 'div',
  Props = object
> = Props &
  Omit<React.ComponentPropsWithoutRef<C>, 'as' | keyof Props> & {
    as?: C;
  };

export type PolymorphicRef<C extends React.ElementType> =
  React.ComponentPropsWithRef<C>['ref'];
