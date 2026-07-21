export default {
  name: 'gallery',
  title: 'Gallery Section',
  type: 'document',
  fields: [
    {
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }]
    }
  ]
}
