import React, { useState } from "react";

const App = () => {
  const [active, setActive] = useState("left"); // default active left

  return (
    
    <div className={` min-h-screen transition-all duration-500 ${active === 'right'? "bg-gray-900 text-white" : "bg-white text-black"}`}>
      <div className="text-right mr-20 pt-5 ">
        
        {/* Left Button */}
        <button
          onClick={() => setActive("left")}
          className={`border-2 border-gray-300 rounded-l-2xl border-r-0 px-7 py-2 ${active === "left" ? "bg-amber-300 text-white font-bold" : " transform"}`}
          
        >
          Left Button
        </button>

        {/* Right Button */}
        <button
          onClick={() => setActive("right")}
          className={`border-2 border-gray-300 rounded-r-2xl border-l-0 px-7 py-2 ${active === "right" ? "bg-amber-300 text-white font-bold" : "transform"}`}
          
        >
          Right Button
        </button>

      </div>
    </div>
  );
};

export default App;