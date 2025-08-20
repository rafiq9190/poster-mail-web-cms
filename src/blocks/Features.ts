import type { Block } from 'payload'

export const Features: Block = {
  slug: 'features',
  labels: {
    singular: 'Features Section',
    plural: 'Features Sections',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
    },
    {
      name: 'featuresList',
      type: 'array',
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'otherdescription',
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
    },
    {
      name: 'SeeMore',
      type: 'group',
      fields: [
        {
          name: 'seeMoreLabel',
          type: 'text',
          defaultValue: 'Explore More>>',
        },

        {
          name: 'seeMoreLink',
          type: 'text',
          required: true,
          defaultValue: '/',
        },
      ],
    },
  ],
}

export default Features
