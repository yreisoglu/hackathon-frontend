import React, { useEffect, useState } from "react";
import { Space, Table, Tag } from "antd";
import { getAds } from "@/apis/apis";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { render } from "react-dom";
const months = {
  1: "Jan",
  2: "Feb",
  3: "Mar",
  4: "Apr",
  5: "May",
  6: "Jun",
  7: "Jul",
  8: "Aug",
  9: "Sep",
  10: "Oct",
  11: "Nov",
  12: "Dec",
};

const columns = [
  {
    title: "TAGS",
    key: "tags",
    dataIndex: "tags",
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
    title: "CTR",
    key: "ctr",
    dataIndex: "ctr",
    render: (text) => <span>{text}%</span>,
  },
  {
    title: "CONVERSION RATE",
    key: "conversionRate",
    dataIndex: "conversionRate",
    render: (text) => <span>{text}%</span>,
  },
  {
    title: "ENGAGEMENT RATE",
    key: "engagementRate",
    dataIndex: "engagementRate",
    render: (text) => <span>{text}%</span>,
  },
  {
    title: "IMPRESSIONS",
    key: "impressions",
    dataIndex: "impressions",
    render: (text) => <span>{text}</span>,
  },
  {
    title: "BUDGET",
    dataIndex: "budget",
    key: "budget",
    render: (text) => <span>{text}$</span>,
  },
  {
    title: "DATE",
    dataIndex: "schedule",
    key: "schedule",
    render: (schedule) => {
      return (
        <span>
          {schedule.months.map((month, index) => {
            if (index === 0) {
              return <span>{months[month]}-</span>;
            } else if (index === schedule.months.length - 1) {
              return <span>{months[month]}</span>;
            }
          })}
          <span> / </span>
          <span>{schedule.year}</span>
        </span>
      );
    },
  },
  {
    title: "PLATFORMS",
    dataIndex: "platforms",
    key: "platforms",
    render: (platforms) => {
      platforms = platforms.sort((a, b) => a.localeCompare(b));
      return (
        <Space>
          {platforms.map((platform) => {
            switch (platform) {
              case "Facebook":
                return <Facebook className="text-blue-600" />;
              case "Instagram":
                return <Instagram className="text-pink-400" />;
              case "Twitter":
                return <Twitter className="text-blue-400" />;
              default:
                return null;
            }
          })}
        </Space>
      );
    },
  },
];

const TableAntD = () => {
  const [ads, setAds] = useState([]);
  useEffect(() => {
    const fetchAds = async () => {
      const ads = await getAds();
      setAds(ads);
    };
    fetchAds();
  }, []);
  return <Table columns={columns} dataSource={ads} />;
};
export default TableAntD;
