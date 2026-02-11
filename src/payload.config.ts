import { postgresAdapter } from '@payloadcms/db-postgres'
import {
  BoldFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  UnderlineFeature,
  UnorderedListFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Categories } from '@/collections/Categories'
import { Media } from '@/collections/Media'
import { Pages } from '@/collections/Pages'
import { Users } from '@/collections/Users'
import { Footer } from '@/globals/Footer'
import { Header } from '@/globals/Header'
import { plugins } from './plugins'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Graceful handling when database is not available
const getDatabaseAdapter = () => {
  if (!process.env.DATABASE_URI) {
    console.warn('DATABASE_URI not found - Payload CMS will not be available')
    // Return a minimal adapter for build-time compatibility
    return postgresAdapter({
      pool: {
        connectionString: 'postgresql://dummy:dummy@localhost:5432/dummy',
      },
    })
  }

  return postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  })
}

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: `- ${process.env.SITE_NAME || 'LunaSolscape'} Admin`,
    },
  },
  collections: [Users, Pages, Categories, Media],
  db: getDatabaseAdapter(),
  editor: lexicalEditor({
    features: () => {
      return [
        UnderlineFeature(),
        BoldFeature(),
        ItalicFeature(),
        OrderedListFeature(),
        UnorderedListFeature(),
        LinkFeature({
          enabledCollections: ['pages'],
          fields: ({ defaultFields }) => {
            const defaultFieldsWithoutUrl = defaultFields.filter(field => {
              if ('name' in field && field.name === 'url') return false
              return true
            })

            return [
              ...defaultFieldsWithoutUrl,
              {
                name: 'url',
                type: 'text',
                admin: {
                  condition: ({ linkType }) => linkType !== 'internal',
                },
                label: ({ t }) => t('fields:enterURL'),
                required: true,
              },
            ]
          },
        }),
      ]
    },
  }),
  globals: [Header, Footer],
  plugins,
  secret: process.env.PAYLOAD_SECRET || 'fallback-secret-key-for-build',
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
