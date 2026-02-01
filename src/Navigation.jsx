import { Route,BrowserRouter,Routes} from 'react-router-dom'
import Home from './Home'

const Navigation = () => {
  return (
    <div>
     <BrowserRouter>
       <Routes>
          <Route path='/Home' element={<Home />}></Route>
       </Routes>
     </BrowserRouter>
    </div>
  )
}

export default Navigation