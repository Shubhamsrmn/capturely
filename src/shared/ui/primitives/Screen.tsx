import type { ResponsiveScreenProps } from './ResponsiveScreen';
import { ResponsiveScreen } from './ResponsiveScreen';

export type ScreenProps = ResponsiveScreenProps;

export function Screen(props: ScreenProps) {
  return <ResponsiveScreen {...props} />;
}
