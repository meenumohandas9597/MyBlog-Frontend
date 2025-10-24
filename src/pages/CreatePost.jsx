import React, { useState } from "react";
import { TextField, Button, Container, Typography, Paper } from "@mui/material";
import { createPost } from "../services/allAPI";
import { useNavigate } from "react-router-dom";
import { IoIosCreate } from "react-icons/io";

export default function CreatePost() {
   const navigate = useNavigate();

  const [postData, setPostData] = useState({
    title: "",
    image: "",
    content: "",
    author: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPostData({ ...postData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Simple validation
    if (!postData.title || !postData.content) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      await createPost(postData);
      alert("Post created successfully!");
      navigate("/");
    } catch (err) {
      console.error("Error creating post:", err);
      alert("Something went wrong.");
    }
  };

    return (
        <Container maxWidth="md" className="mt-5 mb-5">
      <Paper elevation={3} style={{ padding: "30px", borderRadius: "16px" }}>
        <Typography
          variant="h5"
          className="text-center mb-4"
          style={{ fontWeight: "600", color: "#111" }}
        >
          <IoIosCreate /> Create a New Post
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Post Title"
            name="title"
            variant="outlined"
            margin="normal"
            value={postData.title}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Image URL"
            name="image"
            variant="outlined"
            margin="normal"
            value={postData.image}
            onChange={handleChange}
          />

          {postData.image && (
            <div className="text-center mb-3">
              <img
                src={postData.image}
                alt="Preview"
                style={{
                  width: "100%",
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            </div>
          )}

          <TextField
            fullWidth
            multiline
            rows={6}
            label="Content"
            name="content"
            variant="outlined"
            margin="normal"
            value={postData.content}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Author"
            name="author"
            variant="outlined"
            margin="normal"
            value={postData.author}
            onChange={handleChange}
          />

          <div className="text-center mt-4">
            <Button
              type="submit"
              variant="contained"
              style={{
                backgroundColor: "#111",
                color: "#fff",
                borderRadius: "8px",
                padding: "8px 24px",
              }}
            >
              Publish Post
            </Button>
          </div>
        </form>
      </Paper>
    </Container>
    );
}
