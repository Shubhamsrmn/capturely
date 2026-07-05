import { router } from 'expo-router';

import { Button, Screen, Stack, Text } from '@/components';

export default function ModalRoute() {
  return (
    <Screen>
      <Stack className="flex-1" justify="center" space="lg">
        <Text align="center" variant="h2">
          Modal shell
        </Text>
        <Text align="center" color="secondary">
          Keep modal routes thin and compose feature UI here.
        </Text>
        <Button onPress={() => router.back()} variant="secondary">
          Close
        </Button>
      </Stack>
    </Screen>
  );
}
