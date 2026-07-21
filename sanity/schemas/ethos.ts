export default {
  name: 'ethos',
  title: 'Ethos Section',
  type: 'document',
  fields: [
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'paragraphs', title: 'Biography Paragraphs', type: 'array', of: [{ type: 'text' }] },
    { name: 'image', title: 'Side Image', type: 'image', options: { hotspot: true } },
    { 
      name: 'stats', 
      title: 'Details (Stats)', 
      type: 'array', 
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label (e.g. Age)', type: 'string' },
            { name: 'value', title: 'Value (e.g. 19)', type: 'string' }
          ]
        }
      ] 
    },
    { name: 'expandedBiography', title: 'Expanded Biography Text', type: 'text' }
  ]
}
