import { useState } from "react";
import Navbar from "./Component/Navbar";
import NewsBoard from "./Component/NewsBoard";

const App = () => {
  const [category, setCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState(""); // new search state

  return (
    <div
      style={{
        backgroundColor: "#2b2b2b",
        minHeight: "100vh",
        color: "#fff",
        transition: "background-color 0.5s",
      }}
    >
      <Navbar setCategory={setCategory} setSearchQuery={setSearchQuery} />
      <NewsBoard category={category} searchQuery={searchQuery} />
    </div>
  );
};

export default App;
