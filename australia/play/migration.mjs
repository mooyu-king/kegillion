import {VERSION,grade,restoreRun,normalize,sydneyDay} from './engine.mjs?v=australia-v2-campus';

export function migrateAustralia(raw,bank,now=Date.now()) {
  try {
    const old = JSON.parse(raw);
    if(!old || !Array.isArray(old.ids) || !Array.isArray(old.results) ||
      !['question','feedback','summary'].includes(old.phase)) return null;
    const byId = new Map(bank.map(q=>[q.id,q]));
    const phase = old.phase === 'feedback' ? 'result' : old.phase;
    const index = phase === 'question' ? old.results.length : old.results.length-1;
    const settings = {mode:old.mode,session:old.session,category:old.topic,avatar:'kai',timed:old.timed};
    // Keep the old day's date and effective deadline when switching to the shared player.
    const dayStart = ['11','10'].map(offset=>Date.parse(`${old.day}T00:00:00+${offset}:00`))
      .find(candidate=>Number.isFinite(candidate)&&sydneyDay(candidate)===old.day);
    if(!Number.isFinite(dayStart)) return null;
    const startedAt = Math.min(now,dayStart);
    const results=old.results.map((r,i)=>{
      const q=byId.get(old.ids[i]);
      if(!q||r.id!==q.id||!['accepted','skip','timeout'].includes(r.outcome)) throw Error('Invalid saved result');
      const a=q.answers.find(a=>normalize(a.text)===normalize(r.answer));
      const accepted=r.outcome==='accepted';
      if(accepted&&!a)throw Error('Missing accepted answer');
      const score=accepted?a.popularity:old.mode==='rare'?101:0;
      return {questionId:q.id,input:accepted?a.text:'',answer:accepted?a.text:null,accepted,reason:accepted?'accepted':r.outcome==='skip'?'skipped':'timeout',score,tier:grade(score,old.mode,accepted)};
    });
    const active=restoreRun({version:VERSION,settings,day:old.day,replay:false,questionIds:old.ids,results,index,phase,deadline:old.deadline,startedAt},bank,{now});
    if(!active)return null;
    const history={};
    if(active.phase==='summary'&&active.settings.session==='daily'){
      history[active.day+':'+active.settings.category]={mode:active.settings.mode,total:active.results.reduce((n,r)=>n+r.score,0),accepted:active.results.filter(r=>r.accepted).length,day:active.day};
    }
    return {settings,active,history,recent:active.phase==='summary'?active.questionIds:[]};
  } catch { return null; }
}
