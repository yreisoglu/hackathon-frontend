"use client";

import { Input } from "antd";
const { TextArea } = Input;
import { PencilLine, Check, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { regeneratePart } from "@/apis/apis";

const FacebookTemp = ({ data, prevDataObj }) => {
  const [value, setValue] = useState(data?.post);
  const [value2, setValue2] = useState(data?.title);
  const [aiImg, setAiImg] = useState(data?.image);

  useEffect(() => {
    setValue(data?.post);
    setValue2(data?.title);
    setAiImg(data?.image);
  }, [data]);

  const [edit, setEdit] = useState(false);
  const [edit2, setEdit2] = useState(false);

  return (
    <div>
      <div className="w-[400px] bg-cover bg-center border-2">
        {!edit ? (
          <div className="w-full flex justify-between space-x-3  p-2">
            <p className="text-base font-light text-gray-900 mb-2">{value}</p>
            <div className="flex flex-col items-center space-y-1">
              <PencilLine
                onClick={() => setEdit(true)}
                className="cursor-pointer w-5 text-blue-600"
              />{" "}
              <RefreshCcw
                onClick={async () => {
                  const result = await regeneratePart(
                    prevDataObj,
                    "post",
                    "Facebook",
                    prevDataObj?.selectedTag
                  );
                  setValue(result?.value); // Async veriyi state'e atama
                }}
                className="w-4 cursor-pointer text-pink-500"
              />
            </div>
          </div>
        ) : (
          <div className="w-full flex justify-between space-x-3 mt-1 pb-1">
            <TextArea
              placeholder="Enter your headder text"
              autoSize={{
                minRows: 2,
                maxRows: 6,
              }}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "rgb(17 24 39)",
              }}
            />
            <Check
              onClick={() => setEdit(false)}
              className="cursor-pointer w-10 text-blue-600"
            />{" "}
          </div>
        )}

        <div className="w-full h-full overflow-hidden relative">
          <div className="absolute top-2 right-2 text-pink-500">
            <RefreshCcw
              onClick={async () => {
                const result = await regeneratePart(
                  prevDataObj,
                  "image",
                  "Facebook",
                  prevDataObj?.selectedTag
                );
                setAiImg(result?.image);
              }}
              className="w-5 cursor-pointer"
            />
          </div>
          <img
            className="w-[400px] h-[400px] object-cover"
            src={aiImg}
            alt="Google Ads"
          />
        </div>
        <div className="bg-gray-100 w-full pb-4">
          {!edit2 ? (
            <div className="w-full flex justify-between space-x-3  px-2 pt-2">
              <p className="text-base font-semibold text-gray-900 mb-2">
                {value2}
              </p>
              <div className="flex flex-col items-center space-y-1">
                <PencilLine
                  onClick={() => setEdit2(true)}
                  className="cursor-pointer w-5 text-blue-600"
                />{" "}
                <RefreshCcw
                  onClick={async () => {
                    const result = await regeneratePart(
                      prevDataObj,
                      "title",
                      "Facebook",
                      prevDataObj?.selectedTag
                    );
                    setValue2(result?.value);
                  }}
                  className="w-4 cursor-pointer text-pink-500"
                />
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-between space-x-3 pt-2">
              <TextArea
                placeholder="Enter your ads title"
                autoSize={{
                  minRows: 1,
                  maxRows: 6,
                }}
                value={value2}
                onChange={(e) => setValue2(e.target.value)}
                style={{
                  fontSize: "16px",
                  lineHeight: 1.5,
                  color: "rgb(17 24 39)",
                }}
              />
              <Check
                onClick={() => setEdit2(false)}
                className="cursor-pointer w-5 text-blue-600"
              />{" "}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InstaTemp = ({ data, prevDataObj }) => {
  const [value2, setValue2] = useState(data?.post);
  const [aiImg, setAiImg] = useState(data?.image);

  useEffect(() => {
    setValue2(data?.post);
    setAiImg(data?.image);
  }, [data]);

  const [edit2, setEdit2] = useState(false);

  return (
    <div>
      <div className="w-[400px] bg-cover bg-center border-2">
        <div className="w-full h-full overflow-hidden relative">
          <div className="absolute top-2 right-2 text-pink-500">
            <RefreshCcw
              onClick={async () => {
                const result = await regeneratePart(
                  prevDataObj,
                  "image",
                  "Instagram",
                  prevDataObj?.selectedTag
                );
                setAiImg(result?.image);
              }}
              className="w-5 cursor-pointer"
            />
          </div>
          <img
            className="w-[400px] h-[400px] object-cover"
            src={aiImg}
            alt="Google Ads"
          />
          <img
            className="w-[400px] object-cover"
            src="/insta_footer.jpeg"
            alt="Google Ads"
          />
        </div>
        <div className="w-full pb-4">
          {!edit2 ? (
            <div className="w-full flex justify-between space-x-3  px-1 pt-0">
              <p className="text-sm  mb-2">{value2}</p>
              <div className="flex flex-col items-center space-y-1">
                <PencilLine
                  onClick={() => setEdit2(true)}
                  className="cursor-pointer w-5 text-blue-600"
                />{" "}
                <RefreshCcw
                  onClick={async () => {
                    const result = await regeneratePart(
                      prevDataObj,
                      "post",
                      "Instagram",
                      prevDataObj?.selectedTag
                    );
                    setValue2(result?.value);
                  }}
                  className="w-4 cursor-pointer text-pink-500"
                />
              </div>
            </div>
          ) : (
            <div className="w-full flex justify-between space-x-3 pt-0">
              <TextArea
                placeholder="Enter your ads title"
                autoSize={{
                  minRows: 1,
                  maxRows: 6,
                }}
                value={value2}
                onChange={(e) => setValue2(e.target.value)}
                style={{
                  fontSize: "14px",
                  lineHeight: 1,
                }}
              />
              <Check
                onClick={() => setEdit2(false)}
                className="cursor-pointer w-5 text-blue-600"
              />{" "}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TwitterTemp = ({ data, prevDataObj }) => {
  const [value, setValue] = useState(data?.post);
  const [aiImg, setAiImg] = useState(data?.image);

  useEffect(() => {
    setValue(data?.post);
    setAiImg(data?.image);
  }, [data]);

  const [edit, setEdit] = useState(false);

  return (
    <div>
      <div className="w-[400px] bg-cover bg-center border-2 bg-black">
        {!edit ? (
          <div className="w-full flex justify-between space-x-3  p-2">
            <p className="text-base   text-white mb-2">{value}</p>
            <div className="flex flex-col items-center space-y-1">
              <PencilLine
                onClick={() => setEdit(true)}
                className="cursor-pointer w-5 text-blue-600"
              />{" "}
              <RefreshCcw
                onClick={async () => {
                  const result = await regeneratePart(
                    prevDataObj,
                    "post",
                    "Twitter",
                    prevDataObj?.selectedTag
                  );
                  setValue(result?.value);
                }}
                className="w-4 cursor-pointer text-pink-500"
              />
            </div>
          </div>
        ) : (
          <div className="w-full flex justify-between space-x-3 mt-1 pb-1">
            <TextArea
              placeholder="Enter your headder text"
              autoSize={{
                minRows: 2,
                maxRows: 6,
              }}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "rgb(17 24 39)",
              }}
            />
            <Check
              onClick={() => setEdit(false)}
              className="cursor-pointer w-10 text-blue-600"
            />{" "}
          </div>
        )}

        <div className="w-full h-full overflow-hidden relative flex justify-end pr-2">
          <div className="absolute top-2 right-2 text-pink-500">
            <RefreshCcw
              onClick={async () => {
                const result = await regeneratePart(
                  prevDataObj,
                  "image",
                  "Twitter",
                  prevDataObj?.selectedTag
                );
                setAiImg(result?.image);
              }}
              className="w-5 cursor-pointer"
            />
          </div>
          <img
            className="w-[380px] h-[380px] object-cover mb-[100px] rounded-lg"
            src={aiImg}
            alt="Google Ads"
          />
        </div>
      </div>
    </div>
  );
};

export { FacebookTemp, InstaTemp, TwitterTemp };
