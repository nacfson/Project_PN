import { Platform, StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from './Button';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

describe('Button semantic token contract', () => {
  const originalPlatformDescriptor = Object.getOwnPropertyDescriptor(Platform, 'OS');

  afterEach(() => {
    if (originalPlatformDescriptor) {
      Object.defineProperty(Platform, 'OS', originalPlatformDescriptor);
    }
  });

  const pressInEvent = {
    persist: jest.fn(),
    nativeEvent: {
      locationX: 10,
      locationY: 10,
      pageX: 10,
      pageY: 10,
      touches: [],
    },
  };

  it('uses primary and primaryHover tokens for primary variant', async () => {
    const { getByRole, getByText } = await render(<Button label="Save" variant="primary" />, {
      wrapper: ThemeProvider,
    });
    const button = getByRole('button');
    expect(StyleSheet.flatten(button.props.style).backgroundColor).toBe(colors.primary);
    expect(StyleSheet.flatten(getByText('Save').props.style).color).toBe(colors.onPrimary);

    await fireEvent(button, 'responderGrant', pressInEvent);
    expect(StyleSheet.flatten(button.props.style).backgroundColor).toBe(colors.primaryHover);
  });

  it('uses accent and accentHover tokens for secondary variant', async () => {
    const { getByRole, getByText } = await render(<Button label="Review" variant="secondary" />, {
      wrapper: ThemeProvider,
    });
    const button = getByRole('button');
    expect(StyleSheet.flatten(button.props.style).backgroundColor).toBe(colors.accent);
    expect(StyleSheet.flatten(getByText('Review').props.style).color).toBe(colors.onPrimary);

    await fireEvent(button, 'responderGrant', pressInEvent);
    expect(StyleSheet.flatten(button.props.style).backgroundColor).toBe(colors.accentHover);
  });

  it('uses primary resting and primaryHover on dangerSurface when pressed for quiet variant', async () => {
    const { getByRole, getByText } = await render(<Button label="Cancel" variant="quiet" />, {
      wrapper: ThemeProvider,
    });
    const button = getByRole('button');
    const restingStyle = StyleSheet.flatten(button.props.style);
    expect(restingStyle.backgroundColor).toBe('transparent');
    expect(restingStyle.borderColor).toBe(colors.primary);
    expect(StyleSheet.flatten(getByText('Cancel').props.style).color).toBe(colors.primary);

    await fireEvent(button, 'responderGrant', pressInEvent);
    const pressedStyle = StyleSheet.flatten(button.props.style);
    expect(pressedStyle.backgroundColor).toBe(colors.dangerSurface);
    expect(StyleSheet.flatten(getByText('Cancel').props.style).color).toBe(colors.primaryHover);
  });

  it('uses accent token for link variant', async () => {
    const { getByText } = await render(<Button label="Learn more" variant="link" />, {
      wrapper: ThemeProvider,
    });
    expect(StyleSheet.flatten(getByText('Learn more').props.style).color).toBe(colors.accent);
  });

  it('uses focusRing for web focus outline', async () => {
    Object.defineProperty(Platform, 'OS', {
      get: () => 'web',
      configurable: true,
    });

    const { getByRole } = await render(<Button label="Focus me" variant="primary" />, {
      wrapper: ThemeProvider,
    });
    const button = getByRole('button');
    await fireEvent(button, 'focus');

    const focusedStyle = StyleSheet.flatten(button.props.style) as Record<string, unknown>;
    expect(focusedStyle.outlineColor).toBe(colors.focusRing);
  });
});
