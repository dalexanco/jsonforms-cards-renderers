import type { JsonFormsRendererRegistryEntry } from "@jsonforms/core";
import { CardArrayRenderer } from "./renderers/CardArrayRenderer";
import { cardArrayRendererTester } from "./renderers/cardArrayRendererTester";

export const cardArrayRendererRegistry: JsonFormsRendererRegistryEntry = {
  tester: cardArrayRendererTester,
  renderer: CardArrayRenderer,
};
