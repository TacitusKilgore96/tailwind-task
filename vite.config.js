// vite.config.js
// Denne fil er kun nødvendig, hvis du vil tilpasse Vite's standardopsætning.
// Hvis projektet fungerer fint uden, kan du slette eller ignorere denne fil.
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
server: {
port: 3030, // Port, som dev-serveren skal køre på (default: 5173)
open: true, // Åbn automatisk projektet i standardbrowseren ved start
strictPort: true, // Stop med fejl, hvis porten allerede er i brug (i stedet for at vælge en ny)
host: '127.0.0.1', // IP/hostname som serveren binder sig til (kan også være 'localhost')
},
plugins: [tailwindcss()],
});