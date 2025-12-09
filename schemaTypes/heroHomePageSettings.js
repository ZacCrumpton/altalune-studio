import { defineType, defineField } from 'sanity';

export default defineType({
    name: 'heroHomePageSettings',
    title: 'Hero Home Page Settings',
    type: 'document',
    fields: [
        defineField({
            name: 'heroTitle',
            title: 'Hero Title',
            type: 'text',
        }),
        defineField({
            name: 'heroSubtitle',
            title: 'Hero Subtitle',
            type: 'text',
        }),
        defineField({
            name: 'heroDesktopImage',
            title: 'Hero Desktop Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'heroMobileImage',
            title: 'Hero Mobile Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'spotlightTitle',
            title: 'Spotlight Title',
            type: 'text',
        }),
        defineField({
            name: 'spotlightDescription',
            title: 'Spotlight Description',
            type: 'text',
        }),
        defineField({
            name: 'spotlightButtonLabel',
            title: 'Button Label',
            type: 'string',
        }),
        defineField({
            name: 'spotlightButtonUrl',
            title: 'Button Url',
            type: 'url',
        }),
        defineField({
            name: 'spotlightImage',
            title: 'Spotlight Image',
            type: 'image',
            options: { hotpsot: true},
        }),
        defineField({
            name: 'aboutImage',
            title: 'About Image',
            type: 'image',
            option: {hotspot: true}
        }),
        defineField({
            name: 'aboutTitle',
            title: 'About Title',
            type: 'string',
        }),
        defineField({
            name: 'aboutDescription',
            title: 'About Description',
            type: 'text',
        }),
    ],
});