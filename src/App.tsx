import { useMemo, useState } from 'react'
import './App.css'
import { JsonForms } from '@jsonforms/react'
import { vanillaCells, vanillaRenderers } from '@jsonforms/vanilla-renderers'
import { CardArrayRenderer } from './renderers/CardArrayRenderer'
import { cardArrayRendererTester } from './renderers/cardArrayRendererTester'
import type { JsonSchema, UISchemaElement, JsonFormsRendererRegistryEntry } from '@jsonforms/core'

function App() {
  const [data, setData] = useState({
    contacts: [
      { firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com' },
      { firstName: 'Grace', lastName: 'Hopper', email: 'grace@example.com' },
    ],
  })

  const schema: JsonSchema = useMemo(
    () => ({
      type: 'object',
      properties: {
        contacts: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              firstName: { type: 'string' },
              lastName: { type: 'string' },
              email: { type: 'string', format: 'email' },
            },
            required: ['firstName', 'lastName'],
          },
        },
      },
    }),
    []
  )

  const uischema: UISchemaElement = useMemo(
    () => ({
      type: 'VerticalLayout',
      elements: [
        {
          type: 'Control',
          scope: '#/properties/contacts',
        },
      ],
    }),
    []
  )

  const renderers: JsonFormsRendererRegistryEntry[] = useMemo(
    () => [...vanillaRenderers, { tester: cardArrayRendererTester, renderer: CardArrayRenderer } as JsonFormsRendererRegistryEntry],
    []
  )

  const cells = useMemo(() => [...vanillaCells], [])

  return (
    <div>
      <h1>JSON Forms - Card Array Renderer</h1>
      <div className="card">
        <JsonForms schema={schema} uischema={uischema} data={data} renderers={renderers} cells={cells} onChange={({ data }) => setData(data)} />
      </div>
      <pre style={{ textAlign: 'left' }}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}

export default App
