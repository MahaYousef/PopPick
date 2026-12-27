import { useState } from 'react';
import Welcome from  "./components/welcome";
import Main from "./components/MainPage";
import Chat from "./components/chat";

import './App.css';

function App() {
 
  const [page,setPage] = useState("welcome");
  

  const handelOpenMain=()=>{
    setPage("main");
  }

  const handleOpenChat=()=>{
    setPage("chat");
  }
  return (
    <>
    {page==="welcome" && <Welcome onStartButton={handelOpenMain}/>}
    {page==="main" && <Main onChatButton={handleOpenChat} />}
    {page==="chat" && <Chat onBackButton={handelOpenMain}/>}
    </>
  )
}

export default App
