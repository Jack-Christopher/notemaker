import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import PageContainer from "../../components/PageContainer";
import {
  Alert,
  Button,
  Chip,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const ShowTagsPages = () => {
  const [tags, setTags] = useState([]);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/tags/getAll` ,{
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("NM_token"),
          },
        }
      );
      const data = await response.json();
      setTags(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleDelete = async (tagId: number) => {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/tags/delete/${tagId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("NM_token"),
        },
      }
    );
    const data = await response.json();
    if (data) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }

    fetchTags();
  };

  function getContrastColor(hexColor) {
    // Convert hex color to RGB
    const r = parseInt(hexColor.substr(2, 2), 16);
    const g = parseInt(hexColor.substr(4, 2), 16);
    const b = parseInt(hexColor.substr(6, 2), 16);

    // Calculate relative luminance
    const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

    // Choose white or black text color based on luminance
    return luminance > 0.5 ? "#000000" : "#ffffff";
  }

  return (
    <div>
      <Navbar />
      <PageContainer>
        <Button
          variant="contained"
          href="/tags/create"
          style={{ marginTop: "20px" }}
        >
          <AddIcon />
          New Tag
        </Button>
        <div className="mt-12">
          {showAlert && (
            <Alert
              icon={<CheckIcon fontSize="inherit" />}
              severity="success"
              className="w-1/2 mx-auto my-4"
            >
              Tag deleted successfully!
            </Alert>
          )}
          <Typography variant="h5" gutterBottom>
            Tags
          </Typography>

          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="Tags table">
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Color</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tags.map((tag: any) => (
                  <TableRow key={tag.id}>
                    <TableCell component="th" scope="row">
                      {tag.name}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={tag.color}
                        variant="outlined"
                        sx={{
                          backgroundColor: tag.color,
                          color: getContrastColor(tag.color),
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        aria-label="edit"
                        href={`/tags/edit/${tag.id}`}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="delete"
                        onClick={() => handleDelete(tag.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </PageContainer>
    </div>
  );
};

export default ShowTagsPages;
