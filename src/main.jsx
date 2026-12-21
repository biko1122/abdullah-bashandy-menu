import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { MenuProvider } from './context/MenuContext'
import { SelectionProvider } from './context/SelectionContext'
import { UIProvider } from './context/UIContext'
/* الخطوط جوه الموقع نفسه (مش من جوجل) — عشان الأبلكيشن يشتغل من غير نت */
import '@fontsource/el-messiri/arabic-700.css'
import '@fontsource/el-messiri/latin-700.css'
import '@fontsource/almarai/arabic-400.css'
import '@fontsource/almarai/arabic-700.css'
import '@fontsource/almarai/arabic-800.css'
import '@fontsource/almarai/latin-400.css'
import '@fontsource/almarai/latin-700.css'
import '@fontsource/almarai/latin-800.css'
import './styles/global.css'
import { registerServiceWorker } from './web/webPush'

/* الموقع بس (مش الأبلكيشن): worker للإشعارات — من غير أي كاش */
registerServiceWorker()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MenuProvider>
        <SelectionProvider>
          <UIProvider>
            <App />
          </UIProvider>
        </SelectionProvider>
      </MenuProvider>
    </BrowserRouter>
  </StrictMode>
)
