import React from "react";
import { Space, Table, Tag } from "antd";
const columns = [
  {
    title: "PLATFORM",
    dataIndex: "platform",
    key: "platform",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "ACCOUNT NAME",
    dataIndex: "account_name",
    key: "account_name",
  },
  {
    title: "ACCOUNT ID",
    dataIndex: "account_id",
    key: "account_id",
  },
  {
    title: "ACCOUNT STATUS",
    key: "account_status",
    dataIndex: "account_status",
    render: (_, { tags }) => (
      <>
        {tags.map((tag) => {
          let color = tag.length > 5 ? "geekblue" : "green";
          if (tag === "loser") {
            color = "volcano";
          }
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          );
        })}
      </>
    ),
  },
  {
    title: "BALANCE",
    dataIndex: "balance",
    key: "balance",
  },
  {
    title: "TIMEZONE",
    dataIndex: "timezone",
    key: "timezone",
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space size="middle">
        <a>+Add Balance</a>
      </Space>
    ),
  },
];
const data = [
  {
    platform: "1",
    account_name: "John Brown",
    account_id: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
    account_status: "Approved",
    balance: "$89.99",
    timezone: "Europe/Istanbul",
  },
  {
    platform: "1",
    account_name: "John Brown",
    account_id: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
    account_status: "Approved",
    balance: "$89.99",
    timezone: "Europe/Istanbul",
  },
  {
    platform: "1",
    account_name: "John Brown",
    account_id: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
    account_status: "Approved",
    balance: "$89.99",
    timezone: "Europe/Istanbul",
  },
  {
    platform: "1",
    account_name: "John Brown",
    account_id: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
    account_status: "Approved",
    balance: "$89.99",
    timezone: "Europe/Istanbul",
  },
  {
    platform: "1",
    account_name: "John Brown",
    account_id: 32,
    address: "New York No. 1 Lake Park",
    tags: ["nice", "developer"],
    account_status: "Approved",
    balance: "$89.99",
    timezone: "Europe/Istanbul",
  },
];
const TableAntD = () => <Table columns={columns} dataSource={data} />;
export default TableAntD;
