import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import Navbar from "../../components/Navbar";
import PageContainer from "../../components/PageContainer";
import SaveIcon from "@mui/icons-material/Save";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import moment from "moment";
import { Button, Checkbox, TextField, TextareaAutosize } from "@mui/material";
import { useState } from "react";
import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";

const NewNotePage = () => {
  const [showAlert, setShowAlert] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState(moment());
  const [isArchived, setIsArchived] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newNote = {
      title,
      content,
      date,
      isArchived,
    };

    console.log(JSON.stringify(newNote));

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/notes/create`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("NM_token")}`,
          },
          body: JSON.stringify(newNote),
        }
      );
      const data = await response.json();
      console.log(data);

      if (data) {
        setShowAlert(true);
        setTimeout(() => setShowAlert(false), 3000);
      }
    } catch (error) {
      console.error("Error:", error);
    }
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
            Note saved successfully!
          </Alert>
        )}

        <form className="max-w-sm mx-auto">
          <label
            htmlFor="title"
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

export default NewNotePage;
