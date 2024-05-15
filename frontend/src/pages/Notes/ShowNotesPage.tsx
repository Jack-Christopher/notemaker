import {
  Alert,
  Button,
  Checkbox,
  Chip,
  Grid,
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
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/getAll`
      );
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };


  const handleCheckboxChange = async (noteId: number) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/archive/${noteId}`,
        {
          method: "PUT",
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
      }
    );
    const data = await response.json();
    if (data) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
    }

    fetchNotes();

  };


  return (
    <div>
      <Navbar />
      <div className="container w-full lg:w-2/3 mx-12 lg:mx-auto mt-1 space-y-6">
        <Button
          variant="contained"
          href="/notes/create"
          style={{ marginTop: "20px" }}
        >
          <AddIcon />
          New Note
        </Button>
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
            {notes
              .sort((a: any, b: any) => a.isArchived - b.isArchived)
              .map((note: any) => (
                <Grid item key={note.id} xs={12} sm={6} md={4}>
                  <Card variant="outlined" color="warning">
                    <CardContent>
                      <div className="flex flex-row space-x-2">
                        <Typography variant="caption" color="textSecondary">
                          {note.tags.map((tag) => (
                            <Chip key={tag.name} label={tag.name} size="small" sx={{m: 0.3, backgroundColor: tag.color, color: "black"}} />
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
          </Grid>
        </div>
      </div>
    </div>
  );
};

export default ShowNotes;
