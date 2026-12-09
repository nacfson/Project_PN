import { Platform, StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { Input } from './Input';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

describe('Input semantic token contract', () => {
  const originalPlatformDescriptor = Object.getOwnPropertyDescriptor(Platform, 'OS');

  afterEach(() => {
    if (originalPlatformDescriptor) {
      Object.defineProperty(Platform, 'OS', originalPlatformDescriptor);
    }
  });

  it('uses controlBorderStrong for resting border and focusRing for focused border and web outline', async () => {
    Object.defineProperty(Platform, 'OS', {
      get: () => 'web',
      configurable: true,
    });

    const { getByPlaceholderText } = await render(<Input placeholder="Type a word" />, {
      wrapper: ThemeProvider,
    });
    const textInput = getByPlaceholderText('Type a word');
    const wrapper = textInput.parent;
    expect(wrapper).toBeTruthy();

    const restingStyle = StyleSheet.flatten(wrapper!.props.style);
    expect(restingStyle.borderColor).toBe(colors.controlBorderStrong);

    await fireEvent(textInput, 'focus');
    const focusedStyle = StyleSheet.flatten(wrapper!.props.style) as Record<string, unknown>;
    expect(focusedStyle.borderColor).toBe(colors.focusRing);
    expect(focusedStyle.outlineColor).toBe(colors.focusRing);
  });

  it('uses danger border on dangerSurface in error state', async () => {
    const { getByPlaceholderText } = await render(
      <Input placeholder="Word" error helperText="Required" />,
      { wrapper: ThemeProvider },
    );
    const wrapper = getByPlaceholderText('Word').parent;
    expect(wrapper).toBeTruthy();

    const errorStyle = StyleSheet.flatten(wrapper!.props.style);
    expect(errorStyle.borderColor).toBe(colors.danger);
    expect(errorStyle.backgroundColor).toBe(colors.dangerSurface);
  });
});
