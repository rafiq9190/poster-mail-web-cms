import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'description',
      type: 'textarea',
      label: 'Description',
    },
    // {
    //   name: 'socialLinks',
    //   type: 'array',
    //   label: 'Social Links',
    //   fields: [
    //     {
    //       name: 'platform',
    //       type: 'select',
    //       options: [
    //         { label: 'Facebook', value: 'facebook' },
    //         { label: 'Twitter / X', value: 'twitter' },
    //         { label: 'LinkedIn', value: 'linkedin' },
    //         { label: 'Instagram', value: 'instagram' },
    //         { label: 'YouTube', value: 'youtube' },
    //         { label: 'Whatsapp', value: 'other' },
    //       ],
    //       required: true,
    //     },
    //     {
    //       name: 'url',
    //       type: 'text',
    //       required: true,
    //     },
    //   ],
    // },

    // Link Groups
    {
      name: 'linkGroups',
      type: 'array',
      label: 'Link Groups',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true, // e.g., Resources / Legal
        },
        {
          name: 'links',
          type: 'array',
          label: 'Links',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
            },
            {
              name: 'href',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },

    // Contact Info
    {
      name: 'contactInfo',
      type: 'group',
      label: 'Contact Info',
      fields: [
        {
          name: 'phone',
          type: 'text',
          label: 'Phone Number',
        },
        {
          name: 'email',
          type: 'text',
          label: 'Email Address',
        },
        {
          name: 'address',
          type: 'textarea',
          label: 'Office Address',
        },
      ],
    },
  ],
}

export default Footer
