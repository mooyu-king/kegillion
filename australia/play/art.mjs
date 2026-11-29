export const CAST=[['kai','Kai','Cycles to lectures'],['ruby','Ruby','Sketchbook regular'],['noah','Noah','Campus club volunteer']];
const base='/art/australia/kegillion-australia-';
export function person(id='kai',pose='idle',crown=false) {
  const host=id==='tessa';
  const known=host || CAST.some(c=>c[0]===id)?id:'kai';
  const state=['idle','wave','excellent','very-nice','good','average','poor'].includes(pose)?pose:'idle';
  const asset=host ? 'tessa-'+(['excellent','very-nice'].includes(state)?'cheer':['poor','average'].includes(state)?'encourage':'wave') : known;
  return `<span class="person person-3d pose-${state} ${host?'host':''}" data-avatar="${known}" aria-hidden="true"><img class="character-art" src="${base}${asset}.webp" width="288" height="432" alt="" draggable="false">${crown?'<svg class="crown" viewBox="0 0 64 32"><path d="M8 6l14 9L32 2l10 13 14-9-5 23H13z" fill="#f5cd67" stroke="#a87c2b" stroke-width="2"/></svg>':''}</span>`;
}
export function confetti() {
  return `<div class="confetti" aria-hidden="true">${Array.from({length:20},(_,i)=>`<i style="--x:${(i*37)%100}%;--d:${(i%5)*.16}s;--c:${['#eac466','#b96545','#659280','#78a6b0'][i%4]};--r:${i*39}deg"></i>`).join('')}</div>`;
}
export function campus() {
  return `<img src="${base}campus-scene.webp" class="campus-art" width="1600" height="900" alt="Fictional Australian university courtyard with eucalyptus and sandstone buildings" fetchpriority="high" draggable="false">`;
}
