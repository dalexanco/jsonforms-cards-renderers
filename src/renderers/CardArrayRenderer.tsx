import React from "react";
import type { JsonSchema } from "@jsonforms/core";
import { Generate } from "@jsonforms/core";
import { JsonFormsDispatch, withJsonFormsControlProps } from "@jsonforms/react";
import type { ControlProps } from "@jsonforms/core";
import { useStyleContext } from "@jsonforms/vanilla-renderers";

type Props = ControlProps & {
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

      const classNames = Array.isArray(styleEntry.classNames) ? styleEntry.classNames : styleEntry.classNames();
      return classNames.join(" ");
    },
    [styleContext.styles]
  );

  const addItem = () => {
    const next = [...items, {}];
    handleChange(path, next);
  };

  const removeItem = (index: number) => {
    const next = items.filter((_, i) => i !== index);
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
              <button
                type="button"
                className={getStyleClassName("array.itemDelete")}
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <button
          type="button"
          className={getStyleClassName("array.add")}
          onClick={addItem}
        >
          + Add
        </button>
      </div>
    </div>
  );
};

export const CardArrayRenderer = withJsonFormsControlProps(
  CardArrayRendererComponent
);
