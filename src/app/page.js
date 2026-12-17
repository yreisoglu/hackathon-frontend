"use client";
import { Button, Modal, Steps, Select, Input } from "antd";

import TableAntD from "../components/table/table";
import { useEffect, useState } from "react";
import DonutChart from "@/components/charts/donutChart";
import { DaysOfWeek } from "./days-of-week";
import axios from "../app/axios";
const { TextArea } = Input;

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);
  const [options, setOptions] = useState([]);
  const [chartResponse, setChartResponse] = useState({});

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await axios.get("/tags");
        const tags = response.data.map((tag, index) => ({
          value: index + 1,
          label: tag,
        }));
        setOptions(tags);
      } catch (error) {
        console.error("Error fetching tags:", error);
        setOptions([]);
      }
    };

    fetchTags();
  }, []);

  useEffect(() => {
    const fetchChartResponse = async () => {
      try {
        const response = await axios.post("/tag-output", { tag: selectedTag });
        setChartResponse(response.data);
      } catch (error) {
        console.error("Error fetching chart response:", error);
        setChartResponse({});
      }
    };

    fetchChartResponse();
  }, [selectedTag]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleSelectChange = (value) => {
    setSelectedTag(value); // Seçilen değeri güncelle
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
            options={options}
            value={selectedTag}
            onChange={handleSelectChange}
          />
          {selectedTag ? (
            <div className=" flex items-center flex-col mt-10">
              <div className="flex flex-col items-center">
                <p className="text-base text-gray-500">Budget</p>
                <DonutChart
                  nonPercentage={true}
                  value={chartResponse.budget}
                  totalValue={chartResponse.totalBudget}
                  isRed={true}
                />
              </div>

              <div className="w-full flex items-center space-x-6  mt-10">
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Conversion Rate</p>
                  <DonutChart value={chartResponse.conversionRate} text />
                </div>{" "}
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Clickthrough Rate</p>
                  <DonutChart value={chartResponse.ctr} />
                </div>
                <div className="flex flex-col items-center">
                  <p className="text-base text-gray-500">Engagement Rate</p>
                  <DonutChart value={chartResponse.engagementRate} />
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
      title: "Enter description",
      content: (
        <div className="mt-5">
          <TextArea
            placeholder="Enter description for your product"
            autoSize={{
              minRows: 10,
              maxRows: 14,
            }}
          />
        </div>
      ),
    },
    {
      title: "Review Suggestions",
      content: (
        <div className="mt-5">
          <div>
            <DaysOfWeek />
          </div>
        </div>
      ),
    },
  ];
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent(current + 1);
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
        title="Create New Add"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={1000}
      >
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
      </Modal>
    </div>
  );
}
