/* Radio.exe with a YouTube playlist, via YouTube's official IFrame Player API.
   - Nothing from YouTube loads until the visitor presses play.
   - Uses youtube-nocookie.com (privacy-enhanced mode).
   - The video stays visible (>=200x200) whenever it plays, as YouTube's terms require:
     pressing play on the folded bar opens the player first, and folding while music
     plays shrinks it to just the video (.mini) instead of stopping it.
   - js/nav.js swaps pages around this player, so the music carries on between pages. */
(function(){
var PLAYLIST_ID='PLQHG7EqynEnM'; /* the YouTube playlist id, from ...?list=PLxxxx */
var dock=document.querySelector('.player');if(!dock)return;
var $=function(s){return dock.querySelector(s);};
var yt=null,ready=false,wantPlay=false,vol=60,fails=0,broken=false;
function playing(){return !!(yt&&ready&&yt.getPlayerState()===1);}
function setOpen(o){dock.classList.toggle('min',!o);dock.classList.toggle('mini',!o&&playing());var m=$('.p-min');m.setAttribute('aria-expanded',String(o));m.setAttribute('aria-label',o?'Fold player':'Open player');m.textContent=o?'–':'+';}
function ui(playing){$('.p-play').setAttribute('aria-pressed',String(playing));$('.p-play').setAttribute('aria-label',playing?'Pause':'Play');dock.classList.toggle('on',playing);}
function title(){if(!yt||!ready||broken)return;var d=yt.getVideoData()||{},i=yt.getPlaylistIndex(),l=(yt.getPlaylist()||[]).length;
 $('.p-title').textContent=d.title||'Loading…';$('.p-bar-song').textContent=d.title||'YouTube playlist';$('.p-num').textContent=l?('Track '+(i+1)+'/'+l):'Track –';}
function load(){if(yt)return;
 if(!PLAYLIST_ID){$('.p-title').textContent='Playlist not set yet';return;}
 window.onYouTubeIframeAPIReady=function(){
  yt=new YT.Player('ytFrame',{host:'https://www.youtube-nocookie.com',width:'100%',height:'100%',
   playerVars:{listType:'playlist',list:PLAYLIST_ID,playsinline:1,rel:0,modestbranding:1},
   events:{onReady:function(){ready=true;dock.classList.add('loaded');yt.setVolume(vol);if(wantPlay)yt.playVideo();title();},
    onStateChange:function(e){if(e.data===1)fails=0;ui(e.data===1);title();},
    onError:function(){if(!ready)return;var l=(yt.getPlaylist()||[]).length;fails++;
     if(!l||fails>=l||fails>=5){broken=true;ui(false);$('.p-title').textContent='Couldn\u2019t load the playlist';$('.p-bar-song').textContent='Playlist unavailable';return;}
     yt.nextVideo();}}});};
 var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);}
function play(){setOpen(true);wantPlay=true;if(!yt)load();else if(ready)yt.playVideo();}
$('.p-play').addEventListener('click',function(){if(playing()){yt.pauseVideo();}else play();});
$('.p-play2').addEventListener('click',play);
$('.p-prev').addEventListener('click',function(){if(yt&&ready)yt.previousVideo();});
$('.p-next').addEventListener('click',function(){if(yt&&ready)yt.nextVideo();});
$('.p-min').addEventListener('click',function(){setOpen(dock.classList.contains('min'));});
[].slice.call(dock.querySelectorAll('.p-vol button')).forEach(function(b,_,all){b.addEventListener('click',function(){
 vol=+b.dataset.v;all.forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});if(yt&&ready)yt.setVolume(vol);});});
dock.hidden=false;
})();
