"""Draws the Giant's Causeway: the stones, the same stones in bricks, and the rock layers below.

You only need this to change the drawing. The site uses the files it writes, so there is
nothing to run when you build or edit pages. Needs Python 3, no packages:

    python3 tools/causeway.py
"""
import math, random
HAZE='<svg class="haze" aria-hidden="true"><filter id="haze" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feFlood/><feComposite in2="SourceAlpha" operator="in"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge></filter></svg>'
LAP=50     # how far the drawing runs past its nominal 2400 each side, so neighbouring copies overlap
SEED=117   # picked for an even spread, with a puddle and some lichen in view on a phone
def shore2(W=2400,H=470,S=62,quiet=False,lego=False):
    """Columns as cooling cracks really make them: cells around scattered centres, so
    most have six sides but some five or seven, and no two are the same size.

    The pattern repeats every 40 columns, so screens wider than the drawing can show copies of
    it either side (sky.js adds them) without a visible join or a bigger page."""
    rng=random.Random(11); tilt=.4; pts=[]; spot={}; home={}; foot=H+120
    for j in range(-2,8):
        for i in range(-2,int(W/S)+3):
            pts.append((S*(i+(j%2)/2)+rng.uniform(-.27,.27)*S,S*.866*j+rng.uniform(-.25,.25)*S))
            if (i,j)==(round((W/2+96)/S),0): pts[-1]=(S*i,0)   # the odd column out isn't nudged, so both grids share an origin
            home[i,j]=pts[-1]
            spot[pts[-1]]=(S*(i+(j%2)/2),S*.866*j)   # where it stood before it was nudged, which is where its brick goes
    def clip(poly,mx,my,nx,ny):
        out=[]
        for k in range(len(poly)):
            a,b=poly[k-1],poly[k]; da=(a[0]-mx)*nx+(a[1]-my)*ny; db=(b[0]-mx)*nx+(b[1]-my)*ny
            if (da<=0)!=(db<=0): t=da/(da-db); out.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
            if db<=0: out.append(b)
        return out
    def cell(x,y,pts):
        q=[(x-S*2,y-S*2),(x+S*2,y-S*2),(x+S*2,y+S*2),(x-S*2,y+S*2)]
        for (u,v) in pts:
            if (u,v)!=(x,y) and abs(u-x)<S*2.6 and abs(v-y)<S*2.6: q=clip(q,(x+u)/2,(y+v)/2,u-x,v-y)
        return q
    noise=lambda x,y: math.sin(x*.0061+1.1)+.8*math.sin(x*.0147+y*.02+.4)+.6*math.sin(x*.031-y*.03)
    def height(x,y):
        off=x-W/2; rise=max(0,off-640)*.6 if off>0 else max(0,-off-650)*.34
        return 26+(S*.866*4-y)*.17+13*noise(x,y)+min(rise,210)
    cells=[]
    for (x,y) in pts:
        if not(-S<x<W+S and -10<=y<=S*.866*4.4): continue
        h=height(x,y)+rng.uniform(-5,5)
        if rng.random()<.1: h-=rng.uniform(16,30)   # snapped off lower than its neighbours
        cells.append((y,x,max(4,h),cell(x,y,pts)))
    n=lambda v:f"{v:.1f}".rstrip("0").rstrip(".")
    odd=min(cells,key=lambda c:abs(c[1]-W/2-96)+abs(c[0])*3) # back row, but near enough the middle to be on a phone's screen
    proud=max(c[2] for c in cells if abs(c[1]-odd[1])<S*1.6 and abs(c[0]-odd[0])<S*1.8)+12
    if quiet: proud=odd[2]   # inner pages: just stone, nothing to press
    own=odd[2]; cells[cells.index(odd)]=odd=(odd[0],odd[1],proud,odd[3])
    # Puddles and lichen are settled here, once, so the stones and the bricks always agree.
    pick=random.Random(SEED); wet=set(); grown={}
    for c in sorted(cells):
        hid=max([0]+[f[2]-(f[0]-c[0])*tilt for f in cells if f[0]>c[0]+5 and abs(f[1]-c[1])<S*.75])
        u=pick.random(); side=pick.choice((-1,1))
        if c is odd or hid>c[2]+4: continue   # only where it can be seen
        if u<.17: wet.add(c[:2])
        elif u<.27: grown[c[:2]]=side
    def stone(y,x,h,q,rng):
        P=[(a,b*tilt+H-104-h) for a,b in q]; m=len(P); cx=sum(a for a,_ in P)/m; cy=sum(b for _,b in P)/m
        if cy>H+30: return
        g="<g>"; front=[]
        for k in range(m):
            a,b=q[k-1],q[k]; ex,ey=b[0]-a[0],b[1]-a[1]; L=math.hypot(ex,ey) or 1; nx,ny=ey/L,-ex/L
            if (a[0]+b[0])/2*nx+(a[1]+b[1])/2*ny<x*nx+y*ny: nx,ny=-nx,-ny
            if ny<=.02 or L<3: continue
            A,B=sorted([P[k-1],P[k]]); front.append((A,B)); c="l" if nx<-.45 else "r" if nx>.45 else "c"
            g+=f'<path class="{c}" d="M{n(A[0])} {n(A[1])}L{n(B[0])} {n(B[1])}V{foot}H{n(A[0])}z"/>'
        front.sort(); d=rng.uniform(16,46); j=""
        while d<170 and front and rng.random()<.86: # cross-joints, bowed and not quite level
            j+="M"+"L".join(f"{n(A[0])} {n(A[1]+d+rng.uniform(-1.5,1.5))}" for A,_ in front)+f"L{n(front[-1][1][0])} {n(front[-1][1][1]+d)}"; d+=rng.uniform(18,58)
        if j: g+=f'<path class="j" d="{j}"/>'
        g+='<path class="e" d="M'+"L".join(f"{n(a)} {n(b)}" for a,b in P)+'z"/>'
        w=rng.uniform(.1,.24); d="" # the worn top: corners rounded, a sliver of broken edge showing
        for k in range(m):
            p,c,z=P[k-1],P[k],P[(k+1)%m]; i=lambda e:(c[0]+(e[0]-c[0])*w,c[1]+(e[1]-c[1])*w)
            s1,s2=i(p),i(z); d+=f'{"L" if d else "M"}{n(s1[0])} {n(s1[1])}Q{n(c[0])} {n(c[1])} {n(s2[0])} {n(s2[1])}'
        g+=f'<path class="t{" u" if rng.random()<.35 else ""}" d="{d}z"/>'
        rx=min(abs(a-cx) for a,_ in P if abs(a-cx)>S*.2)
        if (y,x) in wet: # a dished top, which is what holds the water
            k=rng.uniform(.66,.86); g+='<path class="p" d="M'+blob(rng,cx,cy,rx*k,rx*k*tilt*.8)+'"/>'
        elif (y,x) in grown: # a crust on top, spilling over the lip so some still shows under snow
            d=grown[y,x]; X=cx+d*S*.24
            for u,v,a,b in ((0,0,11,3.6),(-d*13,2.5,5,1.9),(d*3,-6,5,1.8)): g+=f'<path class="lichen" d="M{blob(rng,X+u,cy+v,a,b)}"/>'
            lip=max([A[1]+(B[1]-A[1])*(X-A[0])/(B[0]-A[0]) for A,B in front if A[0]<X<B[0]] or [cy+S*.2])
            g+=f'<path class="lichen lip" d="M{blob(rng,X,lip+5,5.5,5)}"/><path class="lichen lip" d="M{blob(rng,X-d*9,lip+3,2.6,3)}"/>'
        return g+"</g>"
    drawn=[]
    for c in sorted(cells):
        y,x,h,_=c
        if c is odd and not quiet: # one brick and its studs show above the stones in front
            h=max([own]+[c[2]-(c[0]-y)*tilt+S*tilt*.5 for c in cells if c[0]>y+5 and abs(c[1]-x)<S*.8])+9
            g=f'<g class="toy"><use href="#b9" x="{n(x)}" y="{n(y*tilt+H-104-h)}"/></g>'
            g+='<g class="spare">'+stone(y,x,own,c[3],random.Random(1))+"</g>"   # copies have a plain stone here
        else: g=stone(*c,rng)
        drawn.append((c,g))
    # Make the ends meet: the last two columns each side are redrawn to fit against the far end,
    # and repeated just past it. Everything between them is left exactly as it was.
    COLS=40; near=(-2,-1,0,1,COLS-2,COLS-1,COLS,COLS+1); ids={p:k for k,p in home.items()}
    def lap(i,j): x,y=home[i%COLS,j]; return x+i//COLS*COLS*S,y
    ring=[lap(i,j) for j in range(-2,8) for i in range(-5,COLS+5)]; known={c[:2]:c[2] for c in cells}
    middle=lambda c: 2<=ids[c[1],c[0]][0]<COLS-2
    drawn=[d for d in drawn if middle(d[0])]; loose=[]
    for j in range(-2,8):
        for i in near:
            x,y=lap(i,j); X,_=home[i%COLS,j]
            if not -10<=y<=S*.866*4.4: continue
            c=(y,x,known.get((y,X),max(4,height(X,y))),cell(x,y,ring)); loose.append((c,(y,X)))
            spot[x,y]=(spot[X,y][0]+x-X,spot[X,y][1])
            if (y,X) in wet: wet.add((y,x))
            if (y,X) in grown: grown[y,x]=grown[y,X]
            drawn.append((c,stone(*c,random.Random(f"{i%COLS},{j}"))))
    out=[g for c,g in sorted(drawn,key=lambda d:d[0][:2]) if g]
    ends=(middle,loose)
    fade="<defs>"+"".join(f'<linearGradient id="face-{k}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="{H-22}" y2="{foot-14}"><stop class="s{k}" offset="0"/><stop class="{"sx" if k=="j" else "sc"}" offset="1"/></linearGradient>' for k in "lrj")+"</defs>"
    rock=f'<svg class="rock" viewBox="{-LAP} 0 {W+2*LAP} {foot}" width="{W+2*LAP}" height="{foot}">{fade}{"".join(out)}</svg>'
    if quiet: return f'{HAZE}<div class="shore end" aria-hidden="true"><canvas class="sea"></canvas>{bricks(cells,ends,odd,spot,wet,grown,W,H,tilt,S,foot,key=False) if lego else rock}</div>'
    return f'''{HAZE}<div class="shore" aria-hidden="true"><canvas class="sea"></canvas>{rock}{bricks(cells,ends,odd,spot,wet,grown,W,H,tilt,S,foot)}</div>
<div class="eggline"><button type="button" class="egg" id="egg" aria-pressed="false" aria-label="Rebuild the Causeway in bricks" style="left:calc(50% + {odd[1]-W/2:.0f}px);bottom:{foot-H+104+odd[2]-odd[0]*tilt:.0f}px"></button></div>'''
def bricks(cells,ends,odd,spot,wet,grown,W,H,tilt,S,foot,key=True):
    """The same columns in 2x2 round bricks. Packed as tightly as circles go, every one has six
    neighbours, which is the reason the real columns are hexagons. Sizes follow the real brick:
    16mm across, 9.6 tall, studs 4.8 across and 1.7 high, and a plate is a third of a brick."""
    R=S/2; ry=R*tilt; up=(1-tilt**2)**.5; b=S*.6*up; plate=b/3; sr=S*.15; sy=sr*tilt; sh=S*.106*up; L=470   # long enough for the tallest to reach the ground
    n=lambda v:f"{v:.1f}".rstrip("0").rstrip(".")
    arc=lambda y:f"M-{n(R)} {n(y)}A{n(R)} {n(ry)} 0 0 0 {n(R)} {n(y)}"
    tube=lambda r,e,y0,y1:f"M-{n(r)} {n(y0)}V{n(y1)}A{n(r)} {n(e)} 0 0 0 {n(r)} {n(y1)}V{n(y0)}A{n(r)} {n(e)} 0 0 1-{n(r)} {n(y0)}z"
    def stud(x,y): return f'<g transform="translate({n(x)} {n(y)})"><path class="bb" d="{tube(sr,sy,-sh,0)}"/><path fill="url(#round)" d="{tube(sr,sy,-sh,0)}"/><ellipse class="bt" cy="{n(-sh)}" rx="{n(sr)}" ry="{n(sy)}"/></g>'
    o=S*8/16*2**.5/2; at=sorted([(o*math.cos(math.radians(a)),o*math.sin(math.radians(a))) for a in (-82,8,98,188)],key=lambda p:p[1])   # on the 8mm grid, which puts them right out at the rim; turned so all four show
    def dot(x,y): # lichen: a 1x1 round plate, 8mm across, pressed over one stud.
        # Drawn at two thirds of a plate: at the true height it looks thicker than the wide plates in the columns.
        q=S/4*.97; h=plate*.66; e=q*tilt; return f'<g class="b4" transform="translate({n(x)} {n(y)})"><path class="bb" d="{tube(q,e,-h,0)}"/><path fill="url(#round)" d="{tube(q,e,-h,0)}"/><ellipse class="bt be" cy="{n(-h)}" rx="{n(q)}" ry="{n(e)}"/>{stud(0,-h)}</g>'
    def top(l=-1): return f'<ellipse class="bt be" rx="{n(R)}" ry="{n(ry)}"/><path class="axle" d="M-6.5-1L6.5 1M1-2.9L-1 2.9"/>'+"".join(dot(x,y*tilt) if i==l else stud(x,y*tilt) for i,(x,y) in enumerate(at))
    def column(k,left,l=-1): # left: how many loose plates sit on top of the whole bricks
        ys=[plate*(i+1) for i in range(left)]+[plate*left+b*(i+1) for i in range(13)]
        return f'<g class="b{k}"><path class="bb" d="{tube(R,ry,0,L)}"/><path fill="url(#round)" d="{tube(R,ry,0,L)}"/><path class="bs" d="{"".join(arc(y) for y in ys)}"/><path class="bh" d="{"".join(arc(y+1.3) for y in ys)}"/>{top(l)}</g>'
    sym="".join(f'<symbol id="b{k}{p}" overflow="visible">{column(k,p)}</symbol>' for k in range(3) for p in range(3))
    sym+=f'<symbol id="b9" overflow="visible">{column(9,0)}</symbol>'
    sym+=f'<symbol id="pool" overflow="visible"><g class="b3"><path class="bb" d="{tube(R,ry,0,plate)}"/><path fill="url(#round)" d="{tube(R,ry,0,plate)}"/>{top()}</g></symbol>'
    sym+="".join(f'<symbol id="moss{k}" overflow="visible"><g class="b0">{top(k+1)}</g></symbol>' for k in (0,1)) # left or right stud
    rng=random.Random(4); out=[]
    ox,oy=spot[odd[1],odd[0]]
    middle,loose=ends; shade={}
    for c in cells: shade[c[:2]]=None if key and c is odd else rng.choice([0,0,1,1,2])
    for c,twin in [(c,c[:2]) for c in cells if middle(c)]+loose: # one brick column for every stone one, squared up to the grid, its top on the nearest whole plate
        X,Y=spot[c[1],c[0]]; X+=odd[1]-ox; Y+=odd[0]-oy
        if key and c is odd: out.append((Y,X,f'<g class="toy">{keystone(X,Y*tilt+H-104-odd[2],foot,S,tilt)}</g><g class="spare"><use href="#b0{max(1,round(odd[2]/plate))%3}" x="{n(X)}" y="{n(Y*tilt+H-104-max(1,round(odd[2]/plate))*plate)}"/></g>')); continue
        p=max(1,round((c[2]+(Y-c[0])*tilt)/plate))
        if key and abs(X-odd[1])<S*1.6 and abs(Y-odd[0])<S*1.8: p=min(p,int((odd[2]-12)/plate))   # the way back stays in view
        at_=f'x="{n(X)}" y="{n(Y*tilt+H-104-p*plate)}"'; k=shade.get(twin,0); g=f'<use href="#b{k}{p%3}" {at_}/>'
        if c[:2] in wet: g+=f'<use href="#pool" {at_}/>'
        elif c[:2] in grown: g=f'<use href="#b0{p%3}" {at_}/><use href="#moss{int(grown[c[:2]]>0)}" {at_}/>'
        out.append((Y,X,'<g class="col">'+g+"</g>"))
    return f'<svg class="brick" viewBox="{-LAP} 0 {W+2*LAP} {foot}" width="{W+2*LAP}" height="{foot}"><defs><linearGradient id="sink" x1="0" x2="0" y1="0" y2="1"><stop class="sc" offset="0" stop-opacity="0"/><stop class="sc" offset=".88"/></linearGradient><linearGradient id="round"><stop class="g0" offset="0"/><stop class="g1" offset=".3"/><stop class="g2" offset=".62"/><stop class="g3" offset="1"/></linearGradient>{sym}</defs>'+"".join(g for *_,g in sorted(out))+f'<path fill="url(#sink)" d="M{-LAP} {H+8}H{W+LAP}V{foot}H{-LAP}z"/></svg>'
