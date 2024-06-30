import React from "react";

const AdData = ({
  expectedCtr,
  expectedConversionRate,
  expectedEngagementRate,
}) => {
  return (
    <div className="p-4 mt-2 bg-white rounded shadow-lg text-sm">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-blue-800 font-semibold">Expected CTR:</h3>
          <p>{expectedCtr}%</p>
        </div>
        <div>
          <h3 className="text-blue-800 font-semibold">
            Expected Conversion Rate:
          </h3>
          <p>{expectedConversionRate}%</p>
        </div>
        <div>
          <h3 className="text-blue-800 font-semibold">
            Expected Engagement Rate:
          </h3>
          <p>{expectedEngagementRate}%</p>
        </div>
      </div>
    </div>
  );
};

export default AdData;
