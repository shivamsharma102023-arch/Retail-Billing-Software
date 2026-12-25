import React, { useContext, useState } from 'react'
import AppContext from '../../Context/AppContext'
import { addItems } from '../../Service/ItemService';


const ItemForm = () => {
const { setItems, categories } = useContext(AppContext);
   const [loading, setLoading] = useState(false);

    const [image, setImage] = useState(null);

    const [data, setData] = useState({
           name: "",
           description: "",
           price:"",
           bgColor: "#ffffff",
           categoryId:""
       });

       const onImageChange = (e) =>{
        const file = e.target.files[0];
        if(!file) return;
        setImage(file);
       }

  const onChangeHandler = (e) => {
  
          const { name, value } = e.target;
  
          setData((prev) => ({
              ...prev,
              [name]: value
          }));
      };
  
      // Form submit
      const handleSubmit = async (e) => {
  
          e.preventDefault();
  
          try {
              setLoading(true);
              const response = await addItems(data , image);
  
              // CategoryList ko update karo
              setItems((prev) => [
                  ...prev,
                  response.data
              ]);
  
              console.log("Category added:", response.data);
  
          } catch (error) {
  
              console.error("Unable to add category:", error);
  
              if (error.response) {
                  console.log(
                      "Backend error:",
                      error.response.data
                  );
              }
  
          } finally {
  
              setLoading(false);
          }
      };

      
  return (
    <div className="lg:h-[77%] h-[100%]  overflow-y-auto overflow-x-hidden">
         <div className=' text-black p-2'>
      <div className="mx-2 mt-2 flex bg-white p-3">
        <div className="">
            <div className="">
                <div className="">
                    <form className="" action="submit" onSubmit={handleSubmit}>
                        <div className="mb-3">
                        <label htmlFor="image" className="form-control">
                          {image && (
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt="Preview"
                                    className="h-20 w-20 object-contain rounded"
                                  />
                            )}
                             </label>
                        <input
                            type="file"
                            name="image"
                            id="image"
                            className="form-control"
                            accept="image/*"
                            onChange={onImageChange}
                            required
                        />
                    </div>


                        <div className="mb-3 mt-4">
                            <label htmlFor="name" className=''>Name</label>
                            <input className="form-control "
                             type="text"
                            name="name"
                             id="name"
                              placeholder='Item Name'
                              value={data.name}
                                onChange={onChangeHandler}
                                required
                              />
                        </div>
                        <div className="mb-3">
                            <label className="form-label" htmlFor="category">Category</label>
                            <select name="categoryId" id="categoryId" className="form-control" value={data.categoryId} onChange={onChangeHandler}>
                           <option value="">--SELECT CATEGORY--</option>
                           {categories.map((category) => (
                           <option key={category.categoryId} value={category.categoryId}>{category.name} required</option>))}
                           </select>
                          <div className="mb-3">
                            <label htmlFor="price" className="form-label">Price</label>
                            <input type="number" name="price" id="price" className="form-control" placeholder='$200.00' value={data.price} required   onChange={onChangeHandler} />
                          </div>
                        </div>
                         <div className="mb-3">
                            <label htmlFor="description" className=''>Description</label>
                            <textarea className=" p-2 form-control"  
                            name="description" 
                            id="description"
                             rows="5"
                             required
                              placeholder='Write content here....' onChange={onChangeHandler} value={data.description}>
                              </textarea>
                        </div>
                         <div className="mb-3">
                            <label htmlFor="bg-color" className=''>Background Color</label>
                            <br/>
                            <input className=" p-2 "
                             id="bg-color"
                              type="color"
                            name="bgColor"
                             placeholder='#ffffff'
                             value={data.bgColor}
                             
                               onChange={onChangeHandler}/>
                        </div>
                             <button
                        type="submit"
                        className="btn btn-warning w-100"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Save"}

                    </button>
                    </form>
                </div>
            </div>
        </div>
      </div>
    </div>
    </div>
    
  )
}

export default ItemForm
