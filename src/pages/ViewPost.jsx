// src/pages/ViewPost.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById } from "../services/allAPI";
import { Container, Typography, Paper, Button } from "@mui/material";
import { AiOutlineArrowLeft } from "react-icons/ai";

export default function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPostById(id);
        if (data) setPost(data);
      } catch (err) {
        console.error("Error loading post:", err);
      }
    };
    fetchPost();
  }, [id]);

  if (!post) {
    return (
      <Container className="text-center mt-5">
        <Typography variant="h6" color="text.secondary">
          Loading post...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" className="mt-5 mb-5">
      <Button
        onClick={() => navigate("/")}
        startIcon={<AiOutlineArrowLeft />}
        style={{
          color: "#111",
          fontWeight: "500",
          marginBottom: "16px",
        }}
      >
        Back to Home
      </Button>

      <Paper elevation={3} style={{ borderRadius: "16px", overflow: "hidden" }}>
        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            style={{
              width: "100%",
              height: "350px",
              objectFit: "cover",
            }}
          />
        )}

        <div style={{ padding: "24px" }}>
          <Typography
            variant="h4"
            gutterBottom
            style={{ fontWeight: "700", color: "#111" }}
          >
            {post.title}
          </Typography>

          {post.author && (
            <Typography
              variant="subtitle2"
              gutterBottom
              style={{ color: "gray" }}
            >
              By {post.author}
            </Typography>
          )}

          <Typography
            variant="body1"
            style={{
              color: "#333",
              marginTop: "16px",
              lineHeight: "1.7",
              whiteSpace: "pre-line",
            }}
          >
            {post.content}
          </Typography>
        </div>
      </Paper>
    </Container>
  );
}
