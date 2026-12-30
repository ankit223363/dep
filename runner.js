window.s=ms=>new Promise(r=>setTimeout(r,ms));
window.live=async id=>{for(let i=0;i<5;i++){try{const r=await (await fetch('/tauthorweb/chapter/editChapter?CBID=37148358208712405&CCID='+id)).json();if(r.result&&r.result.content)return {t:r.result.chapterTitle,h:r.result.content};}catch(e){}await s(1500);}throw new Error('live '+id);};
window.nrm=x=>x.replace(/<[^>]+>/g,'').replace(/&[a-z#0-9]+;/g,'').replace(/[^A-Za-z0-9]/g,'');
window.save=async(id,title,html,cur)=>{const u='/novels/chapter/edit/37148358208712405/'+id;
history.pushState({},'',u);dispatchEvent(new PopStateEvent('popstate',{state:{}}));
let ok=false;const want=nrm(cur.h).slice(0,60);for(let k=0;k<200;k++){const i=document.querySelector('input[placeholder="Title Here"]');const ed=window.tinymce&&tinymce.editors[0];if(location.pathname===u&&i&&i.value===cur.t&&ed&&ed.initialized&&nrm(ed.getContent()).slice(0,60)===want){ok=true;break;}await s(250);}
if(!ok)throw new Error('editor did not load '+id);
await s(700);const i=document.querySelector('input[placeholder="Title Here"]'),ed=tinymce.editors[0];
if(title!==cur.t){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,title);i.dispatchEvent(new Event('input',{bubbles:true}));}
ed.setContent(html);ed.undoManager.add();ed.fire('change');ed.fire('input');await s(900);
[...document.querySelectorAll('*')].find(e=>e.children.length===0&&e.textContent.trim().toLowerCase()==='update').click();
const T=nrm(html);for(let k=0;k<14;k++){await s(1000);const n=await live(id);if(n.t===title&&nrm(n.h)===T)return true;}
throw new Error('not saved '+id);};
window.work=async(F,ns)=>{window.dn=[];window.bad=[];window.skip=0;window.jd=false;for(const n of ns){try{const id=F.ID[n],c=await live(id);let h=c.h,t=c.t;
for(const [a,b,k] of (F.E[n]||[])){let A=a,B=b,cnt=h.split(A).length-1;if(cnt!==k){A=a.replace(/'/g,'&#39;');B=b.replace(/'/g,'&#39;');cnt=h.split(A).length-1;}if(cnt!==k){if(h.split(b).length-1>=k||h.split(b.replace(/'/g,'&#39;')).length-1>=k)continue;throw new Error('match '+a.slice(0,50)+' '+cnt+'/'+k);}h=h.split(A).join(B);}
if(F.T[n]&&t.startsWith(F.T[n][0]))t=t.replace(F.T[n][0],F.T[n][1]);
if(h===c.h&&t===c.t)skip++;else await save(id,t,h,c);dn.push(n);}catch(e){bad.push([n,String(e)]);if(bad.length>10)break;}}window.jd=true;};
