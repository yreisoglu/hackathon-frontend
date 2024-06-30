import axios from "axios";

const getAds = async () => {
  try {
    const response = await axios.get("http://localhost:3001/ads");
    return response.data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

const getTags = async () => {
  try {
    const response = await axios.get("http://localhost:3001/tags");
    return response.data;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
};

const postTagOutput = async (tag) => {
  try {
    const response = await axios.post("http://localhost:3001/tag-output", {
      tag,
    });
    return response.data;
  } catch (error) {
    console.error("Error posting data:", error);
    return null;
  }
};

const postDescriptionOutput = async (description) => {
  try {
    const response = await axios.post("http://localhost:3001/suggestX", {
      description,
    });
    return response.data;
  } catch (error) {
    console.error("Error posting data:", error);
    return null;
  }
};
export { getTags, postTagOutput, postDescriptionOutput, getAds };