def keystone(x,y,H,S,tilt):
    """The one real column left standing among the bricks: basalt, lichen and a tuft of sea thrift."""
    n=lambda v:f"{v:.1f}"; R=S*.56; rng=random.Random(3)
    P=[(x+R*f*math.cos(a),y+R*f*math.sin(a)*tilt) for a,f in [(math.radians(d),f) for d,f in [(8,1),(62,.96),(121,1.03),(176,.97),(238,1),(301,.95)]]]
    g="".join(f'<path class="{c}" d="M{n(A[0])} {n(A[1])}L{n(B[0])} {n(B[1])}V{H}H{n(A[0])}z"/>' for c,A,B in [("l",P[3],P[2]),("c",P[2],P[1]),("r",P[1],P[0])])
    for d in (27,64,118): g+='<path class="j" d="M'+"L".join(f"{n(a)} {n(b+d+rng.uniform(-3,3))}" for a,b in (P[3],P[2],P[1],P[0]))+'"/>'
    g+='<path class="e" d="M'+"L".join(f"{n(a)} {n(b)}" for a,b in P)+'z"/><path class="t" d="M'+"L".join(f"{n(x+(a-x)*.9)} {n(y+(b-y)*.88)}" for a,b in P)+'z"/>'
    g+=f'<path class="p" d="M{blob(rng,x+5,y+2,15,5)}"/>'+"".join(f'<path class="lichen" d="M{blob(rng,x+u,y+v,a,b)}"/>' for u,v,a,b in [(17,-5,5,2),(-2,8,6,2),(-17,31,3,6)])
    g+=f'<g class="thrift" transform="translate({n(x-15)} {n(y-2)})"><path class="leaf" d="M-9 2Q-7-5-3-3Q0-8 4-3Q8-4 9 2Q0 5-9 2z"/><path class="stalk" d="M-4-2L-7-12M0-3L0-16M4-2L8-11"/><circle cx="-7" cy="-13" r="3.4"/><circle cx="0" cy="-17" r="3.8"/><circle cx="8" cy="-12" r="3.2"/></g>'
    return g
