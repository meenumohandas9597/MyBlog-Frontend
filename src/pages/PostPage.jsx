import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById } from "../services/allAPI";
import { Container, Typography, Button } from "@mui/material";
import { FaArrowLeft } from "react-icons/fa";

function PostPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);

    // 🧩 Fetch post by ID
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPostById(id);
                if (data) setPost(data);
            } catch (err) {
                console.error("Error fetching post:", err);
            }
        };
        fetchPost();
    }, [id]);

    if (!post) {
        return (
            <Container className="mt-5 text-center">
                <Typography variant="h6" color="text.secondary">
                    Loading post...
                </Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="md" className="mt-5 mb-5 shadow">
            <Button
                variant="text"
                startIcon={<FaArrowLeft />}
                onClick={() => navigate("/")}
                style={{
                    color: "#111",
                    fontWeight: "500",
                    marginBottom: "20px",
                    textTransform: "none",
                }}
            >
                Back to Home
            </Button>

            {/* 🖼️ Post Image */}
            {post.image && (
                <img
                    src={post.image}
                    alt={post.title}
                    style={{
                        width: "100%",
                        height: "350px",
                        objectFit: "cover",
                        borderRadius: "12px",
                        marginBottom: "25px",
                    }}
                />
            )}

            {/* 📝 Post Details */}
            <Typography
                variant="h4"
                gutterBottom
                style={{ fontWeight: "700", color: "#111" }}
            >
                {post.title}
            </Typography>

            <Typography
                variant="subtitle2"
                gutterBottom
                style={{ color: "#555", marginBottom: "20px" }}
            >
                By {post.author || "Unknown"}
            </Typography>

            <Typography
                variant="body1"
                style={{
                    lineHeight: "1.8",
                    color: "#222",
                    fontSize: "1.05rem",
                    whiteSpace: "pre-line",
                }}
            >
                {post.content}
            </Typography>
        </Container>
    );
}

export default PostPage