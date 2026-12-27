import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import "./welcome.css";

const welcome=({onStartButton})=>{
    return(
<>
<div class="lottie-container">
    <DotLottieReact src="/popcorn.lottie" loop autoplay></DotLottieReact>
</div>

<div class="welcome">
        <h1 class="header">PopPick</h1>
        <h3 class="header3">Movie Night Picker</h3>
    <p class="description"> Not sure what to watch? Describe the movie you're in the mood for, and
  PopPick will find it for you. Less scrolling, more popcorn.</p>
  <button class="startButton" onClick={onStartButton}> Find my movie
    <span class="panda">
    <DotLottieReact src="/panda.lottie" loop autoplay renderConfig={{ autoResize: true }}></DotLottieReact>
    </span>
  </button>
</div>
  

</>
    )
  
}
export default welcome;