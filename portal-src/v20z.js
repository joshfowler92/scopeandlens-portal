/* v20z: Find More Prospects uses the same title and subtitle style as Speak To Prospects. Nothing else changes. */
VIEWS.find20=(function(f){return function(){const h=String(f.apply(this,arguments));
  return h.replace(/<div class="ph fm20-ph"><div style="flex:1;min-width:0"><h1 class="h-xl">([\s\S]*?)<\/h1><p class="lede">([\s\S]*?)<\/p><\/div><\/div>/,'<div class="sh plain"><div class="sh-l"><h1 class="sh-t">$1</h1><p class="sh-p">$2</p></div></div>')}})(VIEWS.find20);
