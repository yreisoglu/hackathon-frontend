"use client";

import React, { useState, useEffect } from "react";
import { Slider } from "antd";

const SliderAntd = ({ value, onChangeCallback }) => {
  const [sliderValue, setSliderValue] = useState(value);

  useEffect(() => {
    setSliderValue(value);
  }, [value]);

  const marks = {
    0: 0,
    100: 100,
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
        range
        value={sliderValue}
        disabled={disabled}
        onChange={onChange}
      />
    </>
  );
};

export default SliderAntd;
