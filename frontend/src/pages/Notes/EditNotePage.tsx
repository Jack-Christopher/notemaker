import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import PageContainer from "../../components/PageContainer";
import CheckIcon from "@mui/icons-material/Check";
import SaveIcon from "@mui/icons-material/Save";
import {
  Alert,
  Button,
  Checkbox,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
  TextareaAutosize,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import moment from "moment";
import { useEffect, useState } from "react";

const EditNotePage = () => {
  const { id } = useParams();
  const [showAlert, setShowAlert] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(moment());
  const [isArchived, setIsArchived] = useState(false);
  const [allTags, setAllTags] = useState([]);
  const [tags, setTags] = useState([]);

  const ITEM_HEIGHT = 48;
  const ITEM_PADDING_TOP = 8;
  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  };

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/notes/get/${id}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + localStorage.getItem("NM_token"),
            },
          }
        );
        const data = await response.json();
        console.log(data);

        setTitle(data.title);
        setContent(data.content);
        setDate(moment(data.date));
        setIsArchived(data.isArchived);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    const fetchTags = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/tags/getAll`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + localStorage.getItem("NM_token"),
            }
          }
        );
        const data = await response.json();
        setAllTags(data);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchNote();
    fetchTags();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newNote = {
      id,
      title,
      content,
      date,
      isArchived,
    };

    console.log(JSON.stringify(newNote));

    try {
      const noteResponse = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/update`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("NM_token"),
          },
          body: JSON.stringify(newNote),
        }
      );
      const noteData: any = await noteResponse.json();
      console.log(noteData);

      const tagIds = tags.map((tag: any) => tag.id);
      console.log(tagIds);
      const tagResponse = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/setTags/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("NM_token"),
          },
          body: JSON.stringify(tagIds),
        }
      );
      
      const tagData: any = await tagResponse.json();
      console.log(tagData);
      
      if (noteData && tagData) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleChange = (event: any) => {
    const {
      target: { value },
    } = event;
    const preventDuplicate = value.filter(
      (v, i, a) => a.findIndex((t) => t.id === v.id) === i
    );
    setTags(
      // On autofill we get a the stringified value.
      typeof preventDuplicate === "string"
        ? preventDuplicate.split(",")
        : preventDuplicate
    );
  };

  return (
    <div>
      <Navbar />
      <PageContainer>
        {showAlert && (
          <Alert
            icon={<CheckIcon fontSize="inherit" />}
            severity="success"
            className="w-1/2 mx-auto my-4"
          >
            Note updated successfully!
          </Alert>
        )}

        <form className="max-w-sm mx-auto">
          <label
            htmlFor="email-address-icon"
            className="block mb-2 text-sm font-medium text-gray-900"
          >
            Note Title
          </label>
          <div className="relative">
            <TextField
              id="title"
              label="Enter Note Title"
              variant="outlined"
              sx={{ width: "100%" }}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <label
            htmlFor="content"
            className="block mt-4 mb-2 text-sm font-medium text-gray-900"
          >
            Note Content
          </label>
          <TextareaAutosize
            id="content"
            placeholder="Enter Note Content"
            minRows={3}
            maxRows={6}
            style={{ width: "100%", padding: "8px", borderColor: "#1976D2" }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <label
            htmlFor="date"
            className="block mt-4 mb-2 text-sm font-medium text-gray-900"
          >
            Note Date
          </label>
          <LocalizationProvider dateAdapter={AdapterMoment}>
            <DatePicker
              label="Select Date"
              defaultValue={moment()}
              format="DD/MM/YYYY"
              name="date"
              value={date}
              className="w-full mt-2"
              onChange={(newValue: any) => setDate(newValue)}
            />
          </LocalizationProvider>

          <div className="mt-4 flex items-center">
            <Checkbox
              id="isArchived"
              checked={isArchived}
              onChange={(e) => setIsArchived(e.target.checked)}
            />
            <label
              htmlFor="isArchived"
              className="ml-2 block text-sm text-gray-900"
            >
              Archive this note
            </label>
          </div>

          <div className="mt-4 flex items-center">
            <Select
              id="demo-multiple-checkbox"
              multiple
              value={tags}
              onChange={handleChange}
              input={<OutlinedInput label="Tag" />}
              renderValue={(selected) =>
                selected.map((x: any) => x.name).join(", ")
              }
              MenuProps={MenuProps}
              sx={{ width: "100%" }}
            >
              {allTags.map((tag: any) => (
                <MenuItem key={tag.id} value={tag}>
                  <Checkbox
                    checked={
                      tags.findIndex((item: any) => item.id === tag.id) >= 0
                    }
                  />
                  <ListItemText primary={tag.name} />
                </MenuItem>
              ))}
            </Select>
          </div>

          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 4 }}
            className="mt-12 w-full"
            type="submit"
            onClick={handleSubmit}
          >
            <SaveIcon sx={{ mr: 1 }} />
            Save Note
          </Button>
        </form>
      </PageContainer>
    </div>
  );
};

export default EditNotePage;
