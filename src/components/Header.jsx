import React from "react";
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton,
    Box,
} from "@mui/material";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

function Header() {
    return (
        <>
            <AppBar position="sticky" color="inherit" elevation={1}>
                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                        px: { xs: 2, sm: 4 },
                    }}
                >
                    {/* Left side: logo + menu icon */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 1, display: { xs: "block", sm: "none" } }}
                        >
                            <FiMenu />
                        </IconButton>

                        <Typography
                            component={Link}
                            to="/"
                            sx={{
                                textDecoration: "none",
                                color: "text.primary",
                                fontWeight: 700,
                                fontSize: 22,
                                letterSpacing: 0.5,
                            }}
                        >
                            MyBlog
                        </Typography>
                    </Box>

                    {/* Right side: navigation buttons */}
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Button
                            component={Link}
                            to="/"
                            sx={{ color: "#111", textTransform: "none", fontWeight: 500 }}
                        >
                            Home
                        </Button>

                        <Button
                            component={Link}
                            to="/about"
                            sx={{ color: "#111", textTransform: "none", fontWeight: 500 }}
                        >
                            About
                        </Button>

                        <Button
                            component={Link}
                            to="/contact"
                            sx={{ color: "#111", textTransform: "none", fontWeight: 500 }}
                        >
                            Contact
                        </Button>


                        <Button
                            component={Link}
                            to="/create"
                            variant="outlined"
                            sx={{
                                color: "#111",
                                borderColor: "#ddd",
                                textTransform: "none",
                                fontWeight: 500,
                                "&:hover": {
                                    borderColor: "#bbb",
                                    backgroundColor: "#f7f7f7",
                                },
                            }}
                        >
                            Create Post
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>
        </>
    );
}

export default Header;
