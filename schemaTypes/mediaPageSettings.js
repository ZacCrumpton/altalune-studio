import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'mediaPageSettings',
  title: 'Media Page Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'headerVideo',
      title: 'Header Video',
      type: 'file',
      options: {
        accept: 'video/*',
      },
    }),
    defineField({
      name: 'headerVideoCaption',
      title: 'Header Video Caption',
      type: 'string',
    }),
    defineField({
      name: 'images',
      title: 'Media Images',
      type: 'array',
      of: [{ type: 'mediaImage' }],
    }),
  ],
});
