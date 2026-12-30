import "./App.css";
import { useState } from "react";
import Chatbot from "./com/Chatbot";
function App() {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button
        onClick={() => {
          setVisible(!visible);
        }}
        className="btn"
      >
        챗봇
      </button>
      {visible == true ? <Chatbot /> : null}
    </>
  );
}

export default App;
