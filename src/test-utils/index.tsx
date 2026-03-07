import { render, RenderOptions } from '@testing-library/react';
import { ReactElement } from 'react';

/**
 * Custom render function that wraps components with necessary providers
 * Use this instead of @testing-library/react's render in your tests
 */
const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) => {
  return render(ui, options);
};

// Re-export everything from testing-library
export * from '@testing-library/react';
export { customRender as render };
