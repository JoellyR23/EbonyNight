export default {
  name: 'arrangements',
  title: 'Arrangements',
  type: 'document',
  fields: [
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text' },
    { 
      name: 'tiers', 
      title: 'Pricing Tiers', 
      type: 'array', 
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title (e.g. Dinner Date)', type: 'string' },
            { name: 'desc', title: 'Description', type: 'text' },
            { name: 'value', title: 'Price/Value', type: 'string' }
          ]
        }
      ] 
    }
  ]
}
