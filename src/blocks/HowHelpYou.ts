import type { Block } from 'payload'

export const HowHelpYou: Block = {
  slug: 'HowHelpYou',
  labels: {
    singular: 'How Help You Section',
    plural: 'How Help You Sections',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'subheadline',
      type: 'textarea',
    },
    {
      name: 'secondheadline',
      type: 'text',
      required: true,
    },
    {
      name: 'secondsubheadline',
      type: 'textarea',
    },
    {
      name: 'cta',
      type: 'group',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}

export default HowHelpYou
