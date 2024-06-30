"use client";

import { Input } from "antd";
const { TextArea } = Input;
import { PencilLine, Check, RefreshCcw } from "lucide-react";
import { useState } from "react";

const FacebookTemp = () => {
  const [value, setValue] = useState(
    "Google Ads ile internette müşterilere ulaşın. 5500 TL reklam kredisi ile hemen başlayın."
  );
  const [value2, setValue2] = useState("5500 TL harcayaın, 5500 TL kazanın");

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
              <RefreshCcw className="w-4 cursor-pointer text-pink-500" />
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
            <RefreshCcw className="w-5 cursor-pointer" />
          </div>
          <img
            className="w-[400px] h-[400px] object-cover"
            src="https://www.wordstream.com/wp-content/uploads/2021/07/persuasive-ads-coca-cola-1.jpg"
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
                <RefreshCcw className="w-4 cursor-pointer text-pink-500" />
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

const InstaTemp = () => {
  const [value2, setValue2] = useState("5500 TL harcayaın, 5500 TL kazanın");

  const [edit, setEdit] = useState(false);
  const [edit2, setEdit2] = useState(false);

  return (
    <div>
      <div className="w-[400px] bg-cover bg-center border-2">
        <div className="w-full h-full overflow-hidden relative">
          <div className="absolute top-2 right-2 text-pink-500">
            <RefreshCcw className="w-5 cursor-pointer" />
          </div>
          <img
            className="w-[400px] h-[400px] object-cover"
            src="https://www.wordstream.com/wp-content/uploads/2021/07/persuasive-ads-coca-cola-1.jpg"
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
                <RefreshCcw className="w-4 cursor-pointer text-pink-500" />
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

const TwitterTemp = () => {
  const [value, setValue] = useState(
    "Google Ads ile internette müşterilere ulaşın. 5500 TL reklam kredisi ile hemen başlayın."
  );
  const [value2, setValue2] = useState("5500 TL harcayaın, 5500 TL kazanın");

  const [edit, setEdit] = useState(false);
  const [edit2, setEdit2] = useState(false);

  return (
    <div>
      <div className="w-[400px] bg-cover bg-center border-2 bg-black">
        {!edit ? (
          <div className="w-full flex justify-between space-x-3  p-2">
            <p className="text-base font-semibold font-light text-white mb-2">
              {value}
            </p>
            <div className="flex flex-col items-center space-y-1">
              <PencilLine
                onClick={() => setEdit(true)}
                className="cursor-pointer w-5 text-blue-600"
              />{" "}
              <RefreshCcw className="w-4 cursor-pointer text-pink-500" />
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
            <RefreshCcw className="w-5 cursor-pointer" />
          </div>
          <img
            className="w-[380px] h-[380px] object-cover mb-[100px] rounded-lg"
            src="https://www.wordstream.com/wp-content/uploads/2021/07/persuasive-ads-coca-cola-1.jpg"
            alt="Google Ads"
          />
        </div>
      </div>
    </div>
  );
};

export { FacebookTemp, InstaTemp, TwitterTemp };
