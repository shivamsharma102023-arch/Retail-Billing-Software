import axios from "axios";

const BASE_URL = "https://retail-billing-software-backend.onrender.com/categories";

const getAuthHeaders = () => ({
    Authorization: `Bearer ${localStorage.getItem("jwt")}`
});


// Add Category
export const addCategory = async (categoryData, image) => {

    // Step 1: Create category
    const categoryResponse = await axios.post(
        BASE_URL,
        categoryData,
        {
            headers: {
                ...getAuthHeaders(),
                "Content-Type": "application/json"
            }
        }
    );

    
    let category = categoryResponse.data;


    // Step 2: Upload image
    if (image && category.categoryId) {

        const formData = new FormData();

        formData.append("file", image);

        const imageResponse = await axios.post(
            `${BASE_URL}/${category.categoryId}/image`,
            formData,
            {
                headers: getAuthHeaders()
            }
        );

        // Backend image upload response
        // already contains updated category
        category = imageResponse.data;
    }


    return {
        data: category
    };
};


// Get All Categories
export const fetchCategories = async () => {

    return await axios.get(
        BASE_URL,
        {
            headers: getAuthHeaders()
        }
    );
};


// Delete Category
export const deleteCategory = async (categoryId) => {

    return await axios.delete(
        `${BASE_URL}/${categoryId}`,
        {
            headers: getAuthHeaders()
        }
    );
};

export const countItems = async (categoryId) => {
    return await axios.get(`https://retail-billing-software-backend.onrender.com/admin/items/category/${categoryId}/count`,
        { headers: getAuthHeaders()})
};