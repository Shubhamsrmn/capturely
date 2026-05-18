import { render, screen } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme';

import { Button } from './Button';

describe('Button', () => {
  it('renders text children through the design-system text primitive', () => {
    render(
      <ThemeProvider>
        <Button>Continue</Button>
      </ThemeProvider>,
    );

    expect(screen.getByText('Continue')).toBeOnTheScreen();
  });
});
