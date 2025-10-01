import seoFields from '@/fields/seo'

import { CollectionConfig } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'author', 'createdAt'],
  },
  access: {
    read: () => true, // public
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Post Content',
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
            

              hooks: {
                beforeValidate: [
                  ({ value, data }) => {
                    // Auto-generate slug from title if not set
                    if (!value && data?.title) {
                      return data.title
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-') // replace spaces/commas with dashes
                        .replace(/(^-|-$)+/g, '') // trim dashes
                    }
                    return value
                  },
                ],
              },
            },
            {
              name: 'excerpt',
              type: 'textarea',
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
                },
              }),
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'author',
              type: 'group',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
            // {
            //   name: 'tags',
            //   type: 'relationship',
            //   relationTo: 'tags',
            //   hasMany: true,
            // },
            {
              name: 'isFeatured',
              type: 'checkbox',
              label: 'Feature this post',
              defaultValue: false,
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

export default Posts
