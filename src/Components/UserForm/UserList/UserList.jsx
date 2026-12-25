import React, { useContext, useState } from 'react'
import AppContext from '../../../Context/AppContext';
import { deleteUser } from '../../../Service/UserService';
import toast from 'react-hot-toast';

const UserList = ({users , setUsers}) => {
  const [searchTerm , setSearchTerm] = useState("");

 const filteredUser = users.filter(user => 
    (user.fullName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

     const deleteByUserId = async (usersId)=> {
try{   
    const response = await deleteUser(usersId);
    if(response.status === 200){
    const updatedUsers = users.filter(user => user.id !== usersId);
   setUsers(updatedUsers);
   toast.success("User deleted");
    }
    else{
       toast.error("Unable to delete the User");
    }
} catch(error){
    console.error("Unable to delete the User");
    toast.error("Unable to delete the User");
}
    }

  return (
    <div>
          <div className="input-group  mb-3 mt-3 w-[90%]">
            <input type="text"
             name="keyword"  
            id="keyword" 
            placeholder='Search by keyword'
             className="form-control "
             onChange={(e)=>{setSearchTerm(e.target.value)
                console.log(e.target.value)
             }}
             value={searchTerm}
                 />
                   <span className="input-group-text bg-warning">
                    <i className="bi bi-search"></i>
                 </span>
        </div>
      <div className="lg:h-[80%] h-[30vh]   w-[100%]  overflow-y-auto overflow-x-hidden">
    
      
     <div className="">
            { filteredUser.map((user , index)=>
                          
                        <div  key={user.id}  className="w-[100%] h-[75px]  items-center  p-2 rounded-xl mb-2 border-white border-2 flex  justify-between gap-4">
                           
                         <div className=" flex gap-3 lg:text-xl text-sm">

                          
                            <div className="">
                        <h5 className="text-white  m-0">{user.fullName}</h5>
                         <p className="text-white  m-0">{user.email}</p>
                      
                     </div>
                         </div>
                          
                      <div className="flex items-center">
                            <button className="btn btn-danger btn-sm"
                            onClick={() => {deleteByUserId(user.id)}}>
                             <i className="bi bi-trash"></i>
                            </button>
                    </div>
                    </div> 
                )
            }
        </div>





        </div>
    </div>
  )
}

export default UserList
