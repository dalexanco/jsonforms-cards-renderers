import React from "react";
import type { JsonSchema } from "@jsonforms/core";
import { Generate } from "@jsonforms/core";
import {
  JsonFormsDispatch,
  withJsonFormsControlProps,
  withTranslateProps,
  type TranslateProps,
} from "@jsonforms/react";
import type { ControlProps } from "@jsonforms/core";
import { useStyleContext } from "@jsonforms/vanilla-renderers";

type Props = ControlProps &
  TranslateProps & {
    data: unknown[] | undefined;
    schema: JsonSchema;
  };

const CardArrayRendererComponent: React.FC<Props> = ({
  data,
  path,
  schema,
  renderers,
  cells,
  handleChange,
  t,
}) => {
  const itemsSchema = React.useMemo(
    () => (schema?.items || {}) as JsonSchema,
    [schema]
  );
  const items: unknown[] = Array.isArray(data) ? data : [];
  const itemUiSchema = React.useMemo(
    () => Generate.uiSchema(itemsSchema),
    [itemsSchema]
  );

  const styleContext = useStyleContext();
  const getStyleClassName = React.useCallback(
    (styleId: string): string | undefined => {
      const styleEntry = styleContext?.styles?.find((s) => s.name === styleId);
      if (!styleEntry?.classNames) return "";

      const classNames = Array.isArray(styleEntry.classNames)
        ? styleEntry.classNames
        : styleEntry.classNames();
      return classNames.join(" ");
    },
    [styleContext.styles]
  );

  const handleAddItem = () => {
    if (!handleChange) return;

    const next = [...items, {}];
    handleChange(path, next);
  };

  const handleRemoveItem = (index: number) => {
    if (!handleChange) return;

    const next = items.filter((_, i) => i !== index);
    handleChange(path, next);
  };

  const handleMoveUp = (index: number) => {
    if (!handleChange || index <= 0) return;

    const next = [...items];
    [next[index], next[index - 1]] = [next[index - 1], next[index]];
    handleChange(path, next);
  };

  const handleMoveDown = (index: number) => {
    if (!handleChange || index >= items.length - 1) return;
    
    const next = [...items];
    [next[index], next[index + 1]] = [next[index + 1], next[index]];
    handleChange(path, next);
  };

  return (
    <div className={getStyleClassName("array.layout")}>
      <div className={getStyleClassName("array.children")}>
        {items.map((_, index) => (
          <div className={getStyleClassName("array.item")} key={index}>
            <div className={getStyleClassName("array.itemContent")}>
              <JsonFormsDispatch
                schema={itemsSchema}
                uischema={itemUiSchema}
                path={`${path}.${index}`}
                renderers={renderers}
                cells={cells}
              />
            </div>
            <div className={getStyleClassName("array.itemToolbar")}>
              <div className="flex gap-2">
                <button
                  type="button"
                  className={getStyleClassName("array.itemMoveUp")}
                  onClick={() => handleMoveUp(index)}
                  disabled={index === 0}
                  title={t("array.moveUp.tooltip", "Move item up")}
                >
                  {t("array.moveUp.label", "↑")}
                </button>
                <button
                  type="button"
                  className={getStyleClassName("array.itemMoveDown")}
                  onClick={() => handleMoveDown(index)}
                  disabled={index === items.length - 1}
                  title={t("array.moveDown.tooltip", "Move item down")}
                >
                  {t("array.moveDown.label", "↓")}
                </button>
                <button
                  type="button"
                  className={getStyleClassName("array.itemDelete")}
                  onClick={() => handleRemoveItem(index)}
                  title={t("array.delete.tooltip", "Remove this item")}
                >
                  {t("array.delete.label", "Remove")}
                </button>
              </div>
            </div>
          </div>
        ))}
        <button
          type="button"
          className={getStyleClassName("array.add")}
          onClick={handleAddItem}
        >
          {t("array.add.label", "+ Add")}
        </button>
      </div>
    </div>
  );
};

export const CardArrayRenderer = withJsonFormsControlProps(
  withTranslateProps(CardArrayRendererComponent)
);
