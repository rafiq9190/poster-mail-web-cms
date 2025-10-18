import type { CollectionConfig } from 'payload'
import { seoFields } from '../fields/seo'
import { Hero } from '../blocks/Hero'
import { Features } from '../blocks/Features'
import { HowHelpYou } from '../blocks/HowHelpYou'
import { Pricing } from '../blocks/Pricing'
import WhyUs from '@/blocks/WhyUs'
import Faqs from '@/blocks/Faqs'
import CTA from '@/blocks/CTA'
import CommonBlock from '@/blocks/CommonBlock'
import LegalBlock from '@/blocks/LegalBlock'
import BookMeeting from '@/blocks/BookMeeting'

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
        { label: 'Partners', value: 'partners' },
        { label: 'Features', value: 'features' },
        { label: 'Pricing', value: 'pricing' },
        { label: 'Blogs', value: 'blogs' },
        { label: 'Community', value: 'community' },
        { label: 'Terms', value: 'terms' },
        { label: 'Privacy', value: 'privacy' },
        { label: 'Terms', value: 'terms' },
        { label: 'Affiliate Programs', value: 'affiliate' },
        { label: 'Careers', value: 'careers' },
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
              blocks: [
                Hero,
                Features,
                HowHelpYou,
                Pricing,
                WhyUs,
                Faqs,
                CTA,
                CommonBlock,
                LegalBlock,
                BookMeeting,
              ],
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
