import React, { useContext } from 'react'
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import Menubar from './Components/Menubar/Menubar';
import Dashboard from './pages/Dashboard/Dashboard';
import ManageCategory from './pages/Manage Categoery/ManageCategory';
import ManageUser from './pages/Manage User/ManageUser';
import ManageItems from './pages/Manage Items/ManageItems';
import Explore from './pages/Explore/Explore';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import {Toaster} from "react-hot-toast";
import Login from './pages/Login/Login';
import Sign_Up from './pages/Login/Sign_Up';
import OrderHistory from './pages/Order History/OrderHistory';
import AppContext from './Context/AppContext';
import NoteFound from './pages/NotFound/NoteFound';

const App = () => {
  const location = useLocation();
  const {auth} = useContext(AppContext);

  const LoginRoute = ({element}) =>{
            if(auth.jwt){
              return <Navigate to="/dashboard" replace/>;
            }
            return element;
  }

  const ProtectedRoute = ({element, allowedRoles}) =>{
    if(!auth.jwt){
      return <Navigate to="/Login" replace/>
    }
    if(allowedRoles && !allowedRoles.includes(auth.role)){
      return <Navigate to="/dashboard" replace/>;
    }
    return element;
  }

  return (
    <div className=" min-h-screen w-full">
      {/* {console.log(location.pathname)} */}
      <div className="">{location.pathname !== "Login" && <Menubar />}</div>
     <Toaster/>
     <div className="">
       <Routes>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/explore" element={<Explore/>}/>
    
     {/*Only For Admin Routes*/}
<Route path="/category" element={<ProtectedRoute element={<ManageCategory />} allowedRoles={['ROLE_ADMIN']}/>}/>
      <Route path="/users" element={<ProtectedRoute element={<ManageUser/>}allowedRoles={['ROLE_ADMIN']}/>}/>
      <Route path="/items" element={<ProtectedRoute element={<ManageItems/>}allowedRoles={['ROLE_ADMIN']}/>}/>
     
      <Route path="/orders" element={<OrderHistory/>}/>
     <Route path="/login" element={<LoginRoute element={<Login />}/>}/>
      <Route path="/Sign_Up" element={<LoginRoute element={<Sign_Up/>}/>}/>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="*" element={<NoteFound/>}/>
     </Routes>
     </div>
    
   </div>
  )
}

export default App
