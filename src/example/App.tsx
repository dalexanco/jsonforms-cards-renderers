import { useMemo, useState } from "react";
import { JsonForms } from "@jsonforms/react";
import {
  JsonFormsStyleContext,
  vanillaCells,
  vanillaRenderers,
  type StyleContext,
} from "@jsonforms/vanilla-renderers";
import {
  defaultTranslator,
  type JsonSchema,
  type UISchemaElement,
} from "@jsonforms/core";
import { cardArrayRendererRegistry } from "..";

const renderers = [...vanillaRenderers, cardArrayRendererRegistry];

const styleContextValue: StyleContext = {
  styles: [
    {
      name: "array.layout",
      classNames: ["container", "mx-auto", "p-4"],
    },
    {
      name: "array.children",
      classNames: [
        "grid",
        "grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-3",
        "gap-4",
      ],
    },
    {
      name: "array.item",
      classNames: ["card", "bg-base-100", "shadow-sm"],
    },
    {
      name: "array.itemContent",
      classNames: ["card-body", "p-4"],
    },
    {
      name: "array.itemToolbar",
      classNames: ["card-actions", "justify-end", "p-4", "pt-0"],
    },
    {
      name: "array.itemMoveUp",
      classNames: [
        "btn",
        "btn-sm",
        "btn-outline",
        "btn-primary",
        "min-w-0",
        "px-2",
      ],
    },
    {
      name: "array.itemMoveDown",
      classNames: [
        "btn",
        "btn-sm",
        "btn-outline",
        "btn-primary",
        "min-w-0",
        "px-2",
      ],
    },
    {
      name: "array.itemDelete",
      classNames: ["btn", "btn-sm", "btn-error", "text-white"],
    },
    {
      name: "array.add",
      classNames: [
        "card",
        "bg-base-200",
        "border-2",
        "border-dashed",
        "border-base-300",
        "hover:border-primary",
        "hover:bg-base-100",
        "transition-colors",
        "cursor-pointer",
        "flex",
        "items-center",
        "justify-center",
        "min-h-[200px]",
        "text-base-content",
        "hover:text-primary",
      ],
    },
    {
      name: "control",
      classNames: ["form-control", "w-full"],
    },
    {
      name: "control.label",
      classNames: ["label", "label-text", "font-medium", "text-base-content"],
    },
    {
      name: "control.input",
      classNames: ["input", "input-bordered", "w-full", "focus:input-primary"],
    },
    {
      name: "control.validation",
      classNames: ["mt-1"],
    },
    {
      name: "control.validation.error",
      classNames: ["text-error", "text-sm", "flex", "items-center", "gap-2"],
    },
    {
      name: "input.description",
      classNames: ["text-sm", "text-base-content/70", "mt-1"],
    },
  ],
};

type TranslationLocale = "en";
const translations = {
  en: {
    "array.moveUp.label": "Move up",
    "array.moveUp.tooltip": "Move item up",
    "array.moveDown.label": "Move down",
    "array.moveDown.tooltip": "Move item down",
    "array.delete.label": "Remove",
    "array.delete.tooltip": "Remove this item",
    "array.add.label": "+ Add",
  },
} as Record<TranslationLocale, Record<string, string>>;

function App() {
  const [locale] = useState<TranslationLocale>("en");
  const [data, setData] = useState({
    contacts: [
      { firstName: "Ada", lastName: "Lovelace", email: "ada@example.com" },
      { firstName: "Grace", lastName: "Hopper", email: "grace@example.com" },
    ],
  });

  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const schema: JsonSchema = useMemo(
    () => ({
      type: "object",
      properties: {
        contacts: {
          type: "array",
          items: {
            type: "object",
            properties: {
              firstName: { type: "string", label: "First Name" },
              lastName: { type: "string" },
              email: { type: "string", format: "email" },
            },
            required: ["firstName", "lastName"],
          },
        },
      },
    }),
    []
  );

  const uischema: UISchemaElement = useMemo(
    () => ({
      type: "VerticalLayout",
      elements: [
        {
          type: "Control",
          scope: "#/properties/contacts",
        },
      ],
    }),
    []
  );

  return (
    <div className="min-h-screen bg-base-200 p-8" data-theme={theme}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-base-content">
            JSON Forms - Card Array Renderer
          </h1>
          <button className="btn btn-primary" onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
        <div className="bg-base-100 rounded-lg p-6 mb-6">
          <JsonFormsStyleContext.Provider value={styleContextValue}>
            <JsonForms
              schema={schema}
              uischema={uischema}
              data={data}
              renderers={renderers}
              cells={vanillaCells}
              onChange={({ data }) => setData(data)}
              i18n={{
                locale,
                translate: (key: string, defaultMessage?: string) =>
                  translations[locale]?.[key] ??
                  defaultTranslator(key, defaultMessage),
              }}
            />
          </JsonFormsStyleContext.Provider>
        </div>
        <div className="bg-base-100 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-base-content">
            Data Output
          </h2>
          <pre className="bg-base-300 p-4 rounded-lg overflow-auto text-sm text-base-content">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default App;
