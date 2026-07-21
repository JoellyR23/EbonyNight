import { type SchemaTypeDefinition } from 'sanity'
import hero from './schemas/hero'
import ethos from './schemas/ethos'
import arrangements from './schemas/arrangements'
import galleryImage from './schemas/galleryImage'
import etiquette from './schemas/etiquette'
import spoilMe from './schemas/spoilMe'
import booking from './schemas/booking'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [hero, ethos, arrangements, galleryImage, etiquette, spoilMe, booking],
}
