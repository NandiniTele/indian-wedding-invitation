import {defineConfig} from 'vite'; import react from '@vitejs/plugin-react'; import c from './src/weddingConfig.js'
const t=`${c.bride} & ${c.groom} | Wedding Invitation`
const apiProxy={'/api':{target:'http://localhost:3001',changeOrigin:true}}
export default defineConfig({base:'./',server:{proxy:apiProxy},preview:{proxy:apiProxy},plugins:[react(),{name:'meta',transformIndexHtml:h=>h.replaceAll('%TITLE%',t).replaceAll('%DESC%',c.invite)}]})
