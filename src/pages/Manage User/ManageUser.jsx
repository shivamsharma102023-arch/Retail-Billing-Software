import React, { useCallback, useEffect, useState } from 'react'
import UserForm from '../../Components/UserForm/UserForm'
import UserList from '../../Components/UserForm/UserList/UserList'
import { fetchUsers } from '../../Service/UserService'
import toast from 'react-hot-toast'

const ManageUser = () => {

const[users , setUsers] = useState([]);
const[loading , setLoading] = useState(false);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);

      const response = await fetchUsers();

      console.log('Fetched users:', response.data);
      setUsers(response.data);
    } catch (error) {
      console.error(error);
      toast.error('Unable to fetch users');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);



  return (
    <div className="gap-3 w-[100%] lg:min-h-[89vh] min-h-[120vh] overflow-hidden lg:pt-5 pt-2 border-black lg:grid lg:grid-cols-5 bg-[#2C3335]">
      <div className=" border-white p-2 rounded-xl lg:col-span-3 lg:h-full h-[75vh] border-1 "><UserForm loadUsers={loadUsers}/></div>
      <div className="col-span-2 p-2 border-white lg:h-full h-[45vh]  rounded-xl border-1 "><UserList users={users} setUsers={setUsers}/></div>
    
    </div>
  )

}

export default ManageUser
