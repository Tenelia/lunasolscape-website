import { CollectionOverride } from '@payloadcms/plugin-ecommerce/types'

export const ProductsCollection: CollectionOverride = ({
  defaultCollection,
}) => ({
  ...defaultCollection,
  fields: [
    ...defaultCollection.fields,
    {
      name: 'designer',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'collection',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'colors',
      type: 'array',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'color',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
})
