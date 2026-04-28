
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { Provider } from 'react-redux'
import Store from './Thunk/Store/Store.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={Store}>
    <App />
  </Provider>
  // Provider is a component it gives the access to all the components 
  // (OR)
  // It makes the store available to all the components
)
