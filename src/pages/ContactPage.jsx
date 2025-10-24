import React, { useState } from "react";
import { Container, TextField, Button, Typography } from "@mui/material";
import { FaEnvelope, FaPaperPlane } from "react-icons/fa";

function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    // 🖊️ Handle form changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // 🚀 Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Optional: send data to your JSON server
        // await commonAPI("post", `${BASEURL}/messages`, formData);

        setSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <div
            style={{
                background: "linear-gradient(180deg, #fafafa 0%, #f2f2f2 100%)",
                minHeight: "100vh",
                paddingTop: "80px",
            }}
        >
            <Container maxWidth="sm" className="text-center">
                <div className="mb-4">
                    <FaEnvelope size={50} color="#222" />
                </div>

                <Typography
                    variant="h4"
                    gutterBottom
                    style={{ fontWeight: "700", color: "#111" }}
                >
                    Contact Us
                </Typography>

                <Typography
                    variant="body1"
                    className="mb-4"
                    style={{ color: "#444", lineHeight: "1.7" }}
                >
                    Have feedback, suggestions, or questions? We’d love to hear from you!
                </Typography>

                {!submitted ? (
                    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                        <TextField
                            label="Your Name"
                            name="name"
                            variant="outlined"
                            fullWidth
                            required
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Email Address"
                            name="email"
                            type="email"
                            variant="outlined"
                            fullWidth
                            required
                            value={formData.email}
                            onChange={handleChange}
                        />
                        <TextField
                            label="Message"
                            name="message"
                            variant="outlined"
                            fullWidth
                            required
                            multiline
                            rows={4}
                            value={formData.message}
                            onChange={handleChange}
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            startIcon={<FaPaperPlane />}
                            style={{
                                backgroundColor: "#111",
                                color: "#fff",
                                fontWeight: "600",
                                borderRadius: "8px",
                                textTransform: "none",
                                marginTop: "10px",
                            }}
                        >
                            Send Message
                        </Button>
                    </form>
                ) : (
                    <Typography
                        variant="h6"
                        className="mt-4"
                        style={{ color: "#111", fontWeight: "600" }}
                    >
                        ✅ Thank you for reaching out! We’ll get back to you soon.
                    </Typography>
                )}
            </Container>
        </div>
    );
}

export default ContactPage;