def blob(rng,cx,cy,rx,ry,k=9,rough=.16):
    """A closed, slightly lumpy outline (path data after the M)."""
    p=[(cx+math.cos(a)*rx*f,cy+math.sin(a)*ry*f) for a,f in [(i/k*math.tau,1+rng.uniform(-rough,rough)) for i in range(k)]]
    mid=lambda a,b:((a[0]+b[0])/2,(a[1]+b[1])/2); f=lambda q:f"{q[0]:.1f} {q[1]:.1f}"
    return f(mid(p[-1],p[0]))+"".join(f"Q{f(p[i])} {f(mid(p[i],p[(i+1)%k]))}" for i in range(k))+"z"
def sidebrick(x,y,u,studs,turn):
    """A brick seen side on (path data after the M), u wide per stud, softened as if buried a long time."""
    w=u*studs/2; h=u*.6; c=u*.09; k=u*.3; t=u*.21; a=math.radians(turn); p=[(-w,h),(-w,-h)]
    for i in range(studs): m=-w+u*(i+.5); p+=[(m-k,-h),(m-k,-h-t),(m+k,-h-t),(m+k,-h)]
    p+=[(w,-h),(w,h)]; out=""
    for i in range(len(p)):
        q=p[i]; e=[]
        for z in (p[i-1],p[(i+1)%len(p)]):
            L=math.hypot(z[0]-q[0],z[1]-q[1]); f=min(c,L*.45)/L; e.append((q[0]+(z[0]-q[0])*f,q[1]+(z[1]-q[1])*f))
        v=[f"{x+X*math.cos(a)-Y*math.sin(a):.1f} {y+X*math.sin(a)+Y*math.cos(a):.1f}" for X,Y in (e[0],q,e[1])]
        out+=("L" if out else "")+f"{v[0]}Q{v[1]} {v[2]}"
    return out+"z"
