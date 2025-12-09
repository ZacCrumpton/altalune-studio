// altalune-studio/schemas/show.js
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'show',
  title: 'Shows',
  type: 'document',
  fields: [
    defineField({
      name: 'date',
      title: 'Date (display)',
      type: 'string',
      description: 'Example: November 07, 2025',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'ticketUrl',
      title: 'Ticket / Event URL',
      type: 'url',
    }),
    defineField({
      name: 'hasPresale',
      title: 'Has presale?',
      type: 'boolean',
    }),
  ],
});
