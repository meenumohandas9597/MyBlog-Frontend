import React, { useState, useEffect } from "react";
import { TextField, Button } from "@mui/material";

function PostForm({ onSubmit, initialData }) {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState("");

    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || "");
            setAuthor(initialData.author || "");
            setContent(initialData.content || "");
            setImage(initialData.image || "");
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const postData = { title, author, content, image };
        onSubmit(postData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <TextField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                fullWidth
                required
                sx={{ mb: 2 }}
            />
            <TextField
                label="Author"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                fullWidth
                required
                sx={{ mb: 2 }}
            />
            <TextField
                label="Image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                fullWidth
                sx={{ mb: 2 }}
            />
            <TextField
                label="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                multiline
                rows={5}
                fullWidth
                required
                sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" color="primary" fullWidth>
                Save Post
            </Button>
        </form>
    );
}

export default PostForm;
