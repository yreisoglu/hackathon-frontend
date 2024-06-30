"use client";

import React, { useState } from "react";
import { Slider } from "antd";

const SliderAntd = ({ value }) => {
  const marks = {
    0: 0,
    100: 100,
  };

  const onChange = (checked) => {};
  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <Slider
        marks={marks}
        range
        defaultValue={value}
        disabled={disabled}
        onChange={onChange}
      />
    </>
  );
};
export default SliderAntd;
