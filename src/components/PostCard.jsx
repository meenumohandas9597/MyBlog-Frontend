// src/components/PostCard.jsx
import React from "react";
import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function PostCard({ post }) {
    const navigate = useNavigate();

    return (
        <Card
            onClick={() => navigate(`/post/${post.id}`)}
            sx={{
                width: 260,
                borderRadius: "16px",
                boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
                backgroundColor: "#fff",
                overflow: "visible", // prevents clipping of edit/delete icons
                cursor: "pointer",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                },
            }}
        >
            {/* Image */}
            <CardMedia
                component="img"
                height="160"
                image={
                    post.image ||
                    "https://via.placeholder.com/260x160.png?text=No+Image"
                }
                alt={post.title}
                sx={{
                    borderTopLeftRadius: "16px",
                    borderTopRightRadius: "16px",
                    objectFit: "cover",
                }}
            />

            {/* Content */}
            <CardContent>
                <Typography
                    gutterBottom
                    variant="subtitle1"
                    component="div"
                    sx={{
                        fontWeight: 700,
                        fontSize: "1rem",
                        color: "#111",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                    }}
                >
                    {post.title || "Untitled Post"}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        color: "#555",
                        fontSize: "0.875rem",
                        textOverflow: "ellipsis",
                        overflow: "hidden",
                        whiteSpace: "nowrap",
                        marginBottom: "4px",
                    }}
                >
                    {post.content || "No content available."}
                </Typography>

                {post.author && (
                    <Typography
                        variant="caption"
                        sx={{ color: "gray", display: "block", fontSize: "0.8rem" }}
                    >
                        By {post.author}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
}
