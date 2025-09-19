import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Restaurant from './components/Restaurant'
import {BrowserRouter,Routes,Route} from 'react-router'
import Home from './components/Home'
import RestMenu from './components/RestMenu'
import SearchFood from './components/SearchFood'
import SecondaryHome from'./components/SecondryHome'
import { Provider } from 'react-redux'
import { store } from './Stored/Stores'
import Checkout from './components/Checkout'
function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
     <Provider store={store}>
     <BrowserRouter>
         <Routes>
          <Route path="/" element={<Home></Home>}> </Route>
          {/* //esme path nhi diya h kisi bhi path pr jaoge to phle ho SecondryHome pr jayega  */} 
          <Route element={<SecondaryHome></SecondaryHome>}>
          <Route path="/restaurant" element={<Restaurant></Restaurant>}></Route>
          <Route path="/city/delhi/:id" element={<RestMenu></RestMenu>}></Route>
          <Route path="/city/delhi/:id/search" element={<SearchFood></SearchFood>}></Route>
          </Route>
          <Route path="/Checkout" element={<Checkout></Checkout>}></Route>
         </Routes>
         </BrowserRouter>
      </Provider>
   </div>
  )
}

export default App
// routes ke andar ka ek hi route execute hota h
// routes ke bahar wal sbke sath execute hoga