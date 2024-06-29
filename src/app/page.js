"use client";
import { Button, Modal, Steps, Select, Input } from "antd";

import TableAntD from "../components/table/table";
import { useState } from "react";
const { TextArea } = Input;

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const steps = [
    {
      title: "First",
      content: (
        <div className="mt-5">
          <Select
            showSearch
            style={{
              width: 200,
            }}
            placeholder="Search for Categories"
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
          />
        </div>
      ),
    },
    {
      title: "Second",
      content: (
        <div className="mt-5">
          <TextArea
            placeholder="Enter description for your product"
            autoSize={{
              minRows: 6,
              maxRows: 8,
            }}
          />
        </div>
      ),
    },
    {
      title: "Last",
      content: "Last-content",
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
