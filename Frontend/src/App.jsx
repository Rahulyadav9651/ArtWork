import { useState } from 'react'


import Navbar from './component/common/Navbar'
import { Route, Routes } from 'react-router-dom'
import Signup from './component/pages/Signup'
import VerifyEmail from './component/pages/VerifyEmail'
import Login from './component/pages/Login'
import MyProfile from './component/common/MyProfile'
import UploadArt from './component/pages/UploadArt'
import Edit from './component/pages/Edit'
import EditProfile from './component/Profile/EditProfile'
//import MyProfile from './component/common/MyProfile'
import ChangePassword from './component/Profile/ChangePassword'
import Home from './component/common/Home'
import PageDetails from './component/common/PageDetails'
//import UploadArt from './component/pages/UploadArt'
import ExplorePage from './component/Explore/ExplorePage'

function App() {
 

  return (
    <div className=''>

<Navbar/>
<Routes>
<Route path='/signup' element={<Signup/>}/>
<Route  path='/verify-email' element={<VerifyEmail/>}/>
<Route path='/login' element={<Login/>}/>
<Route path='/dashboard/my-profile'   element={<MyProfile/>}/>
<Route path='/dashboard/upload-artwork' element={<UploadArt/>}/>
<Route path='/dashboard/edit/:id' element={<Edit/>}/>
<Route path='/profile/editProfile' element={<EditProfile/>}/>
<Route path='/changePassword' element={<ChangePassword/>}/>
<Route path='/' element={<Home/>}/>
<Route path='/pagesDetails/:id' element={<PageDetails/>}/>
{/* <Route path='/upload' element={<UploadArt/>}/> */}
<Route path='/explore' element={<ExplorePage/>}/>

</Routes>

    </div>
  )
}

export default App
