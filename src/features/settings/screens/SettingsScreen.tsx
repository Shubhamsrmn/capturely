import type { ThemeMode } from '@/shared/theme';
import { useTheme } from '@/shared/theme';
import { Button, Card, Screen, Stack, Text } from '@/shared/ui';

const themeOptions: ThemeMode[] = ['light', 'dark', 'system'];

export function SettingsScreen() {
  const { mode, resolvedMode, setMode } = useTheme();

  return (
    <Screen scroll>
      <Stack space="xl">
        <Stack space="xs">
          <Text variant="h1">Settings</Text>
          <Text color="secondary">
            Theme mode can be overridden manually or follow the device setting.
          </Text>
        </Stack>

        <Card variant="elevated">
          <Stack space="lg">
            <Stack direction="row" space="sm" wrap>
              {themeOptions.map((option) => (
                <Button
                  key={option}
                  fullWidth={false}
                  onPress={() => setMode(option)}
                  size="sm"
                  variant={mode === option ? 'primary' : 'secondary'}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </Button>
              ))}
            </Stack>
            <Text color="secondary" variant="bodySmall">
              Active theme: {resolvedMode}
            </Text>
          </Stack>
        </Card>

        <Card>
          <Stack space="sm">
            <Text variant="h3">How to extend this later</Text>
            <Text color="secondary" variant="bodySmall">
              Add new semantic tokens to the shared theme layer first, then
              expose them through primitives or component variants instead of
              styling feature screens ad hoc.
            </Text>
          </Stack>
        </Card>
      </Stack>
    </Screen>
  );
}
