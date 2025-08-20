import type { CollectionConfig } from 'payload'
import { seoFields } from '../fields/seo'
import { Hero } from '../blocks/Hero'
import { Features } from '../blocks/Features'
import { HowHelpYou } from '../blocks/HowHelpYou'
import { Pricing } from '../blocks/Pricing'
import WhyUs from '@/blocks/WhyUs'
import Faqs from '@/blocks/Faqs'
import CTA from '@/blocks/CTA'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
        },
      ],
    },
    {
      name: 'pageType',
      type: 'select',
      label: 'Page Type',
      required: true,
      options: [
        { label: 'Home', value: 'home' },
        { label: 'About', value: 'about' },
        { label: 'Contact', value: 'contact' },
        { label: 'Custom', value: 'custom' },
      ],
      defaultValue: 'custom',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [Hero, Features, HowHelpYou, Pricing, WhyUs, Faqs, CTA],
            },
          ],
        },
        {
          label: 'SEO',
          fields: seoFields,
        },
      ],
    },
  ],
}

export default Pages
