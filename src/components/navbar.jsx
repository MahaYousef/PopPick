import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "./navbar.css";

const navbar=({page,onChatButton,onBackButton})=>{

const showChatIcon=()=>{
    return(
    <button class="panda-chat" onClick={onChatButton}>
        Ask Poppy 
        <span class="panda-icon">
<DotLottieReact src="/panda-wave.lottie" loop autoplay renderConfig={{ autoResize: true }}></DotLottieReact>
                </span>
        </button>);
}

return(
<>
{page === "Home" ?
    ( 
    <nav class="navbar">
        <h2 class="navbar-header">{page}</h2>
        {showChatIcon()}
    </nav>
    )
: ( 
    <nav class="navbar">
        <div class="nav-title">
        <button class="go-back-button" onClick={onBackButton}>
             <svg class="go-back-icon" width="30" height="30" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="3"
       strokeLinecap="round" strokeLinejoin="round">
    		<path d="M11 5l-8 7 8 7v-4h9V9h-9z" fill="currentColor" />
  </svg>
        </button>
        <h2 class="navbar-header">{page}</h2></div>
        {page!=="Poppy" && showChatIcon()}
    </nav>
    )
 
}
   </>
)
}

export default navbar;

