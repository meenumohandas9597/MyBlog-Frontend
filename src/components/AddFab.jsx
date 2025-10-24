import React from 'react'
import { Fab } from "@mui/material";
import { FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function AddFab() {
    const navigate = useNavigate();
    return (
        <>
            <Fab
                onClick={() => navigate("/create")}
                sx={{
                    position: "fixed",
                    bottom: 28,
                    right: 28,
                    backgroundColor: "#111",
                    color: "#fff",
                    "&:hover": { backgroundColor: "#222" },
                }}
                aria-label="add"
            >
                <FiPlus />
            </Fab>
        </>
    )
}

export default AddFab