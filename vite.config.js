import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  theme:{
    extend:{
      colors:{
        primary:"#4263eb",
        secondry:"#63e6be",
      },
      container:{
        center:true,
        padding:{
          default:"1rem",
          sm:"3rem"
        }
      }
    },
  },
  plugins: [react(),tailwindcss()],
})
