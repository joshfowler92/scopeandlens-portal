/* v21e: pitch intelligence is ready before a search starts, and when it is not on, the search says exactly why */
function int2Why21(){if(typeof INT2!=='undefined'&&INT2.on)return 'Ready';const w=(typeof INT2!=='undefined'&&INT2.why)||'';const f=!!(SESSION&&SESSION.founder);
  if(w==='nodata')return f?'No data uploaded yet: upload it in Manage Access':'Not set up yet';if(w==='access')return f?'Not ticked for this agency in Manage Access':'Not switched on for your agency yet';return 'Still loading. Try again in a moment'}
fmGo20=(function(f){return async function(){try{if(typeof INT2!=='undefined'&&!INT2.on&&typeof isLive==='function'&&isLive())await int2Load()}catch(e){}return f.apply(this,arguments)}})(fmGo20);
