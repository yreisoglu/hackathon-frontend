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

const postDescriptionOutput = async (description, tag) => {
  try {
    const response = await axios.post("http://localhost:3001/suggest", {
      description,
      tag,
    });
    return response.data;
  } catch (error) {
    console.error("Error posting data:", error);
    return null;
  }
};

const generateAd = async (
  description,
  tag,
  isSingleAd = false,
  budget,
  days,
  age,
  platforms,
  year = 2024,
  months = [5, 7],
  currency = "USD"
) => {
  try {
    const response = await axios.post("http://localhost:3001/generate-ad", {
      description,
      tag,
      isSingleAd,
      budget,
      days,
      age,
      platforms,
      year,
      months,
      currency,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

const regeneratePart = async (ad, part, platform, tag) => {
  try {
    const response = await axios.post("http://localhost:3001/regenerate-part", {
      ad,
      part,
      platform,
      tag,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

const saveAd = async (ad) => {
  try {
    const response = await axios.post("http://localhost:3001/save-ad", {
      ad,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export {
  getTags,
  postTagOutput,
  postDescriptionOutput,
  getAds,
  generateAd,
  regeneratePart,
  saveAd,
};
