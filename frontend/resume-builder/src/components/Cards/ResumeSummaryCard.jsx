import React, { useEffect, useState } from 'react';
import { getLightColorFromImage } from '../../utils/helper';

const ResumeSummaryCard = ({ imgUrl, title, lastUpdated, onSelect }) => {
  const [bgColor, setBgColor] = useState("#ffffff");

  useEffect(() => {
    if (imgUrl) {
      getLightColorFromImage(imgUrl)
        .then((color) => {
          setBgColor(color);
        })
        .catch(() => {
          setBgColor("#ffffff");
        });
    }
  }, [imgUrl]);

  return (
    <div
      className="h-[300px] flex flex-col items-center justify-between bg-white rounded-lg border border-gray-200 hover:border-purple-300 overflow-hidden cursor-pointer"
      style={{ backgroundColor: bgColor }}
      onClick={onSelect}
    >
      <div className="p-4 w-full h-[200px] flex items-center justify-center bg-white">
        <img
          src={imgUrl || "/placeholder.png"}
          alt={title || "Resume thumbnail"}
          className="w-full h-full object-cover rounded"
        />
      </div>

      <div className="w-full bg-white px-4 py-3">
        <h5 className="text-sm font-medium truncate">{title || "Untitled Resume"}</h5>
        <p className="text-xs font-medium text-gray-500 mt-0.5">
          Last Updated: {lastUpdated || "Not updated yet"}
        </p>
      </div>
    </div>
  );
};

export default ResumeSummaryCard;
