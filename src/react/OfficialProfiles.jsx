import {useRef,useState} from 'react';

export const artists=['GROUP_01','GROUP_02','DOHA','WOOHYUN','JIWOO','IHWAN','TAEHOON'];
const labels=['GROUP PORTRAIT','FULL BODY',...artists.slice(2)];
export function portrait(name,thumb=false){
  const group=name.startsWith('GROUP');
  const file='assets/images/profile/2032/NIGHT_2032_PROFILE_'+name;
  const alt=group?'NIGHT 2032 Official '+(name==='GROUP_02'?'Full Body ':'')+'Group Profile':'NIGHT '+name+' 2032 Official Profile';
  const [width,height]=group?(name==='GROUP_02'?[3200,2133]:[1672,941]):[1122,1402];
  return {src:file+(thumb?'-sm':'')+'.webp',alt,width,height,...(thumb?{srcSet:file+'-sm.webp 640w, '+file+'.webp '+width+'w',sizes:group?'(max-width:720px) 94vw, 520px':'(max-width:720px) 45vw, 285px'}:{})};
}
export function ArtistPhotos(){
  const [current,select]=useState(0);
  const dialog=useRef(null),start=useRef(null);
  const move=step=>select(i=>(i+step+artists.length)%artists.length);
  return <section className="container artist32" id="artist-profile-2032">
    <details><summary><small>OFFICIAL PHOTO　/　ARTIST PROFILE</small><strong>NIGHT 2032 OFFICIAL ARTIST PROFILE</strong></summary>
      <div className="artist32-grid">{artists.map((name,i)=><button type="button" key={name} onClick={()=>{select(i);dialog.current.showModal();}}>
        <img {...portrait(name,true)} loading="lazy"/><span>0{i+1}　{labels[i]} ↗</span>
      </button>)}</div>
    </details>
    <dialog ref={dialog} aria-label="2032 공식 프로필 확대 보기" onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);}}>
      <button type="button" className="artist32-close" onClick={()=>dialog.current.close()} aria-label="닫기">×</button>
      <img {...portrait(artists[current])} loading="lazy" onTouchStart={e=>{start.current=e.touches[0].clientX}} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-start.current;if(Math.abs(dx)>55)move(dx<0?1:-1)}}/>
      <div><button type="button" aria-label="이전 사진" onClick={()=>move(-1)}>←</button><span aria-live="polite">{labels[current]} · {current+1} / 7</span><button type="button" aria-label="다음 사진" onClick={()=>move(1)}>→</button></div>
    </dialog>
  </section>;
}
