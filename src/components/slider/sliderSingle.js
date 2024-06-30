"use client";

import React, { useState, useEffect } from "react";
import { Slider } from "antd";

const SliderSingle = ({ value, onChangeCallback }) => {
  const [sliderValue, setSliderValue] = useState(value);

  useEffect(() => {
    setSliderValue(value);
  }, [value]);

  const marks = {
    0: "1$",
    20000: "20000$",
  };

  const onChange = (newValue) => {
    setSliderValue(newValue);
    onChangeCallback(newValue);
  };

  const [disabled, setDisabled] = useState(false);

  return (
    <>
      <Slider
        marks={marks}
        value={sliderValue}
        disabled={disabled}
        max={20000}
        onChange={onChange}
      />
    </>
  );
};

export default SliderSingle;
