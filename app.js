(() => {
 const scene=document.querySelector("#scene"),cordHit=document.querySelector("#cordHit"),cord=document.querySelector("#cord"),pull=document.querySelector("#pull"),status=document.querySelector("#status"),reset=document.querySelector("#reset");
 let dragging=false,startY=0,baseHeight=60,cycle=0,blowTimer=null,resetTimer=null;
 const show=(message)=>{status.textContent=message;status.classList.add("show")};
 const hide=()=>status.classList.remove("show");
 function setCord(distance){const h=Math.max(30,Math.min(112,baseHeight+distance));cord.style.height=h+"px";pull.style.top=(h-3)+"px"}
 function resetScene(){
  clearTimeout(blowTimer);clearTimeout(resetTimer);scene.classList.remove("is-on","blown");hide();cord.style.height="60px";pull.style.top="57px";cordHit.style.cursor="grab";cycle=0;
 }
 function pullSwitch(){
  if(scene.classList.contains("is-on"))return;
  clearTimeout(blowTimer);clearTimeout(resetTimer);cycle++;
  scene.classList.remove("blown");scene.classList.add("is-on");hide();
  cordHit.style.cursor="default";
  blowTimer=setTimeout(()=>{
   scene.classList.remove("is-on");scene.classList.add("blown");show("💥 it always blows out");
   cordHit.style.cursor="grab";
   resetTimer=setTimeout(()=>{if(scene.classList.contains("blown")){cord.style.height="60px";pull.style.top="57px"}},450);
  },1800);
 }
 cordHit.addEventListener("pointerdown",e=>{
  if(scene.classList.contains("is-on"))return;
  dragging=true;startY=e.clientY;baseHeight=parseFloat(cord.style.height)||60;cordHit.setPointerCapture(e.pointerId);cordHit.style.cursor="grabbing";e.preventDefault();
 });
 cordHit.addEventListener("pointermove",e=>{
  if(!dragging)return;const delta=e.clientY-startY;setCord(delta);
 });
 function release(){
  if(!dragging)return;dragging=false;const height=parseFloat(cord.style.height)||60;
  if(height>78){pullSwitch()}else{cord.style.height="60px";pull.style.top="57px";cordHit.style.cursor="grab"}
 }
 cordHit.addEventListener("pointerup",release);cordHit.addEventListener("pointercancel",release);
 cordHit.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pullSwitch()}});
 reset.addEventListener("click",resetScene);
 scene.addEventListener("click",e=>{if(e.target===scene&&scene.classList.contains("blown"))resetScene()});
})();