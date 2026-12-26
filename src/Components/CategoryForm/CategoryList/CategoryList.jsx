import React, { useContext, useEffect, useState } from "react";
import AppContext from "../../../Context/AppContext";
import { deleteCategory } from "../../../Service/CategoryService";
import toast from "react-hot-toast";
import { countItems } from "../../../Service/CategoryService";
import { use } from "react";

const CategoryList = () => {

    const { categories, setCategories ,itemCounts, setItemCounts} = useContext(AppContext);
    const [searchTerm, setSearchTerm] = useState("");

    // Search by category name
    const filteredCategories = categories.filter((category) =>
        (category.name || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );


useEffect(() => {
    categories.forEach(async (category) => {
        try {
            const { data } = await countItems(category.categoryId);

            setItemCounts(prev => ({
                ...prev,
                [category.categoryId]: data
            }));
        } catch (error) {
            console.error("Count error:", error);
        }
    });
}, [categories]);


    const deleteByCategoryId = async (categoryId) => {
        try {

            const response = await deleteCategory(categoryId);

            if (response.status === 200) {

                const updatedCategories = categories.filter(
                    (category) => category.categoryId !== categoryId
                );

                setCategories(updatedCategories);

                toast.success("Category deleted successfully");
            } else {
                toast.error("Unable to delete category");
            }

        } catch (error) {
            console.error("Unable to delete category:", error);
            toast.error("Unable to delete category");
        }
    };

    return (
        <div className="">
            <div className="input-group   mb-3 h-[80%] mt-3 w-[90%]">


                    <input
                        type="text"
                        name="keyword"
                        id="keyword"
                        placeholder="Search by category name"
                        className="form-control  "
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>

                </div>
            <div className="w-[97%] p-2 lg:h-full h-[20vh]   overflow-y-auto overflow-x-hidden">

                {/* Search */}

                {/* Category List */}
                <div className="">

                    {filteredCategories.map((category) => (

                        <div
                           key={category.categoryId}
                         style={{ backgroundColor: category.bgColor || "#2C3335" }}
                      className="w-full h-[75px] items-center p-2 rounded-xl mb-2 border-white border-2 flex justify-between gap-4"
                        >

                            {/* Left side */}
                            <div className="flex gap-3 items-center">

                                {/* Category Image */}
                                {category.image ? (
                                    <img
                                        src={`https://retail-billing-software-backend.onrender.com/uploads/${category.image}`}
                                        alt={category.name}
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
                                        {category.name}
                                    </h5>

                        
                                    <p className="text-white m-0">

                          Total Items: {itemCounts[category.categoryId] ?? 0}      
                           

</p>

                                </div>

                            </div>

                            {/* Delete */}
                            <div className="flex items-center">

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() =>
                                        deleteByCategoryId(
                                            category.categoryId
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
};

export default CategoryList;
