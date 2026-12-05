# Construit index.html (v9) à partir de base-v8.html + morceaux v9*.js / v9*.css. Chaque remplacement est vérifié.
import os,glob
D=os.path.dirname(os.path.abspath(__file__))
s=open(D+'/base-v8.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,('introuvable' if c==0 else 'plusieurs',c,a[:80])
    s=s.replace(a,b)
P=lambda f:open(D+'/'+f).read()
exec(P('patches.py'))
css=''.join(P(os.path.basename(f)) for f in sorted(glob.glob(D+'/v9*.css')))
js=''.join(P(os.path.basename(f)) for f in sorted(glob.glob(D+'/v9*.js')))
i=s.index('</style>');s=s[:i]+css+s[i:]
rep('/* ================= Temps qui passe ================= */',js+'\n/* ================= Temps qui passe ================= */')
open(D+'/../../index.html','w').write(s)
import hashlib
R=D+'/../..'
sons=sorted(os.listdir(R+'/sons')) if os.path.isdir(R+'/sons') else []
sw=P('sw-modele.js').replace('__VERSION__',hashlib.md5(s.encode()).hexdigest()[:8]).replace('__SONS__',''.join(",'sons/%s'"%f for f in sons if f.endswith(('.mp3','.m4a'))))
open(R+'/sw.js','w').write(sw)
print('index.html construit',len(s),'· sw.js avec',len(sons),'sons')
