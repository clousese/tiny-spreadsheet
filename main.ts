import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},N={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},C={e:'#CIRC!'};
const iE=v=>v!==null&&typeof v=='object'&&typeof v.e=='string';
const th=v=>{if(iE(v))throw v;return v;};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let AT,CI,RF,M;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function tk(s){const o=[];let m;TR.lastIndex=0;while(m=TR.exec(s))o.push(m);return o;}
function ps(src){
const ts=tk(src);let i=0;RF=[];
const op=v=>{const t=ts[i];return t&&t[5]==v;};
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{if(op('-')||op('+'))return['u',ts[i++][5],pr()];const t=ts[i++];
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const v=t[3].replaceAll('$','').split(':'),A=cc(v[0]),B=cc(v[1]||v[0]),n=v.length<2?['r',A[0],A[1]]:['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];RF.push(n);return n;}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(op('(')){i++;const a=[];for(;!op(')');i++){a.push(ex(1));if(!op(','))break;}i++;return['f',w,a];}return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w];}
const e=ex(1);return i++,e;};
const ex=p=>{let a=pr();while(op('%')){i++;a=['p',a];}while(ts[i]&&P[ts[i][5]]>=p){const o=ts[i++][5];a=['b',o,a,ex(P[o]+1)];}return a;};
return ex(1);}
const val=(c,r)=>{const x=AT.get(r*32+c);if(!x)return null;if(!x.f||x.v!==undefined)return x.v;if(CI.has(x))return C;let v;try{v=ev(x.a)}catch(e){v=e}return x.v=v===null?0:v;};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>typeof v=='number'?v:v===null?0:iE(v)?v:typeof v=='boolean'?(v?1:0):(M=NT.exec(v))?M[2]?+M[1]/100:+M[1]:V;
const nT=n=>n===0?'0':String(Number(n.toPrecision(15)));
const tT=v=>typeof v=='string'?v:v===null?'':iE(v)?v:v===true?'TRUE':v===false?'FALSE':nT(v);
const tB=v=>typeof v=='boolean'?v:iE(v)?v:v===null?false:typeof v=='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const ord=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=rk(a),y=rk(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return(a>b)-(a<b);};
const fin=x=>Number.isFinite(x)?x:U;
const w2=(a,i)=>{const v=tN(ev(a[i]));return iE(v)?v:Math.trunc(v);};
const g=(l,h,f)=>a=>a.length<l||a.length>h?V:f(a);
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o;};
const nz=a=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of co(q)){th(v);if(typeof v=='number')o.push(v);}}else o.push(th(tN(ev(x))));}return o;};
const lk=(v,l,t)=>{let f=-1;const r=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||iE(x)||rk(x)!=r)continue;const o=ord(x,v);if(o==0&&t==0)return k;if(t&&o*t<=0)f=k;else if(t)break;}return f;};
const E0=Date.UTC(1899,11,30);
const sm=a=>a.reduce((s,y)=>s+y,0);
const ag=(a,f)=>f(nz(a));
const gc=(q,r,c)=>r<1||c<1?V:r>q[4]-q[2]+1||c>q[3]-q[1]+1?R:val(q[1]+c-1,q[2]+r-1);
function sd(a,l){const t=th(tT(ev(a[0]))),n=th(a.length==2?w2(a,1):1);if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):'';}
function pt(a,k){let n=Math.floor(th(tN(ev(a[0]))));if(n<61||n>2958465)return U;const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const F={
SUM:a=>ag(a,x=>fin(sm(x))),
AVERAGE:a=>ag(a,x=>x.length?fin(sm(x)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(typeof v=='number')n++;}else{let v;try{v=ev(x)}catch(e){v=e}if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++;}}return n;},
IF:g(2,3,a=>{const c=th(tB(ev(a[0])));return c?ev(a[1]):a.length==3?ev(a[2]):false;}),
VLOOKUP:g(3,4,a=>{const v=th(ev(a[0]));if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=th(w2(a,2)),ap=a.length==4?th(tB(ev(a[3]))):true;const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return A;return gc(q,k+1,c);}),
INDEX:g(2,3,a=>{const q=rc(a[0]);if(!q)return V;let r=th(w2(a,1)),c=1;if(a.length==3)c=th(w2(a,2));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}return gc(q,r,c);}),
MATCH:g(2,3,a=>{const v=th(ev(a[0]));if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=a.length==3?Math.sign(th(w2(a,2))):1;if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1;}),
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);if(q)for(const v of co(q))s+=th(tT(v));else s+=th(tT(ev(x)));}return s;},
LEFT:g(1,2,a=>sd(a,1)),
RIGHT:g(1,2,a=>sd(a,0)),
LEN:g(1,1,a=>th(tT(ev(a[0]))).length),
DATE:g(3,3,a=>{const p=a.map((_,i)=>th(w2(a,i)));const y=p[0];if(y<1900||y>9999)return U;const s=(Date.UTC(y,p[1]-1,p[2])-E0)/864e5;return s>=61&&s<=2958465?s:U;}),
YEAR:g(1,1,a=>pt(a,0)),
MONTH:g(1,1,a=>pt(a,1)),
DAY:g(1,1,a=>pt(a,2))};
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return val(n[1],n[2]);
case 'g':return V;
case 'n':return N;
case 'u':{let v=ev(n[2]);return n[1]=='+'?v:(v=th(tN(v)),-v||0);}
case 'p':{const x=th(tN(ev(n[1])));return x/100;}
case 'f':{const f=F[n[1]];return f?f(n[2]):N;}
case 'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op=='&'){const s=th(tT(a)),t=th(tT(b));return s+t;}
if(op[0]=='<'||op[0]=='='||op[0]=='>'){th(a);th(b);const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}
const x=th(tN(a)),y=th(tN(b));
const r={'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y==0?D:fin(x/y)}[op];if(r!==undefined)return r;
if(x==0&&y==0)return U;
if(x==0&&y<0)return D;
const p=Math.pow(x,y);
return Number.isNaN(p)?U:fin(p);}}}
const fm=v=>iE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
function wb(t){const m=new Map(),o=[];for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),q=cc(f),x={c:q[0],r:q[1],n:f,f:s[0]=='='};if(x.f){x.a=ps(s.slice(1));x.g=RF;o.push(x);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;m.set(q[1]*32+q[0],x);}AT=m;CI=new Set();const d=new Map();for(const f of o){const p=[];for(const s of f.g){if(s[0]=='r'){const g=AT.get(s[2]*32+s[1]);if(g&&g.f)p.push(g);}else for(const g of o)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])p.push(g);}d.set(f,p);}for(const f of o){const sn=[],st=[...d.get(f)];while(st.length){const w=st.pop();if(w===f){CI.add(f);break;}if(sn.includes(w))continue;sn.push(w);st.push(...d.get(w));}}return o.map(y=>y.n+'\t'+fm(val(y.c,y.r))+'\n').join('');}
for(const d of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+d,{recursive:true}),fs.writeFileSync(O+'/'+d+'/values.txt',wb(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')));
