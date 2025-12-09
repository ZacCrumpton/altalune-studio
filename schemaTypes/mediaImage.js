// altalune-studio/schemas/mediaImage.js
import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'mediaImage',
  title: 'Media Image',
  type: 'object',
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'string',
    }),
  ],
});
