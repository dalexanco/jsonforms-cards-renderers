import React from 'react';
import type { JsonSchema } from '@jsonforms/core';
import { JsonFormsDispatch, withJsonFormsControlProps } from '@jsonforms/react';
import type { ControlProps } from '@jsonforms/core';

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
  const itemsSchema = (schema?.items || {}) as JsonSchema;
  const items: unknown[] = Array.isArray(data) ? data : [];

  const addItem = () => {
    const next = [...items, {}];
    handleChange(path, next);
  };

  const removeItem = (index: number) => {
    const next = items.filter((_, i) => i !== index);
    handleChange(path, next);
  };

  return (
    <div className="jf-card-array">
      <div className="jf-card-grid">
        {items.map((_, index) => (
          <div className="jf-card" key={index}>
            <div className="jf-card-body">
              <JsonFormsDispatch
                schema={itemsSchema}
                uischema={undefined}
                path={`${path}.${index}`}
                renderers={renderers}
                cells={cells}
              />
            </div>
            <div className="jf-card-footer">
              <button type="button" className="jf-btn danger" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          </div>
        ))}
        <button type="button" className="jf-card add" onClick={addItem}>
          + Add
        </button>
      </div>
    </div>
  );
};

export const CardArrayRenderer = withJsonFormsControlProps(CardArrayRendererComponent);
