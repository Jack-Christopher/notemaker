import {
  Alert,
  Button,
  Checkbox,
  Chip,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";

import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";

const ShowNotes = () => {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedTags, setSelectedTags] = useState(['All']);

  useEffect(() => {
    fetchNotes();
    fetchTags();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/getAll`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("NM_token"),
          },
        }
      );
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const fetchTags = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/tags/getAll`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("NM_token"),
          },
        }
      );
      const data = await response.json();
      data.unshift({ id: 0, name: "All", color: "gray" });
      setTags(data);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  const handleCheckboxChange = async (noteId: number) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/archive/${noteId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + localStorage.getItem("NM_token"),
          },
        }
      );
      const data = await response.json();

      fetchNotes();

      const updatedNotes = notes?.map((note: any) => {
        if (note.id === noteId) {
          note.isArchived = !note.isArchived;
        }
        return note;
      });

      setNotes(updatedNotes);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleDelete = async (noteId: number) => {
    const response = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/notes/delete/${noteId}`,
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

    fetchNotes();
  };

  const handleTagSelect = (event) => {
    const lastItem = event.target.value[event.target.value.length - 1];
    if (lastItem === "All") {
      setSelectedTags(["All"]);
      return;
    }

    if (event.target.value.includes("All") && event.target.value.length > 1) {
      setSelectedTags(event.target.value.filter((tag) => tag !== "All"));
      return;
    }

    setSelectedTags(event.target.value);
  };

  const filteredNotes = notes.filter((note) =>
    selectedTags.includes("All")
      ? true
      : note.tags.some((tag) => selectedTags.includes(tag.name))    
  );

  console.log("filteredNotes", filteredNotes);

  return (
    <div>
      <Navbar />
      <div className="container w-full lg:w-2/3 mx-12 lg:mx-auto mt-1 space-y-6">
        <div className="flex flex-row justify-between items-center">
          <Button
            variant="contained"
            href="/notes/create"
            style={{ marginTop: "20px" }}
          >
            <AddIcon />
            New Note
          </Button>

          <FormControl sx={{ minWidth: 200, marginBottom: 2, marginTop: 2 }}>
            <InputLabel>Filter by Tags</InputLabel>
            <Select
              multiple
              value={selectedTags}
              onChange={handleTagSelect}
              renderValue={(selected) => selected.join(", ")}
            >
              {tags.map((tag) => (
                <MenuItem key={tag.id} value={tag.name}>
                  {/* <Chip label={tag.name} /> */}
                  {tag.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>

        <div className="mt-12">
          {showAlert && (
            <Alert
              icon={<CheckIcon fontSize="inherit" />}
              severity="success"
              className="w-1/2 mx-auto my-4"
            >
              Note deleted successfully!
            </Alert>
          )}

          <Grid container spacing={3}>
            {filteredNotes
              .sort((a: any, b: any) => a.isArchived - b.isArchived)
              .map((note: any) => (
                <Grid item key={note.id} xs={12} sm={6} md={4}>
                  <Card variant="outlined" color="warning">
                    <CardContent>
                      <div className="flex flex-row space-x-2">
                        <Typography variant="caption" color="textSecondary">
                          {note.tags.map((tag) => (
                            <Chip
                              key={tag.name}
                              label={tag.name}
                              size="small"
                              sx={{
                                m: 0.3,
                                backgroundColor: tag.color,
                                color: "black",
                              }}
                            />
                          ))}
                        </Typography>
                      </div>
                      <div className="flex flex-col">
                        <Typography variant="h6" gutterBottom>
                          {note.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {note.content}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Date: {note.date}
                        </Typography>
                        <div className="flex flex-row space-x-2">
                          <Typography variant="caption" color="textSecondary">
                            Archived:
                            <Checkbox
                              checked={note.isArchived}
                              onChange={() => handleCheckboxChange(note.id)}
                            />
                          </Typography>
                        </div>
                        <hr className="my-2" />
                        <div className="flex flex-row justify-around">
                          <IconButton
                            aria-label="edit"
                            href={`/notes/edit/${note.id}`}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            aria-label="delete"
                            onClick={() => handleDelete(note.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Grid>
              ))}

            {filteredNotes.length === 0 && (
              <div className="w-full text-center my-8">
                <Typography variant="h5" className="my-4">
                  No notes found 
                  {/* if selected tags are not empty */}
                  {selectedTags.length > 0 && selectedTags[0] !== "All" && (
                    <span> with selected tags.</span>
                  )}
                </Typography>
              </div>
            )}
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default ShowNotes;
