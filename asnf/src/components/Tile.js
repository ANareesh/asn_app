import React from "react";
import { Link } from "react-router-dom";

const Tile = ({ label, subLabel, to, onClick, danger, image, children }) => {
  const content = (
    <div className="flex flex-col items-center gap-3">
      <div className="w-24 h-24 rounded-full bg-indigo-900 flex items-center justify-center shadow">
        {image ? (
          <img src={image} alt={label} className="w-12 h-12 object-contain" />
        ) : (
          <span className="text-white text-3xl">{children || "?"}</span>
        )}
      </div>
      <div className="text-center">
        <div className={`text-lg font-semibold ${danger ? "text-red-600" : "text-gray-900"}`}>
          {label}
        </div>
        {subLabel && <div className={`text-sm ${danger ? "text-red-600" : "text-gray-600"}`}>{subLabel}</div>}
      </div>
    </div>
  );

  if (to) return <Link to={to} className="p-2 hover:opacity-90 transition">{content}</Link>;
  return <button onClick={onClick} className="p-2 hover:opacity-90 transition">{content}</button>;
};

export default Tile;
