import { uiFeature } from '@nx-graph-transitive-deps-issue/ui-feature';

export function uiApp(): string {
  return 'ui-app' + uiFeature();
}
