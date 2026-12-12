import {defineConfig} from 'vite'; import react from '@vitejs/plugin-react'; import c from './src/weddingConfig.js'
const t=`${c.bride} & ${c.groom} | Wedding Invitation`
export default defineConfig({base:'./',plugins:[react(),{name:'meta',transformIndexHtml:h=>h.replaceAll('%TITLE%',t).replaceAll('%DESC%',c.invite)}]})
