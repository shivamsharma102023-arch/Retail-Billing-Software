import React, { useContext, useState } from 'react'
import AppContext from '../../../Context/AppContext'
import { deleteItems } from '../../../Service/ItemService';
import toast from 'react-hot-toast';

const ItemList = () => {
  const {items , setItems} = useContext(AppContext);

  const[searchTerm , setSearchTerm] = useState("");

 const filteredCategories = items.filter((item) =>
        (item.name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const deleteByItemId = async (itemId) =>{

      try{
        const response = await deleteItems(itemId);

        if(response.status === 200){
          const updatedCategories = items.filter(
            (item) => item.itemId !== itemId
          );

          setItems(updatedCategories);
          toast.success("Item deleted successfully");
        } else{
          toast.error("Unable to delete items");
        }
      } catch(error){
        console.error("Unable to delete item:",error);
        toast.error("Unable to delete item");
      }

    };

  return (
    <div> 
         <div className="input-group mb-3  mt-3 w-[86%]">

                    <input
                        type="text"
                        name="keyword"
                        id="keyword"
                        placeholder="Search by Item name"
                        className="form-control"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>

                </div>
       <div className="lg:h-[70vh] h-[30vh] lg:w-[70vh] w-[70vh]  p-2  overflow-y-auto overflow-x-hidden">

                {/* Search */}
               

                {/* Category List */}
                <div>

                    {filteredCategories.map((item) => (

                        <div
                           key={item.itemId}
                         style={{ backgroundColor: item.bgColor || "#2C3335" }}
                      className="w-[90vh]  h-[75px]  items-center p-2  rounded-xl mb-2 border-white border-2 flex justify-between gap-4"
                        >

                            {/* Left side */}
                            <div className="flex gap-3 items-center">

                                {/* Category Image */}
                                {item.image ? (
                                    <img
                                        src={`https://retail-billing-software-backend.onrender.com/uploads/${item.image}`}
                                        alt={item.name}
                                        className="rounded object-cover"
                                        style={{
                                            height: "55px",
                                            width: "55px"
                                        }}
                                    />
                                ) : (
                                    <div
                                        className="bg-secondary rounded flex items-center justify-center text-white"
                                        style={{
                                            height: "55px",
                                            width: "55px"
                                        }}
                                    >
                                        No Image
                                    </div>
                                )}

                                {/* Category Details */}
                                <div>
                                    <h5 className="text-white m-0">
                                        {item.name}
                                    </h5>

                                       <p className="text-white font-bold m-0">
                                        {`Category :- ${item.categoryName}`}
                                    </p>

                                    <p className="text-white m-0">
                                        {` $ ${item.price}/-`}
                                    </p>
                                </div>

                            </div>

                            {/* Delete */}
                            <div className="flex items-center">

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        deleteByItemId(
                                            item.itemId
                                        )
                                    }
                                >
                                    <i className="bi bi-trash"></i>
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </div>
  );
}

export default ItemList
