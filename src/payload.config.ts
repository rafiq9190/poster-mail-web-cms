import { mongooseAdapter } from '@payloadcms/db-mongodb'

import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'

import sharp from 'sharp'
import { s3Storage } from '@payloadcms/storage-s3'

import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import Pages from './collections/Pages'
import { Hero } from './blocks/Hero'
import { Features } from './blocks/Features'
import { HowHelpYou } from './blocks/HowHelpYou'
import { Pricing } from './blocks/Pricing'

import Header from './globals/Header'
import Footer from './globals/Footer'
import WhyUs from './blocks/WhyUs'
import Faqs from './blocks/Faqs'
import Cta from './blocks/CTA'
import CommonBlock from './blocks/CommonBlock'
import LegalBlock from './blocks/LegalBlock'

import Posts from './collections/Post'
// import { cloudinaryAdapter } from './cloudinaryAdapter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Pages, Media, Posts],
  globals: [Header, Footer],
  blocks: [Hero, Features, HowHelpYou, Pricing, WhyUs, Faqs, Cta, CommonBlock, LegalBlock],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    s3Storage({
      collections: {
        media: {
          disableLocalStorage: true, // Ensure local storage is disabled
          prefix: 'images', // Store files in the 'images/' folder in S3
          generateFileURL: ({ filename }) => {
            console.log('Generating URL for filename:', filename)
            const bucket = process.env.S3_BUCKET || ''
            const region = process.env.S3_REGION || 'auto' // Use 'auto' or fallback to your region
            const endpoint = process.env.S3_ENDPOINT
            // Include the folder prefix in the URL
            return `${endpoint}/${bucket}/images/${filename}`
          },
        },
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET || '',
        },
        region: 'auto',
        endpoint: process.env.S3_ENDPOINT || '',
      },
    }),
  ],
})
