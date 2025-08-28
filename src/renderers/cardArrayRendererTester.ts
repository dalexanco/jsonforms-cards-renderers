import { rankWith, isArrayObjectControl } from '@jsonforms/core';
import type { RankedTester } from '@jsonforms/core';

export const cardArrayRendererTester: RankedTester = rankWith(100, isArrayObjectControl);


