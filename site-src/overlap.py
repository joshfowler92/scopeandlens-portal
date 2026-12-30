"""Shows guides that repeat each other: shared runs of six words, and how alike their vocabulary is."""
import re, json, math, itertools, collections
from guides import G
STOP=set("the a an and or but to of in on for with it its it’s is are be you your you’re they their they’re them that this what who how when if at as so do don’t not one i i’d we from have has was can will there there’s about just more up out any all than then by into".split())
def words(g): return re.findall(r"[a-z0-9’]+", re.sub(r'<[^>]+>|\[\[[\w-]+\|',' ',json.dumps([g['intro'],g['blocks'],g['short']],ensure_ascii=False)).lower())
W={g['slug']:words(g) for g in G}; df=collections.Counter(w for v in W.values() for w in set(v))
def vec(v): c=collections.Counter(w for w in v if w not in STOP); return {w:n*math.log(len(W)/df[w]) for w,n in c.items() if df[w]<len(W)}
V={k:vec(v) for k,v in W.items()}
def cos(a,b): return sum(a[w]*b.get(w,0) for w in a)/math.sqrt(sum(x*x for x in a.values())*sum(x*x for x in b.values()))
rows=[]
for a,b in itertools.combinations(W,2):
    A,B=[{' '.join(v[i:i+6]) for i in range(len(v)-5)} for v in (W[a],W[b])]; rows.append((cos(V[a],V[b]),a,b,sorted(A&B)))
if __name__=='__main__':
    for c,a,b,s in sorted(rows,reverse=True)[:9]: print(round(c,2),a,'/',b)
    print('repeated runs:'); [print(' ',a,'/',b,s[:6]) for c,a,b,s in rows if s]
