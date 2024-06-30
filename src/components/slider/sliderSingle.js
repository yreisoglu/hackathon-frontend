"use client";

import React, { useState } from "react";
import { Slider } from "antd";

const SliderSingle = ({ value }) => {
  const marks = {
    0: 1 + "$",
    20000: 20000 + "$",
  };

  const onChange = (checked) => {};
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <Slider
        marks={marks}
        defaultValue={value}
        disabled={disabled}
        max={20000}
      />
    </>
  );
};
export default SliderSingle;
