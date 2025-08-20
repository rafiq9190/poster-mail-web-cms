import { Block } from 'payload'

export const FaqsBlock: Block = {
  slug: 'faqs',
  labels: {
    singular: 'FAQs Block',
    plural: 'FAQs Blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Frequently Asked Questions',
    },

    {
      name: 'subheading',
      type: 'textarea',
    },
    {
      name: 'faqs',
      type: 'array',
      label: 'Questions',
      minRows: 1,
      fields: [
        {
          name: 'question',
          type: 'text',
          required: true,
        },
        {
          name: 'answer',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}

export default FaqsBlock
