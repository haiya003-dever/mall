import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Chatbot() {
  const [julmun, setJulmun] = useState(""); //사용자가 질문저장
  const [msg, setMsg] = useState(["무엇을 도와드릴까요?"]); //대화내용 저장
  const [faq, setFaq] = useState([]); //firebase에서 가지고 온 질문, 답변 저장

  const getFaqs = async () => {
    const result = await getDocs(collection(db, "faqs"));
    console.log(result);

    const data = result.docs.map((doc) => {
      return doc.data();
    });
    setFaq(data);
  };

  useEffect(() => {
    getFaqs();
  }, []);

  const send = () => {
    // console.log("질문전송");

    //질문에 맞는 답변찾기
    const found = faq.find((item) => {
      return julmun.includes(item.question);
    });
    // console.log(found);

    //답변
    const answer = found
      ? found.answer
      : "죄송합니다. 문의하신 내용에 대한 답변을 찾지 못했습니다. 더 자세한 상담을 원하시면 고객센터로 문의해 주세요.";

    const newMsg = [...msg];
    newMsg.push(julmun);
    newMsg.push(answer);

    setMsg(newMsg);

    setJulmun("");
  };

  return (
    <>
      <div className="popup">
        <div className="popupTxt">
          <p>NUANCE</p>
          <p>안녕하세요. 찾아주셔서 감사합니다</p>
        </div>

        <div className="chat-box">
          {msg.map((item, index) => {
            return (
              <div
                key={index}
                className={
                  index === 0
                    ? "bot-msg"
                    : index % 2 === 1
                      ? "user-msg"
                      : "bot-msg"
                }
              >
                {item}
              </div>
            );
          })}
        </div>
        <div className="qna">
          <input
            value={julmun}
            onChange={(e) => setJulmun(e.target.value)}
            onKeyDown={(e) => {
              if (e.key == "Enter") {
                send();
              }
            }}
            placeholder="질문을 입력하세요"
          />
          <button onClick={send}>전송</button>
        </div>
      </div>
    </>
  );
}
export default Chatbot;
