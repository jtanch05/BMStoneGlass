import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'service',
  title: 'Service Division',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Division Title',
      type: 'string',
      description: 'e.g. GLASS DIVISION',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Tag Label',
      type: 'string',
      description: 'e.g. DIVISION 01',
    }),
    defineField({
      name: 'desc',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'services',
      title: 'Service Items',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'List of services offered (one per line)',
    }),
    defineField({
      name: 'image',
      title: 'Division Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button Label',
      type: 'string',
      description: 'e.g. REQUEST QUOTE',
    }),
    defineField({
      name: 'ctaLink',
      title: 'Button Link',
      type: 'string',
      description: 'e.g. /contact or /products',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower number = shown first (1, 2, 3...)',
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'tag',
      media: 'image',
    },
  },
});
