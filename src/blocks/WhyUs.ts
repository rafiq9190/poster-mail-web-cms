import type { Block } from 'payload'

export const WhyUs: Block = {
  slug: 'whyUs',
  labels: {
    singular: 'Why Us section',
    plural: 'Why Us section',
  },
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'subheadline',
      type: 'textarea',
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

export default WhyUs
