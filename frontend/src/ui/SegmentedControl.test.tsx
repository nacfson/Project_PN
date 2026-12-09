import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { SegmentedControl } from './SegmentedControl';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

describe('SegmentedControl semantic token contract', () => {
  it('renders active segment with accent fill, accentHover border, and onPrimary text', async () => {
    const onChange = jest.fn();
    const { getByTestId, getByText } = await render(
      <SegmentedControl
        options={[
          { value: 'manual', label: 'Manual', testID: 'seg-manual' },
          { value: 'passage', label: 'Passage', testID: 'seg-passage' },
        ]}
        value="manual"
        onChange={onChange}
      />,
      { wrapper: ThemeProvider },
    );

    const activeStyle = StyleSheet.flatten(getByTestId('seg-manual').props.style);
    expect(activeStyle.backgroundColor).toBe(colors.accent);
    expect(activeStyle.borderColor).toBe(colors.accentHover);
    expect(StyleSheet.flatten(getByText('Manual').props.style).color).toBe(colors.onPrimary);

    const inactiveStyle = StyleSheet.flatten(getByTestId('seg-passage').props.style);
    expect(inactiveStyle.backgroundColor).toBe('transparent');
    expect(StyleSheet.flatten(getByText('Passage').props.style).color).toBe(colors.text);

    await fireEvent.press(getByTestId('seg-passage'));
    expect(onChange).toHaveBeenCalledWith('passage');
  });
});
