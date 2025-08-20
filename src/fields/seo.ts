import type { Field } from 'payload'

export const seoFields: Field[] = [
  {
    name: 'seoTitle',
    label: 'SEO Title',
    type: 'text',
  },
  {
    name: 'seoDescription',
    label: 'SEO Description',
    type: 'textarea',
  },
  {
    name: 'seoImage',
    label: 'SEO Image',
    type: 'upload',
    relationTo: 'media',
  },
  {
    name: 'seoKeywords',
    label: 'SEO Keywords',
    type: 'text',
  },
  {
    name: 'seoSchema',
    label: 'Structured Data (JSON-LD)',
    type: 'code',
    admin: { language: 'json' },
  },
]

export default seoFields
