function tick(){
  var d=new Date(),t=document.getElementById("time");
  if(t){t.innerHTML=("0"+d.getHours()).slice(-2)+":"+("0"+d.getMinutes()).slice(-2)+":"+("0"+d.getSeconds()).slice(-2);}
}
window.onload=function(){tick();setInterval(tick,1000);};
// ===== paste at the bottom of script.js =====
// Click a trailer thumbnail: swap it for the real YouTube player
function playTrailer(link){
  var id=link.href.split("v=")[1];
  if(!id){return true;}
  var f=document.createElement("iframe");
  f.className="yt";
  f.src="https://www.youtube.com/embed/"+id+"?autoplay=1";
  f.setAttribute("frameborder","0");
  f.setAttribute("allowfullscreen","allowfullscreen");
  f.setAttribute("allow","autoplay; encrypted-media; fullscreen");
  link.parentNode.replaceChild(f,link);
  return false;
}
// ===== background music that continues across pages =====
(function(){
  var audio, btn;
  function get(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
  function set(k,v){try{sessionStorage.setItem(k,v);}catch(e){}}
  function wanted(){return get("bgm_on")!=="0";}
  function label(){btn.innerHTML=audio.paused?"&#9835; MUSIC: OFF":"&#9835; MUSIC: ON";}
  function tryPlay(){
    var p=audio.play();
    if(p&&p.catch){p.catch(function(){
      var once=function(){
        document.removeEventListener("click",once);
        if(wanted()){audio.play();}
      };
      document.addEventListener("click",once);
    });}
  }
  function init(){
    audio=document.createElement("audio");
    audio.src="audio/coloryournight.mp3";
    audio.loop=true;
    audio.volume=0.4;
    document.body.appendChild(audio);

    btn=document.createElement("a");
    btn.id="musicbtn";
    btn.href="#";
    document.body.appendChild(btn);

    audio.addEventListener("loadedmetadata",function(){
      var t=parseFloat(get("bgm_time"));
      if(t>0&&t<audio.duration){audio.currentTime=t;}
    });
    audio.addEventListener("play",label);
    audio.addEventListener("pause",label);
    label();

    btn.onclick=function(){
      if(audio.paused){set("bgm_on","1");audio.play();}
      else{set("bgm_on","0");audio.pause();}
      return false;
    };

    setInterval(function(){set("bgm_time",audio.currentTime);},500);
    window.addEventListener("pagehide",function(){set("bgm_time",audio.currentTime);});

    // pause the music while a video on the page is playing
    var v=document.getElementsByTagName("video");
    for(var i=0;i<v.length;i++){
      v[i].addEventListener("play",function(){audio.pause();});
    }

    if(wanted()){tryPlay();}
  }
  window.addEventListener("load",init);
})();