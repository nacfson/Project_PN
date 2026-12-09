import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { Chip } from './Chip';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

describe('Chip', () => {
  it('renders label correctly', async () => {
    const { getByText } = await render(<Chip label="Test Label" />, {
      wrapper: ThemeProvider,
    });
    expect(getByText('Test Label')).toBeTruthy();
  });

  it('renders selected state with compliant accent tokens and full-opacity count', async () => {
    const { getByRole, getByText } = await render(
      <Chip label="Selected Label" selected count={12} />,
      { wrapper: ThemeProvider },
    );
    const chip = getByRole('button');
    const chipStyle = StyleSheet.flatten(chip.props.style);
    expect(chipStyle.backgroundColor).toBe(colors.accent);
    expect(chipStyle.borderColor).toBe(colors.accent);

    const labelStyle = StyleSheet.flatten(getByText('Selected Label').props.style);
    expect(labelStyle.color).toBe(colors.onPrimary);

    const countStyle = StyleSheet.flatten(getByText('12').props.style);
    expect(countStyle.color).toBe(colors.onPrimary);
    expect(countStyle.opacity).toBe(1);
  });

  it('fires onPress event', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(<Chip label="Click Me" onPress={onPress} />, {
      wrapper: ThemeProvider,
    });
    await fireEvent.press(getByText('Click Me'));
    expect(onPress).toHaveBeenCalled();
  });
});
