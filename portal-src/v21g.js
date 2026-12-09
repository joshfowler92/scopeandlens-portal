/* v21g: nothing in the interface should read as machine-made.
   No emoji in buttons, labels, toasts or alerts (a real icon is shown where one is needed), no decorative status dots beside text,
   and the sparkle glyph is retired. Runs on whatever is drawn, so older screens are covered too. */
IC.sparkle=IC.star;
const EMO21=/\p{Extended_Pictographic}️?(?:‍\p{Extended_Pictographic}️?)*️?\s?/gu;
const EMO_IC21={'🚀':'send','🎯':'target','🎁':'gift','📄':'doc','📈':'chart','🔥':'bolt','💬':'chat','📞':'phone','🤝':'people','🔗':'link','📧':'mail','📩':'mail','✉':'mail','👤':'user','📚':'doc','📰':'doc','🏆':'star','💡':'bulb','⚡':'bolt','🔔':'bell','✅':'check','📋':'copy'};
function deEmo21(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);const hits=[];let n;while(n=w.nextNode()){if(EMO21.test(n.nodeValue))hits.push(n);EMO21.lastIndex=0}
  hits.forEach(t=>{const raw=t.nodeValue;const only=raw.trim().match(/^\p{Extended_Pictographic}/u)&&!raw.replace(EMO21,'').trim();const el=t.parentElement;
    if(only&&el&&el.childNodes.length===1&&!/^(B|SMALL|P|H\d|LABEL|STRONG|EM|TEXTAREA|OPTION)$/.test(el.tagName)){const k=EMO_IC21[raw.trim().replace(/️/g,'').slice(0,2)]||EMO_IC21[[...raw.trim()][0]];if(k&&IC[k]){el.innerHTML=ico(k);return}el.style.display='none';t.nodeValue='';return}
    t.nodeValue=raw.replace(EMO21,'')})}
let EMO_T21=0;
function deEmoAll21(){EMO_T21=0;['#view','#notifPanel','#toasts','#modal','#drawer','#msheet','#tabbar','.side','#plato','.topb','#cmdk'].forEach(s=>document.querySelectorAll(s).forEach(deEmo21))}
new MutationObserver(()=>{if(!EMO_T21)EMO_T21=requestAnimationFrame(deEmoAll21)}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* titles of notifications and toasts are stored without emoji too */
notify=(function(f){return function(o){if(o&&typeof o==='object'){if(o.title)o.title=String(o.title).replace(EMO21,'').trim();if(o.body)o.body=String(o.body).replace(EMO21,'').trim();o.ic=''}return f.apply(this,arguments)}})(notify);
toast=(function(f){return function(m){if(typeof m==='string')arguments[0]=m.replace(EMO21,'').trim();return f.apply(this,arguments)}})(toast);
