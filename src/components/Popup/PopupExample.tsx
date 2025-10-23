import React, { useState } from "react";
import { Popup } from "./Popup";
import { PopupList } from "./PopupList";
import { Button } from "../ui/button";

export const PopupExample = (): JSX.Element => {
  const [showListPopup, setShowListPopup] = useState(false);
  const [showImagePopup, setShowImagePopup] = useState(false);

  return (
    <div className="p-8 flex gap-4">
      <Button onClick={() => setShowListPopup(true)}>
        顯示列表 Popup
      </Button>
      <Button onClick={() => setShowImagePopup(true)}>
        顯示圖片 Popup
      </Button>

      {/* List Popup Example */}
      {showListPopup && (
        <Popup
          mode="list"
          title="志工社群"
          timestamp="10/22 22:30"
          onClose={() => setShowListPopup(false)}
        >
          <PopupList
            variant="yellow"
            title="加入行政院 LINE 社群"
            subtitle="車頭有「免費接駁紅布條」"
          />
          <PopupList
            variant="white"
            title="加入行政院 LINE 社群"
            subtitle="車頭有「免費接駁紅布條」"
          />
          <PopupList
            variant="green"
            title="加入行政院 LINE 社群"
            subtitle="車頭有「免費接駁紅布條」"
          />
          <PopupList
            variant="red"
            title="加入行政院 LINE 社群"
            subtitle="車頭有「免費接駁紅布條」"
          />
          <PopupList
            variant="route"
            title="太巴塱-莉莉阿嬤義廚"
            subtitle="10/20-10/27 僅提供午餐"
            phone="0987798032"
            address="東富村富田街37巷5號"
          />
        </Popup>
      )}

      {/* Image Popup Example */}
      {showImagePopup && (
        <Popup
          mode="image"
          onClose={() => setShowImagePopup(false)}
          showNavigation={true}
          onPrevious={() => console.log("Previous")}
          onNext={() => console.log("Next")}
        >
          <img
            src="https://c.animaapp.com/mh2zjk0kOdfrND/img/pic-35.png"
            alt="Popup content"
            className="w-full h-auto rounded-2xl"
          />
        </Popup>
      )}
    </div>
  );
};
