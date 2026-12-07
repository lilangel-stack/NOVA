import { forwardRef, useEffect, useRef, useState } from 'react';

/**
 * Glassmorphic CTA button with a click-origin pure-white dispersion ripple
 * and an illuminated active state indicator (supports <button> and <a>).
 *
 * @param {object} props
 * @param {'primary'|'compact'|'ghost'} [props.variant='primary']
 * @param {boolean} [props.active=false] - Optional controlled active state
 * @param {string} [props.href]
 * @param {string} [props.className='']
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    active = false,
    href,
    className = '',
    type = 'button',
    onClick,
    ...rest
  },
  ref
) {
  const [ripples, setRipples] = useState([]);
  const [isActivated, setIsActivated] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const triggerDispersion = (event) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const hasPointerCoords = event.clientX !== 0 || event.clientY !== 0;
    const x = hasPointerCoords ? event.clientX - rect.left : rect.width / 2;
    const y = hasPointerCoords ? event.clientY - rect.top : rect.height / 2;
    const diameter = Math.max(rect.width, rect.height) * 2.4;
    const id = `${Date.now()}-${Math.random()}`;

    setRipples((prev) => [...prev.slice(-2), { id, x, y, diameter }]);
    setIsActivated(true);

    const rippleTimer = window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1320);

    const activeTimer = window.setTimeout(() => {
      setIsActivated(false);
    }, 1650);

    timersRef.current.push(rippleTimer, activeTimer);
  };

  const handleClick = (event) => {
    triggerDispersion(event);
    onClick?.(event);
  };

  const isCurrentlyActive = active || isActivated;
  const classes = `btn btn--${variant} ${
    isCurrentlyActive ? 'btn--active' : ''
  } ${className}`.trim();

  const innerContent = (
    <>
      <span className="btn__ripples" aria-hidden="true">
        {ripples.map((r) => (
          <span
            key={r.id}
            className="btn__ripple"
            style={{
              left: `${r.x}px`,
              top: `${r.y}px`,
              width: `${r.diameter}px`,
              height: `${r.diameter}px`,
            }}
          />
        ))}
      </span>
      <span className="btn__label">
        <span className="btn__active-dot" aria-hidden="true" />
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={classes}
        data-active={isCurrentlyActive ? 'true' : 'false'}
        onClick={handleClick}
        {...rest}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-active={isCurrentlyActive ? 'true' : 'false'}
      onClick={handleClick}
      {...rest}
    >
      {innerContent}
    </button>
  );
});

export default Button;
