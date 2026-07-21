export default {
  name: 'etiquette',
  title: 'Etiquette Section',
  type: 'document',
  fields: [
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'title', title: 'Title', type: 'string' },
    { 
      name: 'rules', 
      title: 'Rules', 
      type: 'array', 
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Rule Title (e.g. Privacy)', type: 'string' },
            { name: 'desc', title: 'Rule Description', type: 'text' }
          ]
        }
      ] 
    }
  ]
}
