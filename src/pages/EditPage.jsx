// src/pages/EditPost.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPostById, updatePost } from "../services/allAPI";
import {
    Container,
    Typography,
    Paper,
    Button,
    TextField,
} from "@mui/material";
import { AiOutlineArrowLeft } from "react-icons/ai";

export default function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        author: "",
        image: "",
        content: "",
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPostById(id);
                if (data) {
                    setPost(data);
                    setFormData({
                        title: data.title || "",
                        author: data.author || "",
                        image: data.image || "",
                        content: data.content || "",
                    });
                }
            } catch (err) {
                console.error("Error loading post:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updatePost(id, formData);
            navigate(`/post/${id}`); // Navigate back to the post view
        } catch (err) {
            console.error("Error updating post:", err);
        }
    };

    if (loading) {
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
                onClick={() => navigate(`/post/${id}`)}
                startIcon={<AiOutlineArrowLeft />}
                style={{
                    color: "#111",
                    fontWeight: "500",
                    marginBottom: "16px",
                }}
            >
                Back to Post
            </Button>

            <Paper elevation={3} style={{ borderRadius: "16px", padding: "24px" }}>
                <Typography
                    variant="h4"
                    gutterBottom
                    style={{ fontWeight: "700", color: "#111", marginBottom: "24px" }}
                >
                    Edit Post
                </Typography>

                <form onSubmit={handleSubmit} noValidate autoComplete="off">
                    <TextField
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Author"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Image URL"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                    />
                    <TextField
                        label="Content"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        fullWidth
                        margin="normal"
                        multiline
                        rows={6}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        
                        style={{ marginTop: "24px",backgroundColor:"black" }}
                    >
                        Save Changes
                    </Button>
                </form>
            </Paper>
        </Container>
    );
}
