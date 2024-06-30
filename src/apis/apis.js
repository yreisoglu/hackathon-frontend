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
    const response = await axios.post("http://localhost:3001/suggestX", {
      description,
      tag,
    });
    return response.data;
  } catch (error) {
    console.error("Error posting data:", error);
    return null;
  }
};

const generateAd = async ({
  isSingleAd = false,
  budget,
  currency = "USD",
  platforms,
  description,
  tag,
  year,
  months,
}) => {
  try {
    const response = await axios.post("http://localhost:3001/generate-ad", {
      isSingleAd,
      budget,
      currency,
      platforms,
      description,
      tag,
      year,
      months,
    });
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

const regeneratePart = async (part, platform, promt, tag) => {
  try {
    const response = await axios.post("http://localhost:3001/regenerate-part", {
      part,
      platform,
      promt,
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

}

export {
  getTags,
  postTagOutput,
  postDescriptionOutput,
  getAds,
  generateAd,
  regeneratePart,
  saveAd
};
