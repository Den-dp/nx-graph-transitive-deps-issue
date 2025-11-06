import { uiShared } from '@nx-graph-transitive-deps-issue/ui-shared';

export function uiFeature(): string {
  return 'ui-feature' + uiShared();
}
