"use client";
import { Button, Modal, Steps, Select, Input } from "antd";

import TableAntD from "../components/table/table";
import { useState } from "react";
import DonutChart from "@/components/charts/donutChart";
import { DaysOfWeek } from "./days-of-week";
const { TextArea } = Input;

export default function Home() {
  const chartResponse = {
    totalBudget: 270000,
    currency: "TL",
    budget: 165000,
    conversionRate: 9,
    ctr: 56,
    engagementRate: 13,
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState(null);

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
            options={[
              {
                value: "1",
                label: "Shoes",
              },
              {
                value: "2",
                label: "Phone",
              },
              {
                value: "3",
                label: "Bag",
              },
              {
                value: "4",
                label: "Phone",
              },
              {
                value: "5",
                label: "Watch",
              },
              {
                value: "6",
                label: "Laptop",
              },
            ]}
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
                  <p className="text-base text-gray-500">Convension Rate</p>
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
