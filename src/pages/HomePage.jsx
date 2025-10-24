import React, { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import AddFab from "../components/AddFab";
import { getAllPosts, deletePost } from "../services/allAPI";
import { Container } from "@mui/material";
import { AiFillDelete, AiFillEdit } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { FaBlog } from "react-icons/fa";

function HomePage() {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();

    // Load all posts
    const fetchPosts = async () => {
        try {
            const data = await getAllPosts();
            if (data) setPosts(data);
        } catch (error) {
            console.error("Error fetching posts:", error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    // Delete a post
    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this post?")) {
            await deletePost(id);
            fetchPosts();
        }
    };



    return (
        <>
            <Container className="mt-5">
                <h2
                    className="text-center mb-4"
                    style={{ fontWeight: "700", color: "#111" }}
                >
                    <FaBlog /> Latest Posts
                </h2>

                {/* Bootstrap grid layout */}
                <div className="row justify-content-center gy-5 gx-4">
                    {posts.length > 0 ? (
                        posts.map((post) => (
                            <div
                                key={post.id}
                                className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center mb-5"
                            >
                                <div
                                    style={{
                                        position: "relative",
                                        marginBottom: "40px",
                                        zIndex: 10, // ensures each card appears above the next row
                                    }}
                                >
                                    <PostCard post={post} />

                                    {/* Overlay edit/delete icons */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: 10,
                                            right: 10,
                                            display: "flex",
                                            gap: "10px",
                                            zIndex: 20, // higher than the card
                                            backgroundColor: "rgba(255,255,255,0.7)",
                                            borderRadius: "8px",
                                            padding: "3px 6px",
                                        }}
                                    >
                                        <AiFillEdit
                                            size={20}
                                            color="#111"
                                            style={{ cursor: "pointer" }}
                                            onClick={() => navigate(`/edit/${post.id}`)}
                                        />
                                        <AiFillDelete
                                            size={20}
                                            color="#111"
                                            style={{ cursor: "pointer" }}
                                            onClick={() => handleDelete(post.id)}
                                        />
                                    </div>
                                </div>
                            </div>

                        ))
                    ) : (
                        <p className="text-center text-muted">No posts available yet.</p>
                    )}
                </div>
            </Container>

            {/* Floating Add Button */}
            <AddFab />
        </>
    )
}

export default HomePage