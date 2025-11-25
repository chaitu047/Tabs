import "./styles.css";
import Tabs from "./Tabs";
export default function App() {
  const tabsData = [
    {
      label: "Profile",
      content: <div>Profile Info Content</div>,
    },
    {
      label: "Dashboard",
      content: <div>Dashboard Content</div>,
    },
    {
      label: "Settings",
      content: <div>Settings Content</div>,
    },
    {
      label: "Invoice",
      content: <div>Invoice Content</div>,
    },
  ];
  return (
    <div className="App">
      <Tabs tabsData={tabsData} />
    </div>
  );
}
