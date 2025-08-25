import { Block } from 'payload'

export const ContentBlock: Block = {
  slug: 'contentBlock',
  labels: {
    singular: 'Content Block',
    plural: 'Content Blocks',
  },
  fields: [
    {
      name: 'variant',
      type: 'select',
      options: [
        { label: 'Affiliate', value: 'affiliate' },
        { label: 'Agency', value: 'agency' },
        { label: 'Startups', value: 'startups' },
        { label: 'Feature-1', value: 'feature-1' },
        { label: 'Feature-2', value: 'feature-2' },
        { label: 'Feature-3', value: 'feature-3' },
        { label: 'Feature-4', value: 'feature-4' },
        { label: 'Feature-5', value: 'feature-5' },
        { label: 'Slack', value: 'slack' },
        { label: 'Discord', value: 'discord' },
      ],
      required: true,
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },

    {
      name: 'secondHeadline',
      type: 'text',
    },
    {
      name: 'secondSubheadline',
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
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
export default ContentBlock
