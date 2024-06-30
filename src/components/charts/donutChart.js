import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const ApexChart = ({ isRed, value, totalValue, nonPercentage }) => {
  const [series, setSeries] = useState(
    totalValue ? [value, totalValue - value] : [value, 100 - value]
  );

  useEffect(() => {
    setSeries(totalValue ? [value, totalValue - value] : [value, 100 - value]);
  }, [value, totalValue]);

  const options = {
    chart: {
      type: "donut",
    },
    colors: isRed ? ["#FF6F61", "#D3D3D3"] : ["#40E0D0", "#D3D3D3"],
    labels: ["Tag Data", "Other Adds"],

    plotOptions: {
      pie: {
        dataLabels: {
          offset: -10,
          minAngleToShowLabel: 10,
        },
      },
    },
    dataLabels: {
      enabled: true,
      formatter: function (val, opts) {
        return nonPercentage
          ? opts.w.config.series[opts.seriesIndex]
          : opts.w.config.series[opts.seriesIndex] + "%";
      },
      textAnchor: "middle",
      distributed: false,
      offsetX: 0,
      offsetY: 0,
      style: {
        fontSize: "14px",
        fontFamily: "Helvetica, Arial, sans-serif",
        fontWeight: "bold",
        colors: undefined,
      },
      background: {
        enabled: true,
        foreColor: "#fff",
        padding: 4,
        borderRadius: 2,
        borderWidth: 1,
        borderColor: "#fff",
        opacity: 0.9,
        dropShadow: {
          enabled: false,
          top: 1,
          left: 1,
          blur: 1,
          color: "#000",
          opacity: 0.45,
        },
      },
      dropShadow: {
        enabled: false,
        top: 1,
        left: 1,
        blur: 1,
        color: "#000",
        opacity: 0.45,
      },
    },
    legend: {
      position: "bottom",
    },
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: "bottom",
          },
        },
      },
    ],
  };

  return (
    <div>
      <div id="chart">
        {typeof window !== "undefined" && (
          <ReactApexChart
            height={300}
            width={250}
            options={options}
            series={series}
            type="donut"
          />
        )}
      </div>
      <div id="html-dist"></div>
    </div>
  );
};

export default ApexChart;
