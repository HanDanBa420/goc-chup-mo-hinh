# -*- coding: utf-8 -*-
"""Tao ban dien thoai rieng: goc_chup_3d.html (noi dung, the den, loi khuyen) + goc_chup_dt_ve.js (bo ve nhe, khong WebGL)
-> _tools/goc_chup_dt.html. Sua goc_chup_3d.html hoac goc_chup_dt_ve.js xong thi chay lai file nay."""
import os, re
D = os.path.dirname(os.path.abspath(__file__))
doc = lambda f: open(os.path.join(D, f), encoding="utf-8").read()
s = doc("goc_chup_3d.html")

def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90])
    s = s.replace(a, b)

CSS = """
/* ===== ban dien thoai ===== */
main{max-width:640px;padding:8px 12px calc(84px + env(safe-area-inset-bottom))}
.trai,.phai{display:contents}.khung{display:flex;flex-direction:column}.khung .pt,.khung #cd{order:2}.khung .o{order:3}
.dau{margin-bottom:6px}.hai{display:block!important;position:sticky;top:0;z-index:5;background:var(--bg);padding:4px 0 8px;margin:0}
.hai .kh{margin:0 auto}.hai[data-x=ch] .kh:first-child,.hai[data-x=xa] #kch:not(.toan){display:none}#kch{width:max-content;max-width:100%}.vo{margin:0 auto}.kh.toan{width:auto;max-width:none}.kh canvas{display:block;width:100%}
#xem{display:flex;gap:3px;background:var(--pn);border-radius:11px;padding:3px;margin-top:8px}#xem button{flex:1;border:0;background:none;color:var(--mu);border-radius:8px;padding:9px;font:inherit}#xem button.on{background:#3a3a42;color:#fff}
.khung .tab{position:fixed;left:0;right:0;bottom:0;top:auto;z-index:20;margin:0;border-radius:0;padding:5px 4px calc(5px + env(safe-area-inset-bottom));gap:0;overflow:visible;box-shadow:0 -1px 0 #ffffff14;background:#17171a}
.khung .tab button{flex:1 1 0;min-width:0;padding:12px 1px;font-size:12.5px;text-align:center}
.pt{display:flex;overflow-x:auto;scrollbar-width:none;margin:10px 0 14px;scroll-snap-type:x proximity}.pt>div{flex:0 0 78%;scroll-snap-align:start}
.phai .ps,.ps{grid-template-columns:1fr 1fr}.anh{grid-template-columns:repeat(3,1fr)}.hoi{grid-template-columns:1fr}.hoi .den{flex-wrap:wrap!important;overflow:visible!important}
input,select{font-size:16px}#dong{margin-top:2px}
"""
r("</style></head>", CSS + doc("goc_chup_dt_them.css") + "</style></head>")
r("gl=gc.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});", "gl=null;")
r("if(gl&&okF)doi();", "doi();")
# 9 canh nen ve san tren may tinh (goc_chup_dt_nen.json), dien thoai chi mo anh: tu ve co lam mo, qua nang
r("else { g.drawImage(tranh(k),420,240,720,533,0,0,270,200); }", "else CHONEN.then(()=>{ const t=tranh(k),q=t.width/1560; g.drawImage(t,420*q,240*q,720*q,533*q,0,0,270,200); });")
r("const TR={};", "const TR={}, ATR=" + doc("goc_chup_dt_nen.json").strip() + "; let NENOK=false; const CHONEN=Promise.all(Object.keys(ATR).map(async k=>{ const c=document.createElement('canvas'); c.width=780; c.height=480; const g=c.getContext('2d'); g.fillStyle='#8a8178'; g.fillRect(0,0,780,480); TR[k]=c; const m=new Image(); m.src=ATR[k]; ATR[k]=0; try{ await m.decode(); g.drawImage(m,0,0); }catch(e){} })).then(()=>{ NENOK=true; });")
# khung ve: giu nguyen khi co khong doi (truoc day moi nhip keo lai cap phat lai -> Chrome dien thoai bi vang)
r("e.width=r.width*d; e.height=r.height*d;", "datCo(e,r.width*d,r.height*d);")
r("e.width=W*d; e.height=H*d;", "datCo(e,W*d,H*d);")
r("r=K.xa.el.getBoundingClientRect(),d=devicePixelRatio;", "r=K.xa.el.getBoundingClientRect(),d=DPR;")
r("W=e.clientWidth||320,d=devicePixelRatio,", "W=e.clientWidth||320,d=DPR,")
r("['may','Mô hình & máy']", "['may','Máy']")
m = re.search(r'<div class="hai">.*?</div></div></div></div>', s, re.S); assert m
s = s.replace(m.group(0), m.group(0)[:-6] + '<div id="xem"><button data-k="ch" class="on">Ảnh chụp ra</button><button data-k="xa">Cách đặt đèn</button></div></div>').replace('<div class="hai">', '<div class="hai" data-x="ch">')
i = s.index("nutSo(); vePs();\ntry{"); j = s.index("</script>", i)
DAU = """<script>
// canvas nam trong RAM thuong, khong dung bo nho card do hoa
{ const g=HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext=function(t,o){ return g.call(this,t,t=='2d'?{...o,willReadFrequently:true}:o); }; }
// ghi thao tac cuoi: lan truoc bi vang thi lan nay chay che do nhe va noi ro vang o dau
const NK={k:'goc_nk',ds:[],truoc:null}; try{ NK.truoc=JSON.parse(localStorage.getItem(NK.k)||'null'); }catch(e){}
const NHE=!!NK.truoc, DPR=Math.min(NHE?1:2,window.devicePixelRatio||1);
const luuNK=()=>{ try{ localStorage.setItem(NK.k,JSON.stringify(NK.ds)); }catch(e){} }, xoaNK=()=>{ try{ localStorage.removeItem(NK.k); }catch(e){} };
const ghiNK=t=>{ NK.ds.push(t); NK.ds=NK.ds.slice(-6); luuNK(); };
const datCo=(e,w,h)=>{ w=Math.round(w);h=Math.round(h); if(e.width!=w||e.height!=h){ e.width=w;e.height=h; return; } const g=e.getContext('2d'); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,w,h); };
document.addEventListener('visibilitychange',()=>document.hidden?xoaNK():NK.ds.length&&luuNK()); addEventListener('pagehide',xoaNK);
addEventListener('error',e=>ghiNK('loi: '+e.message));
document.addEventListener('click',e=>{ const b=e.target.closest('button,label,input'); if(b)ghiNK('bấm '+(b.textContent||b.title||b.type||'nút').trim().slice(0,28)); },true);
</script>"""
r("</style></head>", "</style>" + DAU + "</head>")
i = s.index("nutSo(); vePs();\ntry{"); j = s.index("</script>", i)
s = s[:i] + doc("goc_chup_dt_ve.js") + doc("goc_chup_dt_them.js").replace("/*#BAITAP*/", doc("goc_chup_dt_bt.js")) + """
[...$('xem').children].forEach(b=>b.dataset.k&&(b.onclick=()=>doiXem(b.dataset.k)));
nutSo(); vePs(); coLai(); veGoi(1); coLai(); { let w=innerWidth; addEventListener('resize',()=>{ if(innerWidth!=w||$('kch').classList.contains('toan')){ w=innerWidth; coLai(); lam(); } }); } nutBuoc(); khung();
""" + s[j:]
open(os.path.join(D, "goc_chup_dt.html"), "w", encoding="utf-8").write(s)
print("goc_chup_dt.html", len(s) // 1024, "KB")
