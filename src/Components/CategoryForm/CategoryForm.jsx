import React, { useContext, useState } from "react";
import { addCategory } from "../../Service/CategoryService";
import AppContext from "../../Context/AppContext";

const CategoryForm = () => {

    const { setCategories } = useContext(AppContext);

    const [loading, setLoading] = useState(false);

    const [image, setImage] = useState(null);

    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: "#ffffff"
    });




const onImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(file);
};

    // Input change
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

            const response = await addCategory(data , image);

            // CategoryList ko update karo
            setCategories((prev) => [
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
        <div className="text-black h-full  overflow-y-auto overflow-x-hidden ">

            <div className="mx-2 mt-2 flex bg-white p-3">

                <form
                    className="w-full"
                    onSubmit={handleSubmit}
                >

                    {/* Image */}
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


                    {/* Name */}
                    <div className="mb-3">

                        <label htmlFor="name">
                            Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            id="name"
                            className="form-control"
                            placeholder="Category Name"
                            value={data.name}
                            onChange={onChangeHandler}
                            required
                        />

                    </div>


                    {/* Description */}
                    <div className="mb-3">

                        <label htmlFor="description">
                            Description
                        </label>

                        <textarea
                            name="description"
                            id="description"
                            rows="5"
                            className="form-control"
                            placeholder="Write content here...."
                            value={data.description}
                            onChange={onChangeHandler}
                            required
                        />

                    </div>


                    {/* Background Color */}
                    <div className="mb-3">

                        <label htmlFor="bgColor">
                            Background Color
                        </label>

                        <br />

                        <input
                            type="color"
                            name="bgColor"
                            id="bgColor"
                            value={data.bgColor}
                            onChange={onChangeHandler}
                        />

                    </div>


                    {/* Submit */}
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
    );
};

export default CategoryForm;
