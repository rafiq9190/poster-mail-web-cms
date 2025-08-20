import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'menuItems',
      type: 'array',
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
    {
      name: 'authLinks',
      type: 'group',
      fields: [
        {
          name: 'LogInLabel',
          type: 'text',
          defaultValue: 'Log In',
        },
        {
          name: 'LogInHref',
          type: 'text',
          required: true,
          defaultValue: 'https://app.postermail.com/login',
        },
        {
          name: 'signUpLabel',
          type: 'text',
          defaultValue: 'Sign Up',
        },
        {
          name: 'signUpHref',
          type: 'text',
          required: true,
          defaultValue: 'https://app.postermail.com/login',
        },
      ],
    },
  ],
}

export default Header
