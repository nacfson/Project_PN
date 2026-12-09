import { StyleSheet, View } from 'react-native';
import { render } from '@testing-library/react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Sidebar } from './Sidebar';
import { ThemeProvider } from '../theme/ThemeProvider';
import { colors } from '../theme/tokens';

jest.mock('../i18n', () => ({
  useAppLanguage: () => ({
    t: (_key: string, params?: Record<string, string>) =>
      `${params?.target ?? 'English'} → ${params?.native ?? 'Korean'}`,
    languageLabel: (code: string) => (code === 'ko' ? 'Korean' : 'English'),
  }),
}));

jest.mock('../hooks/useActiveTargetLanguage', () => ({
  useActiveTargetLanguage: () => ({
    targetLanguage: 'en',
    displayLanguage: 'English',
  }),
}));

describe('Sidebar semantic token contract', () => {
  it('renders active nav item with warning border on surfaceHighlight and primary icon color', async () => {
    const iconCalls: Array<{ route: string; focused: boolean; color: string }> = [];

    const props = {
      state: {
        index: 0,
        key: 'tab-state',
        routeNames: ['Learn', 'Words'],
        routes: [
          { key: 'learn-key', name: 'Learn' },
          { key: 'words-key', name: 'Words' },
        ],
        stale: false,
        type: 'tab',
        history: [],
      },
      descriptors: {
        'learn-key': {
          options: {
            tabBarLabel: 'Today',
            tabBarIcon: ({ focused, color }: { focused: boolean; color: string; size: number }) => {
              iconCalls.push({ route: 'Learn', focused, color });
              return <View testID="icon-learn" />;
            },
          },
        },
        'words-key': {
          options: {
            tabBarLabel: 'Words',
            tabBarIcon: ({ focused, color }: { focused: boolean; color: string; size: number }) => {
              iconCalls.push({ route: 'Words', focused, color });
              return <View testID="icon-words" />;
            },
          },
        },
      },
      navigation: {
        emit: jest.fn(() => ({ defaultPrevented: false })),
        navigate: jest.fn(),
      },
      insets: { top: 0, right: 0, bottom: 0, left: 0 },
    } as unknown as BottomTabBarProps;

    const { getByTestId } = await render(<Sidebar {...props} />, {
      wrapper: ThemeProvider,
    });

    const activeItemStyle = StyleSheet.flatten(getByTestId('tab-button-learn').props.style);
    expect(activeItemStyle.borderColor).toBe(colors.warning);
    expect(activeItemStyle.backgroundColor).toBe(colors.surfaceHighlight);

    const inactiveItemStyle = StyleSheet.flatten(getByTestId('tab-button-words').props.style);
    expect(inactiveItemStyle.borderColor).toBe('transparent');

    expect(iconCalls).toContainEqual({
      route: 'Learn',
      focused: true,
      color: colors.primary,
    });
    expect(iconCalls).toContainEqual({
      route: 'Words',
      focused: false,
      color: colors.textSecondary,
    });
  });
});
