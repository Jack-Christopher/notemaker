import { Alert, Button, TextField } from "@mui/material";
import Navbar from "../../components/Navbar";
import PageContainer from "../../components/PageContainer";
import { MuiColorInput } from "mui-color-input";
import CheckIcon from "@mui/icons-material/Check";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EditTagPage = () => {
  const { id } = useParams();
  const [showAlert, setShowAlert] = useState(false);
  const [tagName, setTagName] = useState("");
  const [tagColor, setTagColor] = useState("#000000");

  useEffect(() => {
    const fetchTag = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/tags/get/${id}`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": "Bearer " + localStorage.getItem("NM_token"),
            }
          }
        );
        const data = await response.json();
        console.log(data);

        setTagName(data.name);
        setTagColor(data.color);
      } catch (error) {
        console.error("Error:", error);
      }
    };

    fetchTag();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newTag = {
      id: id,
      name: tagName,
      color: tagColor,
    };

    console.log(JSON.stringify(newTag));

    try {
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/tags/update`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + localStorage.getItem("NM_token"),
          },
          body: JSON.stringify(newTag),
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
            Tag updated successfully!
          </Alert>
        )}

        <form className="max-w-sm mx-auto">
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Tag Name
          </label>
          <TextField
            id="name"
            label="Enter Tag Name"
            variant="outlined"
            value={tagName}
            onChange={(e) => setTagName(e.target.value)}
            sx={{ width: "100%", mt: 2 }}
          />
          <label
            htmlFor="color"
            className="block mt-4 text-sm font-medium text-gray-700"
          >
            Tag Color
          </label>
          <MuiColorInput
            id="color"
            label="Enter Tag Color"
            variant="outlined"
            value={tagColor}
            format="hex"
            onChange={(e) => setTagColor(e)}
            sx={{ width: "100%", mt: 2 }}
          />

          <Button
            variant="contained"
            type="submit"
            onClick={handleSubmit}
            sx={{ mt: 4 }}
          >
            Save Tag
          </Button>
        </form>
      </PageContainer>
    </div>
  );
};

export default EditTagPage;
