import { StyleSheet } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { RatingButton, type Rating } from './RatingButton';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

describe('RatingButton semantic token contract', () => {
  const cases: Array<{
    rating: Rating;
    label: string;
    interval: string;
    expectedBg: string;
    expectedBorder: string;
    expectedFg: string;
  }> = [
    {
      rating: 'good',
      label: 'Good',
      interval: '4d',
      expectedBg: colors.success,
      expectedBorder: colors.success,
      expectedFg: colors.onPrimary,
    },
    {
      rating: 'easy',
      label: 'Easy',
      interval: '7d',
      expectedBg: colors.accent,
      expectedBorder: colors.accentHover,
      expectedFg: colors.onPrimary,
    },
    {
      rating: 'hard',
      label: 'Hard',
      interval: '12h',
      expectedBg: colors.surfaceHighlight,
      expectedBorder: colors.warning,
      expectedFg: colors.warning,
    },
    {
      rating: 'again',
      label: 'Again',
      interval: '1m',
      expectedBg: colors.dangerSurface,
      expectedBorder: colors.danger,
      expectedFg: colors.primaryHover,
    },
  ];

  it.each(cases)(
    'renders $rating with compliant semantic tokens and full-opacity interval text',
    async ({ rating, label, interval, expectedBg, expectedBorder, expectedFg }) => {
      const onPress = jest.fn();
      const { getByRole, getByText } = await render(
        <RatingButton option={{ rating, label, interval }} onPress={onPress} />,
        { wrapper: ThemeProvider },
      );

      const buttonStyle = StyleSheet.flatten(getByRole('button').props.style);
      expect(buttonStyle.backgroundColor).toBe(expectedBg);
      expect(buttonStyle.borderColor).toBe(expectedBorder);

      const labelStyle = StyleSheet.flatten(getByText(label).props.style);
      expect(labelStyle.color).toBe(expectedFg);

      const intervalStyle = StyleSheet.flatten(getByText(interval).props.style);
      expect(intervalStyle.color).toBe(expectedFg);
      expect(intervalStyle.opacity).toBe(1);

      await fireEvent.press(getByRole('button'));
      expect(onPress).toHaveBeenCalledWith(rating);
    },
  );
});
