import { useEffect, useState } from "react";

export default function Tabs({ tabsData }) {
  const [content, setContent] = useState(tabsData[0].content);
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabIndex = (index) => {
    setTabIndex(index);
  };
  useEffect(() => {
    setContent(tabsData[tabIndex].content);
  }, [tabIndex]);
  return (
    <div className="container">
      <div className="tabs">
        {tabsData.map((tabData, index) => {
          return (
            <div
              onClick={() => handleTabIndex(index)}
              className={`tab ${index === tabIndex ? "active" : ""}`}
            >
              {tabData.label}
            </div>
          );
        })}
      </div>
      <div className="content">{content}</div>
    </div>
  );
}
