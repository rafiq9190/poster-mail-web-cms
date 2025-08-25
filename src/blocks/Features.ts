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
    },
    {
      name: 'subheading',
      type: 'text',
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
            },
            {
              name: 'url',
              type: 'text',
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

          defaultValue: '/',
        },
      ],
    },
  ],
}

export default Features
