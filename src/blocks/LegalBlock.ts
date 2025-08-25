import { Block } from 'payload'

export const LegalBlock: Block = {
  slug: 'legal-documents',
  labels: {
    singular: 'Legal Document',
    plural: 'Legal Documents',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'blocks',
      blocks: [
        {
          slug: 'headingBlock',
          labels: {
            singular: 'Heading',
            plural: 'Headings',
          },
          fields: [
            {
              name: 'level',
              type: 'select',
              options: [
                { label: 'H1', value: 'h1' },
                { label: 'H2', value: 'h2' },
                { label: 'H3', value: 'h3' },
                { label: 'H4', value: 'h4' },
                { label: 'H5', value: 'h5' },
                { label: 'H6', value: 'h6' },
              ],
              defaultValue: 'h2',
              required: true,
            },
            {
              name: 'text',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          slug: 'paragraphBlock',
          labels: {
            singular: 'Paragraph',
            plural: 'Paragraphs',
          },
          fields: [
            {
              name: 'text',
              type: 'textarea',
              required: true,
            },
          ],
        },
        {
          slug: 'orderedListBlock',
          labels: {
            singular: 'Ordered List',
            plural: 'Ordered Lists',
          },
          fields: [
            {
              name: 'items',
              type: 'array',
              fields: [
                {
                  name: 'text',
                  type: 'textarea',
                  required: true,
                },
              ],
            },
            {
              name: 'subItems',
              type: 'array',
              admin: {
                description: 'Optional nested sublist',
              },
              fields: [
                {
                  name: 'text',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'subItems',
                  type: 'array',
                  admin: {
                    description: 'Optional deeper nested list',
                  },
                  fields: [
                    {
                      name: 'text',
                      type: 'textarea',
                      required: true,
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

export default LegalBlock
