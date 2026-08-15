import { defineField, defineType } from 'sanity'

const locales = [
  { id: 'hi', title: 'Hindi' },
  { id: 'mr', title: 'Marathi' },
  { id: 'ta', title: 'Tamil' },
  { id: 'te', title: 'Telugu' },
  { id: 'es', title: 'Spanish' },
  { id: 'fr', title: 'French' },
  { id: 'ar', title: 'Arabic' },
  { id: 'de', title: 'German' },
  { id: 'pt', title: 'Portuguese' },
  { id: 'ja', title: 'Japanese' },
  { id: 'ko', title: 'Korean' },
]

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    ...locales.map((locale) =>
      defineField({
        name: `title_${locale.id}`,
        title: `Title (${locale.title})`,
        type: 'string',
        group: 'translations',
      })
    ),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
    }),
    ...locales.map((locale) =>
      defineField({
        name: `excerpt_${locale.id}`,
        title: `Excerpt (${locale.title})`,
        type: 'text',
        group: 'translations',
      })
    ),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [{ type: 'block' }],
    }),
    ...locales.map((locale) =>
      defineField({
        name: `body_${locale.id}`,
        title: `Body (${locale.title})`,
        type: 'array',
        of: [{ type: 'block' }],
        group: 'translations',
      })
    ),
    defineField({
      name: 'seo',
      title: 'SEO Meta Data',
      type: 'object',
      fields: [
        { name: 'metaTitle', type: 'string', title: 'Meta Title' },
        { name: 'metaDescription', type: 'text', title: 'Meta Description' },
        { name: 'keywords', type: 'array', of: [{ type: 'string' }], title: 'Keywords' },
        { name: 'ogImage', type: 'image', title: 'Social Share Image' },
      ],
      group: 'meta',
    }),
    defineField({
      name: 'ai',
      title: 'AI Generation Data',
      type: 'object',
      fields: [
        { name: 'promptUsed', type: 'string', title: 'Prompt Used' },
        { name: 'model', type: 'string', title: 'Model' },
        { name: 'generatedAt', type: 'datetime', title: 'Generated At' },
      ],
      group: 'meta',
    }),
    defineField({
      name: 'geo',
      title: 'Geo Data',
      type: 'object',
      fields: [
        { name: 'location', type: 'string', title: 'Location' },
        { name: 'latitude', type: 'number', title: 'Latitude' },
        { name: 'longitude', type: 'number', title: 'Longitude' },
      ],
      group: 'meta',
    }),
  ],
  groups: [
    {
      name: 'translations',
      title: 'Translations',
    },
    {
      name: 'meta',
      title: 'SEO & Meta',
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'excerpt',
    },
  },
})
