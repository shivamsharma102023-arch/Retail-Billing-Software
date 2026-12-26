import axios from "axios";


const BASE_URL = "https://retail-billing-software-backend.onrender.com/items";

const getAuthHeaders = () =>({
  Authorization: `Bearer ${localStorage.getItem("jwt")}`
});



export const addItems = async (itemData , image) => {
const itemResponse = await axios.post( BASE_URL , itemData ,{headers:{...getAuthHeaders() , "Content-Type":"application/json"}});


let item = itemResponse.data;

if(image && item.itemId){
  const formData = new FormData();

  formData.append("file",image);

 const imageResponse = await axios.post(
  `${BASE_URL}/${item.itemId}/image`,
  formData,
  {
    headers:getAuthHeaders()
  }
 );

 if (imageResponse.data && imageResponse.data.itemId) {
      item = imageResponse.data;
    }
  }
  
return {
  data:item
};
};


export const deleteItems = async (itemId) => {
  return await axios.delete(`${BASE_URL}/${itemId}`,{headers: getAuthHeaders()}
  );
};

export const fetchItems = async () => {
  return await axios.get(BASE_URL ,{headers : getAuthHeaders()});
};

