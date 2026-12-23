import { defineConfig } from 'vite'

// Keep the engine cacheable across changes to the community stories.
export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'geometry', test: /three[\\/]build[\\/]three\.core\.js/ },
            { name: 'renderer', test: /three[\\/]build[\\/]three\.module\.js/ },
          ],
        },
      },
    },
  },
})
