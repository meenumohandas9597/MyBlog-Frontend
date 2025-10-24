import React from 'react'
import { Box, Typography, IconButton } from "@mui/material";
import { FaFacebookF, FaTwitter, FaGithub } from "react-icons/fa";

function Footer() {
    return (
        <>
            <Box
                component="footer"
                sx={{
                    backgroundColor: "#111",
                    color: "#fff",
                    py: 4,
                    mt: 6,
                }}
            >
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <Typography variant="h6" sx={{ color: "#fff", fontWeight: 600 }}>
                                MyBlog
                            </Typography>
                            <Typography variant="body2" sx={{ color: "#ccc", mt: 1,textAlign:"justify" }}>
                               Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae, ut, non itaque excepturi nulla exercitationem
                            </Typography>
                        </div>

                        <div className="col-md-6 text-md-end mt-3 mt-md-0">
                            <IconButton href="#" sx={{ color: "#fff" }} aria-label="facebook">
                                <FaFacebookF />
                            </IconButton>
                            <IconButton href="#" sx={{ color: "#fff" }} aria-label="twitter">
                                <FaTwitter />
                            </IconButton>
                            <IconButton href="#" sx={{ color: "#fff" }} aria-label="github">
                                <FaGithub />
                            </IconButton>
                        </div>
                    </div>

                    <div style={{ textAlign: "center", marginTop: 30 }}>
                        <Typography variant="caption" sx={{ color: "#777" }}>
                            © {new Date().getFullYear()} MyBlog. All rights reserved.
                        </Typography>
                    </div>
                </div>
            </Box>
        </>
    )
}

export default Footer