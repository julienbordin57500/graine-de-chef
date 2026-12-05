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
print('index.html construit',len(s))