def seam(kind,W=2400,H=150):
    """The top of a rock layer. All its detail stays in this strip, above any text."""
    rng=random.Random({"lat":3,"bas":5,"chk":9}[kind]); base=22; amp={"lat":8,"bas":10,"chk":11}[kind]
    top=lambda x:base+amp*(math.sin(x*.0052+amp)+.5*math.sin(x*.017+2)+.25*math.sin(x*.05))
    line=[(x,top(x)) for x in range(0,W+1,24)]; edge="L".join(f"{x} {y:.1f}" for x,y in line); g=""; ground=f'<path class="fill" d="M{edge}V{H}H0z"/>'
    buried={"lat":[(W/2-140,66,13,4,-11),(W/2+455,58,13,2,14)],"bas":[(W/2+120,78,13,2,-13),(W/2-470,70,13,4,8)]}.get(kind,[])
    dug=lambda: "".join(f'<path class="dug" d="M{sidebrick(x,top(x)+y,u,k,a)}"/>' for x,y,u,k,a in buried)
    if kind=="lat": # baked hard along the contact, with ghosts of the rotted basalt it formed from
        g+=f'<path class="baked" d="M{edge}L'+"L".join(f"{x} {y+7+4*math.sin(x*.013):.1f}" for x,y in reversed(line))+'z"/>'
        x=30
        while x<W:
            rx=rng.uniform(13,34); y=top(x)+rng.uniform(30,88)
            at=[blob(rng,x,y,rx*k,rx*.62*k,9,.06) for k in (1,.68,.36)]
            if all(abs(x-q[0])>rx+q[2]*q[3]/2+8 for q in buried): g+="".join(f'<path class="ghost" d="M{a}"/>' for a in at)
            x+=rng.choice([rng.uniform(34,80),rng.uniform(150,330)])
    if kind=="bas": # gas bubbles, frozen near the top of the flow and since filled with pale zeolite
        for _ in range(330):
            x=rng.uniform(0,W); d=rng.random()**1.9*84; k=rng.uniform(.8,3.4)*(1.1-d/130)
            if any(abs(x-q[0])<q[2]*q[3]/2+5 and abs(9+d-q[1])<16 for q in buried): continue
            g+=f'<ellipse class="zeo{" hollow" if rng.random()<.4 else ""}" cx="{x:.0f}" cy="{top(x)+9+d:.0f}" rx="{k*1.5:.1f}" ry="{k:.1f}"/>'
    g+=dug()
    if kind=="chk": # flint, in the rough rows it grows in
        found=0
        for row,(dy,step) in enumerate([(26,74),(62,120)]):
            x=rng.uniform(0,60)
            while x<W:
                rx=rng.uniform(6,21); y=top(x)*.6+14+dy+rng.uniform(-4,4); a=blob(rng,x,y,rx,rx*rng.uniform(.36,.55),8,.26)
                if row==0 and not found and x>W/2+90: found=1; a=sidebrick(x,y+3,11,4,7) # and one flint grew a little too neatly
                g+=f'<path class="flint" d="M{a}"/>'; x+=step*rng.uniform(.5,1.7)
    return f'<div class="seam" aria-hidden="true"><svg class="ground" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{ground}</svg><svg class="detail" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{g}</svg></div>'

if __name__=="__main__":
    import pathlib
    out=pathlib.Path(__file__).resolve().parent.parent/"src/_includes/partials/causeway"
    out.mkdir(parents=True,exist_ok=True)
    for name,svg in {"shore":shore2(),"end":shore2(quiet=True),"end-bricks":shore2(quiet=True,lego=True),
                     "seam-red":seam("lat"),"seam-basalt":seam("bas"),"seam-chalk":seam("chk")}.items():
        (out/f"{name}.liquid").write_text(svg.strip()+"\n")
