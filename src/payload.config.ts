import { mongooseAdapter } from '@payloadcms/db-mongodb'

import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'

import sharp from 'sharp'

import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import Pages from './collections/Pages'
import { Hero } from './blocks/Hero'
import { Features } from './blocks/Features'
import { HowHelpYou } from './blocks/HowHelpYou'
import { Pricing } from './blocks/Pricing'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import Header from './globals/Header'
import Footer from './globals/Footer'
import WhyUs from './blocks/WhyUs'
import Faqs from './blocks/Faqs'
import Cta from './blocks/CTA'
import CommonBlock from './blocks/CommonBlock'
import LegalBlock from './blocks/LegalBlock'
import { HandleDelete, HandleUpload } from '@payloadcms/plugin-cloud-storage/types'
// import { cloudinaryAdapter } from './cloudinaryAdapter'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

// creating cloudinary adapter
const cloudinaryAdapter = () => ({
  name: 'cloudinary-adapter',
  async handleUpload({ file }: Parameters<HandleUpload>[0]) {
    try {
      const uploadResult = await new Promise<UploadApiResponse>((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: 'auto',
            public_id: `media/${file.filename.replace(/\.[^/.]+$/, '')}`,
            overwrite: false,
            use_filename: true,
          },
          (error, result) => {
            if (error) return reject(error)
            if (!result) return reject(new Error('No result returned from Cloudinary'))
            resolve(result)
          },
        )
        uploadStream.end(file.buffer)
      })
      console.log('UPLOAD results', uploadResult)
      file.filename = uploadResult.public_id
      file.mimeType = `${uploadResult.format}`
      file.filesize = uploadResult.bytes
    } catch (err) {
      console.error('Upload Error', err)
    }
  },

  async handleDelete({ collection, doc, filename, req }: Parameters<HandleDelete>[0]) {
    console.log('handleDelete has been called')

    try {
      await cloudinary.uploader.destroy(`media/${filename.replace(/\.[^/.]+$/, '')}`)
    } catch (error) {
      console.error('Cloudinary Delete Error:', error)
    }
  },
  staticHandler() {
    return new Response('Not implemented', { status: 501 })
  },
})

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Pages, Media],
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
    payloadCloudPlugin(),
    cloudStoragePlugin({
      collections: {
        media: {
          adapter: cloudinaryAdapter,
          disableLocalStorage: true,
          generateFileURL: ({ filename }) => {
            return cloudinary.url(`raw/${filename}`, { secure: true })
          },
        },
      },
    }),
  ],
})
