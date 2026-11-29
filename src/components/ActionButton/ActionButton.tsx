import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import './ActionButton.css';

type Variant = 'primary' | 'secondary' | 'icon';

interface CommonProps {
  variant?: Variant;
  icon?: string;
  children?: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ActionButtonProps = ButtonAsButton | ButtonAsLink;

export function ActionButton({
  variant = 'primary',
  icon,
  children,
  className = '',
  href,
  ...rest
}: ActionButtonProps) {
  const classes = `btn btn--${variant} ${className}`.trim();

  const content = (
    <>
      {icon && (
        <span className="material-symbols-outlined btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children && <span>{children}</span>}
    </>
  );

  if (href !== undefined) {
    return (
      <a
        href={href}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}