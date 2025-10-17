import { Block } from 'payload'

export const BookMeeting: Block = {
  slug: 'book-meeting',
  labels: {
    singular: 'Book Meeting Block',
    plural: 'Book Meeting Blocks',
  },
  fields: [
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'label',
      type: 'text',
    },
    {
      name: 'url',
      type: 'text',
    },
  ],
}

export default BookMeeting
