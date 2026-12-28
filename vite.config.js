import { defineConfig } from 'vite'

// Keep the engine cacheable across changes to the community stories.
export default defineConfig({
  base: './',
  build: {
    rolldownOptions: {
      // Ship the founders' deck alongside the 3D world on GitHub Pages.
      input: { main: 'index.html', deck: 'presentation/founders-deck.html' },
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
