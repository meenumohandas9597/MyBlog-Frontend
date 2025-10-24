import BASEURL from "./serverURL";
import commonAPI from "./commonAPI";

// Get all posts
export const getAllPosts = async () => {
    return await commonAPI("get", `${BASEURL}/posts`);
};

// Get single post by ID
export const getPostById = async (id) => {
    return await commonAPI("get", `${BASEURL}/posts/${id}`);
};


// Create new post
export const createPost = async (data) => {
    return await commonAPI("post", `${BASEURL}/posts`, data);
};

// Update existing post
export const updatePost = async (id, data) => {
    return await commonAPI("put", `${BASEURL}/posts/${id}`, data);
};

// Delete post
export const deletePost = async (id) => {
    return await commonAPI("delete", `${BASEURL}/posts/${id}`);
};
