import React from "react";
import { Container, Typography, Button } from "@mui/material";
import { FaUserEdit, FaPenNib } from "react-icons/fa";

function AboutPage() {
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #fafafa 0%, #f1f1f1 100%)",
        minHeight: "100vh",
        paddingTop: "80px",
      }}
    >
      <Container maxWidth="md" className="text-center">
        <div className="mb-4">
          <FaPenNib size={50} color="#222" />
        </div>

        <Typography
          variant="h4"
          gutterBottom
          style={{ fontWeight: "700", color: "#111" }}
        >
          About <span style={{ color: "#444" }}>Our Blog</span>
        </Typography>

        <Typography
          variant="body1"
          className="mt-3"
          style={{
            color: "#333",
            lineHeight: "1.8",
            fontSize: "1.05rem",
            marginBottom: "30px",
          }}
        >
          Welcome to our blogging space — where ideas, creativity, and stories
          come together. Here, we share insights, experiences, and thoughts on
          everything from technology to lifestyle.
          <br />
          <br />
          Our mission is simple: to connect, inform, and inspire through words.
          Whether you're a writer, reader, or just someone curious, we’re glad
          to have you here.
        </Typography>

        <div className="d-flex justify-content-center mb-4">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Blog community"
            style={{
              width: "100%",
              maxWidth: "650px",
              borderRadius: "12px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          />
        </div>

        {/* <Typography
          variant="subtitle1"
          style={{ color: "#555", marginBottom: "30px" }}
        >
          Built with ❤️ using React, Material UI, and Bootstrap.
        </Typography> */}

        <Button
          variant="contained"
          startIcon={<FaUserEdit />}
          href="/create"
          style={{
            backgroundColor: "#111",
            color: "#fff",
            textTransform: "none",
            borderRadius: "8px",
            padding: "8px 20px",
            marginBottom:"10px",
          }}
        >
          Start Writing
        </Button>
      </Container>
    </div>
  );
}

export default AboutPage;
