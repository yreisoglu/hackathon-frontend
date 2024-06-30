"use client";
import {
  Button,
  Modal,
  Steps,
  Select,
  Input,
  Card,
  Checkbox,
  Spin,
} from "antd";
import { useEffect, useState } from "react";
import TableAntD from "../components/table/table";
import DonutChart from "@/components/charts/donutChart";
import DaysOfWeek from "./days-of-week";
import Slider from "@/components/slider/slider";
import SliderSingle from "@/components/slider/sliderSingle";
import IconsOfWeek from "./icons-of-week";
import {
  generateAd,
  getTags,
  postDescriptionOutput,
  postTagOutput,
} from "@/apis/apis";
import {
  FacebookTemp,
  InstaTemp,
  TwitterTemp,
} from "@/components/adds/facebook";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { LoadingOutlined } from "@ant-design/icons";
import AdData from "@/components/adData";

const { TextArea } = Input;

export default function Home() {
  const [tags, setTags] = useState([]);
  const [tagStatistics, setTagStatistics] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);
  const [description, setDescription] = useState("");
  const [isSingleAd, setIsSingleAd] = useState(false);
  const [descriptionResponse, setDescriptionResponse] = useState({});
  const [generateAdResponse, setGenerateAdResponse] = useState({});

  const [age, setAge] = useState(0);
  const [budget, setBudget] = useState(0);
  const [days, setDays] = useState([]);
  const [platforms, setPlatforms] = useState([]);

  const [loading0, setLoading0] = useState(false);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchTags = async () => {
      const fetchedTags = await getTags();
      setTags(fetchedTags);
    };

    fetchTags();
  }, []);

  useEffect(() => {
    setAge(descriptionResponse?.targetAudienceAge?.value);
    setBudget(descriptionResponse?.budget?.value);
    setDays(descriptionResponse?.days?.value);
    setPlatforms(descriptionResponse?.platforms?.value);
  }, [descriptionResponse]);

  useEffect(() => {
    if (selectedTag) {
      const fetchTagOutput = async () => {
        const result = await postTagOutput(selectedTag);
        setTagStatistics(result);
        console.log(result);
      };

      fetchTagOutput();
    }
  }, [selectedTag]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleSelectChange = (value) => {
    setSelectedTag(value);
  };

  const handleChange = (event) => {
    setDescription(event.target.value);
  };

  const steps = [
    {
      title: "Select Tag",
      content: (
        <div className="mt-5 flex flex-col items-center">
          <Select
            showSearch
            style={{
              width: 200,
            }}
            placeholder="Search for Tags"
            optionFilterProp="label"
            filterSort={(optionA, optionB) =>
              (optionA?.label ?? "")
                .toLowerCase()
                .localeCompare((optionB?.label ?? "").toLowerCase())
            }
            options={tags?.map((tag) => ({
              value: tag,
              label: tag,
            }))}
            value={selectedTag}
            onChange={handleSelectChange}
          />
          {selectedTag && tagStatistics ? (
            <div className=" flex items-center flex-col mt-10">
              <div className="flex flex-col items-center">
                <p className="text-base text-gray-500">Budget</p>
                <DonutChart
                  nonPercentage={true}
                  value={tagStatistics.budget}
                  totalValue={tagStatistics.totalBudget}
                  isRed={true}
                />
              </div>

              <div className="w-full flex items-center space-x-6  mt-10">
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Conversion Rate</p>
                  <DonutChart value={tagStatistics.conversionRate} text />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Clickthrough Rate</p>
                  <DonutChart value={tagStatistics.ctr} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Engagement Rate</p>
                  <DonutChart value={tagStatistics.engagementRate} />
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[100px]"></div>
          )}
        </div>
      ),
    },
    {
      title: "Enter Description",
      content: (
        <div className="mt-5">
          <TextArea
            placeholder="Enter Description for your product"
            autoSize={{
              minRows: 10,
              maxRows: 14,
            }}
            value={description}
            onChange={handleChange}
          />
        </div>
      ),
    },
    {
      title: "Review Suggestions",
      content: (
        <div className="mt-5 w-full space-y-8">
          <div className="w-full flex items-start justify-between">
            <div className="relative w-2/5">
              <Slider value={age} onChangeCallback={setAge} />
            </div>
            <Card
              size="small"
              title="Suggested ages"
              style={{
                width: 500,
              }}
            >
              <p>{descriptionResponse?.targetAudienceAge?.comment}</p>
            </Card>
          </div>
          <div className="w-full flex items-start justify-between">
            <div className="relative w-2/5">
              <SliderSingle value={budget} onChangeCallback={setBudget} />
            </div>
            <Card
              size="small"
              title="Suggested budget"
              style={{
                width: 500,
              }}
            >
              <p>{descriptionResponse?.budget?.comment}</p>
            </Card>
          </div>
          <div className="w-full flex items-start justify-between">
            <DaysOfWeek value={days} onChangeCallback={setDays} />
            <Card
              size="small"
              title="Suggested days"
              style={{
                width: 500,
              }}
            >
              <p>{descriptionResponse?.days?.comment}</p>
            </Card>
          </div>
          <div className="w-full flex items-start justify-between">
            <IconsOfWeek value={platforms} onChangeCallback={setPlatforms} />
            <Card
              size="small"
              title="Suggested platforms"
              style={{
                width: 500,
              }}
            >
              <p>{descriptionResponse?.platforms?.comment}</p>
            </Card>
          </div>
          <div>
            <Checkbox
              onChange={(val) => setIsSingleAd(val.target.checked)}
              checked={isSingleAd}
            >
              Use single ad for all platforms
            </Checkbox>
          </div>
        </div>
      ),
    },
    {
      title: "Edit Ad Template",
      content: (
        <div className="mt-5 w-full flex justify-around">
          {generateAdResponse?.Facebook && (
            <div className="flex flex-col items-center ">
              <Facebook className="w-[30px] mb-4 text-blue-600" />
              <FacebookTemp
                data={generateAdResponse?.Facebook}
                prevDataObj={{
                  description,
                  selectedTag,
                  isSingleAd,
                  budget,
                  days,
                  age,
                  platforms,
                }}
              />
              <AdData />
            </div>
          )}
          {generateAdResponse?.Instagram && (
            <div className="flex flex-col items-center ">
              <Instagram className="w-[30px] mb-4 text-pink-400" />
              <InstaTemp
                data={generateAdResponse?.Instagram}
                prevDataObj={{
                  description,
                  selectedTag,
                  isSingleAd,
                  budget,
                  days,
                  age,
                  platforms,
                }}
              />
            </div>
          )}
          {generateAdResponse?.Twitter && (
            <div className="flex flex-col items-center ">
              <Twitter className="w-[30px] mb-4 text-blue-400" />
              <TwitterTemp
                data={generateAdResponse?.Twitter}
                prevDataObj={{
                  description,
                  selectedTag,
                  isSingleAd,
                  budget,
                  days,
                  age,
                  platforms,
                }}
              />
            </div>
          )}
        </div>
      ),
    },
  ];
  const [current, setCurrent] = useState(0);

  const next = async () => {
    if (current === 1) {
      console.log(description);
      try {
        const response = await postDescriptionOutput(
          description,
          selectedTag,
          setLoading0
        );
        setDescriptionResponse(response);
        console.log(response);
      } catch (error) {
        console.error("Error posting description output:", error);
      }
    } else if (current === 2) {
      console.log(description);
      try {
        const response = await generateAd(
          description,
          selectedTag,
          isSingleAd,
          budget,
          days,
          age,
          platforms,
          2024,
          [5, 7],
          "USD",
          setLoading
        );
        setGenerateAdResponse(response);
        console.log(response);
      } catch (error) {
        console.error("Error posting description output:", error);
      }
    }
    setCurrent((prevCurrent) => prevCurrent + 1);
  };
  const prev = () => {
    setCurrent(current - 1);
  };
  const items = steps.map((item) => ({
    key: item.title,
    title: item.title,
  }));

  return (
    <div className="w-[90%] mt-10">
      <div className="w-full flex justify-end mb-5">
        <Button type="primary" onClick={showModal}>
          + Create
        </Button>
      </div>

      <TableAntD />
      <Modal
        title="Create New Ad"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={current === 3 ? 1500 : 1000}
      >
        {loading ? (
          <div className="p-6 flex justify-center">
            <Spin indicator={<LoadingOutlined spin />} size="large" />
            <p className="mt-2 text-blue-600">AI is generating the ad...</p>
          </div>
        ) : loading0 ? (
          <div className="p-6 flex justify-center">
            <Spin indicator={<LoadingOutlined spin />} size="large" />
            <p className="mt-2 text-blue-600">
              AI is generating the suggestions...
            </p>
          </div>
        ) : (
          <>
            <Steps current={current} items={items} />
            <div>{steps[current].content}</div>
            <div
              style={{
                marginTop: 24,
              }}
            >
              {current < steps.length - 1 && (
                <Button type="primary" onClick={() => next()}>
                  Next
                </Button>
              )}
              {current === steps.length - 1 && (
                <Button type="primary" onClick={() => handleCancel()}>
                  Done
                </Button>
              )}
              {current > 0 && (
                <Button
                  style={{
                    margin: "0 8px",
                  }}
                  onClick={() => prev()}
                >
                  Previous
                </Button>
              )}
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
