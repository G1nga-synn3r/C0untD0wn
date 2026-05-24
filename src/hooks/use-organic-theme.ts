import { useColorScheme } from '@/hooks/use-color-scheme';
import { OrganicColors } from '@/constants/theme';

export function useOrganicTheme() {
  const scheme = useColorScheme();
  const mode = scheme === 'dark' ? 'dark' : 'light';
  return {
    colors: OrganicColors[mode],
    isDark: mode === 'dark',
  };
}
