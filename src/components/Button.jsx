import { forwardRef } from 'react';

/**
 * Reusable refined CTA button supporting both <button> and <a> elements.
 *
 * @param {object} props
 * @param {'primary'|'compact'|'ghost'} [props.variant='primary']
 * @param {string} [props.href]
 * @param {string} [props.className='']
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    href,
    className = '',
    type = 'button',
    ...rest
  },
  ref
) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...rest}>
        <span className="btn__label">{children}</span>
      </a>
    );
  }

  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      <span className="btn__label">{children}</span>
    </button>
  );
});

export default Button;
