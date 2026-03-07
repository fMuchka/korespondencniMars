import { CSSProperties, ReactNode, forwardRef } from 'react';

export interface BoxProps {
  children?: ReactNode;
  component?: keyof JSX.IntrinsicElements;
  sx?: Record<string, string | number | undefined | Record<string, unknown>>;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
  'data-testid'?: string;
}

export const Box = forwardRef<HTMLDivElement, BoxProps>(
  ({ children, component = 'div', sx, className, style, ...rest }, ref) => {
    const Component = component;

    // Convert sx prop to inline styles (simplified conversion)
    const inlineStyle: CSSProperties = { ...(style || {}) };

    if (sx) {
      const sxObj = sx as Record<string, string | number>;
      Object.entries(sxObj).forEach(([key, value]) => {
        // Handle margin, padding shorthands
        if (key === 'mb') inlineStyle.marginBottom = value as string | number;
        else if (key === 'mt') inlineStyle.marginTop = value as string | number;
        else if (key === 'ml') inlineStyle.marginLeft = value as string | number;
        else if (key === 'mr') inlineStyle.marginRight = value as string | number;
        else if (key === 'mx') {
          inlineStyle.marginLeft = value as string | number;
          inlineStyle.marginRight = value as string | number;
        } else if (key === 'my') {
          inlineStyle.marginTop = value as string | number;
          inlineStyle.marginBottom = value as string | number;
        } else if (key === 'pb') inlineStyle.paddingBottom = value as string | number;
        else if (key === 'pt') inlineStyle.paddingTop = value as string | number;
        else if (key === 'pl') inlineStyle.paddingLeft = value as string | number;
        else if (key === 'pr') inlineStyle.paddingRight = value as string | number;
        else if (key === 'px') {
          inlineStyle.paddingLeft = value as string | number;
          inlineStyle.paddingRight = value as string | number;
        } else if (key === 'py') {
          inlineStyle.paddingTop = value as string | number;
          inlineStyle.paddingBottom = value as string | number;
        } else if (key === 'p') inlineStyle.padding = value as string | number;
        else if (key === 'gap') inlineStyle.gap = value as string | number;
        else if (key === 'display') inlineStyle.display = value as CSSProperties['display'];
        else if (key === 'flexGrow') inlineStyle.flexGrow = value as number;
        else if (key === 'alignItems')
          inlineStyle.alignItems = value as CSSProperties['alignItems'];
        else if (key === 'justifyContent')
          inlineStyle.justifyContent = value as CSSProperties['justifyContent'];
        else if (key === 'flexDirection')
          inlineStyle.flexDirection = value as CSSProperties['flexDirection'];
        else if (key === 'width') inlineStyle.width = value as string | number;
        else if (key === 'minWidth') inlineStyle.minWidth = value as string | number;
        else if (key === 'maxWidth') inlineStyle.maxWidth = value as string | number;
        else if (key === 'height') inlineStyle.height = value as string | number;
        else if (key === 'minHeight') inlineStyle.minHeight = value as string | number;
        else if (key === 'maxHeight') inlineStyle.maxHeight = value as string | number;
        else if (key === 'opacity') inlineStyle.opacity = value as number;
        else if (key === 'border') inlineStyle.border = value as string;
        else if (key === 'borderRadius') inlineStyle.borderRadius = value as string | number;
        else if (key === 'boxShadow') inlineStyle.boxShadow = value as string;
        else if (key === 'overflow') inlineStyle.overflow = value as CSSProperties['overflow'];
        else if (key === 'overflowX') inlineStyle.overflowX = value as CSSProperties['overflowX'];
        else if (key === 'overflowY') inlineStyle.overflowY = value as CSSProperties['overflowY'];
        else if (key === 'fontWeight')
          inlineStyle.fontWeight = value as CSSProperties['fontWeight'];
        else if (key === 'fontSize') inlineStyle.fontSize = value as string | number;
        else if (key === 'textAlign') inlineStyle.textAlign = value as CSSProperties['textAlign'];
        else if (key === 'color') inlineStyle.color = value as string;
        else if (key === 'backgroundColor') inlineStyle.backgroundColor = value as string;
        // fallback for other properties
        else (inlineStyle as Record<string, unknown>)[key] = value;
      });
    }

    return (
      <Component ref={ref} className={className} style={inlineStyle} {...rest}>
        {children}
      </Component>
    );
  }
);

Box.displayName = 'Box';
