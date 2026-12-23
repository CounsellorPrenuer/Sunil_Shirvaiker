import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemas } from './src/schemas'

export default defineConfig({
  name: 'default',
  title: 'Shirvaiker Strategic Consulting',

  projectId: '4cry3z15',
  dataset: 'production',

  plugins: [structureTool()],

  schema: {
    types: schemas,
  },
})
