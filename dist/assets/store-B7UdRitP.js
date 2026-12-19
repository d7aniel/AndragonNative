import{a as e,c as t,i as n,l as r,n as i,o as a,s as o,u as s}from"./dist-fuiL6nx3.js";var c=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e))},o=t=e(r,i,a);return a},l=(e=>e?c(e):c),u=s(o(),1),d=e=>e;function f(e,t=d){let n=u.useSyncExternalStore(e.subscribe,u.useCallback(()=>t(e.getState()),[e,t]),u.useCallback(()=>t(e.getInitialState()),[e,t]));return u.useDebugValue(n),n}var p=e=>{let t=l(e),n=e=>f(t,e);return Object.assign(n,t),n},m=(e=>e?p(e):p),h=Symbol.for(`immer-nothing`),g=Symbol.for(`immer-draftable`),_=Symbol.for(`immer-state`);function v(e,...t){throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`)}var y=Object,b=y.getPrototypeOf,x=`constructor`,S=`prototype`,C=`configurable`,w=`enumerable`,T=`writable`,E=`value`,D=e=>!!e&&!!e[_];function O(e){return e?j(e)||I(e)||!!e[g]||!!e[x]?.[g]||ne(e)||re(e):!1}var k=y[S][x].toString(),A=new WeakMap;function j(e){if(!e||!L(e))return!1;let t=b(e);if(t===null||t===y[S])return!0;let n=y.hasOwnProperty.call(t,x)&&t[x];if(n===Object)return!0;if(!R(n))return!1;let r=A.get(n);return r===void 0&&(r=Function.toString.call(n),A.set(n,r)),r===k}function M(e,t,n=!0){N(e)===0?(n?Reflect.ownKeys(e):y.keys(e)).forEach(n=>{t(n,e[n],e)}):e.forEach((n,r)=>t(r,n,e))}function N(e){let t=e[_];return t?t.type_:I(e)?1:ne(e)?2:re(e)?3:0}var ee=(e,t,n=N(e))=>n===2?e.has(t):y[S].hasOwnProperty.call(e,t),P=(e,t,n=N(e))=>n===2?e.get(t):e[t],F=(e,t,n,r=N(e))=>{r===2?e.set(t,n):r===3?e.add(n):e[t]=n};function te(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t}var I=Array.isArray,ne=e=>e instanceof Map,re=e=>e instanceof Set,L=e=>typeof e==`object`,R=e=>typeof e==`function`,ie=e=>typeof e==`boolean`;function ae(e){let t=+e;return Number.isInteger(t)&&String(t)===e}var z=e=>e.copy_||e.base_,oe=e=>e.modified_?e.copy_:e.base_;function se(e,t){if(ne(e))return new Map(e);if(re(e))return new Set(e);if(I(e))return Array[S].slice.call(e);let n=j(e);if(t===!0||t===`class_only`&&!n){let t=y.getOwnPropertyDescriptors(e);delete t[_];let n=Reflect.ownKeys(t);for(let r=0;r<n.length;r++){let i=n[r],a=t[i];a[T]===!1&&(a[T]=!0,a[C]=!0),(a.get||a.set)&&(t[i]={[C]:!0,[T]:!0,[w]:a[w],[E]:e[i]})}return y.create(b(e),t)}else{let t=b(e);if(t!==null&&n)return{...e};let r=y.create(t);return y.assign(r,e)}}function ce(e,t=!1){return de(e)||D(e)||!O(e)?e:(N(e)>1&&y.defineProperties(e,{set:ue,add:ue,clear:ue,delete:ue}),y.freeze(e),t&&M(e,(e,t)=>{ce(t,!0)},!1),e)}function le(){v(2)}var ue={[E]:le};function de(e){return e===null||!L(e)?!0:y.isFrozen(e)}var fe=`MapSet`,B=`Patches`,pe=`ArrayMethods`,V={};function me(e){let t=V[e];return t||v(0,e),t}var H=e=>!!V[e],he,U=()=>he,W=(e,t)=>({drafts_:[],parent_:e,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:H(fe)?me(fe):void 0,arrayMethodsPlugin_:H(pe)?me(pe):void 0});function ge(e,t){t&&(e.patchPlugin_=me(B),e.patches_=[],e.inversePatches_=[],e.patchListener_=t)}function _e(e){ve(e),e.drafts_.forEach(be),e.drafts_=null}function ve(e){e===he&&(he=e.parent_)}var ye=e=>he=W(he,e);function be(e){let t=e[_];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function xe(e,t){t.unfinalizedDrafts_=t.drafts_.length;let n=t.drafts_[0];if(e!==void 0&&e!==n){n[_].modified_&&(_e(t),v(4)),O(e)&&(e=Se(t,e));let{patchPlugin_:r}=t;r&&r.generateReplacementPatches_(n[_].base_,e,t)}else e=Se(t,n);return Ce(t,e,!0),_e(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),e===h?void 0:e}function Se(e,t){if(de(t))return t;let n=t[_];if(!n)return je(t,e.handledSet_,e);if(!Te(n,e))return t;if(!n.modified_)return n.base_;if(!n.finalized_){let{callbacks_:t}=n;if(t)for(;t.length>0;)t.pop()(e);ke(n,e)}return n.copy_}function Ce(e,t,n=!1){!e.parent_&&e.immer_.autoFreeze_&&e.canAutoFreeze_&&ce(t,n)}function we(e){e.finalized_=!0,e.scope_.unfinalizedDrafts_--}var Te=(e,t)=>e.scope_===t,Ee=[];function De(e,t,n,r){let i=z(e),a=e.type_;if(r!==void 0&&P(i,r,a)===t){F(i,r,n,a);return}if(!e.draftLocations_){let t=e.draftLocations_=new Map;M(i,(e,n)=>{if(D(n)){let r=t.get(n)||[];r.push(e),t.set(n,r)}})}let o=e.draftLocations_.get(t)??Ee;for(let e of o)F(i,e,n,a)}function Oe(e,t,n){e.callbacks_.push(function(r){let i=t;if(!i||!Te(i,r))return;r.mapSetPlugin_?.fixSetContents(i);let a=oe(i);De(e,i.draft_??i,a,n),ke(i,r)})}function ke(e,t){if(e.modified_&&!e.finalized_&&(e.type_===3||e.type_===1&&e.allIndicesReassigned_||(e.assigned_?.size??0)>0)){let{patchPlugin_:n}=t;if(n){let r=n.getPath(e);r&&n.generatePatches_(e,r,t)}we(e)}}function Ae(e,t,n){let{scope_:r}=e;if(D(n)){let i=n[_];Te(i,r)&&i.callbacks_.push(function(){ze(e),De(e,n,oe(i),t)})}else O(n)&&e.callbacks_.push(function(){let i=z(e);e.type_===3?i.has(n)&&je(n,r.handledSet_,r):P(i,t,e.type_)===n&&r.drafts_.length>1&&(e.assigned_.get(t)??!1)===!0&&e.copy_&&je(P(e.copy_,t,e.type_),r.handledSet_,r)})}function je(e,t,n){return!n.immer_.autoFreeze_&&n.unfinalizedDrafts_<1||D(e)||t.has(e)||!O(e)||de(e)?e:(t.add(e),M(e,(r,i)=>{if(D(i)){let t=i[_];Te(t,n)&&(F(e,r,oe(t),e.type_),we(t))}else O(i)&&je(i,t,n)}),e)}function Me(e,t){let n=I(e),r={type_:n?1:0,scope_:t?t.scope_:U(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:e,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0},i=r,a=Ne;n&&(i=[r],a=Pe);let{revoke:o,proxy:s}=Proxy.revocable(i,a);return r.draft_=s,r.revoke_=o,[s,r]}var Ne={get(e,t){if(t===_)return e;let n=e.scope_.arrayMethodsPlugin_,r=e.type_===1&&typeof t==`string`;if(r&&n?.isArrayOperationMethod(t))return n.createMethodInterceptor(e,t);let i=z(e);if(!ee(i,t,e.type_))return Ie(e,i,t);let a=i[t];if(e.finalized_||!O(a)||r&&e.operationMethod&&n?.isMutatingArrayMethod(e.operationMethod)&&ae(t))return a;if(a===Fe(e.base_,t)){ze(e);let n=e.type_===1?+t:t,r=Ve(e.scope_,a,e,n);return e.copy_[n]=r}return a},has(e,t){return t in z(e)},ownKeys(e){return Reflect.ownKeys(z(e))},set(e,t,n){let r=Le(z(e),t);if(r?.set)return r.set.call(e.draft_,n),!0;if(!e.modified_){let r=Fe(z(e),t),i=r?.[_];if(i&&i.base_===n)return e.copy_[t]=n,e.assigned_.set(t,!1),!0;if(te(n,r)&&(n!==void 0||ee(e.base_,t,e.type_)))return!0;ze(e),Re(e)}return e.copy_[t]===n&&(n!==void 0||t in e.copy_)||Number.isNaN(n)&&Number.isNaN(e.copy_[t])?!0:(e.copy_[t]=n,e.assigned_.set(t,!0),Ae(e,t,n),!0)},deleteProperty(e,t){return ze(e),Fe(e.base_,t)!==void 0||t in e.base_?(e.assigned_.set(t,!1),Re(e)):e.assigned_.delete(t),e.copy_&&delete e.copy_[t],!0},getOwnPropertyDescriptor(e,t){let n=z(e),r=Reflect.getOwnPropertyDescriptor(n,t);return r&&{[T]:!0,[C]:e.type_!==1||t!==`length`,[w]:r[w],[E]:n[t]}},defineProperty(){v(11)},getPrototypeOf(e){return b(e.base_)},setPrototypeOf(){v(12)}},Pe={};for(let e in Ne){let t=Ne[e];Pe[e]=function(){let e=arguments;return e[0]=e[0][0],t.apply(this,e)}}Pe.deleteProperty=function(e,t){return Pe.set.call(this,e,t,void 0)},Pe.set=function(e,t,n){return Ne.set.call(this,e[0],t,n,e[0])};function Fe(e,t){let n=e[_];return(n?z(n):e)[t]}function Ie(e,t,n){let r=Le(t,n);return r?E in r?r[E]:r.get?.call(e.draft_):void 0}function Le(e,t){if(!(t in e))return;let n=b(e);for(;n;){let e=Object.getOwnPropertyDescriptor(n,t);if(e)return e;n=b(n)}}function Re(e){e.modified_||(e.modified_=!0,e.parent_&&Re(e.parent_))}function ze(e){e.copy_||=(e.assigned_=new Map,se(e.base_,e.scope_.immer_.useStrictShallowCopy_))}var Be=class{constructor(e){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,t,n)=>{if(R(e)&&!R(t)){let n=t;t=e;let r=this;return function(e=n,...i){return r.produce(e,e=>t.call(this,e,...i))}}R(t)||v(6),n!==void 0&&!R(n)&&v(7);let r;if(O(e)){let i=ye(this),a=Ve(i,e,void 0),o=!0;try{r=t(a),o=!1}finally{o?_e(i):ve(i)}return ge(i,n),xe(r,i)}else if(!e||!L(e)){if(r=t(e),r===void 0&&(r=e),r===h&&(r=void 0),this.autoFreeze_&&ce(r,!0),n){let t=[],i=[];me(B).generateReplacementPatches_(e,r,{patches_:t,inversePatches_:i}),n(t,i)}return r}else v(1,e)},this.produceWithPatches=(e,t)=>{if(R(e))return(t,...n)=>this.produceWithPatches(t,t=>e(t,...n));let n,r;return[this.produce(e,t,(e,t)=>{n=e,r=t}),n,r]},ie(e?.autoFreeze)&&this.setAutoFreeze(e.autoFreeze),ie(e?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(e.useStrictShallowCopy),ie(e?.useStrictIteration)&&this.setUseStrictIteration(e.useStrictIteration)}createDraft(e){O(e)||v(8),D(e)&&(e=He(e));let t=ye(this),n=Ve(t,e,void 0);return n[_].isManual_=!0,ve(t),n}finishDraft(e,t){let n=e&&e[_];(!n||!n.isManual_)&&v(9);let{scope_:r}=n;return ge(r,t),xe(void 0,r)}setAutoFreeze(e){this.autoFreeze_=e}setUseStrictShallowCopy(e){this.useStrictShallowCopy_=e}setUseStrictIteration(e){this.useStrictIteration_=e}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(e,t){let n;for(n=t.length-1;n>=0;n--){let r=t[n];if(r.path.length===0&&r.op===`replace`){e=r.value;break}}n>-1&&(t=t.slice(n+1));let r=me(B).applyPatches_;return D(e)?r(e,t):this.produce(e,e=>r(e,t))}};function Ve(e,t,n,r){let[i,a]=ne(t)?me(fe).proxyMap_(t,n):re(t)?me(fe).proxySet_(t,n):Me(t,n);return(n?.scope_??U()).drafts_.push(i),a.callbacks_=n?.callbacks_??[],a.key_=r,n&&r!==void 0?Oe(n,a,r):a.callbacks_.push(function(e){e.mapSetPlugin_?.fixSetContents(a);let{patchPlugin_:t}=e;a.modified_&&t&&t.generatePatches_(a,[],e)}),i}function He(e){return D(e)||v(10,e),Ue(e)}function Ue(e){if(!O(e)||de(e))return e;let t=e[_],n,r=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,n=se(e,t.scope_.immer_.useStrictShallowCopy_),r=t.scope_.immer_.shouldUseStrictIteration()}else n=se(e,!0);return M(n,(e,t)=>{F(n,e,Ue(t))},r),t&&(t.finalized_=!1),n}var We=new Be().produce,Ge=e=>(t,n,r)=>(r.setState=(e,n,...r)=>t(typeof e==`function`?We(e):e,n,...r),e(r.setState,n,r)),Ke=r({fns_data:()=>qe}),qe={hsb2rgb:{fn:`vec3 hsb2rgb( in vec3 c ){
    vec3 rgb = clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),
                             6.0)-3.0)-1.0,
                     0.0,
                     1.0 );
    rgb = rgb*rgb*(3.0-2.0*rgb);
    return c.z * mix(vec3(1.0), rgb, c.y);
}`},rgb2hsb:{fn:`vec3 rgb2hsb( in vec3 c ){
    vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
    vec4 p = mix(vec4(c.bg, K.wz),
                 vec4(c.gb, K.xy),
                 step(c.b, c.g));
    vec4 q = mix(vec4(p.xyw, c.r),
                 vec4(c.r, p.yzx),
                 step(p.x, c.r));
    float d = q.x - min(q.w, q.y);
    float e = 1.0e-10;
    return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)),
                d / (q.x + e),
                q.x);
}`}},Je=r({}),Ye=r({fns_data:()=>Xe}),Xe={hueRotate:{fn:`vec3 hueRotate( in vec3 color , in float offset ){
    vec3 colHSB = rgb2hsb( color );
    colHSB.r += offset;
    colHSB.r = ( colHSB.r > 1.0 ? fract(colHSB.r) : colHSB.r );
    colHSB.r = ( colHSB.r < 0.0 ? 1.0+colHSB.r : colHSB.r );
    return hsb2rgb( colHSB );
}`,externalFns:[`rgb2hsb`,`hsb2rgb`]}},Ze=r({fns_data:()=>Qe}),Qe={palette_random:{fn:`vec3 palette_random( float f, vec3 c_rand ){
    return 0.5 + 0.5*sin( random(f)*2.5 + 3.5 + c_rand);
}`,externalFns:[`random_f_f`]},palette_noise:{fn:`vec3 palette_noise( float t, vec3 a, vec3 b, vec3 c, vec3 d ){
    return a + b*cos( 6.28318*(c*t+d) );
}`}},$e=r({fns_data:()=>et}),et={aspas:{fn:`float aspas( in vec2 pos , in vec2 centro , in float N , in float radio , in float difusion){

  vec2 st = pos-centro;
  // Angle and radius from the current pixel
  float a = atan(st.x,st.y)+PI;
  float r = length(st) / radio;

  // Shaping function that modulate the distance
  return cos( a * N )*difusion*r;
  
}`}},tt=r({fns_data:()=>nt}),nt={hexagono:{fn:`float hexagono( vec2 p, float r )
{
    const vec3 k = vec3(-0.866025404,0.5,0.577350269);
    p = abs(p);
    p -= 2.0*min(dot(k.xy,p),0.0)*k.xy;
    p -= vec2(clamp(p.x, -k.z*r, k.z*r), r);
    return length(p)*sign(p.y);
}`},fillSmooth:{fn:`DEPRECADA float fillSmooth( in float d, in float radio, in float difusion ){
    return 1.0-smoothstep( radio, radio+difusion, d-0.001 );
}`},circulo:{fn:`float circulo( in vec2 p, in float r ){
    return length(p) - r;
}`},cuadrado:{fn:`float cuadrado( in vec2 p, in float b ){
    vec2 d = abs(p)-b;
    return length(max(d,0.0)) + min(max(d.x,d.y),0.0);
}`},bordearDistancia:{fn:`float bordearDistancia(float d,float grueso){
    return grueso/abs(d);
}`},fillDistancia:{fn:`float fillDistancia(float d,float gruesoBorde){
    return 1.-smoothstep(0.001 ,gruesoBorde,d-0.001 );//d;//
}`},repeticionRadialDistancia:{fn:`float repeticionRadialDistancia(float d,float escala,float anim){
    return 0.5+0.5*sin(d*escala+anim);
}`},bloomFill:{fn:`float bloomFill(float brillo, float brilloBase){
    return min(brilloBase/(1.-min(brillo,1.)),1.0);
}`},opRound:{fn:`float opRound( in float d, in float r ){
    return d - r;
}`},opOnion:{fn:`float opOnion( in float d, in float r ){
    return abs(d) - r;
}`},sdSegment:{fn:`float sdSegment( in vec2 p, in vec2 a, in vec2 b )
{
    vec2 pa = p-a, ba = b-a;
    float h = clamp( dot(pa,ba)/dot(ba,ba), 0.0, 1.0 );
    return length( pa - ba*h );
}`},sdRhombus:{fn:`float sdRhombus( in vec2 p, in vec2 b ) 
{
    p = abs(p);
    float h = clamp( ndot(b-2.0*p,b)/dot(b,b), -1.0, 1.0 );
    float d = length( p-0.5*b*vec2(1.0-h,1.0+h) );
    return d * sign( p.x*b.y + p.y*b.x - b.x*b.y );
}`,externalFns:[`ndot`]},sdCircleWave:{fn:`float sdCircleWave( in vec2 p, in float ta, in float tb )
{
    tb = 3.1415927*5.0/6.0*max(tb,0.0001);
    vec2 co = ta*vec2(sin(tb),cos(tb));
    p.x = abs(mod(p.x,co.x*4.0)-co.x*2.0);
    vec2  p1 = p;
    vec2  p2 = vec2(abs(p.x-2.0*co.x),-p.y+2.0*co.y);
    float d1 = ((co.y*p1.x>co.x*p1.y) ? length(p1-co) : abs(length(p1)-ta));
    float d2 = ((co.y*p2.x>co.x*p2.y) ? length(p2-co) : abs(length(p2)-ta));
    return min( d1, d2); 
}`},sdBezier:{fn:`DEPRECADA  float sdBezier( in vec2 pos, in vec2 A, in vec2 B, in vec2 C )
{    
    vec2 a = B - A;
    vec2 b = A - 2.0*B + C;
    vec2 c = a * 2.0;
    vec2 d = A - pos;
    float kk = 1.0/dot(b,b);
    float kx = kk * dot(a,b);
    float ky = kk * (2.0*dot(a,a)+dot(d,b)) / 3.0;
    float kz = kk * dot(d,a);      
    float res = 0.0;
    float p = ky - kx*kx;
    float p3 = p*p*p;
    float q = kx*(2.0*kx*kx-3.0*ky) + kz;
    float h = q*q + 4.0*p3;
    if( h >= 0.0) 
    { 
        h = sqrt(h);
        vec2 x = (vec2(h,-h)-q)/2.0;
        vec2 uv = sign(x)*pow(abs(x), vec2(1.0/3.0));
        float t = clamp( uv.x+uv.y-kx, 0.0, 1.0 );
        res = dot2(d + (c + b*t)*t);
    }
    else
    {
        float z = sqrt(-p);
        float v = acos( q/(p*z*2.0) ) / 3.0;
        float m = cos(v);
        float n = sin(v)*1.732050808;
        vec3  t = clamp(vec3(m+m,-n-m,n-m)*z-kx,0.0,1.0);
        res = min( dot2(d+(c+b*t.x)*t.x),
                   dot2(d+(c+b*t.y)*t.y) );
        // the third root cannot be the closest
        // res = min(res,dot2(d+(c+b*t.z)*t.z));
    }
    return sqrt( res );
}`,externalFns:[`dot2`]},estrella:{fn:`float estrella( in vec2 pos, in vec2 centro, in float r, in float n, in float m){
    // next 4 lines can be precomputed for a given shape
    vec2 p = pos - centro;
    float an = 3.141593/n;
    float en = 3.141593/m;  // m is between 2 and n
    vec2  acs = vec2(cos(an),sin(an));
    vec2  ecs = vec2(cos(en),sin(en)); // ecs=vec2(0,1) for regular polygon

    float bn = mod(atan(p.x,p.y),2.0*an) - an;
    p = length(p)*vec2(cos(bn),abs(sin(bn)));
    p -= r*acs;
    p += ecs*clamp( -dot(p,ecs), 0.0, r*acs.y/ecs.y);
    return length(p)*sign(p.x);
    }`},poligono:{fn:`float poligono( in vec2 pos, in vec2 centro, in float r, in float n){
    // next 4 lines can be precomputed for a given shape
    vec2 p = pos - centro;
    float an = 3.141593/n;
    vec2  acs = vec2(cos(an),sin(an));
    float bn = mod(atan(p.x,p.y),2.0*an) - an;
    p = length(p)*vec2(cos(bn),abs(sin(bn)));
    p -= r*acs;
    p += vec2(0.0,1.0)*clamp( -dot(p,vec2(0.0,1.0)), 0.0, r*acs.y);
    return length(p)*sign(p.x);
}`}},rt=r({fns_data:()=>it}),it={ndot:{fn:`float ndot(vec2 a, vec2 b ) { return a.x*b.x - a.y*b.y; }`},dot2:{fn:`float dot2( in vec2 v ) { return dot(v,v); }`},mapC:{fn:`float mapC( in float x , in float x1 , in float x2 , in float y1 , in float y2 ){
    float valor = (x-x1)/(x2-x1)*(y2-y1)+y1;
    return valor;    
}`},rotate2d:{fn:`mat2 rotate2d(float _angle){
    return mat2(cos(_angle),-sin(_angle),
                sin(_angle),cos(_angle));
}`}},at=r({fns_data:()=>ot}),ot={wave_sine:{fn:`float wave_sine(float in_val, float tiempo, float scale) {
  float phase = fract(in_val * scale + tiempo);
  return sin(phase * 2.0 * PI);
}`},wave_cosine:{fn:`float wave_cosine(float in_val, float tiempo, float scale) {
  float phase = fract(in_val * scale + tiempo);
  return cos(phase * 2.0 * PI);
}`},wave_sawtooth:{fn:`float wave_sawtooth(float in_val, float tiempo, float scale) {
    return 2.0 * fract(in_val * scale + tiempo) - 1.0;
}`},wave_sawtooth_reverse:{fn:`float wave_sawtooth_reverse(float in_val, float tiempo, float scale) {
    return -wave_sawtooth(in_val, tiempo, scale);
}`,externalFns:[`wave_sawtooth`]},wave_square:{fn:`float wave_square(float in_val, float tiempo, float scale) {
    return step(0.5, fract(in_val * scale + tiempo)) * 2.0 - 1.0;
}`},wave_pulse:{fn:`float wave_pulse(float in_val, float tiempo, float scale, float duty) {
    return step(duty, fract(in_val * scale + tiempo)) * -2.0 + 1.0;
}`},wave_triangle:{fn:`float wave_triangle(float in_val, float tiempo, float scale) {
    return 1.0 - 4.0 * abs(fract(in_val * scale + tiempo) - 0.5);
}`},wave_parabola:{fn:`float wave_parabola(float in_val, float tiempo, float scale) {
    float p = fract(in_val * scale + tiempo) - 0.5;
    return 1.0 - 4.0 * (p * p);
}`},wave_trapezoid:{fn:`float wave_trapezoid(float in_val, float tiempo, float scale, float r) {
    float tri = wave_triangle(in_val, tiempo, scale);
    return clamp(tri / r, -1.0, 1.0);
}`,externalFns:[`wave_triangle`]},wave_sine_original:{fn:`float wave_sine_original(float in_val, float tiempo, float scale) {
    return sin(2.0 * PI * (in_val * scale + tiempo));
}`},wave_cosine_original:{fn:`float wave_cosine_original(float in_val, float tiempo, float scale) {
    return cos(2.0 * PI * (in_val * scale + tiempo));
}`},wave_sawtooth_original:{fn:`float wave_sawtooth_original(float in_val, float tiempo, float scale) {
    float ft = in_val * scale + tiempo;
    return 2.0 * (ft - floor(ft + 0.5));
}`},wave_square_original:{fn:`float wave_square_original(float in_val, float tiempo, float scale) {
    return sign(sin(2.0 * PI * (in_val * scale + tiempo)));
}`},wave_triangle_original:{fn:`float wave_triangle_original(float in_val, float tiempo, float scale) {
    float ft = in_val * scale + tiempo;
    return 2.0 * abs(2.0 * (ft - floor(ft + 0.5))) - 1.0;
}`},wave_parabola_original:{fn:`float wave_parabola_original(float in_val, float tiempo, float scale) {
    float saw = (in_val * scale + tiempo) - floor((in_val * scale + tiempo) + 0.5);
    return 1.0 - 4.0 * (saw * saw);
}`}},st=r({fns_data:()=>ct}),ct={opUnion:{fn:`float opUnion( float a, float b )
{
    return min(a,b);
}`},opSubtraction:{fn:`float opSubtraction( float a, float b )
{
    return max(-b,a);
}`},opIntersection:{fn:`float opIntersection( float a, float b )
{
    return max(a,b);
}`},opXor:{fn:`float opXor( float a, float b )
{
    return max(min(a,b),-max(a,b));
}`},opSmoothUnion:{fn:`float opSmoothUnion( float a, float b, float k )
{
    k *= 6.0;
    float h = max( k-abs(a-b), 0.0 )/k;
    return min(a,b) - h*h*h*k*(1.0/6.0);
}`},opSmoothSubtraction:{fn:`float opSmoothSubtraction( float a, float b, float k )
{
    return -opSmoothUnion(-a,b,k);
}`,externalFns:[`opSmoothUnion`]},opSmoothIntersection:{fn:`float opSmoothIntersection( float a, float b, float k )
{
    return -opSmoothUnion(-a,-b,k);
}`,externalFns:[`opSmoothUnion`]}},lt=r({fns_data:()=>ut}),ut={anillos:{fn:`float anillos( in vec2 uv , in vec2 centro , in float ciclo ){
    vec2 st = uv-centro;
    float r = length( st );
    float angulo = mapC( r , 0.0 , ciclo , 0.0 , PI * 2.0);
    return sin( angulo ) * 0.5 + 0.5;
}`,externalFns:[`mapC`]}},dt=r({fns_data:()=>ft}),ft={randomDerivadaNoise:{fn:`vec4 randomDerivadaNoise(vec4 p1, vec4 p2, vec2 seed) {
            return fract(sin(p1*seed.x+p2*seed.y) * 43758.5453);
        }`},derivadaNoise:{fn:`vec2 derivadaNoise( vec2 x ){
    vec2 p = floor( x );
    vec2  f = fract( x );

    vec4 px = p.x + vec4(0.0, 1.0, 0.0, 1.0);
    vec4 py = p.y + vec4(0.0, 0.0, 1.0, 1.0);

    vec4 h0x = randomDerivadaNoise(px, py, vec2(127.1,311.7)) * 2.0 - 1.0;
    vec4 h0y = randomDerivadaNoise(px, py, vec2(269.5,183.3)) * 2.0 - 1.0;

    vec2 ga = vec2(h0x.x, h0y.x);
    vec2 gb = vec2(h0x.y, h0y.y);
    vec2 gc = vec2(h0x.z, h0y.z);
    vec2 gd = vec2(h0x.w, h0y.w);

    float p00 = dot(ga,f);
    float p10 = dot(gb,f-vec2(1.,0.));
    float p01 = dot(gc,f-vec2(0.,1.));
    float p11 = dot(gd,f-vec2(1.,1.));

    vec2 pxy = f*f*f*(f*(f*6.-15.)+10.);
    vec2 dp = 30.*f*f*(f*(f-2.)+1.);
      
    vec2 derivada =  ga 
    + pxy.x*(gb-ga) 
    + pxy.y*(gc-ga) 
    + pxy.x*pxy.y*(ga-gb-gc+gd) 
    + dp * (pxy.yx*(p00-p10-p01+p11) 
    + vec2(p10,p01) - p00);

    return derivada;
}`,externalFns:[`randomDerivadaNoise`]},fbmDerivadaNoise:{fn:`vec2 fbmDerivadaNoise( vec2 x, float H ){    
    float G = exp2(-H);
    float f = 1.0;
    float a = 1.0;
    vec2 dt = vec2(0.0);
    const int numOctaves = 8;
    for( int i=0; i<numOctaves; i++ ){
        vec2 n = derivadaNoise(f*x);
        dt += a*n;
        f *= 2.0;
        a *= G;
    }
    return 0.3+0.5*vec2(dt);
}`,externalFns:[`derivadaNoise`]}},pt=r({fns_data:()=>mt}),mt={freqMod:{fn:`vec2 freqMod( in vec2 uv , in vec2 freq , in vec2 fase , in vec2 amplitud ){
    vec2 correccion = amplitud*0.5;
    return sin( uv * freq * PI + fase )*correccion+correccion;
}`},freqModFloat:{fn:`float freqModFloat( in float in_val , in float onda, in float B, in float amplitud ){
    return amplitud*cos( in_val*2.0*PI + onda*B );
}`}},ht=r({fns_data:()=>gt}),gt={lineas:{fn:`float lineas(in vec2 pos, float b, float escala ){
    float scale = escala-1.0;
    pos *= scale;
    return smoothstep(0.0,.5+b*.5,abs((sin(pos.x*3.1415)+b*2.0))*.5);
}`}},_t=r({fns_data:()=>vt}),vt={madera:{fn:`float madera( in vec2 pos , in float tiempo , in float escala , in float detalle ){
    float ns = simplex( vec3(pos, tiempo) * escala );
	  return lineas( pos+ns , 0.5 , escala * detalle );
}`,externalFns:[`simplex3D`,`lineas`]}},yt=r({fns_data:()=>bt}),bt={noise3D:{fn:`float noise( vec3 x ){
    vec3 p = floor( x );
    vec3  f = fract( x );

    float p000 = random(p);
    float p100 = random(p+vec3(1.,0.,0.));
    float p010 = random(p+vec3(0.,1.,0.));
    float p110 = random(p+vec3(1.,1.,0.));
    float p001 = random(p+vec3(0.,0.,1.));
    float p101 = random(p+vec3(1.,0.,1.));
    float p011 = random(p+vec3(0.,1.,1.));
    float p111 = random(p+vec3(1.,1.,1.));
    
    vec3 pxyz = f*f*f*(f*(f*6.-15.)+10.);

    float cb10 = mix(p000, p100, pxyz.x);
    float cb20 = mix(p010, p110, pxyz.x);
    float cb1 = mix(cb10, cb20, pxyz.y);
    float cb11 = mix(p001, p101, pxyz.x);
    float cb21 = mix(p011, p111, pxyz.x);
    float cb2 = mix(cb11, cb21, pxyz.y);
    return mix(cb1, cb2, pxyz.z);
}`,externalFns:[`random_f_v3`]},fbmPerlin3D:{fn:`float fbmPerlin( vec3 x, float H ){    
    float G = exp2(-H);
    float f = 1.0;
    float a = 1.0;
    float t = 0.0;
    const int numOctaves = 8;
    for( int i=0; i<numOctaves; i++ ){
        t += a*perlin(f*x);
        f *= 2.0;
        a *= G;
    }
    float m = 0.8+6.0*pow(0.07,H);
    float n = 0.6+1.*pow(0.0065,H);
    t = n*(2.1*t/m-1.0);
    return t;
}`,externalFns:[`perlin3D`]},perlin3D:{fn:`float perlin( vec3 x ){
    vec3 p = floor( x );
    vec3 f = fract( x );

    vec3 ga = -1.0+2.0*random(p);
    vec3 gb = -1.0+2.0*random(p+vec3(1.,0.,0.));
    vec3 gc = -1.0+2.0*random(p+vec3(0.,1.,0.));
    vec3 gd = -1.0+2.0*random(p+vec3(1.,1.,0.));
    vec3 ge = -1.0+2.0*random(p+vec3(0.,0.,1.));
    vec3 gf = -1.0+2.0*random(p+vec3(1.,0.,1.));
    vec3 gg = -1.0+2.0*random(p+vec3(0.,1.,1.));
    vec3 gh = -1.0+2.0*random(p+vec3(1.,1.,1.));

    float p000 = dot(ga,f);
    float p100 = dot(gb,f-vec3(1.,0.,0.));
    float p010 = dot(gc,f-vec3(0.,1.,0.));
    float p110 = dot(gd,f-vec3(1.,1.,0.));
    float p001 = dot(ge,f-vec3(0.,0.,1.));
    float p101 = dot(gf,f-vec3(1.,0.,1.));
    float p011 = dot(gg,f-vec3(0.,1.,1.));
    float p111 = dot(gh,f-vec3(1.,1.,1.));
    
    vec3 pxyz = f*f*f*(f*(f*6.-15.)+10.);

    float cb10 = mix(p000, p100, pxyz.x);
    float cb20 = mix(p010, p110, pxyz.x);
    float cb1 = mix(cb10, cb20, pxyz.y);
    float cb11 = mix(p001, p101, pxyz.x);
    float cb21 = mix(p011, p111, pxyz.x);
    float cb2 = mix(cb11, cb21, pxyz.y);
    return 0.5+0.8*mix(cb1, cb2, pxyz.z);

}`,externalFns:[`random_v3_v3`]}},xt=r({fns_data:()=>St}),St={randomSeed_f:{fn:`float randomSeed(float co, float seed) {
  return fract(sin(dot(co,seed)) * 43758.5453);
}`},randomSeed_v2:{fn:`float randomSeed(vec2 co, vec2 seed) {
      return fract(sin(dot(co, seed)) * 43758.5453);
    }`},randomSeed_v3:{fn:`float randomSeed(vec3 co, vec3 seed) {
  return fract(sin(dot(co,seed)) * 43758.5453);
}`},randomSeed_v4:{fn:`float randomSeed(vec4 co, vec4 seed) {
        return fract(sin(dot(co, seed)) * 43758.5453);
      }`},random_f_f:{fn:`float random(float co) {
  return randomSeed(co,12.9898);
}`,externalFns:[`randomSeed_f`]},random_f_v2:{fn:`float random(vec2 co) {
      return randomSeed(co, vec2(12.9898, 78.233));
    }`,externalFns:[`randomSeed_v2`]},random_f_v3:{fn:`float random(vec3 co) {
      return randomSeed(co, vec3(12.9898, 78.233, 8.573));
    }`,externalFns:[`randomSeed_v3`]},random_v2_v2:{fn:`vec2 random(vec2 co) {
        return vec2(randomSeed(co, vec2(12.9898, 78.233)),
          randomSeed(co, vec2(5.9898, 40.233)));
      }`,externalFns:[`randomSeed_v2`]},random_v3_v3:{fn:`vec3 random(vec3 co) {
      return vec3(randomSeed(co, vec3(12.9898, 78.233, 8.573)),
        randomSeed(co, vec3(5.9898, 40.233, 8.573)),
        randomSeed(co, vec3(19.4535, 20.233, 8.573)));
    }`,externalFns:[`randomSeed_v3`]}},Ct=r({fns_data:()=>wt}),wt={simplex3D:{fn:`//based on Inigo Quilez inplementation https://www.shadertoy.com/view/Msf3WH
float simplex( in vec3 p){
  const float K1 = 0.3333; // Skew factor
  const float K2 = 0.1666; // Unskew factor

    vec3 i = floor(p + (p.x + p.y + p.z) * K1);
    vec3 a = p - i + (i.x + i.y + i.z) * K2;
    vec3 g = step(a.yzx, a.xyz);
    vec3 l = 1.0 - g;
    vec3 o1 = min(g.xyz, l.zxy);
    vec3 o2 = max(g.xyz, l.zxy);
    vec3 b = a - o1 + K2;
    vec3 c = a - o2 + 2.0 * K2;
    vec3 d = a - 1.0 + 3.0 * K2;
    vec4 h = max(0.5 - vec4(dot(a, a), dot(b, b), dot(c, c), dot(d, d)), 0.0);
    vec4 n = h * h * h * h * vec4(
    dot(a, -1.0 + 2.0 * random(i)),
    dot(b, -1.0 + 2.0 * random(i + o1)),
    dot(c, -1.0 + 2.0 * random(i + o2)),
    dot(d, -1.0 + 2.0 * random(i + 1.0))
  );
  return (dot(n, vec4(70.0)) + 1.) / 2.0;
}`,externalFns:[`random_v3_v3`]},fbmSimplex3D:{fn:`float fbmSimplex(vec3 x, float H) {    
    float G = exp2(-H);
    float f = 1.0;
    float a = 1.0;
    float t = 0.0;
    const int numOctaves = 8;
    for (int i = 0; i < numOctaves; i++ ) {
      t += a * simplex(f * x);
      f *= 2.0;
      a *= G;
    }
    float m = 0.8 + 6.0 * pow(0.07, H);
    float n = 0.6 + 1. * pow(0.0065, H);
    t = n * (2.1 * t / m - 1.0);
    return t;
  }`,externalFns:[`simplex3D`]}},Tt=r({fns_data:()=>Et}),Et={voronoi:{fn:`float voronoi( vec2 uv, float tiempo ){
    vec2 p = floor( uv );
    vec2  f = fract( uv );

    float res = 8.0;
    for( int j=-1; j<=1; j++ )
    for( int i=-1; i<=1; i++ )
    {
        vec2 b = vec2( i, j );
		vec2 o = random(p+b);
		o = 0.5 + 0.5*sin( tiempo + 6.2831*o );   	
        vec2 r = b-f+o;
        float d = dot(r,r);
  		res = min( res,d );
    }
    return res;
}`,externalFns:[`random_v2_v2`]}},Dt=r({fns_data:()=>Ot}),Ot={repRadial_norm_cuad:{fn:`vec2 repRadial_norm_cuad( vec2 st, float segmentCount ){
    float r = length(st);
    float a = atan(st.y,st.x);
    vec2 uv = vec2(fract(segmentCount/TAU*a),-1.0+2.0*r);
    uv.x = -1.0+2.0*uv.x;
    return uv;
}`},repRadial_norm:{fn:`vec2 repRadial_norm( vec2 st, float segmentCount ){
    float r = length(st);
    float a = atan(st.y,st.x);
    vec2 uv = vec2(fract(segmentCount/TAU*a),r);
    return uv;
}`}},kt=r({fns_data:()=>At}),At={polar:{fn:`vec2 polar( in vec2 uv, in vec2 centro , in float rotacion ){
    vec2 st = uv-centro;
    // Angle and radius from the current pixel
    float a = (atan(st.x,st.y)+PI)/(2.0*PI);
    float r = length( st );
    return vec2( a+rotacion , r );    
}`}},jt=r({fns_data:()=>Mt}),Mt={grilla:{fn:`vec2 grilla( in vec2 uv , in float repX , in float repY ){
    vec2 pos = uv * vec2( repX , repY );
    return fract( pos );
}`},grillaCentrada:{fn:`vec2 grillaCentrada( in vec2 uv , in float repX , in float repY ){
    vec2 pos = uv * vec2( repX , repY );
    return -1.0+2.0*fract( pos );
}`},opRepetition:{fn:`vec2 opRepetition( in vec2 uv, in vec2 separacion ){
    return uv - separacion * round(uv / separacion);
}`},opLimitedRepetition:{fn:`vec2 opLimitedRepetition( in vec2 uv, in vec2 separacion, in vec2 repeticiones, in vec2 offset ){
    vec2 pos = uv + offset * repeticiones * separacion;
    return pos - separacion * clamp(round(pos / separacion), vec2(0.0), repeticiones);
}`}},Nt=r({fns_data:()=>Pt}),Pt={rotate:{fn:`vec2 rotate( in vec2 uv , in float rotacion , in vec2 centro ){
    vec2 res = uv-centro;
    res = rotate2d( rotacion ) * res;
    return res+centro;
}`,externalFns:[`rotate2d`]}},Ft=r({fns_data:()=>It}),It={scrollX:{fn:`vec2 scrollX( in vec2 uv , in float offset ){
    vec2 n = uv;
    n.x = fract( n.x + offset );
    n.x = ( n.x<0.0 ? n.x+1.0 : n.x );
    return n;
}`},scrollY:{fn:`vec2 scrollY( in vec2 uv , in float offset ){
    vec2 n = uv;
    n.y = fract( n.y + offset );
    n.y = ( n.y<0.0 ? n.y+1.0 : n.y );
    return n;
}`}},Lt=r({fns_data:()=>Rt}),Rt={symetryX:{fn:`vec2 symetryX( in vec2 uv, in vec2 centro ){
    vec2 p = uv - centro;
    p.x = abs(p.x);
    return p + centro;
}`},symetryY:{fn:`vec2 symetryY( in vec2 uv, in vec2 centro ){
    vec2 p = uv - centro;
    p.y = abs(p.y);
    return p + centro;
}`}},zt=Object.assign({"/src/data/definitions/functions/color/convert_color.js":Ke,"/src/data/definitions/functions/color/create_color.js":Je,"/src/data/definitions/functions/color/hueRotate.fn.js":Ye,"/src/data/definitions/functions/color/paletas.fn.js":Ze,"/src/data/definitions/functions/figuras/aspas.fn.js":$e,"/src/data/definitions/functions/figuras/geom2D.fn.js":tt,"/src/data/definitions/functions/math.fn.js":rt,"/src/data/definitions/functions/ondas/ondas.fn.js":at,"/src/data/definitions/functions/sdf/combSDF.fn.js":st,"/src/data/definitions/functions/textures/anillos.fn.js":lt,"/src/data/definitions/functions/textures/derivada.fn.js":dt,"/src/data/definitions/functions/textures/freqmod.fn.js":pt,"/src/data/definitions/functions/textures/lineas.fn.js":ht,"/src/data/definitions/functions/textures/madera.fn.js":_t,"/src/data/definitions/functions/textures/noise.fn.js":yt,"/src/data/definitions/functions/textures/random.fn.js":xt,"/src/data/definitions/functions/textures/simplex.fn.js":Ct,"/src/data/definitions/functions/textures/voronoi.fn.js":Tt,"/src/data/definitions/functions/transform/kaleido.fn.js":Dt,"/src/data/definitions/functions/transform/polar.fn.js":kt,"/src/data/definitions/functions/transform/repetir.fn.js":jt,"/src/data/definitions/functions/transform/rotate.fn.js":Nt,"/src/data/definitions/functions/transform/scroll.fn.js":Ft,"/src/data/definitions/functions/transform/symetry.fn.js":Lt}),Bt={};Object.values(zt).forEach(e=>{e.fns_data&&Object.assign(Bt,e.fns_data)});function Vt(e,t,n){let r=n[0]?.tab||`Andragon`;return{id:`cat_${e}`,type:`category`,cat_name:t,tab:r,description:`Collection of ${t} operations.`,subDefinitions:n,name:``,inputs:[],outputs:[]}}var Ht=Vt(`blend(color)`,`Mezclas(color)`,[{id:`blend_add`,type:`blend(color)`,name:`Aditivo`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`},{name:`factor`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = min(${colorA} * ${factor} + ${colorB}, vec3(1.0));"},{id:`blend_subs`,type:`blend(color)`,name:`Substractivo`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`},{name:`factor`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = max(${colorA} - ${colorB} * ${factor}, vec3(0.0));"},{id:`blend_oscuro`,type:`blend(color)`,name:`Más Oscuro`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`},{name:`factor`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = min(${colorA} * ${factor}, ${colorB});"},{id:`blend_claro`,type:`blend(color)`,name:`Más Claro`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`},{name:`factor`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = max(${colorA} * ${factor}, ${colorB});"},{id:`blend_diferencia`,type:`blend(color)`,name:`Diferencia`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = abs(${colorB} - ${colorA});"},{id:`blend_exclusion`,type:`blend(color)`,name:`Exclusión`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = ${colorB} + ${colorA} - 2.0 * ${colorB} * ${colorA};"},{id:`blend_multiplicar`,type:`blend(color)`,name:`Multiplicar`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = ${colorA} * ${colorB};"},{id:`blend_trama`,type:`blend(color)`,name:`Trama`,inputs:[{name:`colorA`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`colorB`,type:`vec3`,default_value:`1.0|1.0|1.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = vec3(1.0) - (vec3(1.0) - ${colorA}) * (vec3(1.0) - ${colorB});"}]),Ut=Vt(`color`,`Color`,[{id:`gen_color`,name:`Color`,type:`color`,inputs:[{name:`color`,type:`vec3`,default_value:`0.0|0.0|0.0`,isColor:!0}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = ${color};",glslFunction:[]},{id:`colPaleta_continua`,name:`Paleta Continua`,type:`color`,inputs:[{name:`valor`,type:`float`},{name:`a`,type:`vec3`,default_value:`0.1|0.2|0.3`},{name:`b`,type:`vec3`,default_value:`0.5|0.4|0.3`},{name:`c`,type:`vec3`,default_value:`0.5|0.5|0.5`},{name:`d`,type:`vec3`,default_value:`0.8|0.2|0.9`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = palette_noise( ${valor} , ${a} , ${b} , ${c} , ${d} );",glslFunction:[`palette_noise`]},{id:`colPaleta_aleatoria`,name:`Paleta Aleatoria`,type:`color`,inputs:[{name:`valor`,type:`float`},{name:`semilla`,type:`vec3`,default_value:`0.1|0.2|0.3`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = palette_random( ${valor} , ${semilla} );",glslFunction:[`palette_random`]}]),Wt=Vt(`comb(SDF)`,`Comb(SDF)`,[{id:`sdf_op_union`,type:`comb(sdf)`,name:`Unión`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opUnion( ${in_A} , ${in_B} );",glslFunction:[`opUnion`]},{id:`sdf_op_subtraction`,type:`comb(sdf)`,name:`Sustracción`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opSubtraction( ${in_A} , ${in_B} );",glslFunction:[`opSubtraction`]},{id:`sdf_op_intersection`,type:`comb(sdf)`,name:`Intersección`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opIntersection( ${in_A} , ${in_B} );",glslFunction:[`opIntersection`]},{id:`sdf_op_xor`,type:`comb(sdf)`,name:`Xor`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opXor( ${in_A} , ${in_B} );",glslFunction:[`opXor`]},{id:`sdf_op_smooth_union`,type:`comb(sdf)`,name:`Unión Suave`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`},{name:`k`,type:`float`,default_value:`0.1`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opSmoothUnion( ${in_A} , ${in_B} , ${k} );",glslFunction:[`opSmoothUnion`]},{id:`sdf_op_smooth_subtraction`,type:`comb(sdf)`,name:`Sustracción Suave`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`},{name:`k`,type:`float`,default_value:`0.1`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opSmoothSubtraction( ${in_A} , ${in_B} , ${k} );",glslFunction:[`opSmoothSubtraction`]},{id:`sdf_op_smooth_intersection`,type:`comb(sdf)`,name:`Intersección Suave`,inputs:[{name:`in_A`,type:`float`,default_value:`0.0`},{name:`in_B`,type:`float`,default_value:`0.0`},{name:`k`,type:`float`,default_value:`0.1`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opSmoothIntersection( ${in_A} , ${in_B} , ${k} );",glslFunction:[`opSmoothIntersection`]}]),Gt=Vt(`coords`,`Coords`,[{id:`uv_centrada_cuadrada`,type:`coord`,name:`UV Centrada Cuad.`,inputs:[],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = (gl_FragCoord.xy - u_resolution*0.5)/u_resolution.y;",uniforms:[`u_resolution`]},{id:`uv_normalizada`,type:`coord`,name:`UV Normalizada`,inputs:[],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = gl_FragCoord.xy/u_resolution;",uniforms:[`u_resolution`]},{id:`uv_cuadrada`,type:`coord`,name:`UV Cuadrada`,inputs:[],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = gl_FragCoord.xy / u_resolution.y;",uniforms:[`u_resolution`]},{id:`uv_centrada`,type:`coord`,name:`UV Centrada`,inputs:[],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = (gl_FragCoord.xy/u_resolution)-0.5;",uniforms:[`u_resolution`]}]),Kt=Vt(`mods(color)`,`Mods(color)`,[{id:`colHueRotate`,type:`mod(color)`,name:`Rotar Tono (Hue)`,inputs:[{name:`color`,type:`vec3`},{name:`offset`,type:`float`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = hueRotate( ${color} , ${offset} );",glslFunction:[`hueRotate`]},{id:`filt_vec3_hsb2rgb`,type:`mod(color)`,name:`HSB a RGB`,inputs:[{name:`HSB`,type:`vec3`,default_value:`1|1|1`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = hsb2rgb( ${HSB} );",glslFunction:[`hsb2rgb`]},{id:`filt_vec3_rgb2hsb`,type:`mod(color)`,name:`RGB a HSB`,inputs:[{name:`RGB`,type:`vec3`,default_value:`1|1|1`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = rgb2hsb( ${RGB} );",glslFunction:[`rgb2hsb`]}]),qt=Vt(`mods(UV)`,`Mods(UV)`,[{id:`trns_vec2_mover`,type:`mod(uv)`,name:`Mover`,inputs:[{name:`uv`,type:`vec2`},{name:`offset`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = vec2((${uv}).x - (${offset}).x, (${uv}).y + (${offset}).y);"},{id:`trns_vec2_escalar`,type:`mod(uv)`,name:`Escalar`,inputs:[{name:`uv`,type:`vec2`},{name:`escala`,type:`vec2`,default_value:`1.0|1.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = ${uv} / ${escala};"},{id:`trns_vec2_rotate`,type:`mod(uv)`,name:`Girar`,inputs:[{name:`uv`,type:`vec2`},{name:`rotacion`,type:`float`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = rotate( ${uv} , ${rotacion} ,  ${centro} );",glslFunction:[`rotate`]},{id:`trns_vec2_op_repetition`,type:`mod(uv)`,name:`Repetición`,inputs:[{name:`uv`,type:`vec2`},{name:`separacion`,type:`vec2`,default_value:`0.5|0.5`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = opRepetition( ${uv} , ${separacion} );",glslFunction:[`opRepetition`]},{id:`trns_vec2_op_limited_repetition`,type:`mod(uv)`,name:`Repetición Limitada`,inputs:[{name:`uv`,type:`vec2`},{name:`separacion`,type:`vec2`,default_value:`0.5|0.5`},{name:`repeticiones`,type:`vec2`,default_value:`2.0|2.0`},{name:`offset`,type:`vec2`,default_value:`0.5|0.5`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = opLimitedRepetition( ${uv} , ${separacion} , ${repeticiones} , ${offset} );",glslFunction:[`opLimitedRepetition`]},{id:`trns_vec2_symetry_x`,type:`mod(uv)`,name:`Simetría X`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = symetryX( ${uv} , ${centro} );",glslFunction:[`symetryX`]},{id:`trns_vec2_symetry_y`,type:`mod(uv)`,name:`Simetría Y`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = symetryY( ${uv} , ${centro} );",glslFunction:[`symetryY`]},{id:`trns_vec2_grila_centro`,type:`mod(uv)`,name:`Grilla (centro)`,inputs:[{name:`uv`,type:`vec2`},{name:`columnas`,type:`float`,default_value:`3.0`},{name:`filas`,type:`float`,default_value:`3.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = grillaCentrada( ${uv} , ${columnas} , ${filas} );",glslFunction:[`grillaCentrada`]},{id:`trns_vec2_grilla_esquina`,type:`mod(uv)`,name:`Grilla (esquina)`,inputs:[{name:`uv`,type:`vec2`},{name:`columnas`,type:`float`,default_value:`3.0`},{name:`filas`,type:`float`,default_value:`3.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = grilla( ${uv} , ${columnas} , ${filas} );",glslFunction:[`grilla`]},{id:`uv_radial_norm_centrada`,type:`mod(uv)`,name:`Radial Centrado`,inputs:[{name:`uv`,type:`vec2`},{name:`segmentos`,type:`float`,default_value:`6.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = repRadial_norm_cuad( ${uv}, ${segmentos} );",glslFunction:[`repRadial_norm_cuad`]},{id:`uv_radial_norm`,type:`mod(uv)`,name:`Radial`,inputs:[{name:`uv`,type:`vec2`},{name:`segmentos`,type:`float`,default_value:`6.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = repRadial_norm( ${uv}, ${segmentos} );",glslFunction:[`repRadial_norm`]},{id:`gen_float_distorcion`,type:`mod(uv)`,name:`Distorcion (Noise)`,inputs:[{name:`uv`,type:`vec2`},{name:`escala`,type:`float`,default_value:`2.0`},{name:`H`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`vec2`}],codeTemplate:"${return} = fbmDerivadaNoise(${uv}*${escala} , ${H});",glslFunction:[`fbmDerivadaNoise`]}]),Jt=Vt(`ondas`,`Ondas`,[{id:`wave_sine`,type:`ondas`,name:`Seno`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_sine( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_sine`]},{id:`wave_cosine`,type:`ondas`,name:`Coseno`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_cosine( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_cosine`]},{id:`wave_sawtooth`,type:`ondas`,name:`Diente de Sierra`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_sawtooth( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_sawtooth`]},{id:`wave_sawtooth_reverse`,type:`ondas`,name:`Sierra Inversa`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_sawtooth_reverse( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_sawtooth_reverse`]},{id:`wave_square`,type:`ondas`,name:`Cuadrada`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_square( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_square`]},{id:`wave_pulse`,type:`ondas`,name:`Pulso`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`},{name:`duty`,type:`float`,default_value:`0.5`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_pulse( ${in} , ${tiempo} , ${scale} , ${duty} );",glslFunction:[`wave_pulse`]},{id:`wave_triangle`,type:`ondas`,name:`Triangular`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_triangle( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_triangle`]},{id:`wave_parabola`,type:`ondas`,name:`Parabólica`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_parabola( ${in} , ${tiempo} , ${scale} );",glslFunction:[`wave_parabola`]},{id:`wave_trapezoid`,type:`ondas`,name:`Trapezoidal`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`tiempo`,type:`float`,default_value:`0.0`},{name:`scale`,type:`float`,default_value:`1.0`},{name:`r`,type:`float`,default_value:`0.25`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = wave_trapezoid( ${in} , ${tiempo} , ${scale} , ${r} );",glslFunction:[`wave_trapezoid`]}]),Yt=Vt(`Ops(distancia)`,`Ops(distancia)`,[{id:`gen2D_float_borde`,type:`op(distancia)`,name:`Borde`,inputs:[{name:`distancia`,type:`float`},{name:`grueso`,type:`float`,default_value:`0.001`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = bordearDistancia( ${distancia} , ${grueso} );",glslFunction:[`bordearDistancia`]},{id:`gen2D_float_bloom`,type:`op(distancia)`,name:`Bloom`,inputs:[{name:`distancia`,type:`float`},{name:`brillo`,type:`float`,default_value:`0.1`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = bloomFill( ${distancia} , ${brillo} );",glslFunction:[`bloomFill`]},{id:`gen2D_float_onion`,type:`op(distancia)`,name:`Onion`,inputs:[{name:`distancia`,type:`float`},{name:`grueso`,type:`float`,default_value:`0.05`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opOnion( ${distancia} , ${grueso} );",glslFunction:[`opOnion`]},{id:`gen2D_float_relleno`,type:`op(distancia)`,name:`Relleno`,inputs:[{name:`distancia`,type:`float`},{name:`grueso`,type:`float`,default_value:`0.001`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = fillDistancia( ${distancia} , ${grueso} );",glslFunction:[`fillDistancia`]},{id:`gen2D_float_repRadial`,type:`op(distancia)`,name:`Repetición Radial`,inputs:[{name:`distancia`,type:`float`},{name:`escala`,type:`float`,default_value:`6.0`},{name:`anim`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = repeticionRadialDistancia( ${distancia} , ${escala} , ${anim} );",glslFunction:[`repeticionRadialDistancia`]},{id:`gen2D_float_round`,type:`op(distancia)`,name:`Redondear`,inputs:[{name:`distancia`,type:`float`},{name:`radio`,type:`float`,default_value:`0.05`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = opRound( ${distancia} , ${radio} );",glslFunction:[`opRound`]}]),Xt=[Gt,qt,Vt(`sdf`,`Sdf`,[{id:`gen2D_float_circulo`,type:`sdf`,name:`Círculo`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`radio`,type:`float`,default_value:`0.25`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = circulo( ${uv}-${centro} , ${radio} );",glslFunction:[`circulo`]},{id:`gen2D_float_cuadrado`,type:`sdf`,name:`Cuadrado`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`radio`,type:`float`,default_value:`0.25`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = cuadrado( ${uv}-${centro} , ${radio} );",glslFunction:[`cuadrado`]},{id:`gen_float_estrella`,type:`sdf`,name:`Estrella`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`lados`,type:`float`,default_value:`5.0`},{name:`radio`,type:`float`,default_value:`0.5`},{name:`puntiagudo`,type:`float`,default_value:`3.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = estrella( ${uv} , ${centro} , ${radio} , ${lados}, ${puntiagudo} );",glslFunction:[`estrella`]},{id:`gen2D_float_hexagono`,type:`sdf`,name:`Hexágono`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`radio`,type:`float`,default_value:`0.25`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = hexagono( ${uv}-${centro} , ${radio} );",glslFunction:[`hexagono`]},{id:`gen2D_float_ondaCirc`,type:`sdf`,name:`Onda Circular`,inputs:[{name:`uv`,type:`vec2`},{name:`radio`,type:`float`,default_value:`0.5`},{name:`union`,type:`float`,default_value:`0.99`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = sdCircleWave( ${uv} , ${radio} , ${union} );",glslFunction:[`sdCircleWave`]},{id:`gen_float_poligono`,type:`sdf`,name:`Polígono`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`lados`,type:`float`,default_value:`5.0`},{name:`radio`,type:`float`,default_value:`0.5`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = poligono( ${uv} , ${centro} , ${radio} , ${lados} );",glslFunction:[`poligono`]},{id:`gen_float_aspas`,type:`sdf`,name:`Aspas`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`lados`,type:`float`,default_value:`6.0`},{name:`radio`,type:`float`,default_value:`0.5`},{name:`difusion`,type:`float`,default_value:`0.5`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = aspas( ${uv} , ${centro} , ${lados} , ${radio} , ${difusion} );",glslFunction:[`aspas`]},{id:`gen2D_float_rombo`,type:`sdf`,name:`Rombo`,inputs:[{name:`uv`,type:`vec2`},{name:`centro`,type:`vec2`,default_value:`0.0|0.0`},{name:`diagonales`,type:`vec2`,default_value:`0.2|0.3`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = sdRhombus( ${uv}-${centro} , ${diagonales} );",glslFunction:[`sdRhombus`]},{id:`gen2D_float_segmento`,type:`sdf`,name:`Segmento/Línea`,inputs:[{name:`uv`,type:`vec2`},{name:`puntoA`,type:`vec2`,default_value:`0.0|-0.25`},{name:`puntoB`,type:`vec2`,default_value:`0.0|0.25`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = sdSegment( ${uv} , ${puntoA} , ${puntoB} );",glslFunction:[`sdSegment`]}]),Yt,Wt,Vt(`textures`,`Textures`,[{id:`gen_float_fbm_perlin`,type:`texture`,name:`fbm(Perlin)`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`},{name:`H`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = fbmPerlin(vec3(${uv}, ${tiempo}) * ${escala}, ${H});",glslFunction:[`fbmPerlin3D`]},{id:`gen_float_fbm_simplex`,type:`texture`,name:`fbm(Simplex)`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`},{name:`H`,type:`float`,default_value:`1.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = fbmSimplex(vec3(${uv}, ${tiempo}) * ${escala}, ${H});",glslFunction:[`fbmSimplex3D`]},{id:`gen_float_madera`,type:`texture`,name:`Madera`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`},{name:`detalle`,type:`float`,default_value:`2.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = madera( ${uv} , ${tiempo} , ${escala} , ${detalle} );",glslFunction:[`madera`]},{id:`gen_float_noise`,type:`texture`,name:`Noise`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = noise(vec3(${uv}, ${tiempo}) * ${escala});",glslFunction:[`noise3D`]},{id:`gen_float_perlin`,type:`texture`,name:`Perlin`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = perlin(vec3(${uv}, ${tiempo}) * ${escala});",glslFunction:[`perlin3D`]},{id:`gen_float_simplex`,type:`texture`,name:`Simplex`,inputs:[{name:`uv`,type:`vec2`},{name:`tiempo`,type:`float`},{name:`escala`,type:`float`,default_value:`5.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = simplex(vec3(${uv}, ${tiempo}) * ${escala});",glslFunction:[`simplex3D`]},{id:`gen_float_voronoi`,type:`texture`,name:`Voronoi`,inputs:[{name:`uv`,type:`vec2`},{name:`escala`,type:`float`,default_value:`5.0`},{name:`tiempo`,type:`float`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = voronoi( ${uv}*${escala}, ${tiempo});",glslFunction:[`voronoi`]}]),Jt,Ut,Kt,Ht],Zt=r({default:()=>Qt}),Qt={"Math f(x,y)":{name:`Math f(x,y)`,main:{inputs:{a:{type:`genType`},b:{type:`genType`}},output:{return:{type:`genType`}}},fields:[{operation:`sumar`,template:"${a} + ${b};"},{operation:`restar`,template:"${a} - ${b};"},{operation:`multiplicar`,template:"${a} * ${b};"},{operation:`dividir`,template:"${a} / ${b};"},{operation:`potencia`,template:"pow(${a},${b});"},{operation:`modulo`,template:"mod(${a},${b});"},{operation:`raiz`,template:"pow(${a}, 1.0/${b});"},{operation:`min`,template:"min(${a},${b});"},{operation:`max`,template:"max(${a},${b});"},{operation:`step`,template:"step(${a},${b});"},{operation:`distance`,template:"distance(${a},${b});",output:{return:{type:`float`}}},{operation:`dot`,template:"dot(${a},${b});",output:{return:{type:`float`}}},{operation:`cross`,template:"cross(${a},${b});",inputs:{a:{type:`vec3`},b:{type:`vec3`}},output:{return:{type:`vec3`}}},{operation:`atan`,template:"atan(${a},${b});"}]}},$t=r({default:()=>en}),en={"Math f(x)":{name:`Math f(x)`,main:{inputs:{x:{type:`genType`}},output:{return:{type:`genType`}}},fields:[{operation:`abs`,template:"abs(${x});"},{operation:`fract`,template:"fract(${x});"},{operation:`round`,template:"round(${x});"},{operation:`floor`,template:"floor(${x});"},{operation:`sign`,template:"sign(${x});"},{operation:`sqrt`,template:"sqrt(${x});"},{operation:`length`,template:"length(${x});",output:{return:{type:`float`}}},{operation:`ceil`,template:"ceil(${x});"},{operation:`normalize`,template:"normalize(${x});"},{operation:`cos`,template:"cos(${x});"},{operation:`sin`,template:"sin(${x});"},{operation:`degrees`,template:"degrees(${x});"},{operation:`radians`,template:"radians(${x});"}]}},tn=r({default:()=>nn}),nn={"Math f(x,y,z)":{name:`Math f(x,y,z)`,main:{inputs:{x:{type:`genType`},y:{type:`genType`},z:{type:`genType`}},output:{return:{type:`genType`}}},fields:[{operation:`mix`,template:"mix(${x}, ${y}, ${z});"},{operation:`clamp`,template:"clamp(${x}, ${y}, ${z});"},{operation:`smoothstep`,template:"smoothstep(${x}, ${y}, ${z});"}]}},rn=Object.assign({"./math.defs.ts":Zt,"./math_fx.defs.ts":$t,"./math_fxyz.defs.ts":tn}),an={};Object.entries(rn).forEach(([e,t])=>{let n=e.split(`/`),r=n[n.length-1].replace(`.defs.ts`,``),i=t.default||{},a=Object.values(i)[0]?.name||Object.keys(i)[0]||r.charAt(0).toUpperCase()+r.slice(1).replace(/_/g,` `);an[r]={id:`cat_${r}`,type:`native`,cat_name:a,tab:`glsl`,description:`Collection of ${a} operations.`,subDefinitions:[],name:``,inputs:[],outputs:[]},Object.values(i).forEach(e=>{let t=e.main||{};(e.fields||[]).forEach(e=>{let n=e.inputs||t.inputs||{},i=e.output||t.output||{},a=Object.entries(n).map(([e,t])=>({name:e,type:t.type||`genType`})),o=Object.entries(i).map(([e,t])=>({name:e,type:t.type||`genType`}));an[r].subDefinitions.push({id:e.operation,type:`native`,name:e.operation,inputs:a,outputs:o,codeTemplate:`\${return} = ${e.template}`})})})});var on=Object.values(an),sn=[{tab:`I/O`,id:`renderGL`,name:`Render`,type:`render`,constraints:{singleton:!0},description:`Terminal output node — wires into the WebGPU shader pipeline.`,inputs:[{name:`color`,type:`vec3`,default_value:`0.0|0.0|0.0`},{name:`alpha`,type:`float`,default_value:`1.0`}],outputs:[],codeTemplate:"gl_FragColor = vec4(${color}, ${alpha});"},{tab:`I/O`,id:`varFragCoord`,name:`gl_FragCoord`,type:`constant`,shaderName:`gl_FragCoord.xy`,description:`Shader input: pixel coordinates.`,inputs:[],outputs:[{name:`return`,type:`vec2`,isConstant:!0}],codeTemplate:``},{tab:`Uniforms`,id:`varMouse`,name:`u_mouse`,type:`constant`,shaderName:`u_mouse`,description:`Shader uniform: mouse coordinates.`,inputs:[],outputs:[{name:`return`,type:`vec2`,isConstant:!0}],uniforms:[`u_mouse`],codeTemplate:``},{tab:`Uniforms`,id:`varResolution`,name:`u_resolution`,type:`constant`,shaderName:`u_resolution`,description:`Shader uniform: viewport resolution (width, height).`,inputs:[],outputs:[{name:`return`,type:`vec2`,isConstant:!0}],uniforms:[`u_resolution`],codeTemplate:``},{tab:`Uniforms`,id:`varTime`,name:`u_time`,shaderName:`u_time`,type:`constant`,description:`Shader uniform: elapsed time in seconds.`,inputs:[],outputs:[{name:`return`,type:`float`,isConstant:!0}],uniforms:[`u_time`],codeTemplate:``},{tab:`Uniforms`,id:`varCamera`,name:`u_camera`,shaderName:`u_camera`,subType:`camera`,type:`sampler`,description:`Sampler2D uniform for live video stream from WebCam.`,inputs:[],outputs:[{name:`return`,type:`sampler`,isConstant:!0}],uniforms:[`u_camera`],codeTemplate:``},{tab:`Uniforms`,id:`varMic`,name:`u_mic`,shaderName:`u_mic`,subType:`mic`,type:`sampler`,description:`Sampler2D uniform for live audio frequency (row 0) and waveform (row 1) from microphone.`,inputs:[],outputs:[{name:`return`,type:`sampler`,isConstant:!0}],uniforms:[`u_mic`],codeTemplate:``},{tab:`Uniforms`,id:`varFeedback`,name:`u_feedback`,shaderName:`u_feedback`,subType:`feedback`,type:`sampler`,description:`Sampler2D uniform for previous rendered frame (feedback loop).`,inputs:[],outputs:[{name:`return`,type:`sampler`,isConstant:!0}],uniforms:[`u_feedback`],codeTemplate:``}],cn=class{isPolymorphic=!1;isSwizzleable=!1;isPreviewable=!1;supportsColorPicker=!1;canBeUniform=!1;uniformKind=null;inputKind=`none`;canBeFnArg=!1;get glslName(){return this.id}get rank(){return 0}getDefaultSerializedValue(){}parseDefaultValue(e){return e??this.getDefaultValue()}createVariableNodeDef(){return null}getUniformOptions(){return this.canBeUniform?[{value:this.id,label:this.id}]:[]}toUniformContract(){if(!this.canBeUniform||!this.uniformKind)throw Error(`Type "${this.id}" cannot be used as a uniform`);return{type:this.id,uniformKind:this.uniformKind}}},ln=class{static types=new Map;static register(e){this.types.set(e.id,e)}static get(e){let t=this.types.get(e);if(!t)throw Error(`Unknown type: "${e}"`);return t}static tryGet(e){return this.types.get(e)}static resolve(e){return e instanceof cn?e:this.get(e)}static getConversion(e,t){return this.resolve(e).getConversionTo(this.resolve(t))}static getHighestRankType(e,t=`genType`){let n=null;for(let t of e){let e=typeof t==`string`?this.tryGet(t):t;!e||e.isPolymorphic||e.rank<=0||(!n||e.rank>n.rank)&&(n=e)}return n??this.get(t)}static getVariableNodeDefs(){let e=[];for(let t of this.types.values()){let n=t.createVariableNodeDef();n&&e.push(n)}return e}static getFnArgTypes(){return this.getAll().filter(e=>e.canBeFnArg)}static getSwizzleTypes(){return this.getAll().filter(e=>e.isSwizzleable)}static getUniformTypes(){return this.getAll().filter(e=>e.canBeUniform)}static getAll(){return Array.from(this.types.values())}},un=[`x`,`y`,`z`,`w`];function dn(e){return Number.isInteger(e)?`${e}.0`:`${e}`}var fn=class e extends cn{isSwizzleable=!0;isPreviewable=!0;inputKind=`numeric`;canBeFnArg=!0;get rank(){return this.componentCount}getDefaultSerializedValue(){return Array(this.componentCount).fill(`0.0`).join(`|`)}toUniformContract(){return{...super.toUniformContract(),componentCount:this.componentCount}}getDecomposeOutputs(){return this.components.map(e=>({name:e,type:`float`}))}buildVariableNodeDef(e,t,n){return{tab:`Variables`,id:e,name:this.id,type:`variable`,inputs:t,outputs:[{name:`return`,type:this.id,default_value:Array(this.componentCount).fill(`0`).join(`|`)}],codeTemplate:n}}parseDefaultValue(e){if(e==null)return this.getDefaultValue();if(typeof e==`number`)return Number.isNaN(e)?this.getDefaultValue():this.componentCount===1?e:Array(this.componentCount).fill(e);let t=Array.isArray(e)?e.map(e=>Number(e)):String(e).split(`|`).map(e=>parseFloat(e));return t.length===0||t.some(e=>Number.isNaN(e))?this.getDefaultValue():this.componentCount===1?t[0]:t.length===1?Array(this.componentCount).fill(t[0]):t}formatComponent(e){let t=String(e).trim(),n=Number(t);return Number.isNaN(n)?t:dn(n)}getConversionTo(t){return t===this?`direct`:t instanceof e?`swizzle`:t.isPolymorphic?`reconfig_genType`:!1}getPaddingChannel(e,t){return t.componentCount===1?{kind:`channel`,src:t.components[0]}:{kind:`literal`,val:0}}getDefaultSwizzleFrom(e){let t=[];for(let n=0;n<this.componentCount;n++)n<e.componentCount?t.push({kind:`channel`,src:e.components[n]}):t.push(this.getPaddingChannel(n,e));return t}formatSwizzleChannel(e,t,n){return e.kind===`channel`?`${t}${n.componentCount===1?``:`.${e.src}`}`:dn(e.val??0)}buildGLSLSwizzle(e,t,n){if(this.componentCount===1)return this.formatSwizzleChannel(e[0],t,n);let r=e.map(e=>this.formatSwizzleChannel(e,t,n));return`${this.glslName}(${r.join(`, `)})`}},pn=class extends fn{id=`float`;componentCount=1;components=[`x`];labels=[`f`];canBeUniform=!0;uniformKind=`scalar`;getDefaultValue(){return 0}formatGLSLValue(e){return e==null?`0.0`:this.formatComponent(e)}getDecomposeCodeTemplate(){return"${x} = ${in};"}createVariableNodeDef(){return this.buildVariableNodeDef(`floatvar`,[{name:`valor`,type:`float`,default_value:`0.0`}],"${return} = ${valor};")}},mn=class extends fn{canBeUniform=!0;uniformKind=`vector`;_components;get components(){return this._components||=un.slice(0,this.componentCount),this._components}get labels(){return this.components}getDefaultValue(){return Array(this.componentCount).fill(0)}formatGLSLValue(e){if(e==null)return`0.0`;let t=(Array.isArray(e)?e:String(e).split(`|`)).map(e=>this.formatComponent(e));return`${this.glslName}(${t.join(`, `)})`}getDecomposeCodeTemplate(){return this.components.map(e=>`\${${e}} = \${in}.${e};`).join(`
`)}createVariableNodeDef(){let e=this.components.map(e=>({name:e,type:`float`,default_value:`0.0`})),t=this.components.map(e=>`\${${e}}`).join(`, `);return this.buildVariableNodeDef(this.id,e,`\${return} = ${this.glslName}(${t});`)}},hn=class extends mn{id=`vec2`;componentCount=2},gn=class extends mn{id=`vec3`;componentCount=3;supportsColorPicker=!0},_n=class extends mn{id=`vec4`;componentCount=4;getPaddingChannel(e,t){return e===3?{kind:`literal`,val:1}:super.getPaddingChannel(e,t)}},vn=class extends cn{id=`genType`;isPolymorphic=!0;isSwizzleable=!0;getConversionTo(e){return e.isSwizzleable&&!e.isPolymorphic?`reconfig_genType`:!1}getDefaultValue(){}formatGLSLValue(e){return`0.0`}},yn=class extends cn{id=`sampler`;canBeUniform=!0;uniformKind=`sampler`;get glslName(){return`sampler2D`}getConversionTo(e){return e===this?`direct`:!1}getDefaultValue(){}formatGLSLValue(e){return e==null?`0.0`:String(e)}getUniformOptions(){return[{value:`sampler|image`,label:`image (sampler)`,subType:`image`,namePrefix:`image_`},{value:`sampler|audio`,label:`audio (sampler)`,subType:`audio`,namePrefix:`audio_`}]}},bn=new pn,xn=new hn,Sn=new gn,Cn=new _n,wn=new vn,Tn=new yn;for(let e of[bn,xn,Sn,Cn,wn,Tn])ln.register(e);var En={tab:`Variables`,id:`swizzle`,name:`Convert`,type:`swizzle`,inputs:[{name:`in`,type:`genType`}],codeTemplate:"${return.type} ${return} = ${in.glsl};",outputs:[{name:`return`,type:`genType`}]},Dn={tab:`Variables`,id:`decompose`,name:`Descomponer`,type:`decompose`,inputs:[{name:`in`,type:`genType`}],outputs:[],codeTemplate:``},On=[...ln.getVariableNodeDefs(),En,Dn],kn={id:`fn_input`,name:`Argumento`,tab:`fn{}`,type:`fn_variable`,constraints:{allowedWorkspaces:[`function`]},inputs:[],outputs:[{name:`input`,type:`float`,default_value:`0`}]},An={id:`fn_return`,name:`return`,tab:`fn{}`,type:`fn_variable`,constraints:{allowedWorkspaces:[`function`],singleton:!0},inputs:[{name:`return`,type:`float`,default_value:`0.0`}],outputs:[]},jn={id:`custom_fn`,name:`fn{}`,type:`custom_fn`,inputs:[],outputs:[]},Mn=[kn,An],Nn=[],Pn=[],Fn=[...Mn,...Nn,...Pn],In=[{id:`map_n11_01`,type:`general`,name:`[-1, 1] → [0, 1]`,inputs:[{name:`in`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = ${in} * 0.5 + 0.5;"},{id:`map_01_n11`,type:`general`,name:`[0, 1] → [-1, 1]`,inputs:[{name:`in`,type:`float`,default_value:`0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = ${in} * 2.0 - 1.0;"},{id:`freq_mod`,type:`general`,name:`Modulación de Frecuencia`,inputs:[{name:`in`,type:`float`,default_value:`0.0`},{name:`onda`,type:`float`,default_value:`0.0`},{name:`B`,type:`float`,default_value:`0.0`},{name:`amplitud`,type:`float`,default_value:`0.5`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = freqModFloat(${in}, ${onda}, ${B}, ${amplitud});",glslFunction:[`freqModFloat`]},{id:`texture`,type:`general`,name:`texture (RGBA)`,inputs:[{name:`sampler`,type:`sampler`},{name:`indice`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec4`}],codeTemplate:"${return} = texture2D(${sampler}, ${indice});"},{id:`texture_rgb`,type:`general`,name:`texture (RGB)`,inputs:[{name:`sampler`,type:`sampler`},{name:`indice`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`vec3`}],codeTemplate:"${return} = texture2D(${sampler}, ${indice}).xyz;"},{id:`texture_gris`,type:`general`,name:`texture (GRIS)`,inputs:[{name:`sampler`,type:`sampler`},{name:`indice`,type:`vec2`,default_value:`0.0|0.0`}],outputs:[{name:`return`,type:`float`}],codeTemplate:"${return} = dot(texture2D(${sampler}, ${indice}).xyz, vec3(1.0/3.0));"}],Ln=[...Xt,...on,...sn,...On,...Fn,...In],Rn=class{static nativeFunctionList=Bt||{};static customFunctionList={};static nativeNodeList=(()=>{let e={};for(let t of Ln)t&&t.id&&(e[t.id]={...t,type:t.type||`function`});return e})();static customNodeList={};static getFunction(e){return this.customFunctionList[e]||this.nativeFunctionList[e]}static registerCustomFunction(e,t){this.customFunctionList[e]=t}static getNodeDef(e){return this.customNodeList[e]||this.nativeNodeList[e]}static registerCustomNode(e){this.customNodeList[e.id]=e}static unregisterCustomNode(e){delete this.customNodeList[e],delete this.customFunctionList[e]}static updateUniformDefaultValue(e,t,n){let r=this.getNodeDef(`uniform_${e}`);r?.outputs?.[0]&&(t!=null&&(r.outputs[0].default_value=Array.isArray(t)?t.join(`|`):String(t)),n!==void 0&&(r.outputs[0].state=n))}static getAllNodes(){return{...this.nativeNodeList,...this.customNodeList}}static getAllFunctions(){return{...this.nativeFunctionList,...this.customFunctionList}}static getCustomFunctions(){return this.customFunctionList}static getCustomNodes(){return this.customNodeList}static loadCustomLibrary(e,t){this.customNodeList={...e},this.customFunctionList={...t}}},zn=`
#ifdef GL_ES
precision highp float;
#endif

#define PI 3.14159265358979323846
#define TAU 6.28318530717958647692

<UNIFORMS>
<FUNCTIONS>
void main() {
<LOGIC>
}
`,Bn={u_resolution:xn,u_time:bn,u_mouse:xn,u_camera:Tn,u_mic:Tn,u_feedback:Tn},Vn=class{constructor(){}getSortedInitialNodes(e){let t=e=>e.type===`render`||e.data?.definition?.type===`render`||e.data?.definition?.id===`renderGL`,n=e=>{let t=Object.values(e.data?.connectors?.outputConnectors||{});return t.length===0?!0:t.every(e=>!e.isConnected)};return[...e.filter(e=>t(e)||n(e))].sort((e,t)=>{let n=e.position.x-t.position.x,r=e.position.y-t.position.y;return Math.abs(n)<50?r:n})}sortNodesFromRoots(e,t){let n=new Map;for(let t of e)n.set(t.id,t);let r=[],i=new Set,a=e=>{if(i.has(e.id))return;i.add(e.id);let t=e.data?.getConnectingNodeIds()||[];for(let e of t){let t=n.get(e);t&&a(t)}r.push(e)};for(let e of t)a(e);return r}getSortedNodes(e){let t=this.getSortedInitialNodes(e);return this.sortNodesFromRoots(e,t)}getSortedNodesForPreview(e,t){return this.sortNodesFromRoots(e,[t])}produceCompactTree(e,t=!1){if(!e||!e.nodes)return[];let n=e.nodes,r=this.getSortedInitialNodes(n),i=new Map;for(let e of n)i.set(e.id,e);let a=(e,n)=>{let r=e.data?.definition?.id||``;if(n.has(e.id))return{id:r,children:[]};n.add(e.id);let o=(e.data?.getConnectingNodeIds()||[]).map(e=>{let t=i.get(e);return t?a(t,new Set(n)):null}).filter(e=>e!==null),s;if(t&&e.data?.connectors?.inputConnectors){let t=Object.values(e.data.connectors.inputConnectors),n={};for(let e of t)!e.isConnected&&e.value!==void 0&&e.value!==null&&(n[e.name]=e.value);s=n}return{id:r,children:o,...s===void 0?{}:{values:s}}};return r.map(e=>a(e,new Set))}indentCode(e,t=1){return e.split(`
`).map(e=>`${` `.repeat(t)}${e}`).join(`
`)}getArgsFromInputNodes(e){let t=e.map(e=>e.data.getArgDef());return{argsList:t,argString:t.map(e=>`${e.type} ${e.name}`).join(`, `)}}compileGraph(e,t){if(e.type===`shader`)return this.compileShader(e);if(e.type===`function`)return this.compileFunction(e,t||e.id)}extractGLSLFnsNames(e){let t=new Map;return e.forEach(e=>{let n=e.data?.definition?.glslFunction;Array.isArray(n)&&n.forEach(e=>t.set(e,!0))}),Array.from(t.keys())}extractGLSLFnsCode(e){let t=new Map,n=e=>{if(t.has(e))return;let r=Rn.getFunction(e);if(r){if(r.externalFns&&Array.isArray(r.externalFns))for(let e=0;e<r.externalFns.length;e++)n(r.externalFns[e]);!t.has(e)&&r.fn&&t.set(e,r.fn)}};for(let t=0;t<e.length;t++){let r=e[t].data?.definition?.glslFunction;if(r&&Array.isArray(r))for(let e=0;e<r.length;e++)n(r[e])}let r=[];for(let e of t.values())r.push(e);return r.join(`

`)}generateShaderFromSortedNodes(e,t,n){let r=this.extractGLSLFnsCode(t),i=e.getUniforms(),a=[];for(let e=0;e<t.length;e++){let n=t[e];n.data?.definition?.uniforms?.forEach(e=>{let t=Bn[e];t&&i.set(e,{name:e,...t.toUniformContract()})}),n.data?.precompiledCode&&![`constant`,`uniform`,`sampler`].includes(n.type)&&a.push(n.data.precompiledCode)}n&&a.push(n);let o=Array.from(i.values()),s=o.map(e=>`uniform ${ln.resolve(e.type).glslName} ${e.name};`).join(`
`),c=zn;c=c.replace(`<UNIFORMS>`,r.length?`${s}\n`:s),c=c.replace(`<FUNCTIONS>`,r.length?`${r}\n`:``),c=c.replace(`<LOGIC>`,this.indentCode(a.join(`
`),4));let l=c.split(`
`).findIndex(e=>e.includes(`void main()`)),u=(l===-1?13:l)+2,d={};for(let e=0;e<t.length;e++){let n=t[e];if(n.data?.precompiledCode&&![`constant`,`uniform`,`sampler`].includes(n.type)){let e=n.data.precompiledCode.split(`
`).length;d[n.id]={from:u,to:u+e-1},u+=e}else d[n.id]=null}return{shaderCode:c,lineMappings:d,uniforms:o}}compileShaderFromNodes(e){let t=this.getSortedNodes(e.nodes);return this.generateShaderFromSortedNodes(e,t)}buildRenderForPreview(e){let t=Object.values(e.data.connectors.outputConnectors)[0],n=t.typeDef;if(!(n instanceof fn))throw Error(`Cannot preview non-tensor output type "${n.id}"`);let r=Cn.getDefaultSwizzleFrom(n);return`gl_FragColor = ${Cn.buildGLSLSwizzle(r,t.variable,n)};`}compileShaderFromNodesForPreview(e,t){if(!t)return;let n=this.getSortedNodesForPreview(e.nodes,t),r=this.buildRenderForPreview(t);return this.generateShaderFromSortedNodes(e,n,r)}compileShader(e){if(e.type!==`shader`)return;let{shaderCode:t,lineMappings:n,uniforms:r}=this.compileShaderFromNodes(e);return{type:`shader`,shaderCode:t,lineMappings:n,uniforms:r,preview:this.compileShaderFromNodesForPreview(e,e.showPreview?e.previewNode:void 0)}}compileFunction(e,t){let n=e.nodes,r=this.getSortedNodes(n),i=r.filter(e=>e.type===`fn_variable`&&e.data?.definition?.id===`fn_input`),{argsList:a,argString:o}=this.getArgsFromInputNodes(i),s=[];for(let e=0;e<r.length;e++){let t=r[e];![`fn_variable`,`constant`,`uniform`,`sampler`].includes(t.type)&&t.data?.precompiledCode&&s.push(t.data.precompiledCode)}let c=n.find(e=>e.type===`fn_variable`&&e.data?.definition?.id===`fn_return`),l=c?c.data.getArgDef():null;if(l){let e=c.data?.getInputConnector(`return`);e&&s.push(`return ${e.getValue()};`)}let u=l?.type||`void`,d=e.name||t,f=`${u} ${d}( ${o} ){\n${this.indentCode(s.join(`
`),4)}\n}`,p={id:t,type:`custom_fn`,name:d,tab:`General`,canBeDeleted:!0,inputs:a.map(e=>({name:e.name,type:e.type,default_value:void 0})),outputs:[{name:`return`,type:u}],codeTemplate:`\$\{ return\} = ${d}(${a.map(e=>`\$\{${e.name}\}`).join(`, `)}); `,glslFunction:[t]};return{type:`function`,functionCode:{fn:f,externalFns:this.extractGLSLFnsNames(r)},nodeDefinition:p}}};function Hn(e){if(typeof e==`string`||typeof e==`number`)return``+e;let t=``;if(Array.isArray(e))for(let n=0,r;n<e.length;n++)(r=Hn(e[n]))!==``&&(t+=(t&&` `)+r);else for(let n in e)e[n]&&(t+=(t&&` `)+n);return t}var Un=t((e=>{var t=o();function n(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var r=typeof Object.is==`function`?Object.is:n,i=t.useState,a=t.useEffect,s=t.useLayoutEffect,c=t.useDebugValue;function l(e,t){var n=t(),r=i({inst:{value:n,getSnapshot:t}}),o=r[0].inst,l=r[1];return s(function(){o.value=n,o.getSnapshot=t,u(o)&&l({inst:o})},[e,n,t]),a(function(){return u(o)&&l({inst:o}),e(function(){u(o)&&l({inst:o})})},[e]),c(n),n}function u(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!r(e,n)}catch{return!0}}function d(e,t){return t()}var f=typeof window>`u`||window.document===void 0||window.document.createElement===void 0?d:l;e.useSyncExternalStore=t.useSyncExternalStore===void 0?f:t.useSyncExternalStore})),Wn=t(((e,t)=>{t.exports=Un()})),Gn=t((e=>{var t=o(),n=Wn();function r(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var i=typeof Object.is==`function`?Object.is:r,a=n.useSyncExternalStore,s=t.useRef,c=t.useEffect,l=t.useMemo,u=t.useDebugValue;e.useSyncExternalStoreWithSelector=function(e,t,n,r,o){var d=s(null);if(d.current===null){var f={hasValue:!1,value:null};d.current=f}else f=d.current;d=l(function(){function e(e){if(!a){if(a=!0,s=e,e=r(e),o!==void 0&&f.hasValue){var t=f.value;if(o(t,e))return c=t}return c=e}if(t=c,i(s,e))return t;var n=r(e);return o!==void 0&&o(t,n)?(s=e,t):(s=e,c=n)}var a=!1,s,c,l=n===void 0?null:n;return[function(){return e(t())},l===null?void 0:function(){return e(l())}]},[t,n,r,o]);var p=a(e,d[0],d[1]);return c(function(){f.hasValue=!0,f.value=p},[p]),u(p),p}})),Kn=t(((e,t)=>{t.exports=Gn()})),qn=e=>{let t,n=new Set,r=(e,r)=>{let i=typeof e==`function`?e(t):e;if(!Object.is(i,t)){let e=t;t=r??(typeof i!=`object`||!i)?i:Object.assign({},t,i),n.forEach(n=>n(t,e))}},i=()=>t,a={setState:r,getState:i,getInitialState:()=>o,subscribe:e=>(n.add(e),()=>n.delete(e)),destroy:()=>{console.warn("[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."),n.clear()}},o=t=e(r,i,a);return a},Jn=e=>e?qn(e):qn,Yn=s(Kn(),1),{useDebugValue:Xn}=u.default,{useSyncExternalStoreWithSelector:Zn}=Yn.default,Qn=e=>e;function $n(e,t=Qn,n){let r=Zn(e.subscribe,e.getState,e.getServerState||e.getInitialState,t,n);return Xn(r),r}var er=(e,t)=>{let n=Jn(e),r=(e,r=t)=>$n(n,e,r);return Object.assign(r,n),r},tr=(e,t)=>e?er(e,t):er;function nr(e,t){if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;if(e instanceof Map&&t instanceof Map){if(e.size!==t.size)return!1;for(let[n,r]of e)if(!Object.is(r,t.get(n)))return!1;return!0}if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}let n=Object.keys(e);if(n.length!==Object.keys(t).length)return!1;for(let r of n)if(!Object.prototype.hasOwnProperty.call(t,r)||!Object.is(e[r],t[r]))return!1;return!0}var rr={value:()=>{}};function ir(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new ar(n)}function ar(e){this._=e}function or(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}ar.prototype=ir.prototype={constructor:ar,on:function(e,t){var n=this._,r=or(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=sr(n[i],e.name)))return i;return}if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=cr(n[i],e.name,t);else if(t==null)for(i in n)n[i]=cr(n[i],e.name,null);return this},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new ar(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function sr(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function cr(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=rr,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var lr={svg:`http://www.w3.org/2000/svg`,xhtml:`http://www.w3.org/1999/xhtml`,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function ur(e){var t=e+=``,n=t.indexOf(`:`);return n>=0&&(t=e.slice(0,n))!==`xmlns`&&(e=e.slice(n+1)),lr.hasOwnProperty(t)?{space:lr[t],local:e}:e}function dr(e){return function(){var t=this.ownerDocument,n=this.namespaceURI;return n===`http://www.w3.org/1999/xhtml`&&t.documentElement.namespaceURI===`http://www.w3.org/1999/xhtml`?t.createElement(e):t.createElementNS(n,e)}}function fr(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function pr(e){var t=ur(e);return(t.local?fr:dr)(t)}function mr(){}function hr(e){return e==null?mr:function(){return this.querySelector(e)}}function gr(e){typeof e!=`function`&&(e=hr(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=Array(o),c,l,u=0;u<o;++u)(c=a[u])&&(l=e.call(c,c.__data__,u,a))&&(`__data__`in c&&(l.__data__=c.__data__),s[u]=l);return new ia(r,this._parents)}function _r(e){return e==null?[]:Array.isArray(e)?e:Array.from(e)}function vr(){return[]}function yr(e){return e==null?vr:function(){return this.querySelectorAll(e)}}function br(e){return function(){return _r(e.apply(this,arguments))}}function xr(e){e=typeof e==`function`?br(e):yr(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var o=t[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&(r.push(e.call(c,c.__data__,l,o)),i.push(c));return new ia(r,i)}function Sr(e){return function(){return this.matches(e)}}function Cr(e){return function(t){return t.matches(e)}}var wr=Array.prototype.find;function Tr(e){return function(){return wr.call(this.children,e)}}function Er(){return this.firstElementChild}function Dr(e){return this.select(e==null?Er:Tr(typeof e==`function`?e:Cr(e)))}var Or=Array.prototype.filter;function kr(){return Array.from(this.children)}function Ar(e){return function(){return Or.call(this.children,e)}}function jr(e){return this.selectAll(e==null?kr:Ar(typeof e==`function`?e:Cr(e)))}function Mr(e){typeof e!=`function`&&(e=Sr(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new ia(r,this._parents)}function Nr(e){return Array(e.length)}function Pr(){return new ia(this._enter||this._groups.map(Nr),this._parents)}function Fr(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}Fr.prototype={constructor:Fr,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function Ir(e){return function(){return e}}function Lr(e,t,n,r,i,a){for(var o=0,s,c=t.length,l=a.length;o<l;++o)(s=t[o])?(s.__data__=a[o],r[o]=s):n[o]=new Fr(e,a[o]);for(;o<c;++o)(s=t[o])&&(i[o]=s)}function Rr(e,t,n,r,i,a,o){var s,c,l=new Map,u=t.length,d=a.length,f=Array(u),p;for(s=0;s<u;++s)(c=t[s])&&(f[s]=p=o.call(c,c.__data__,s,t)+``,l.has(p)?i[s]=c:l.set(p,c));for(s=0;s<d;++s)p=o.call(e,a[s],s,a)+``,(c=l.get(p))?(r[s]=c,c.__data__=a[s],l.delete(p)):n[s]=new Fr(e,a[s]);for(s=0;s<u;++s)(c=t[s])&&l.get(f[s])===c&&(i[s]=c)}function zr(e){return e.__data__}function Br(e,t){if(!arguments.length)return Array.from(this,zr);var n=t?Rr:Lr,r=this._parents,i=this._groups;typeof e!=`function`&&(e=Ir(e));for(var a=i.length,o=Array(a),s=Array(a),c=Array(a),l=0;l<a;++l){var u=r[l],d=i[l],f=d.length,p=Vr(e.call(u,u&&u.__data__,l,r)),m=p.length,h=s[l]=Array(m),g=o[l]=Array(m);n(u,d,h,g,c[l]=Array(f),p,t);for(var _=0,v=0,y,b;_<m;++_)if(y=h[_]){for(_>=v&&(v=_+1);!(b=g[v])&&++v<m;);y._next=b||null}}return o=new ia(o,r),o._enter=s,o._exit=c,o}function Vr(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function Hr(){return new ia(this._exit||this._groups.map(Nr),this._parents)}function Ur(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e==`function`?(r=e(r),r&&=r.selection()):r=r.append(e+``),t!=null&&(i=t(i),i&&=i.selection()),n==null?a.remove():n(a),r&&i?r.merge(i).order():i}function Wr(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,o=Math.min(i,a),s=Array(i),c=0;c<o;++c)for(var l=n[c],u=r[c],d=l.length,f=s[c]=Array(d),p,m=0;m<d;++m)(p=l[m]||u[m])&&(f[m]=p);for(;c<i;++c)s[c]=n[c];return new ia(s,this._parents)}function Gr(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],o;--i>=0;)(o=r[i])&&(a&&o.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(o,a),a=o);return this}function Kr(e){e||=qr;function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}for(var n=this._groups,r=n.length,i=Array(r),a=0;a<r;++a){for(var o=n[a],s=o.length,c=i[a]=Array(s),l,u=0;u<s;++u)(l=o[u])&&(c[u]=l);c.sort(t)}return new ia(i,this._parents).order()}function qr(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function Jr(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this}function Yr(){return Array.from(this)}function Xr(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var o=r[i];if(o)return o}return null}function Zr(){let e=0;for(let t of this)++e;return e}function Qr(){return!this.node()}function $r(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,o=i.length,s;a<o;++a)(s=i[a])&&e.call(s,s.__data__,a,i);return this}function ei(e){return function(){this.removeAttribute(e)}}function ti(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ni(e,t){return function(){this.setAttribute(e,t)}}function ri(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function ii(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function ai(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function oi(e,t){var n=ur(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?ti:ei:typeof t==`function`?n.local?ai:ii:n.local?ri:ni)(n,t))}function si(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function ci(e){return function(){this.style.removeProperty(e)}}function li(e,t,n){return function(){this.style.setProperty(e,t,n)}}function ui(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function di(e,t,n){return arguments.length>1?this.each((t==null?ci:typeof t==`function`?ui:li)(e,t,n??``)):fi(this.node(),e)}function fi(e,t){return e.style.getPropertyValue(t)||si(e).getComputedStyle(e,null).getPropertyValue(t)}function pi(e){return function(){delete this[e]}}function mi(e,t){return function(){this[e]=t}}function hi(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function gi(e,t){return arguments.length>1?this.each((t==null?pi:typeof t==`function`?hi:mi)(e,t)):this.node()[e]}function _i(e){return e.trim().split(/^|\s+/)}function vi(e){return e.classList||new yi(e)}function yi(e){this._node=e,this._names=_i(e.getAttribute(`class`)||``)}yi.prototype={add:function(e){this._names.indexOf(e)<0&&(this._names.push(e),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(e){return this._names.indexOf(e)>=0}};function bi(e,t){for(var n=vi(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function xi(e,t){for(var n=vi(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function Si(e){return function(){bi(this,e)}}function Ci(e){return function(){xi(this,e)}}function wi(e,t){return function(){(t.apply(this,arguments)?bi:xi)(this,e)}}function Ti(e,t){var n=_i(e+``);if(arguments.length<2){for(var r=vi(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t==`function`?wi:t?Si:Ci)(n,t))}function Ei(){this.textContent=``}function Di(e){return function(){this.textContent=e}}function Oi(e){return function(){this.textContent=e.apply(this,arguments)??``}}function ki(e){return arguments.length?this.each(e==null?Ei:(typeof e==`function`?Oi:Di)(e)):this.node().textContent}function Ai(){this.innerHTML=``}function ji(e){return function(){this.innerHTML=e}}function Mi(e){return function(){this.innerHTML=e.apply(this,arguments)??``}}function Ni(e){return arguments.length?this.each(e==null?Ai:(typeof e==`function`?Mi:ji)(e)):this.node().innerHTML}function Pi(){this.nextSibling&&this.parentNode.appendChild(this)}function Fi(){return this.each(Pi)}function Ii(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function Li(){return this.each(Ii)}function Ri(e){var t=typeof e==`function`?e:pr(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})}function zi(){return null}function Bi(e,t){var n=typeof e==`function`?e:pr(e),r=t==null?zi:typeof t==`function`?t:hr(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})}function Vi(){var e=this.parentNode;e&&e.removeChild(this)}function Hi(){return this.each(Vi)}function Ui(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Wi(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function Gi(e){return this.select(e?Wi:Ui)}function Ki(e){return arguments.length?this.property(`__data__`,e):this.node().__data__}function qi(e){return function(t){e.call(this,t,this.__data__)}}function Ji(e){return e.trim().split(/^|\s+/).map(function(e){var t=``,n=e.indexOf(`.`);return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}})}function Yi(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function Xi(e,t,n){return function(){var r=this.__on,i,a=qi(t);if(r){for(var o=0,s=r.length;o<s;++o)if((i=r[o]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function Zi(e,t,n){var r=Ji(e+``),i,a=r.length,o;if(arguments.length<2){var s=this.node().__on;if(s){for(var c=0,l=s.length,u;c<l;++c)for(i=0,u=s[c];i<a;++i)if((o=r[i]).type===u.type&&o.name===u.name)return u.value}return}for(s=t?Xi:Yi,i=0;i<a;++i)this.each(s(r[i],t,n));return this}function Qi(e,t,n){var r=si(e),i=r.CustomEvent;typeof i==`function`?i=new i(t,n):(i=r.document.createEvent(`Event`),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function $i(e,t){return function(){return Qi(this,e,t)}}function ea(e,t){return function(){return Qi(this,e,t.apply(this,arguments))}}function ta(e,t){return this.each((typeof t==`function`?ea:$i)(e,t))}function*na(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,o;i<a;++i)(o=r[i])&&(yield o)}var ra=[null];function ia(e,t){this._groups=e,this._parents=t}function aa(){return new ia([[document.documentElement]],ra)}function oa(){return this}ia.prototype=aa.prototype={constructor:ia,select:gr,selectAll:xr,selectChild:Dr,selectChildren:jr,filter:Mr,data:Br,enter:Pr,exit:Hr,join:Ur,merge:Wr,selection:oa,order:Gr,sort:Kr,call:Jr,nodes:Yr,node:Xr,size:Zr,empty:Qr,each:$r,attr:oi,style:di,property:gi,classed:Ti,text:ki,html:Ni,raise:Fi,lower:Li,append:Ri,insert:Bi,remove:Hi,clone:Gi,datum:Ki,on:Zi,dispatch:ta,[Symbol.iterator]:na};function sa(e){return typeof e==`string`?new ia([[document.querySelector(e)]],[document.documentElement]):new ia([[e]],ra)}function ca(e){let t;for(;t=e.sourceEvent;)e=t;return e}function la(e,t){if(e=ca(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var i=t.getBoundingClientRect();return[e.clientX-i.left-t.clientLeft,e.clientY-i.top-t.clientTop]}}return[e.pageX,e.pageY]}var ua={passive:!1},da={capture:!0,passive:!1};function fa(e){e.stopImmediatePropagation()}function pa(e){e.preventDefault(),e.stopImmediatePropagation()}function ma(e){var t=e.document.documentElement,n=sa(e).on(`dragstart.drag`,pa,da);`onselectstart`in t?n.on(`selectstart.drag`,pa,da):(t.__noselect=t.style.MozUserSelect,t.style.MozUserSelect=`none`)}function ha(e,t){var n=e.document.documentElement,r=sa(e).on(`dragstart.drag`,null);t&&(r.on(`click.drag`,pa,da),setTimeout(function(){r.on(`click.drag`,null)},0)),`onselectstart`in n?r.on(`selectstart.drag`,null):(n.style.MozUserSelect=n.__noselect,delete n.__noselect)}var ga=e=>()=>e;function _a(e,{sourceEvent:t,subject:n,target:r,identifier:i,active:a,x:o,y:s,dx:c,dy:l,dispatch:u}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},subject:{value:n,enumerable:!0,configurable:!0},target:{value:r,enumerable:!0,configurable:!0},identifier:{value:i,enumerable:!0,configurable:!0},active:{value:a,enumerable:!0,configurable:!0},x:{value:o,enumerable:!0,configurable:!0},y:{value:s,enumerable:!0,configurable:!0},dx:{value:c,enumerable:!0,configurable:!0},dy:{value:l,enumerable:!0,configurable:!0},_:{value:u}})}_a.prototype.on=function(){var e=this._.on.apply(this._,arguments);return e===this._?this:e};function va(e){return!e.ctrlKey&&!e.button}function ya(){return this.parentNode}function ba(e,t){return t??{x:e.x,y:e.y}}function xa(){return navigator.maxTouchPoints||`ontouchstart`in this}function Sa(){var e=va,t=ya,n=ba,r=xa,i={},a=ir(`start`,`drag`,`end`),o=0,s,c,l,u,d=0;function f(e){e.on(`mousedown.drag`,p).filter(r).on(`touchstart.drag`,g).on(`touchmove.drag`,_,ua).on(`touchend.drag touchcancel.drag`,v).style(`touch-action`,`none`).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}function p(n,r){if(!(u||!e.call(this,n,r))){var i=y(this,t.call(this,n,r),n,r,`mouse`);i&&(sa(n.view).on(`mousemove.drag`,m,da).on(`mouseup.drag`,h,da),ma(n.view),fa(n),l=!1,s=n.clientX,c=n.clientY,i(`start`,n))}}function m(e){if(pa(e),!l){var t=e.clientX-s,n=e.clientY-c;l=t*t+n*n>d}i.mouse(`drag`,e)}function h(e){sa(e.view).on(`mousemove.drag mouseup.drag`,null),ha(e.view,l),pa(e),i.mouse(`end`,e)}function g(n,r){if(e.call(this,n,r)){var i=n.changedTouches,a=t.call(this,n,r),o=i.length,s,c;for(s=0;s<o;++s)(c=y(this,a,n,r,i[s].identifier,i[s]))&&(fa(n),c(`start`,n,i[s]))}}function _(e){var t=e.changedTouches,n=t.length,r,a;for(r=0;r<n;++r)(a=i[t[r].identifier])&&(pa(e),a(`drag`,e,t[r]))}function v(e){var t=e.changedTouches,n=t.length,r,a;for(u&&clearTimeout(u),u=setTimeout(function(){u=null},500),r=0;r<n;++r)(a=i[t[r].identifier])&&(fa(e),a(`end`,e,t[r]))}function y(e,t,r,s,c,l){var u=a.copy(),d=la(l||r,t),p,m,h;if((h=n.call(e,new _a(`beforestart`,{sourceEvent:r,target:f,identifier:c,active:o,x:d[0],y:d[1],dx:0,dy:0,dispatch:u}),s))!=null)return p=h.x-d[0]||0,m=h.y-d[1]||0,function n(r,a,l){var g=d,_;switch(r){case`start`:i[c]=n,_=o++;break;case`end`:delete i[c],--o;case`drag`:d=la(l||a,t),_=o;break}u.call(r,e,new _a(r,{sourceEvent:a,subject:h,target:f,identifier:c,active:_,x:d[0]+p,y:d[1]+m,dx:d[0]-g[0],dy:d[1]-g[1],dispatch:u}),s)}}return f.filter=function(t){return arguments.length?(e=typeof t==`function`?t:ga(!!t),f):e},f.container=function(e){return arguments.length?(t=typeof e==`function`?e:ga(e),f):t},f.subject=function(e){return arguments.length?(n=typeof e==`function`?e:ga(e),f):n},f.touchable=function(e){return arguments.length?(r=typeof e==`function`?e:ga(!!e),f):r},f.on=function(){var e=a.on.apply(a,arguments);return e===a?f:e},f.clickDistance=function(e){return arguments.length?(d=(e=+e)*e,f):Math.sqrt(d)},f}function Ca(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function wa(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function Ta(){}var Ea=.7,Da=1/Ea,Oa=`\\s*([+-]?\\d+)\\s*`,ka=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,Aa=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,ja=/^#([0-9a-f]{3,8})$/,Ma=RegExp(`^rgb\\(${Oa},${Oa},${Oa}\\)$`),Na=RegExp(`^rgb\\(${Aa},${Aa},${Aa}\\)$`),Pa=RegExp(`^rgba\\(${Oa},${Oa},${Oa},${ka}\\)$`),Fa=RegExp(`^rgba\\(${Aa},${Aa},${Aa},${ka}\\)$`),Ia=RegExp(`^hsl\\(${ka},${Aa},${Aa}\\)$`),La=RegExp(`^hsla\\(${ka},${Aa},${Aa},${ka}\\)$`),Ra={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074};Ca(Ta,Ua,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:za,formatHex:za,formatHex8:Ba,formatHsl:Va,formatRgb:Ha,toString:Ha});function za(){return this.rgb().formatHex()}function Ba(){return this.rgb().formatHex8()}function Va(){return no(this).formatHsl()}function Ha(){return this.rgb().formatRgb()}function Ua(e){var t,n;return e=(e+``).trim().toLowerCase(),(t=ja.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?Wa(t):n===3?new Ja(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?Ga(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?Ga(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=Ma.exec(e))?new Ja(t[1],t[2],t[3],1):(t=Na.exec(e))?new Ja(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=Pa.exec(e))?Ga(t[1],t[2],t[3],t[4]):(t=Fa.exec(e))?Ga(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=Ia.exec(e))?to(t[1],t[2]/100,t[3]/100,1):(t=La.exec(e))?to(t[1],t[2]/100,t[3]/100,t[4]):Ra.hasOwnProperty(e)?Wa(Ra[e]):e===`transparent`?new Ja(NaN,NaN,NaN,0):null}function Wa(e){return new Ja(e>>16&255,e>>8&255,e&255,1)}function Ga(e,t,n,r){return r<=0&&(e=t=n=NaN),new Ja(e,t,n,r)}function Ka(e){return e instanceof Ta||(e=Ua(e)),e?(e=e.rgb(),new Ja(e.r,e.g,e.b,e.opacity)):new Ja}function qa(e,t,n,r){return arguments.length===1?Ka(e):new Ja(e,t,n,r??1)}function Ja(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}Ca(Ja,qa,wa(Ta,{brighter(e){return e=e==null?Da:Da**+e,new Ja(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?Ea:Ea**+e,new Ja(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new Ja($a(this.r),$a(this.g),$a(this.b),Qa(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:Ya,formatHex:Ya,formatHex8:Xa,formatRgb:Za,toString:Za}));function Ya(){return`#${eo(this.r)}${eo(this.g)}${eo(this.b)}`}function Xa(){return`#${eo(this.r)}${eo(this.g)}${eo(this.b)}${eo((isNaN(this.opacity)?1:this.opacity)*255)}`}function Za(){let e=Qa(this.opacity);return`${e===1?`rgb(`:`rgba(`}${$a(this.r)}, ${$a(this.g)}, ${$a(this.b)}${e===1?`)`:`, ${e})`}`}function Qa(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function $a(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function eo(e){return e=$a(e),(e<16?`0`:``)+e.toString(16)}function to(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new io(e,t,n,r)}function no(e){if(e instanceof io)return new io(e.h,e.s,e.l,e.opacity);if(e instanceof Ta||(e=Ua(e)),!e)return new io;if(e instanceof io)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),o=NaN,s=a-i,c=(a+i)/2;return s?(o=t===a?(n-r)/s+(n<r)*6:n===a?(r-t)/s+2:(t-n)/s+4,s/=c<.5?a+i:2-a-i,o*=60):s=c>0&&c<1?0:o,new io(o,s,c,e.opacity)}function ro(e,t,n,r){return arguments.length===1?no(e):new io(e,t,n,r??1)}function io(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}Ca(io,ro,wa(Ta,{brighter(e){return e=e==null?Da:Da**+e,new io(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?Ea:Ea**+e,new io(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new Ja(so(e>=240?e-240:e+120,i,r),so(e,i,r),so(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new io(ao(this.h),oo(this.s),oo(this.l),Qa(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=Qa(this.opacity);return`${e===1?`hsl(`:`hsla(`}${ao(this.h)}, ${oo(this.s)*100}%, ${oo(this.l)*100}%${e===1?`)`:`, ${e})`}`}}));function ao(e){return e=(e||0)%360,e<0?e+360:e}function oo(e){return Math.max(0,Math.min(1,e||0))}function so(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var co=e=>()=>e;function lo(e,t){return function(n){return e+n*t}}function uo(e,t,n){return e**=+n,t=t**+n-e,n=1/n,function(r){return(e+r*t)**+n}}function fo(e){return(e=+e)==1?po:function(t,n){return n-t?uo(t,n,e):co(isNaN(t)?n:t)}}function po(e,t){var n=t-e;return n?lo(e,n):co(isNaN(e)?t:e)}var mo=(function e(t){var n=fo(t);function r(e,t){var r=n((e=qa(e)).r,(t=qa(t)).r),i=n(e.g,t.g),a=n(e.b,t.b),o=po(e.opacity,t.opacity);return function(t){return e.r=r(t),e.g=i(t),e.b=a(t),e.opacity=o(t),e+``}}return r.gamma=e,r})(1);function ho(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}var go=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,_o=new RegExp(go.source,`g`);function vo(e){return function(){return e}}function yo(e){return function(t){return e(t)+``}}function bo(e,t){var n=go.lastIndex=_o.lastIndex=0,r,i,a,o=-1,s=[],c=[];for(e+=``,t+=``;(r=go.exec(e))&&(i=_o.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),s[o]?s[o]+=a:s[++o]=a),(r=r[0])===(i=i[0])?s[o]?s[o]+=i:s[++o]=i:(s[++o]=null,c.push({i:o,x:ho(r,i)})),n=_o.lastIndex;return n<t.length&&(a=t.slice(n),s[o]?s[o]+=a:s[++o]=a),s.length<2?c[0]?yo(c[0].x):vo(t):(t=c.length,function(e){for(var n=0,r;n<t;++n)s[(r=c[n]).i]=r.x(e);return s.join(``)})}var xo=180/Math.PI,So={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function Co(e,t,n,r,i,a){var o,s,c;return(o=Math.sqrt(e*e+t*t))&&(e/=o,t/=o),(c=e*n+t*r)&&(n-=e*c,r-=t*c),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,c/=s),e*r<t*n&&(e=-e,t=-t,c=-c,o=-o),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*xo,skewX:Math.atan(c)*xo,scaleX:o,scaleY:s}}var wo;function To(e){let t=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(e+``);return t.isIdentity?So:Co(t.a,t.b,t.c,t.d,t.e,t.f)}function Eo(e){return e==null||(wo||=document.createElementNS(`http://www.w3.org/2000/svg`,`g`),wo.setAttribute(`transform`,e),!(e=wo.transform.baseVal.consolidate()))?So:(e=e.matrix,Co(e.a,e.b,e.c,e.d,e.e,e.f))}function Do(e,t,n,r){function i(e){return e.length?e.pop()+` `:``}function a(e,r,i,a,o,s){if(e!==i||r!==a){var c=o.push(`translate(`,null,t,null,n);s.push({i:c-4,x:ho(e,i)},{i:c-2,x:ho(r,a)})}else (i||a)&&o.push(`translate(`+i+t+a+n)}function o(e,t,n,a){e===t?t&&n.push(i(n)+`rotate(`+t+r):(e-t>180?t+=360:t-e>180&&(e+=360),a.push({i:n.push(i(n)+`rotate(`,null,r)-2,x:ho(e,t)}))}function s(e,t,n,a){e===t?t&&n.push(i(n)+`skewX(`+t+r):a.push({i:n.push(i(n)+`skewX(`,null,r)-2,x:ho(e,t)})}function c(e,t,n,r,a,o){if(e!==n||t!==r){var s=a.push(i(a)+`scale(`,null,`,`,null,`)`);o.push({i:s-4,x:ho(e,n)},{i:s-2,x:ho(t,r)})}else (n!==1||r!==1)&&a.push(i(a)+`scale(`+n+`,`+r+`)`)}return function(t,n){var r=[],i=[];return t=e(t),n=e(n),a(t.translateX,t.translateY,n.translateX,n.translateY,r,i),o(t.rotate,n.rotate,r,i),s(t.skewX,n.skewX,r,i),c(t.scaleX,t.scaleY,n.scaleX,n.scaleY,r,i),t=n=null,function(e){for(var t=-1,n=i.length,a;++t<n;)r[(a=i[t]).i]=a.x(e);return r.join(``)}}}var Oo=Do(To,`px, `,`px)`,`deg)`),ko=Do(Eo,`, `,`)`,`)`),Ao=1e-12;function jo(e){return((e=Math.exp(e))+1/e)/2}function Mo(e){return((e=Math.exp(e))-1/e)/2}function No(e){return((e=Math.exp(2*e))-1)/(e+1)}var Po=(function e(t,n,r){function i(e,i){var a=e[0],o=e[1],s=e[2],c=i[0],l=i[1],u=i[2],d=c-a,f=l-o,p=d*d+f*f,m,h;if(p<Ao)h=Math.log(u/s)/t,m=function(e){return[a+e*d,o+e*f,s*Math.exp(t*e*h)]};else{var g=Math.sqrt(p),_=(u*u-s*s+r*p)/(2*s*n*g),v=(u*u-s*s-r*p)/(2*u*n*g),y=Math.log(Math.sqrt(_*_+1)-_);h=(Math.log(Math.sqrt(v*v+1)-v)-y)/t,m=function(e){var r=e*h,i=jo(y),c=s/(n*g)*(i*No(t*r+y)-Mo(y));return[a+c*d,o+c*f,s*i/jo(t*r+y)]}}return m.duration=h*1e3*t/Math.SQRT2,m}return i.rho=function(t){var n=Math.max(.001,+t),r=n*n;return e(n,r,r*r)},i})(Math.SQRT2,2,4),Fo=0,Io=0,Lo=0,Ro=1e3,zo,Bo,Vo=0,Ho=0,Uo=0,Wo=typeof performance==`object`&&performance.now?performance:Date,Go=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function Ko(){return Ho||=(Go(qo),Wo.now()+Uo)}function qo(){Ho=0}function Jo(){this._call=this._time=this._next=null}Jo.prototype=Yo.prototype={constructor:Jo,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?Ko():+n)+(t==null?0:+t),!this._next&&Bo!==this&&(Bo?Bo._next=this:zo=this,Bo=this),this._call=e,this._time=n,es()},stop:function(){this._call&&(this._call=null,this._time=1/0,es())}};function Yo(e,t,n){var r=new Jo;return r.restart(e,t,n),r}function Xo(){Ko(),++Fo;for(var e=zo,t;e;)(t=Ho-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Fo}function Zo(){Ho=(Vo=Wo.now())+Uo,Fo=Io=0;try{Xo()}finally{Fo=0,$o(),Ho=0}}function Qo(){var e=Wo.now(),t=e-Vo;t>Ro&&(Uo-=t,Vo=e)}function $o(){for(var e,t=zo,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:zo=n);Bo=e,es(r)}function es(e){Fo||(Io&&=clearTimeout(Io),e-Ho>24?(e<1/0&&(Io=setTimeout(Zo,e-Wo.now()-Uo)),Lo&&=clearInterval(Lo)):(Lo||=(Vo=Wo.now(),setInterval(Qo,Ro)),Fo=1,Go(Zo)))}function ts(e,t,n){var r=new Jo;return t=t==null?0:+t,r.restart(n=>{r.stop(),e(n+t)},t,n),r}var ns=ir(`start`,`end`,`cancel`,`interrupt`),rs=[];function is(e,t,n,r,i,a){var o=e.__transition;if(!o)e.__transition={};else if(n in o)return;cs(e,n,{name:t,index:r,group:i,on:ns,tween:rs,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:0})}function as(e,t){var n=ss(e,t);if(n.state>0)throw Error(`too late; already scheduled`);return n}function os(e,t){var n=ss(e,t);if(n.state>3)throw Error(`too late; already running`);return n}function ss(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error(`transition not found`);return n}function cs(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=Yo(a,0,n.time);function a(e){n.state=1,n.timer.restart(o,n.delay,n.time),n.delay<=e&&o(e-n.delay)}function o(a){var l,u,d,f;if(n.state!==1)return c();for(l in r)if(f=r[l],f.name===n.name){if(f.state===3)return ts(o);f.state===4?(f.state=6,f.timer.stop(),f.on.call(`interrupt`,e,e.__data__,f.index,f.group),delete r[l]):+l<t&&(f.state=6,f.timer.stop(),f.on.call(`cancel`,e,e.__data__,f.index,f.group),delete r[l])}if(ts(function(){n.state===3&&(n.state=4,n.timer.restart(s,n.delay,n.time),s(a))}),n.state=2,n.on.call(`start`,e,e.__data__,n.index,n.group),n.state===2){for(n.state=3,i=Array(d=n.tween.length),l=0,u=-1;l<d;++l)(f=n.tween[l].value.call(e,e.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function s(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(c),n.state=5,1),a=-1,o=i.length;++a<o;)i[a].call(e,r);n.state===5&&(n.on.call(`end`,e,e.__data__,n.index,n.group),c())}function c(){for(var i in n.state=6,n.timer.stop(),delete r[t],r)return;delete e.__transition}}function ls(e,t){var n=e.__transition,r,i,a=!0,o;if(n){for(o in t=t==null?null:t+``,n){if((r=n[o]).name!==t){a=!1;continue}i=r.state>2&&r.state<5,r.state=6,r.timer.stop(),r.on.call(i?`interrupt`:`cancel`,e,e.__data__,r.index,r.group),delete n[o]}a&&delete e.__transition}}function us(e){return this.each(function(){ls(this,e)})}function ds(e,t){var n,r;return function(){var i=os(this,e),a=i.tween;if(a!==n){r=n=a;for(var o=0,s=r.length;o<s;++o)if(r[o].name===t){r=r.slice(),r.splice(o,1);break}}i.tween=r}}function fs(e,t,n){var r,i;if(typeof n!=`function`)throw Error();return function(){var a=os(this,e),o=a.tween;if(o!==r){i=(r=o).slice();for(var s={name:t,value:n},c=0,l=i.length;c<l;++c)if(i[c].name===t){i[c]=s;break}c===l&&i.push(s)}a.tween=i}}function ps(e,t){var n=this._id;if(e+=``,arguments.length<2){for(var r=ss(this.node(),n).tween,i=0,a=r.length,o;i<a;++i)if((o=r[i]).name===e)return o.value;return null}return this.each((t==null?ds:fs)(n,e,t))}function ms(e,t,n){var r=e._id;return e.each(function(){var e=os(this,r);(e.value||={})[t]=n.apply(this,arguments)}),function(e){return ss(e,r).value[t]}}function hs(e,t){var n;return(typeof t==`number`?ho:t instanceof Ua?mo:(n=Ua(t))?(t=n,mo):bo)(e,t)}function gs(e){return function(){this.removeAttribute(e)}}function _s(e){return function(){this.removeAttributeNS(e.space,e.local)}}function vs(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttribute(e);return o===i?null:o===r?a:a=t(r=o,n)}}function ys(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttributeNS(e.space,e.local);return o===i?null:o===r?a:a=t(r=o,n)}}function bs(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttribute(e):(o=this.getAttribute(e),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function xs(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttributeNS(e.space,e.local):(o=this.getAttributeNS(e.space,e.local),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function Ss(e,t){var n=ur(e),r=n===`transform`?ko:hs;return this.attrTween(e,typeof t==`function`?(n.local?xs:bs)(n,r,ms(this,`attr.`+e,t)):t==null?(n.local?_s:gs)(n):(n.local?ys:vs)(n,r,t))}function Cs(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}function ws(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}function Ts(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&ws(e,i)),n}return i._value=t,i}function Es(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&Cs(e,i)),n}return i._value=t,i}function Ds(e,t){var n=`attr.`+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!=`function`)throw Error();var r=ur(e);return this.tween(n,(r.local?Ts:Es)(r,t))}function Os(e,t){return function(){as(this,e).delay=+t.apply(this,arguments)}}function ks(e,t){return t=+t,function(){as(this,e).delay=t}}function As(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?Os:ks)(t,e)):ss(this.node(),t).delay}function js(e,t){return function(){os(this,e).duration=+t.apply(this,arguments)}}function Ms(e,t){return t=+t,function(){os(this,e).duration=t}}function Ns(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?js:Ms)(t,e)):ss(this.node(),t).duration}function Ps(e,t){if(typeof t!=`function`)throw Error();return function(){os(this,e).ease=t}}function Fs(e){var t=this._id;return arguments.length?this.each(Ps(t,e)):ss(this.node(),t).ease}function Is(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!=`function`)throw Error();os(this,e).ease=n}}function Ls(e){if(typeof e!=`function`)throw Error();return this.each(Is(this._id,e))}function Rs(e){typeof e!=`function`&&(e=Sr(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new pc(r,this._parents,this._name,this._id)}function zs(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),o=Array(r),s=0;s<a;++s)for(var c=t[s],l=n[s],u=c.length,d=o[s]=Array(u),f,p=0;p<u;++p)(f=c[p]||l[p])&&(d[p]=f);for(;s<r;++s)o[s]=t[s];return new pc(o,this._parents,this._name,this._id)}function Bs(e){return(e+``).trim().split(/^|\s+/).every(function(e){var t=e.indexOf(`.`);return t>=0&&(e=e.slice(0,t)),!e||e===`start`})}function Vs(e,t,n){var r,i,a=Bs(t)?as:os;return function(){var o=a(this,e),s=o.on;s!==r&&(i=(r=s).copy()).on(t,n),o.on=i}}function Hs(e,t){var n=this._id;return arguments.length<2?ss(this.node(),n).on.on(e):this.each(Vs(n,e,t))}function Us(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}function Ws(){return this.on(`end.remove`,Us(this._id))}function Gs(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=hr(e));for(var r=this._groups,i=r.length,a=Array(i),o=0;o<i;++o)for(var s=r[o],c=s.length,l=a[o]=Array(c),u,d,f=0;f<c;++f)(u=s[f])&&(d=e.call(u,u.__data__,f,s))&&(`__data__`in u&&(d.__data__=u.__data__),l[f]=d,is(l[f],t,n,f,l,ss(u,n)));return new pc(a,this._parents,t,n)}function Ks(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=yr(e));for(var r=this._groups,i=r.length,a=[],o=[],s=0;s<i;++s)for(var c=r[s],l=c.length,u,d=0;d<l;++d)if(u=c[d]){for(var f=e.call(u,u.__data__,d,c),p,m=ss(u,n),h=0,g=f.length;h<g;++h)(p=f[h])&&is(p,t,n,h,f,m);a.push(f),o.push(u)}return new pc(a,o,t,n)}var qs=aa.prototype.constructor;function Js(){return new qs(this._groups,this._parents)}function Ys(e,t){var n,r,i;return function(){var a=fi(this,e),o=(this.style.removeProperty(e),fi(this,e));return a===o?null:a===n&&o===r?i:i=t(n=a,r=o)}}function Xs(e){return function(){this.style.removeProperty(e)}}function Zs(e,t,n){var r,i=n+``,a;return function(){var o=fi(this,e);return o===i?null:o===r?a:a=t(r=o,n)}}function Qs(e,t,n){var r,i,a;return function(){var o=fi(this,e),s=n(this),c=s+``;return s??(c=s=(this.style.removeProperty(e),fi(this,e))),o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s))}}function $s(e,t){var n,r,i,a=`style.`+t,o=`end.`+a,s;return function(){var c=os(this,e),l=c.on,u=c.value[a]==null?s||=Xs(t):void 0;(l!==n||i!==u)&&(r=(n=l).copy()).on(o,i=u),c.on=r}}function ec(e,t,n){var r=(e+=``)==`transform`?Oo:hs;return t==null?this.styleTween(e,Ys(e,r)).on(`end.style.`+e,Xs(e)):typeof t==`function`?this.styleTween(e,Qs(e,r,ms(this,`style.`+e,t))).each($s(this._id,e)):this.styleTween(e,Zs(e,r,t),n).on(`end.style.`+e,null)}function tc(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}function nc(e,t,n){var r,i;function a(){var a=t.apply(this,arguments);return a!==i&&(r=(i=a)&&tc(e,a,n)),r}return a._value=t,a}function rc(e,t,n){var r=`style.`+(e+=``);if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!=`function`)throw Error();return this.tween(r,nc(e,t,n??``))}function ic(e){return function(){this.textContent=e}}function ac(e){return function(){this.textContent=e(this)??``}}function oc(e){return this.tween(`text`,typeof e==`function`?ac(ms(this,`text`,e)):ic(e==null?``:e+``))}function sc(e){return function(t){this.textContent=e.call(this,t)}}function cc(e){var t,n;function r(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&sc(r)),t}return r._value=e,r}function lc(e){var t=`text`;if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!=`function`)throw Error();return this.tween(t,cc(e))}function uc(){for(var e=this._name,t=this._id,n=hc(),r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)if(c=o[l]){var u=ss(c,t);is(c,e,n,l,o,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new pc(r,this._parents,e,n)}function dc(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,o){var s={value:o},c={value:function(){--i===0&&a()}};n.each(function(){var n=os(this,r),i=n.on;i!==e&&(t=(e=i).copy(),t._.cancel.push(s),t._.interrupt.push(s),t._.end.push(c)),n.on=t}),i===0&&a()})}var fc=0;function pc(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function mc(e){return aa().transition(e)}function hc(){return++fc}var gc=aa.prototype;pc.prototype=mc.prototype={constructor:pc,select:Gs,selectAll:Ks,selectChild:gc.selectChild,selectChildren:gc.selectChildren,filter:Rs,merge:zs,selection:Js,transition:uc,call:gc.call,nodes:gc.nodes,node:gc.node,size:gc.size,empty:gc.empty,each:gc.each,on:Hs,attr:Ss,attrTween:Ds,style:ec,styleTween:rc,text:oc,textTween:lc,remove:Ws,tween:ps,delay:As,duration:Ns,ease:Fs,easeVarying:Ls,end:dc,[Symbol.iterator]:gc[Symbol.iterator]};function _c(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}var vc={time:null,delay:0,duration:250,ease:_c};function yc(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}function bc(e){var t,n;e instanceof pc?(t=e._id,e=e._name):(t=hc(),(n=vc).time=Ko(),e=e==null?null:e+``);for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&is(c,e,t,l,o,n||yc(c,t));return new pc(r,this._parents,e,t)}aa.prototype.interrupt=us,aa.prototype.transition=bc;var xc=e=>()=>e;function Sc(e,{sourceEvent:t,target:n,transform:r,dispatch:i}){Object.defineProperties(this,{type:{value:e,enumerable:!0,configurable:!0},sourceEvent:{value:t,enumerable:!0,configurable:!0},target:{value:n,enumerable:!0,configurable:!0},transform:{value:r,enumerable:!0,configurable:!0},_:{value:i}})}function Cc(e,t,n){this.k=e,this.x=t,this.y=n}Cc.prototype={constructor:Cc,scale:function(e){return e===1?this:new Cc(this.k*e,this.x,this.y)},translate:function(e,t){return e===0&t===0?this:new Cc(this.k,this.x+this.k*e,this.y+this.k*t)},apply:function(e){return[e[0]*this.k+this.x,e[1]*this.k+this.y]},applyX:function(e){return e*this.k+this.x},applyY:function(e){return e*this.k+this.y},invert:function(e){return[(e[0]-this.x)/this.k,(e[1]-this.y)/this.k]},invertX:function(e){return(e-this.x)/this.k},invertY:function(e){return(e-this.y)/this.k},rescaleX:function(e){return e.copy().domain(e.range().map(this.invertX,this).map(e.invert,e))},rescaleY:function(e){return e.copy().domain(e.range().map(this.invertY,this).map(e.invert,e))},toString:function(){return`translate(`+this.x+`,`+this.y+`) scale(`+this.k+`)`}};var wc=new Cc(1,0,0);Tc.prototype=Cc.prototype;function Tc(e){for(;!e.__zoom;)if(!(e=e.parentNode))return wc;return e.__zoom}function Ec(e){e.stopImmediatePropagation()}function Dc(e){e.preventDefault(),e.stopImmediatePropagation()}function Oc(e){return(!e.ctrlKey||e.type===`wheel`)&&!e.button}function kc(){var e=this;return e instanceof SVGElement?(e=e.ownerSVGElement||e,e.hasAttribute(`viewBox`)?(e=e.viewBox.baseVal,[[e.x,e.y],[e.x+e.width,e.y+e.height]]):[[0,0],[e.width.baseVal.value,e.height.baseVal.value]]):[[0,0],[e.clientWidth,e.clientHeight]]}function Ac(){return this.__zoom||wc}function jc(e){return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*(e.ctrlKey?10:1)}function Mc(){return navigator.maxTouchPoints||`ontouchstart`in this}function Nc(e,t,n){var r=e.invertX(t[0][0])-n[0][0],i=e.invertX(t[1][0])-n[1][0],a=e.invertY(t[0][1])-n[0][1],o=e.invertY(t[1][1])-n[1][1];return e.translate(i>r?(r+i)/2:Math.min(0,r)||Math.max(0,i),o>a?(a+o)/2:Math.min(0,a)||Math.max(0,o))}function Pc(){var e=Oc,t=kc,n=Nc,r=jc,i=Mc,a=[0,1/0],o=[[-1/0,-1/0],[1/0,1/0]],s=250,c=Po,l=ir(`start`,`zoom`,`end`),u,d,f,p=500,m=150,h=0,g=10;function _(e){e.property(`__zoom`,Ac).on(`wheel.zoom`,w,{passive:!1}).on(`mousedown.zoom`,T).on(`dblclick.zoom`,E).filter(i).on(`touchstart.zoom`,D).on(`touchmove.zoom`,O).on(`touchend.zoom touchcancel.zoom`,k).style(`-webkit-tap-highlight-color`,`rgba(0,0,0,0)`)}_.transform=function(e,t,n,r){var i=e.selection?e.selection():e;i.property(`__zoom`,Ac),e===i?i.interrupt().each(function(){S(this,arguments).event(r).start().zoom(null,typeof t==`function`?t.apply(this,arguments):t).end()}):x(e,t,n,r)},_.scaleBy=function(e,t,n,r){_.scaleTo(e,function(){return this.__zoom.k*(typeof t==`function`?t.apply(this,arguments):t)},n,r)},_.scaleTo=function(e,r,i,a){_.transform(e,function(){var e=t.apply(this,arguments),a=this.__zoom,s=i==null?b(e):typeof i==`function`?i.apply(this,arguments):i,c=a.invert(s),l=typeof r==`function`?r.apply(this,arguments):r;return n(y(v(a,l),s,c),e,o)},i,a)},_.translateBy=function(e,r,i,a){_.transform(e,function(){return n(this.__zoom.translate(typeof r==`function`?r.apply(this,arguments):r,typeof i==`function`?i.apply(this,arguments):i),t.apply(this,arguments),o)},null,a)},_.translateTo=function(e,r,i,a,s){_.transform(e,function(){var e=t.apply(this,arguments),s=this.__zoom,c=a==null?b(e):typeof a==`function`?a.apply(this,arguments):a;return n(wc.translate(c[0],c[1]).scale(s.k).translate(typeof r==`function`?-r.apply(this,arguments):-r,typeof i==`function`?-i.apply(this,arguments):-i),e,o)},a,s)};function v(e,t){return t=Math.max(a[0],Math.min(a[1],t)),t===e.k?e:new Cc(t,e.x,e.y)}function y(e,t,n){var r=t[0]-n[0]*e.k,i=t[1]-n[1]*e.k;return r===e.x&&i===e.y?e:new Cc(e.k,r,i)}function b(e){return[(+e[0][0]+ +e[1][0])/2,(+e[0][1]+ +e[1][1])/2]}function x(e,n,r,i){e.on(`start.zoom`,function(){S(this,arguments).event(i).start()}).on(`interrupt.zoom end.zoom`,function(){S(this,arguments).event(i).end()}).tween(`zoom`,function(){var e=this,a=arguments,o=S(e,a).event(i),s=t.apply(e,a),l=r==null?b(s):typeof r==`function`?r.apply(e,a):r,u=Math.max(s[1][0]-s[0][0],s[1][1]-s[0][1]),d=e.__zoom,f=typeof n==`function`?n.apply(e,a):n,p=c(d.invert(l).concat(u/d.k),f.invert(l).concat(u/f.k));return function(e){if(e===1)e=f;else{var t=p(e),n=u/t[2];e=new Cc(n,l[0]-t[0]*n,l[1]-t[1]*n)}o.zoom(null,e)}})}function S(e,t,n){return!n&&e.__zooming||new C(e,t)}function C(e,n){this.that=e,this.args=n,this.active=0,this.sourceEvent=null,this.extent=t.apply(e,n),this.taps=0}C.prototype={event:function(e){return e&&(this.sourceEvent=e),this},start:function(){return++this.active===1&&(this.that.__zooming=this,this.emit(`start`)),this},zoom:function(e,t){return this.mouse&&e!==`mouse`&&(this.mouse[1]=t.invert(this.mouse[0])),this.touch0&&e!==`touch`&&(this.touch0[1]=t.invert(this.touch0[0])),this.touch1&&e!==`touch`&&(this.touch1[1]=t.invert(this.touch1[0])),this.that.__zoom=t,this.emit(`zoom`),this},end:function(){return--this.active===0&&(delete this.that.__zooming,this.emit(`end`)),this},emit:function(e){var t=sa(this.that).datum();l.call(e,this.that,new Sc(e,{sourceEvent:this.sourceEvent,target:_,type:e,transform:this.that.__zoom,dispatch:l}),t)}};function w(t,...i){if(!e.apply(this,arguments))return;var s=S(this,i).event(t),c=this.__zoom,l=Math.max(a[0],Math.min(a[1],c.k*2**r.apply(this,arguments))),u=la(t);if(s.wheel)(s.mouse[0][0]!==u[0]||s.mouse[0][1]!==u[1])&&(s.mouse[1]=c.invert(s.mouse[0]=u)),clearTimeout(s.wheel);else if(c.k===l)return;else s.mouse=[u,c.invert(u)],ls(this),s.start();Dc(t),s.wheel=setTimeout(d,m),s.zoom(`mouse`,n(y(v(c,l),s.mouse[0],s.mouse[1]),s.extent,o));function d(){s.wheel=null,s.end()}}function T(t,...r){if(f||!e.apply(this,arguments))return;var i=t.currentTarget,a=S(this,r,!0).event(t),s=sa(t.view).on(`mousemove.zoom`,d,!0).on(`mouseup.zoom`,p,!0),c=la(t,i),l=t.clientX,u=t.clientY;ma(t.view),Ec(t),a.mouse=[c,this.__zoom.invert(c)],ls(this),a.start();function d(e){if(Dc(e),!a.moved){var t=e.clientX-l,r=e.clientY-u;a.moved=t*t+r*r>h}a.event(e).zoom(`mouse`,n(y(a.that.__zoom,a.mouse[0]=la(e,i),a.mouse[1]),a.extent,o))}function p(e){s.on(`mousemove.zoom mouseup.zoom`,null),ha(e.view,a.moved),Dc(e),a.event(e).end()}}function E(r,...i){if(e.apply(this,arguments)){var a=this.__zoom,c=la(r.changedTouches?r.changedTouches[0]:r,this),l=a.invert(c),u=a.k*(r.shiftKey?.5:2),d=n(y(v(a,u),c,l),t.apply(this,i),o);Dc(r),s>0?sa(this).transition().duration(s).call(x,d,c,r):sa(this).call(_.transform,d,c,r)}}function D(t,...n){if(e.apply(this,arguments)){var r=t.touches,i=r.length,a=S(this,n,t.changedTouches.length===i).event(t),o,s,c,l;for(Ec(t),s=0;s<i;++s)c=r[s],l=la(c,this),l=[l,this.__zoom.invert(l),c.identifier],a.touch0?!a.touch1&&a.touch0[2]!==l[2]&&(a.touch1=l,a.taps=0):(a.touch0=l,o=!0,a.taps=1+!!u);u&&=clearTimeout(u),o&&(a.taps<2&&(d=l[0],u=setTimeout(function(){u=null},p)),ls(this),a.start())}}function O(e,...t){if(this.__zooming){var r=S(this,t).event(e),i=e.changedTouches,a=i.length,s,c,l,u;for(Dc(e),s=0;s<a;++s)c=i[s],l=la(c,this),r.touch0&&r.touch0[2]===c.identifier?r.touch0[0]=l:r.touch1&&r.touch1[2]===c.identifier&&(r.touch1[0]=l);if(c=r.that.__zoom,r.touch1){var d=r.touch0[0],f=r.touch0[1],p=r.touch1[0],m=r.touch1[1],h=(h=p[0]-d[0])*h+(h=p[1]-d[1])*h,g=(g=m[0]-f[0])*g+(g=m[1]-f[1])*g;c=v(c,Math.sqrt(h/g)),l=[(d[0]+p[0])/2,(d[1]+p[1])/2],u=[(f[0]+m[0])/2,(f[1]+m[1])/2]}else if(r.touch0)l=r.touch0[0],u=r.touch0[1];else return;r.zoom(`touch`,n(y(c,l,u),r.extent,o))}}function k(e,...t){if(this.__zooming){var n=S(this,t).event(e),r=e.changedTouches,i=r.length,a,o;for(Ec(e),f&&clearTimeout(f),f=setTimeout(function(){f=null},p),a=0;a<i;++a)o=r[a],n.touch0&&n.touch0[2]===o.identifier?delete n.touch0:n.touch1&&n.touch1[2]===o.identifier&&delete n.touch1;if(n.touch1&&!n.touch0&&(n.touch0=n.touch1,delete n.touch1),n.touch0)n.touch0[1]=this.__zoom.invert(n.touch0[0]);else if(n.end(),n.taps===2&&(o=la(o,this),Math.hypot(d[0]-o[0],d[1]-o[1])<g)){var s=sa(this).on(`dblclick.zoom`);s&&s.apply(this,arguments)}}}return _.wheelDelta=function(e){return arguments.length?(r=typeof e==`function`?e:xc(+e),_):r},_.filter=function(t){return arguments.length?(e=typeof t==`function`?t:xc(!!t),_):e},_.touchable=function(e){return arguments.length?(i=typeof e==`function`?e:xc(!!e),_):i},_.extent=function(e){return arguments.length?(t=typeof e==`function`?e:xc([[+e[0][0],+e[0][1]],[+e[1][0],+e[1][1]]]),_):t},_.scaleExtent=function(e){return arguments.length?(a[0]=+e[0],a[1]=+e[1],_):[a[0],a[1]]},_.translateExtent=function(e){return arguments.length?(o[0][0]=+e[0][0],o[1][0]=+e[1][0],o[0][1]=+e[0][1],o[1][1]=+e[1][1],_):[[o[0][0],o[0][1]],[o[1][0],o[1][1]]]},_.constrain=function(e){return arguments.length?(n=e,_):n},_.duration=function(e){return arguments.length?(s=+e,_):s},_.interpolate=function(e){return arguments.length?(c=e,_):c},_.on=function(){var e=l.on.apply(l,arguments);return e===l?_:e},_.clickDistance=function(e){return arguments.length?(h=(e=+e)*e,_):Math.sqrt(h)},_.tapDistance=function(e){return arguments.length?(g=+e,_):g},_}var Fc=s(a(),1),Ic=(0,u.createContext)(null),Lc=Ic.Provider,Rc={error001:()=>`[React Flow]: Seems like you have not used zustand provider as an ancestor. Help: https://reactflow.dev/error#001`,error002:()=>`It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.`,error003:e=>`Node type "${e}" not found. Using fallback type "default".`,error004:()=>`The React Flow parent container needs a width and a height to render the graph.`,error005:()=>`Only child nodes can use a parent extent.`,error006:()=>`Can't create edge. An edge needs a source and a target.`,error007:e=>`The old edge with id=${e} does not exist.`,error009:e=>`Marker type "${e}" doesn't exist.`,error008:(e,t)=>`Couldn't create edge for ${e?`target`:`source`} handle id: "${e?t.targetHandle:t.sourceHandle}", edge id: ${t.id}.`,error010:()=>`Handle: No node id found. Make sure to only use a Handle inside a custom Node.`,error011:e=>`Edge type "${e}" not found. Using fallback type "default".`,error012:e=>`Node with id "${e}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`},zc=Rc.error001();function Bc(e,t){let n=(0,u.useContext)(Ic);if(n===null)throw Error(zc);return $n(n,e,t)}var Vc=()=>{let e=(0,u.useContext)(Ic);if(e===null)throw Error(zc);return(0,u.useMemo)(()=>({getState:e.getState,setState:e.setState,subscribe:e.subscribe,destroy:e.destroy}),[e])},Hc=e=>e.userSelectionActive?`none`:`all`;function Uc({position:e,children:t,className:n,style:r,...i}){let a=Bc(Hc),o=`${e}`.split(`-`);return u.createElement(`div`,{className:Hn([`react-flow__panel`,n,...o]),style:{...r,pointerEvents:a},...i},t)}function Wc({proOptions:e,position:t=`bottom-right`}){return e?.hideAttribution?null:u.createElement(Uc,{position:t,className:`react-flow__attribution`,"data-message":`Please only hide this attribution when you are subscribed to React Flow Pro: https://reactflow.dev/pro`},u.createElement(`a`,{href:`https://reactflow.dev`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`React Flow attribution`},`React Flow`))}var Gc=(0,u.memo)(({x:e,y:t,label:n,labelStyle:r={},labelShowBg:i=!0,labelBgStyle:a={},labelBgPadding:o=[2,4],labelBgBorderRadius:s=2,children:c,className:l,...d})=>{let f=(0,u.useRef)(null),[p,m]=(0,u.useState)({x:0,y:0,width:0,height:0}),h=Hn([`react-flow__edge-textwrapper`,l]);return(0,u.useEffect)(()=>{if(f.current){let e=f.current.getBBox();m({x:e.x,y:e.y,width:e.width,height:e.height})}},[n]),n===void 0||!n?null:u.createElement(`g`,{transform:`translate(${e-p.width/2} ${t-p.height/2})`,className:h,visibility:p.width?`visible`:`hidden`,...d},i&&u.createElement(`rect`,{width:p.width+2*o[0],x:-o[0],y:-o[1],height:p.height+2*o[1],className:`react-flow__edge-textbg`,style:a,rx:s,ry:s}),u.createElement(`text`,{className:`react-flow__edge-text`,y:p.height/2,dy:`0.3em`,ref:f,style:r},n),c)}),Kc=e=>({width:e.offsetWidth,height:e.offsetHeight}),qc=(e,t=0,n=1)=>Math.min(Math.max(e,t),n),Jc=(e={x:0,y:0},t)=>({x:qc(e.x,t[0][0],t[1][0]),y:qc(e.y,t[0][1],t[1][1])}),Yc=(e,t,n)=>e<t?qc(Math.abs(e-t),1,50)/50:e>n?-qc(Math.abs(e-n),1,50)/50:0,Xc=(e,t)=>[Yc(e.x,35,t.width-35)*20,Yc(e.y,35,t.height-35)*20],Zc=e=>e.getRootNode?.()||window?.document,Qc=(e,t)=>({x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x2,t.x2),y2:Math.max(e.y2,t.y2)}),$c=({x:e,y:t,width:n,height:r})=>({x:e,y:t,x2:e+n,y2:t+r}),el=({x:e,y:t,x2:n,y2:r})=>({x:e,y:t,width:n-e,height:r-t}),tl=e=>({...e.positionAbsolute||{x:0,y:0},width:e.width||0,height:e.height||0}),nl=(e,t)=>{let n=Math.max(0,Math.min(e.x+e.width,t.x+t.width)-Math.max(e.x,t.x)),r=Math.max(0,Math.min(e.y+e.height,t.y+t.height)-Math.max(e.y,t.y));return Math.ceil(n*r)},rl=e=>il(e.width)&&il(e.height)&&il(e.x)&&il(e.y),il=e=>!isNaN(e)&&isFinite(e),al=Symbol.for(`internals`),ol=[`Enter`,` `,`Escape`],sl=(e,t)=>{},cl=e=>`nativeEvent`in e;function ll(e){let t=(cl(e)?e.nativeEvent:e).composedPath?.()?.[0]||e.target;return[`INPUT`,`SELECT`,`TEXTAREA`].includes(t?.nodeName)||t?.hasAttribute(`contenteditable`)||!!t?.closest(`.nokey`)}var ul=e=>`clientX`in e,dl=(e,t)=>{let n=ul(e),r=n?e.clientX:e.touches?.[0].clientX,i=n?e.clientY:e.touches?.[0].clientY;return{x:r-(t?.left??0),y:i-(t?.top??0)}},fl=()=>typeof navigator<`u`&&navigator?.userAgent?.indexOf(`Mac`)>=0,pl=({id:e,path:t,labelX:n,labelY:r,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l,style:d,markerEnd:f,markerStart:p,interactionWidth:m=20})=>u.createElement(u.Fragment,null,u.createElement(`path`,{id:e,style:d,d:t,fill:`none`,className:`react-flow__edge-path`,markerEnd:f,markerStart:p}),m&&u.createElement(`path`,{d:t,fill:`none`,strokeOpacity:0,strokeWidth:m,className:`react-flow__edge-interaction`}),i&&il(n)&&il(r)?u.createElement(Gc,{x:n,y:r,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l}):null);pl.displayName=`BaseEdge`;function ml(e,t,n){return n===void 0?n:r=>{let i=t().edges.find(t=>t.id===e);i&&n(r,{...i})}}function hl({sourceX:e,sourceY:t,targetX:n,targetY:r}){let i=Math.abs(n-e)/2,a=n<e?n+i:n-i,o=Math.abs(r-t)/2;return[a,r<t?r+o:r-o,i,o]}function gl({sourceX:e,sourceY:t,targetX:n,targetY:r,sourceControlX:i,sourceControlY:a,targetControlX:o,targetControlY:s}){let c=e*.125+i*.375+o*.375+n*.125,l=t*.125+a*.375+s*.375+r*.125;return[c,l,Math.abs(c-e),Math.abs(l-t)]}var _l;(function(e){e.Strict=`strict`,e.Loose=`loose`})(_l||={});var vl;(function(e){e.Free=`free`,e.Vertical=`vertical`,e.Horizontal=`horizontal`})(vl||={});var yl;(function(e){e.Partial=`partial`,e.Full=`full`})(yl||={});var bl;(function(e){e.Bezier=`default`,e.Straight=`straight`,e.Step=`step`,e.SmoothStep=`smoothstep`,e.SimpleBezier=`simplebezier`})(bl||={});var xl;(function(e){e.Arrow=`arrow`,e.ArrowClosed=`arrowclosed`})(xl||={});var G;(function(e){e.Left=`left`,e.Top=`top`,e.Right=`right`,e.Bottom=`bottom`})(G||={});function Sl({pos:e,x1:t,y1:n,x2:r,y2:i}){return e===G.Left||e===G.Right?[.5*(t+r),n]:[t,.5*(n+i)]}function Cl({sourceX:e,sourceY:t,sourcePosition:n=G.Bottom,targetX:r,targetY:i,targetPosition:a=G.Top}){let[o,s]=Sl({pos:n,x1:e,y1:t,x2:r,y2:i}),[c,l]=Sl({pos:a,x1:r,y1:i,x2:e,y2:t}),[u,d,f,p]=gl({sourceX:e,sourceY:t,targetX:r,targetY:i,sourceControlX:o,sourceControlY:s,targetControlX:c,targetControlY:l});return[`M${e},${t} C${o},${s} ${c},${l} ${r},${i}`,u,d,f,p]}var wl=(0,u.memo)(({sourceX:e,sourceY:t,targetX:n,targetY:r,sourcePosition:i=G.Bottom,targetPosition:a=G.Top,label:o,labelStyle:s,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:p,markerEnd:m,markerStart:h,interactionWidth:g})=>{let[_,v,y]=Cl({sourceX:e,sourceY:t,sourcePosition:i,targetX:n,targetY:r,targetPosition:a});return u.createElement(pl,{path:_,labelX:v,labelY:y,label:o,labelStyle:s,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:p,markerEnd:m,markerStart:h,interactionWidth:g})});wl.displayName=`SimpleBezierEdge`;var Tl={[G.Left]:{x:-1,y:0},[G.Right]:{x:1,y:0},[G.Top]:{x:0,y:-1},[G.Bottom]:{x:0,y:1}},El=({source:e,sourcePosition:t=G.Bottom,target:n})=>t===G.Left||t===G.Right?e.x<n.x?{x:1,y:0}:{x:-1,y:0}:e.y<n.y?{x:0,y:1}:{x:0,y:-1},Dl=(e,t)=>Math.sqrt((t.x-e.x)**2+(t.y-e.y)**2);function Ol({source:e,sourcePosition:t=G.Bottom,target:n,targetPosition:r=G.Top,center:i,offset:a}){let o=Tl[t],s=Tl[r],c={x:e.x+o.x*a,y:e.y+o.y*a},l={x:n.x+s.x*a,y:n.y+s.y*a},u=El({source:c,sourcePosition:t,target:l}),d=u.x===0?`y`:`x`,f=u[d],p=[],m,h,g={x:0,y:0},_={x:0,y:0},[v,y,b,x]=hl({sourceX:e.x,sourceY:e.y,targetX:n.x,targetY:n.y});if(o[d]*s[d]===-1){m=i.x??v,h=i.y??y;let e=[{x:m,y:c.y},{x:m,y:l.y}],t=[{x:c.x,y:h},{x:l.x,y:h}];p=o[d]===f?d===`x`?e:t:d===`x`?t:e}else{let i=[{x:c.x,y:l.y}],u=[{x:l.x,y:c.y}];if(p=d===`x`?o.x===f?u:i:o.y===f?i:u,t===r){let t=Math.abs(e[d]-n[d]);if(t<=a){let r=Math.min(a-1,a-t);o[d]===f?g[d]=(c[d]>e[d]?-1:1)*r:_[d]=(l[d]>n[d]?-1:1)*r}}if(t!==r){let e=d===`x`?`y`:`x`,t=o[d]===s[e],n=c[e]>l[e],r=c[e]<l[e];(o[d]===1&&(!t&&n||t&&r)||o[d]!==1&&(!t&&r||t&&n))&&(p=d===`x`?i:u)}let v={x:c.x+g.x,y:c.y+g.y},y={x:l.x+_.x,y:l.y+_.y};Math.max(Math.abs(v.x-p[0].x),Math.abs(y.x-p[0].x))>=Math.max(Math.abs(v.y-p[0].y),Math.abs(y.y-p[0].y))?(m=(v.x+y.x)/2,h=p[0].y):(m=p[0].x,h=(v.y+y.y)/2)}return[[e,{x:c.x+g.x,y:c.y+g.y},...p,{x:l.x+_.x,y:l.y+_.y},n],m,h,b,x]}function kl(e,t,n,r){let i=Math.min(Dl(e,t)/2,Dl(t,n)/2,r),{x:a,y:o}=t;if(e.x===a&&a===n.x||e.y===o&&o===n.y)return`L${a} ${o}`;if(e.y===o){let t=e.x<n.x?-1:1,r=e.y<n.y?1:-1;return`L ${a+i*t},${o}Q ${a},${o} ${a},${o+i*r}`}let s=e.x<n.x?1:-1;return`L ${a},${o+i*(e.y<n.y?-1:1)}Q ${a},${o} ${a+i*s},${o}`}function Al({sourceX:e,sourceY:t,sourcePosition:n=G.Bottom,targetX:r,targetY:i,targetPosition:a=G.Top,borderRadius:o=5,centerX:s,centerY:c,offset:l=20}){let[u,d,f,p,m]=Ol({source:{x:e,y:t},sourcePosition:n,target:{x:r,y:i},targetPosition:a,center:{x:s,y:c},offset:l});return[u.reduce((e,t,n)=>{let r=``;return r=n>0&&n<u.length-1?kl(u[n-1],t,u[n+1],o):`${n===0?`M`:`L`}${t.x} ${t.y}`,e+=r,e},``),d,f,p,m]}var jl=(0,u.memo)(({sourceX:e,sourceY:t,targetX:n,targetY:r,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l,style:d,sourcePosition:f=G.Bottom,targetPosition:p=G.Top,markerEnd:m,markerStart:h,pathOptions:g,interactionWidth:_})=>{let[v,y,b]=Al({sourceX:e,sourceY:t,sourcePosition:f,targetX:n,targetY:r,targetPosition:p,borderRadius:g?.borderRadius,offset:g?.offset});return u.createElement(pl,{path:v,labelX:y,labelY:b,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l,style:d,markerEnd:m,markerStart:h,interactionWidth:_})});jl.displayName=`SmoothStepEdge`;var Ml=(0,u.memo)(e=>u.createElement(jl,{...e,pathOptions:(0,u.useMemo)(()=>({borderRadius:0,offset:e.pathOptions?.offset}),[e.pathOptions?.offset])}));Ml.displayName=`StepEdge`;function Nl({sourceX:e,sourceY:t,targetX:n,targetY:r}){let[i,a,o,s]=hl({sourceX:e,sourceY:t,targetX:n,targetY:r});return[`M ${e},${t}L ${n},${r}`,i,a,o,s]}var Pl=(0,u.memo)(({sourceX:e,sourceY:t,targetX:n,targetY:r,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l,style:d,markerEnd:f,markerStart:p,interactionWidth:m})=>{let[h,g,_]=Nl({sourceX:e,sourceY:t,targetX:n,targetY:r});return u.createElement(pl,{path:h,labelX:g,labelY:_,label:i,labelStyle:a,labelShowBg:o,labelBgStyle:s,labelBgPadding:c,labelBgBorderRadius:l,style:d,markerEnd:f,markerStart:p,interactionWidth:m})});Pl.displayName=`StraightEdge`;function Fl(e,t){return e>=0?.5*e:t*25*Math.sqrt(-e)}function Il({pos:e,x1:t,y1:n,x2:r,y2:i,c:a}){switch(e){case G.Left:return[t-Fl(t-r,a),n];case G.Right:return[t+Fl(r-t,a),n];case G.Top:return[t,n-Fl(n-i,a)];case G.Bottom:return[t,n+Fl(i-n,a)]}}function Ll({sourceX:e,sourceY:t,sourcePosition:n=G.Bottom,targetX:r,targetY:i,targetPosition:a=G.Top,curvature:o=.25}){let[s,c]=Il({pos:n,x1:e,y1:t,x2:r,y2:i,c:o}),[l,u]=Il({pos:a,x1:r,y1:i,x2:e,y2:t,c:o}),[d,f,p,m]=gl({sourceX:e,sourceY:t,targetX:r,targetY:i,sourceControlX:s,sourceControlY:c,targetControlX:l,targetControlY:u});return[`M${e},${t} C${s},${c} ${l},${u} ${r},${i}`,d,f,p,m]}var Rl=(0,u.memo)(({sourceX:e,sourceY:t,targetX:n,targetY:r,sourcePosition:i=G.Bottom,targetPosition:a=G.Top,label:o,labelStyle:s,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:p,markerEnd:m,markerStart:h,pathOptions:g,interactionWidth:_})=>{let[v,y,b]=Ll({sourceX:e,sourceY:t,sourcePosition:i,targetX:n,targetY:r,targetPosition:a,curvature:g?.curvature});return u.createElement(pl,{path:v,labelX:y,labelY:b,label:o,labelStyle:s,labelShowBg:c,labelBgStyle:l,labelBgPadding:d,labelBgBorderRadius:f,style:p,markerEnd:m,markerStart:h,interactionWidth:_})});Rl.displayName=`BezierEdge`;var zl=(0,u.createContext)(null),Bl=zl.Provider;zl.Consumer;var Vl=()=>(0,u.useContext)(zl),Hl=e=>`id`in e&&`source`in e&&`target`in e,Ul=({source:e,sourceHandle:t,target:n,targetHandle:r})=>`reactflow__edge-${e}${t||``}-${n}${r||``}`,Wl=(e,t)=>e===void 0?``:typeof e==`string`?e:`${t?`${t}__`:``}${Object.keys(e).sort().map(t=>`${t}=${e[t]}`).join(`&`)}`,Gl=(e,t)=>t.some(t=>t.source===e.source&&t.target===e.target&&(t.sourceHandle===e.sourceHandle||!t.sourceHandle&&!e.sourceHandle)&&(t.targetHandle===e.targetHandle||!t.targetHandle&&!e.targetHandle)),Kl=(e,t)=>{if(!e.source||!e.target)return Rc.error006(),t;let n;return n=Hl(e)?{...e}:{...e,id:Ul(e)},Gl(n,t)?t:t.concat(n)},ql=({x:e,y:t},[n,r,i],a,[o,s])=>{let c={x:(e-n)/i,y:(t-r)/i};return a?{x:o*Math.round(c.x/o),y:s*Math.round(c.y/s)}:c},Jl=({x:e,y:t},[n,r,i])=>({x:e*i+n,y:t*i+r}),Yl=(e,t=[0,0])=>{if(!e)return{x:0,y:0,positionAbsolute:{x:0,y:0}};let n=(e.width??0)*t[0],r=(e.height??0)*t[1],i={x:e.position.x-n,y:e.position.y-r};return{...i,positionAbsolute:e.positionAbsolute?{x:e.positionAbsolute.x-n,y:e.positionAbsolute.y-r}:i}},Xl=(e,t=[0,0])=>e.length===0?{x:0,y:0,width:0,height:0}:el(e.reduce((e,n)=>{let{x:r,y:i}=Yl(n,t).positionAbsolute;return Qc(e,$c({x:r,y:i,width:n.width||0,height:n.height||0}))},{x:1/0,y:1/0,x2:-1/0,y2:-1/0})),Zl=(e,t,[n,r,i]=[0,0,1],a=!1,o=!1,s=[0,0])=>{let c={x:(t.x-n)/i,y:(t.y-r)/i,width:t.width/i,height:t.height/i},l=[];return e.forEach(e=>{let{width:t,height:n,selectable:r=!0,hidden:i=!1}=e;if(o&&!r||i)return!1;let{positionAbsolute:u}=Yl(e,s),d=nl(c,{x:u.x,y:u.y,width:t||0,height:n||0}),f=t===void 0||n===void 0||t===null||n===null,p=a&&d>0,m=(t||0)*(n||0);(f||p||d>=m||e.dragging)&&l.push(e)}),l},Ql=(e,t)=>{let n=e.map(e=>e.id);return t.filter(e=>n.includes(e.source)||n.includes(e.target))},$l=(e,t,n,r,i,a=.1)=>{let o=t/(e.width*(1+a)),s=n/(e.height*(1+a)),c=qc(Math.min(o,s),r,i),l=e.x+e.width/2,u=e.y+e.height/2;return{x:t/2-l*c,y:n/2-u*c,zoom:c}},eu=(e,t=0)=>e.transition().duration(t);function tu(e,t,n,r){return(t[n]||[]).reduce((t,i)=>(`${e.id}-${i.id}-${n}`!==r&&t.push({id:i.id||null,type:n,nodeId:e.id,x:(e.positionAbsolute?.x??0)+i.x+i.width/2,y:(e.positionAbsolute?.y??0)+i.y+i.height/2}),t),[])}function nu(e,t,n,r,i,a){let{x:o,y:s}=dl(e),c=t.elementsFromPoint(o,s).find(e=>e.classList.contains(`react-flow__handle`));if(c){let e=c.getAttribute(`data-nodeid`);if(e){let t=su(void 0,c),r=c.getAttribute(`data-handleid`),o=a({nodeId:e,id:r,type:t});if(o){let a=i.find(n=>n.nodeId===e&&n.type===t&&n.id===r);return{handle:{id:r,type:t,nodeId:e,x:a?.x||n.x,y:a?.y||n.y},validHandleResult:o}}}}let l=[],u=1/0;if(i.forEach(e=>{let t=Math.sqrt((e.x-n.x)**2+(e.y-n.y)**2);if(t<=r){let n=a(e);t<=u&&(t<u?l=[{handle:e,validHandleResult:n}]:t===u&&l.push({handle:e,validHandleResult:n}),u=t)}}),!l.length)return{handle:null,validHandleResult:iu()};if(l.length===1)return l[0];let d=l.some(({validHandleResult:e})=>e.isValid),f=l.some(({handle:e})=>e.type===`target`);return l.find(({handle:e,validHandleResult:t})=>f?e.type===`target`:d?t.isValid:!0)||l[0]}var ru={source:null,target:null,sourceHandle:null,targetHandle:null},iu=()=>({handleDomNode:null,isValid:!1,connection:ru,endHandle:null});function au(e,t,n,r,i,a,o){let s=i===`target`,c=o.querySelector(`.react-flow__handle[data-id="${e?.nodeId}-${e?.id}-${e?.type}"]`),l={...iu(),handleDomNode:c};if(c){let e=su(void 0,c),i=c.getAttribute(`data-nodeid`),o=c.getAttribute(`data-handleid`),u=c.classList.contains(`connectable`),d=c.classList.contains(`connectableend`),f={source:s?i:n,sourceHandle:s?o:r,target:s?n:i,targetHandle:s?r:o};l.connection=f,u&&d&&(t===_l.Strict?s&&e===`source`||!s&&e===`target`:i!==n||o!==r)&&(l.endHandle={nodeId:i,handleId:o,type:e},l.isValid=a(f))}return l}function ou({nodes:e,nodeId:t,handleId:n,handleType:r}){return e.reduce((e,i)=>{if(i[al]){let{handleBounds:a}=i[al],o=[],s=[];a&&(o=tu(i,a,`source`,`${t}-${n}-${r}`),s=tu(i,a,`target`,`${t}-${n}-${r}`)),e.push(...o,...s)}return e},[])}function su(e,t){return e||(t?.classList.contains(`target`)?`target`:t?.classList.contains(`source`)?`source`:null)}function cu(e){e?.classList.remove(`valid`,`connecting`,`react-flow__handle-valid`,`react-flow__handle-connecting`)}function lu(e,t){let n=null;return t?n=`valid`:e&&!t&&(n=`invalid`),n}function uu({event:e,handleId:t,nodeId:n,onConnect:r,isTarget:i,getState:a,setState:o,isValidConnection:s,edgeUpdaterType:c,onReconnectEnd:l}){let u=Zc(e.target),{connectionMode:d,domNode:f,autoPanOnConnect:p,connectionRadius:m,onConnectStart:h,panBy:g,getNodes:_,cancelConnection:v}=a(),y=0,b,{x,y:S}=dl(e),C=u?.elementFromPoint(x,S),w=su(c,C),T=f?.getBoundingClientRect();if(!T||!w)return;let E,D=dl(e,T),O=!1,k=null,A=!1,j=null,M=ou({nodes:_(),nodeId:n,handleId:t,handleType:w}),N=()=>{if(!p)return;let[e,t]=Xc(D,T);g({x:e,y:t}),y=requestAnimationFrame(N)};o({connectionPosition:D,connectionStatus:null,connectionNodeId:n,connectionHandleId:t,connectionHandleType:w,connectionStartHandle:{nodeId:n,handleId:t,type:w},connectionEndHandle:null}),h?.(e,{nodeId:n,handleId:t,handleType:w});function ee(e){let{transform:r}=a();D=dl(e,T);let{handle:c,validHandleResult:l}=nu(e,u,ql(D,r,!1,[1,1]),m,M,e=>au(e,d,n,t,i?`target`:`source`,s,u));if(b=c,O||=(N(),!0),j=l.handleDomNode,k=l.connection,A=l.isValid,o({connectionPosition:b&&A?Jl({x:b.x,y:b.y},r):D,connectionStatus:lu(!!b,A),connectionEndHandle:l.endHandle}),!b&&!A&&!j)return cu(E);k.source!==k.target&&j&&(cu(E),E=j,j.classList.add(`connecting`,`react-flow__handle-connecting`),j.classList.toggle(`valid`,A),j.classList.toggle(`react-flow__handle-valid`,A))}function P(e){(b||j)&&k&&A&&r?.(k),a().onConnectEnd?.(e),c&&l?.(e),cu(E),v(),cancelAnimationFrame(y),O=!1,A=!1,k=null,j=null,u.removeEventListener(`mousemove`,ee),u.removeEventListener(`mouseup`,P),u.removeEventListener(`touchmove`,ee),u.removeEventListener(`touchend`,P)}u.addEventListener(`mousemove`,ee),u.addEventListener(`mouseup`,P),u.addEventListener(`touchmove`,ee),u.addEventListener(`touchend`,P)}var du=()=>!0,fu=e=>({connectionStartHandle:e.connectionStartHandle,connectOnClick:e.connectOnClick,noPanClassName:e.noPanClassName}),pu=(e,t,n)=>r=>{let{connectionStartHandle:i,connectionEndHandle:a,connectionClickStartHandle:o}=r;return{connecting:i?.nodeId===e&&i?.handleId===t&&i?.type===n||a?.nodeId===e&&a?.handleId===t&&a?.type===n,clickConnecting:o?.nodeId===e&&o?.handleId===t&&o?.type===n}},mu=(0,u.forwardRef)(({type:e=`source`,position:t=G.Top,isValidConnection:n,isConnectable:r=!0,isConnectableStart:i=!0,isConnectableEnd:a=!0,id:o,onConnect:s,children:c,className:l,onMouseDown:d,onTouchStart:f,...p},m)=>{let h=o||null,g=e===`target`,_=Vc(),v=Vl(),{connectOnClick:y,noPanClassName:b}=Bc(fu,nr),{connecting:x,clickConnecting:S}=Bc(pu(v,h,e),nr);v||_.getState().onError?.(`010`,Rc.error010());let C=e=>{let{defaultEdgeOptions:t,onConnect:n,hasDefaultEdges:r}=_.getState(),i={...t,...e};if(r){let{edges:e,setEdges:t}=_.getState();t(Kl(i,e))}n?.(i),s?.(i)},w=e=>{if(!v)return;let t=ul(e);i&&(t&&e.button===0||!t)&&uu({event:e,handleId:h,nodeId:v,onConnect:C,isTarget:g,getState:_.getState,setState:_.setState,isValidConnection:n||_.getState().isValidConnection||du}),t?d?.(e):f?.(e)},T=t=>{let{onClickConnectStart:r,onClickConnectEnd:a,connectionClickStartHandle:o,connectionMode:s,isValidConnection:c}=_.getState();if(!v||!o&&!i)return;if(!o){r?.(t,{nodeId:v,handleId:h,handleType:e}),_.setState({connectionClickStartHandle:{nodeId:v,type:e,handleId:h}});return}let l=Zc(t.target),u=n||c||du,{connection:d,isValid:f}=au({nodeId:v,id:h,type:e},s,o.nodeId,o.handleId||null,o.type,u,l);f&&C(d),a?.(t),_.setState({connectionClickStartHandle:null})};return u.createElement(`div`,{"data-handleid":h,"data-nodeid":v,"data-handlepos":t,"data-id":`${v}-${h}-${e}`,className:Hn([`react-flow__handle`,`react-flow__handle-${t}`,`nodrag`,b,l,{source:!g,target:g,connectable:r,connectablestart:i,connectableend:a,connecting:S,connectionindicator:r&&(i&&!x||a&&x)}]),onMouseDown:w,onTouchStart:w,onClick:y?T:void 0,ref:m,...p},c)});mu.displayName=`Handle`;var hu=(0,u.memo)(mu),gu=({data:e,isConnectable:t,targetPosition:n=G.Top,sourcePosition:r=G.Bottom})=>u.createElement(u.Fragment,null,u.createElement(hu,{type:`target`,position:n,isConnectable:t}),e?.label,u.createElement(hu,{type:`source`,position:r,isConnectable:t}));gu.displayName=`DefaultNode`;var _u=(0,u.memo)(gu),vu=({data:e,isConnectable:t,sourcePosition:n=G.Bottom})=>u.createElement(u.Fragment,null,e?.label,u.createElement(hu,{type:`source`,position:n,isConnectable:t}));vu.displayName=`InputNode`;var yu=(0,u.memo)(vu),bu=({data:e,isConnectable:t,targetPosition:n=G.Top})=>u.createElement(u.Fragment,null,u.createElement(hu,{type:`target`,position:n,isConnectable:t}),e?.label);bu.displayName=`OutputNode`;var xu=(0,u.memo)(bu),Su=()=>null;Su.displayName=`GroupNode`;var Cu=e=>({selectedNodes:e.getNodes().filter(e=>e.selected),selectedEdges:e.edges.filter(e=>e.selected).map(e=>({...e}))}),wu=e=>e.id;function Tu(e,t){return nr(e.selectedNodes.map(wu),t.selectedNodes.map(wu))&&nr(e.selectedEdges.map(wu),t.selectedEdges.map(wu))}var Eu=(0,u.memo)(({onSelectionChange:e})=>{let t=Vc(),{selectedNodes:n,selectedEdges:r}=Bc(Cu,Tu);return(0,u.useEffect)(()=>{let i={nodes:n,edges:r};e?.(i),t.getState().onSelectionChange.forEach(e=>e(i))},[n,r,e]),null});Eu.displayName=`SelectionListener`;var Du=e=>!!e.onSelectionChange;function Ou({onSelectionChange:e}){let t=Bc(Du);return e||t?u.createElement(Eu,{onSelectionChange:e}):null}var ku=e=>({setNodes:e.setNodes,setEdges:e.setEdges,setDefaultNodesAndEdges:e.setDefaultNodesAndEdges,setMinZoom:e.setMinZoom,setMaxZoom:e.setMaxZoom,setTranslateExtent:e.setTranslateExtent,setNodeExtent:e.setNodeExtent,reset:e.reset});function Au(e,t){(0,u.useEffect)(()=>{e!==void 0&&t(e)},[e])}function ju(e,t,n){(0,u.useEffect)(()=>{t!==void 0&&n({[e]:t})},[t])}var Mu=({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:i,onConnectStart:a,onConnectEnd:o,onClickConnectStart:s,onClickConnectEnd:c,nodesDraggable:l,nodesConnectable:d,nodesFocusable:f,edgesFocusable:p,edgesUpdatable:m,elevateNodesOnSelect:h,minZoom:g,maxZoom:_,nodeExtent:v,onNodesChange:y,onEdgesChange:b,elementsSelectable:x,connectionMode:S,snapGrid:C,snapToGrid:w,translateExtent:T,connectOnClick:E,defaultEdgeOptions:D,fitView:O,fitViewOptions:k,onNodesDelete:A,onEdgesDelete:j,onNodeDrag:M,onNodeDragStart:N,onNodeDragStop:ee,onSelectionDrag:P,onSelectionDragStart:F,onSelectionDragStop:te,noPanClassName:I,nodeOrigin:ne,rfId:re,autoPanOnConnect:L,autoPanOnNodeDrag:R,onError:ie,connectionRadius:ae,isValidConnection:z,nodeDragThreshold:oe})=>{let{setNodes:se,setEdges:ce,setDefaultNodesAndEdges:le,setMinZoom:ue,setMaxZoom:de,setTranslateExtent:fe,setNodeExtent:B,reset:pe}=Bc(ku,nr),V=Vc();return(0,u.useEffect)(()=>{let e=r?.map(e=>({...e,...D}));return le(n,e),()=>{pe()}},[]),ju(`defaultEdgeOptions`,D,V.setState),ju(`connectionMode`,S,V.setState),ju(`onConnect`,i,V.setState),ju(`onConnectStart`,a,V.setState),ju(`onConnectEnd`,o,V.setState),ju(`onClickConnectStart`,s,V.setState),ju(`onClickConnectEnd`,c,V.setState),ju(`nodesDraggable`,l,V.setState),ju(`nodesConnectable`,d,V.setState),ju(`nodesFocusable`,f,V.setState),ju(`edgesFocusable`,p,V.setState),ju(`edgesUpdatable`,m,V.setState),ju(`elementsSelectable`,x,V.setState),ju(`elevateNodesOnSelect`,h,V.setState),ju(`snapToGrid`,w,V.setState),ju(`snapGrid`,C,V.setState),ju(`onNodesChange`,y,V.setState),ju(`onEdgesChange`,b,V.setState),ju(`connectOnClick`,E,V.setState),ju(`fitViewOnInit`,O,V.setState),ju(`fitViewOnInitOptions`,k,V.setState),ju(`onNodesDelete`,A,V.setState),ju(`onEdgesDelete`,j,V.setState),ju(`onNodeDrag`,M,V.setState),ju(`onNodeDragStart`,N,V.setState),ju(`onNodeDragStop`,ee,V.setState),ju(`onSelectionDrag`,P,V.setState),ju(`onSelectionDragStart`,F,V.setState),ju(`onSelectionDragStop`,te,V.setState),ju(`noPanClassName`,I,V.setState),ju(`nodeOrigin`,ne,V.setState),ju(`rfId`,re,V.setState),ju(`autoPanOnConnect`,L,V.setState),ju(`autoPanOnNodeDrag`,R,V.setState),ju(`onError`,ie,V.setState),ju(`connectionRadius`,ae,V.setState),ju(`isValidConnection`,z,V.setState),ju(`nodeDragThreshold`,oe,V.setState),Au(e,se),Au(t,ce),Au(g,ue),Au(_,de),Au(T,fe),Au(v,B),null},Nu={display:`none`},Pu={position:`absolute`,width:1,height:1,margin:-1,border:0,padding:0,overflow:`hidden`,clip:`rect(0px, 0px, 0px, 0px)`,clipPath:`inset(100%)`},Fu=`react-flow__node-desc`,Iu=`react-flow__edge-desc`,Lu=`react-flow__aria-live`,Ru=e=>e.ariaLiveMessage;function zu({rfId:e}){let t=Bc(Ru);return u.createElement(`div`,{id:`${Lu}-${e}`,"aria-live":`assertive`,"aria-atomic":`true`,style:Pu},t)}function Bu({rfId:e,disableKeyboardA11y:t}){return u.createElement(u.Fragment,null,u.createElement(`div`,{id:`${Fu}-${e}`,style:Nu},`Press enter or space to select a node.`,!t&&`You can then use the arrow keys to move the node around.`,` Press delete to remove it and escape to cancel.`,` `),u.createElement(`div`,{id:`${Iu}-${e}`,style:Nu},`Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.`),!t&&u.createElement(zu,{rfId:e}))}var Vu=(e=null,t={actInsideInputWithModifier:!0})=>{let[n,r]=(0,u.useState)(!1),i=(0,u.useRef)(!1),a=(0,u.useRef)(new Set([])),[o,s]=(0,u.useMemo)(()=>{if(e!==null){let t=(Array.isArray(e)?e:[e]).filter(e=>typeof e==`string`).map(e=>e.split(`+`));return[t,t.reduce((e,t)=>e.concat(...t),[])]}return[[],[]]},[e]);return(0,u.useEffect)(()=>{let n=typeof document<`u`?document:null,c=t?.target||n;if(e!==null){let e=e=>{if(i.current=e.ctrlKey||e.metaKey||e.shiftKey,(!i.current||i.current&&!t.actInsideInputWithModifier)&&ll(e))return!1;let n=Uu(e.code,s);a.current.add(e[n]),Hu(o,a.current,!1)&&(e.preventDefault(),r(!0))},n=e=>{if((!i.current||i.current&&!t.actInsideInputWithModifier)&&ll(e))return!1;let n=Uu(e.code,s);Hu(o,a.current,!0)?(r(!1),a.current.clear()):a.current.delete(e[n]),e.key===`Meta`&&a.current.clear(),i.current=!1},l=()=>{a.current.clear(),r(!1)};return c?.addEventListener(`keydown`,e),c?.addEventListener(`keyup`,n),window.addEventListener(`blur`,l),()=>{c?.removeEventListener(`keydown`,e),c?.removeEventListener(`keyup`,n),window.removeEventListener(`blur`,l)}}},[e,r]),n};function Hu(e,t,n){return e.filter(e=>n||e.length===t.size).some(e=>e.every(e=>t.has(e)))}function Uu(e,t){return t.includes(e)?`code`:`key`}function Wu(e,t,n,r){let i=e.parentNode||e.parentId;if(!i)return n;let a=t.get(i),o=Yl(a,r);return Wu(a,t,{x:(n.x??0)+o.x,y:(n.y??0)+o.y,z:(a[al]?.z??0)>(n.z??0)?a[al]?.z??0:n.z??0},r)}function Gu(e,t,n){e.forEach(r=>{let i=r.parentNode||r.parentId;if(i&&!e.has(i))throw Error(`Parent node ${i} not found`);if(i||n?.[r.id]){let{x:i,y:a,z:o}=Wu(r,e,{...r.position,z:r[al]?.z??0},t);r.positionAbsolute={x:i,y:a},r[al].z=o,n?.[r.id]&&(r[al].isParent=!0)}})}function Ku(e,t,n,r){let i=new Map,a={},o=r?1e3:0;return e.forEach(e=>{let n=(il(e.zIndex)?e.zIndex:0)+(e.selected?o:0),r=t.get(e.id),s={...e,positionAbsolute:{x:e.position.x,y:e.position.y}},c=e.parentNode||e.parentId;c&&(a[c]=!0);let l=r?.type&&r?.type!==e.type;Object.defineProperty(s,al,{enumerable:!1,value:{handleBounds:l?void 0:r?.[al]?.handleBounds,z:n}}),i.set(e.id,s)}),Gu(i,n,a),i}function qu(e,t={}){let{getNodes:n,width:r,height:i,minZoom:a,maxZoom:o,d3Zoom:s,d3Selection:c,fitViewOnInitDone:l,fitViewOnInit:u,nodeOrigin:d}=e(),f=t.initial&&!l&&u;if(s&&c&&(f||!t.initial)){let e=n().filter(e=>{let n=t.includeHiddenNodes?e.width&&e.height:!e.hidden;return t.nodes?.length?n&&t.nodes.some(t=>t.id===e.id):n}),l=e.every(e=>e.width&&e.height);if(e.length>0&&l){let{x:n,y:l,zoom:u}=$l(Xl(e,d),r,i,t.minZoom??a,t.maxZoom??o,t.padding??.1),f=wc.translate(n,l).scale(u);return typeof t.duration==`number`&&t.duration>0?s.transform(eu(c,t.duration),f):s.transform(c,f),!0}}return!1}function Ju(e,t){return e.forEach(e=>{let n=t.get(e.id);n&&t.set(n.id,{...n,[al]:n[al],selected:e.selected})}),new Map(t)}function Yu(e,t){return t.map(t=>{let n=e.find(e=>e.id===t.id);return n&&(t.selected=n.selected),t})}function Xu({changedNodes:e,changedEdges:t,get:n,set:r}){let{nodeInternals:i,edges:a,onNodesChange:o,onEdgesChange:s,hasDefaultNodes:c,hasDefaultEdges:l}=n();e?.length&&(c&&r({nodeInternals:Ju(e,i)}),o?.(e)),t?.length&&(l&&r({edges:Yu(t,a)}),s?.(t))}var Zu=()=>{},Qu={zoomIn:Zu,zoomOut:Zu,zoomTo:Zu,getZoom:()=>1,setViewport:Zu,getViewport:()=>({x:0,y:0,zoom:1}),fitView:()=>!1,setCenter:Zu,fitBounds:Zu,project:e=>e,screenToFlowPosition:e=>e,flowToScreenPosition:e=>e,viewportInitialized:!1},$u=e=>({d3Zoom:e.d3Zoom,d3Selection:e.d3Selection}),ed=()=>{let e=Vc(),{d3Zoom:t,d3Selection:n}=Bc($u,nr);return(0,u.useMemo)(()=>n&&t?{zoomIn:e=>t.scaleBy(eu(n,e?.duration),1.2),zoomOut:e=>t.scaleBy(eu(n,e?.duration),1/1.2),zoomTo:(e,r)=>t.scaleTo(eu(n,r?.duration),e),getZoom:()=>e.getState().transform[2],setViewport:(r,i)=>{let[a,o,s]=e.getState().transform,c=wc.translate(r.x??a,r.y??o).scale(r.zoom??s);t.transform(eu(n,i?.duration),c)},getViewport:()=>{let[t,n,r]=e.getState().transform;return{x:t,y:n,zoom:r}},fitView:t=>qu(e.getState,t),setCenter:(r,i,a)=>{let{width:o,height:s,maxZoom:c}=e.getState(),l=a?.zoom===void 0?c:a.zoom,u=o/2-r*l,d=s/2-i*l,f=wc.translate(u,d).scale(l);t.transform(eu(n,a?.duration),f)},fitBounds:(r,i)=>{let{width:a,height:o,minZoom:s,maxZoom:c}=e.getState(),{x:l,y:u,zoom:d}=$l(r,a,o,s,c,i?.padding??.1),f=wc.translate(l,u).scale(d);t.transform(eu(n,i?.duration),f)},project:t=>{let{transform:n,snapToGrid:r,snapGrid:i}=e.getState();return console.warn("[DEPRECATED] `project` is deprecated. Instead use `screenToFlowPosition`. There is no need to subtract the react flow bounds anymore! https://reactflow.dev/api-reference/types/react-flow-instance#screen-to-flow-position"),ql(t,n,r,i)},screenToFlowPosition:t=>{let{transform:n,snapToGrid:r,snapGrid:i,domNode:a}=e.getState();if(!a)return t;let{x:o,y:s}=a.getBoundingClientRect();return ql({x:t.x-o,y:t.y-s},n,r,i)},flowToScreenPosition:t=>{let{transform:n,domNode:r}=e.getState();if(!r)return t;let{x:i,y:a}=r.getBoundingClientRect(),o=Jl(t,n);return{x:o.x+i,y:o.y+a}},viewportInitialized:!0}:Qu,[t,n])};function td(){let e=ed(),t=Vc(),n=(0,u.useCallback)(()=>t.getState().getNodes().map(e=>({...e})),[]),r=(0,u.useCallback)(e=>t.getState().nodeInternals.get(e),[]),i=(0,u.useCallback)(()=>{let{edges:e=[]}=t.getState();return e.map(e=>({...e}))},[]),a=(0,u.useCallback)(e=>{let{edges:n=[]}=t.getState();return n.find(t=>t.id===e)},[]),o=(0,u.useCallback)(e=>{let{getNodes:n,setNodes:r,hasDefaultNodes:i,onNodesChange:a}=t.getState(),o=n(),s=typeof e==`function`?e(o):e;i?r(s):a&&a(s.length===0?o.map(e=>({type:`remove`,id:e.id})):s.map(e=>({item:e,type:`reset`})))},[]),s=(0,u.useCallback)(e=>{let{edges:n=[],setEdges:r,hasDefaultEdges:i,onEdgesChange:a}=t.getState(),o=typeof e==`function`?e(n):e;i?r(o):a&&a(o.length===0?n.map(e=>({type:`remove`,id:e.id})):o.map(e=>({item:e,type:`reset`})))},[]),c=(0,u.useCallback)(e=>{let n=Array.isArray(e)?e:[e],{getNodes:r,setNodes:i,hasDefaultNodes:a,onNodesChange:o}=t.getState();a?i([...r(),...n]):o&&o(n.map(e=>({item:e,type:`add`})))},[]),l=(0,u.useCallback)(e=>{let n=Array.isArray(e)?e:[e],{edges:r=[],setEdges:i,hasDefaultEdges:a,onEdgesChange:o}=t.getState();a?i([...r,...n]):o&&o(n.map(e=>({item:e,type:`add`})))},[]),d=(0,u.useCallback)(()=>{let{getNodes:e,edges:n=[],transform:r}=t.getState(),[i,a,o]=r;return{nodes:e().map(e=>({...e})),edges:n.map(e=>({...e})),viewport:{x:i,y:a,zoom:o}}},[]),f=(0,u.useCallback)(({nodes:e,edges:n})=>{let{nodeInternals:r,getNodes:i,edges:a,hasDefaultNodes:o,hasDefaultEdges:s,onNodesDelete:c,onEdgesDelete:l,onNodesChange:u,onEdgesChange:d}=t.getState(),f=(e||[]).map(e=>e.id),p=(n||[]).map(e=>e.id),m=i().reduce((e,t)=>{let n=t.parentNode||t.parentId,r=!f.includes(t.id)&&n&&e.find(e=>e.id===n);return(typeof t.deletable!=`boolean`||t.deletable)&&(f.includes(t.id)||r)&&e.push(t),e},[]),h=a.filter(e=>typeof e.deletable==`boolean`?e.deletable:!0),g=h.filter(e=>p.includes(e.id));if(m||g){let e=Ql(m,h),n=[...g,...e],i=n.reduce((e,t)=>(e.includes(t.id)||e.push(t.id),e),[]);(s||o)&&(s&&t.setState({edges:a.filter(e=>!i.includes(e.id))}),o&&(m.forEach(e=>{r.delete(e.id)}),t.setState({nodeInternals:new Map(r)}))),i.length>0&&(l?.(n),d&&d(i.map(e=>({id:e,type:`remove`})))),m.length>0&&(c?.(m),u&&u(m.map(e=>({id:e.id,type:`remove`}))))}},[]),p=(0,u.useCallback)(e=>{let n=rl(e),r=n?null:t.getState().nodeInternals.get(e.id);return!n&&!r?[null,null,n]:[n?e:tl(r),r,n]},[]),m=(0,u.useCallback)((e,n=!0,r)=>{let[i,a,o]=p(e);return i?(r||t.getState().getNodes()).filter(e=>{if(!o&&(e.id===a.id||!e.positionAbsolute))return!1;let t=nl(tl(e),i);return n&&t>0||t>=i.width*i.height}):[]},[]),h=(0,u.useCallback)((e,t,n=!0)=>{let[r]=p(e);if(!r)return!1;let i=nl(r,t);return n&&i>0||i>=r.width*r.height},[]);return(0,u.useMemo)(()=>({...e,getNodes:n,getNode:r,getEdges:i,getEdge:a,setNodes:o,setEdges:s,addNodes:c,addEdges:l,toObject:d,deleteElements:f,getIntersectingNodes:m,isNodeIntersecting:h}),[e,n,r,i,a,o,s,c,l,d,f,m,h])}var nd={actInsideInputWithModifier:!1},rd=({deleteKeyCode:e,multiSelectionKeyCode:t})=>{let n=Vc(),{deleteElements:r}=td(),i=Vu(e,nd),a=Vu(t);(0,u.useEffect)(()=>{if(i){let{edges:e,getNodes:t}=n.getState();r({nodes:t().filter(e=>e.selected),edges:e.filter(e=>e.selected)}),n.setState({nodesSelectionActive:!1})}},[i]),(0,u.useEffect)(()=>{n.setState({multiSelectionActive:a})},[a])};function id(e){let t=Vc();(0,u.useEffect)(()=>{let n,r=()=>{if(!e.current)return;let n=Kc(e.current);(n.height===0||n.width===0)&&t.getState().onError?.(`004`,Rc.error004()),t.setState({width:n.width||500,height:n.height||500})};return r(),window.addEventListener(`resize`,r),e.current&&(n=new ResizeObserver(()=>r()),n.observe(e.current)),()=>{window.removeEventListener(`resize`,r),n&&e.current&&n.unobserve(e.current)}},[])}var ad={position:`absolute`,width:`100%`,height:`100%`,top:0,left:0},od=(e,t)=>e.x!==t.x||e.y!==t.y||e.zoom!==t.k,sd=e=>({x:e.x,y:e.y,zoom:e.k}),cd=(e,t)=>e.target.closest(`.${t}`),ld=(e,t)=>t===2&&Array.isArray(e)&&e.includes(2),ud=e=>{let t=e.ctrlKey&&fl()?10:1;return-e.deltaY*(e.deltaMode===1?.05:e.deltaMode?1:.002)*t},dd=e=>({d3Zoom:e.d3Zoom,d3Selection:e.d3Selection,d3ZoomHandler:e.d3ZoomHandler,userSelectionActive:e.userSelectionActive}),fd=({onMove:e,onMoveStart:t,onMoveEnd:n,onPaneContextMenu:r,zoomOnScroll:i=!0,zoomOnPinch:a=!0,panOnScroll:o=!1,panOnScrollSpeed:s=.5,panOnScrollMode:c=vl.Free,zoomOnDoubleClick:l=!0,elementsSelectable:d,panOnDrag:f=!0,defaultViewport:p,translateExtent:m,minZoom:h,maxZoom:g,zoomActivationKeyCode:_,preventScrolling:v=!0,children:y,noWheelClassName:b,noPanClassName:x})=>{let S=(0,u.useRef)(),C=Vc(),w=(0,u.useRef)(!1),T=(0,u.useRef)(!1),E=(0,u.useRef)(null),D=(0,u.useRef)({x:0,y:0,zoom:0}),{d3Zoom:O,d3Selection:k,d3ZoomHandler:A,userSelectionActive:j}=Bc(dd,nr),M=Vu(_),N=(0,u.useRef)(0),ee=(0,u.useRef)(!1),P=(0,u.useRef)();return id(E),(0,u.useEffect)(()=>{if(E.current){let e=E.current.getBoundingClientRect(),t=Pc().scaleExtent([h,g]).translateExtent(m),n=sa(E.current).call(t),r=wc.translate(p.x,p.y).scale(qc(p.zoom,h,g)),i=[[0,0],[e.width,e.height]],a=t.constrain()(r,i,m);t.transform(n,a),t.wheelDelta(ud),C.setState({d3Zoom:t,d3Selection:n,d3ZoomHandler:n.on(`wheel.zoom`),transform:[a.x,a.y,a.k],domNode:E.current.closest(`.react-flow`)})}},[]),(0,u.useEffect)(()=>{k&&O&&(o&&!M&&!j?k.on(`wheel.zoom`,r=>{if(cd(r,b))return!1;r.preventDefault(),r.stopImmediatePropagation();let i=k.property(`__zoom`).k||1;if(r.ctrlKey&&a){let e=la(r),t=i*2**ud(r);O.scaleTo(k,t,e,r);return}let o=r.deltaMode===1?20:1,l=c===vl.Vertical?0:r.deltaX*o,u=c===vl.Horizontal?0:r.deltaY*o;!fl()&&r.shiftKey&&c!==vl.Vertical&&(l=r.deltaY*o,u=0),O.translateBy(k,-(l/i)*s,-(u/i)*s,{internal:!0});let d=sd(k.property(`__zoom`)),{onViewportChangeStart:f,onViewportChange:p,onViewportChangeEnd:m}=C.getState();clearTimeout(P.current),ee.current||(ee.current=!0,t?.(r,d),f?.(d)),ee.current&&(e?.(r,d),p?.(d),P.current=setTimeout(()=>{n?.(r,d),m?.(d),ee.current=!1},150))},{passive:!1}):A!==void 0&&k.on(`wheel.zoom`,function(e,t){if(!v&&e.type===`wheel`&&!e.ctrlKey||cd(e,b))return null;e.preventDefault(),A.call(this,e,t)},{passive:!1}))},[j,o,c,k,O,A,M,a,v,b,t,e,n]),(0,u.useEffect)(()=>{O&&O.on(`start`,e=>{if(!e.sourceEvent||e.sourceEvent.internal)return null;N.current=e.sourceEvent?.button;let{onViewportChangeStart:n}=C.getState(),r=sd(e.transform);w.current=!0,D.current=r,e.sourceEvent?.type===`mousedown`&&C.setState({paneDragging:!0}),n?.(r),t?.(e.sourceEvent,r)})},[O,t]),(0,u.useEffect)(()=>{O&&(j&&!w.current?O.on(`zoom`,null):j||O.on(`zoom`,t=>{let{onViewportChange:n}=C.getState();if(C.setState({transform:[t.transform.x,t.transform.y,t.transform.k]}),T.current=!!(r&&ld(f,N.current??0)),(e||n)&&!t.sourceEvent?.internal){let r=sd(t.transform);n?.(r),e?.(t.sourceEvent,r)}}))},[j,O,e,f,r]),(0,u.useEffect)(()=>{O&&O.on(`end`,e=>{if(!e.sourceEvent||e.sourceEvent.internal)return null;let{onViewportChangeEnd:t}=C.getState();if(w.current=!1,C.setState({paneDragging:!1}),r&&ld(f,N.current??0)&&!T.current&&r(e.sourceEvent),T.current=!1,(n||t)&&od(D.current,e.transform)){let r=sd(e.transform);D.current=r,clearTimeout(S.current),S.current=setTimeout(()=>{t?.(r),n?.(e.sourceEvent,r)},o?150:0)}})},[O,o,f,n,r]),(0,u.useEffect)(()=>{O&&O.filter(e=>{let t=M||i,n=a&&e.ctrlKey;if((f===!0||Array.isArray(f)&&f.includes(1))&&e.button===1&&e.type===`mousedown`&&(cd(e,`react-flow__node`)||cd(e,`react-flow__edge`)))return!0;if(!f&&!t&&!o&&!l&&!a||j||!l&&e.type===`dblclick`||cd(e,b)&&e.type===`wheel`||cd(e,x)&&(e.type!==`wheel`||o&&e.type===`wheel`&&!M)||!a&&e.ctrlKey&&e.type===`wheel`||!t&&!o&&!n&&e.type===`wheel`||!f&&(e.type===`mousedown`||e.type===`touchstart`)||Array.isArray(f)&&!f.includes(e.button)&&e.type===`mousedown`)return!1;let r=Array.isArray(f)&&f.includes(e.button)||!e.button||e.button<=1;return(!e.ctrlKey||e.type===`wheel`)&&r})},[j,O,i,a,o,l,f,d,M]),u.createElement(`div`,{className:`react-flow__renderer`,ref:E,style:ad},y)},pd=e=>({userSelectionActive:e.userSelectionActive,userSelectionRect:e.userSelectionRect});function md(){let{userSelectionActive:e,userSelectionRect:t}=Bc(pd,nr);return e&&t?u.createElement(`div`,{className:`react-flow__selection react-flow__container`,style:{width:t.width,height:t.height,transform:`translate(${t.x}px, ${t.y}px)`}}):null}function hd(e,t){let n=t.parentNode||t.parentId,r=e.find(e=>e.id===n);if(r){let e=t.position.x+t.width-r.width,n=t.position.y+t.height-r.height;if(e>0||n>0||t.position.x<0||t.position.y<0){if(r.style={...r.style},r.style.width=r.style.width??r.width,r.style.height=r.style.height??r.height,e>0&&(r.style.width+=e),n>0&&(r.style.height+=n),t.position.x<0){let e=Math.abs(t.position.x);r.position.x=r.position.x-e,r.style.width+=e,t.position.x=0}if(t.position.y<0){let e=Math.abs(t.position.y);r.position.y=r.position.y-e,r.style.height+=e,t.position.y=0}r.width=r.style.width,r.height=r.style.height}}}function gd(e,t){if(e.some(e=>e.type===`reset`))return e.filter(e=>e.type===`reset`).map(e=>e.item);let n=e.filter(e=>e.type===`add`).map(e=>e.item);return t.reduce((t,n)=>{let r=e.filter(e=>e.id===n.id);if(r.length===0)return t.push(n),t;let i={...n};for(let e of r)if(e)switch(e.type){case`select`:i.selected=e.selected;break;case`position`:e.position!==void 0&&(i.position=e.position),e.positionAbsolute!==void 0&&(i.positionAbsolute=e.positionAbsolute),e.dragging!==void 0&&(i.dragging=e.dragging),i.expandParent&&hd(t,i);break;case`dimensions`:e.dimensions!==void 0&&(i.width=e.dimensions.width,i.height=e.dimensions.height),e.updateStyle!==void 0&&(i.style={...i.style||{},...e.dimensions}),typeof e.resizing==`boolean`&&(i.resizing=e.resizing),i.expandParent&&hd(t,i);break;case`remove`:return t}return t.push(i),t},n)}function _d(e,t){return gd(e,t)}function vd(e,t){return gd(e,t)}var yd=(e,t)=>({id:e,type:`select`,selected:t});function bd(e,t){return e.reduce((e,n)=>{let r=t.includes(n.id);return!n.selected&&r?(n.selected=!0,e.push(yd(n.id,!0))):n.selected&&!r&&(n.selected=!1,e.push(yd(n.id,!1))),e},[])}var xd=(e,t)=>n=>{n.target===t.current&&e?.(n)},Sd=e=>({userSelectionActive:e.userSelectionActive,elementsSelectable:e.elementsSelectable,dragging:e.paneDragging}),Cd=(0,u.memo)(({isSelecting:e,selectionMode:t=yl.Full,panOnDrag:n,onSelectionStart:r,onSelectionEnd:i,onPaneClick:a,onPaneContextMenu:o,onPaneScroll:s,onPaneMouseEnter:c,onPaneMouseMove:l,onPaneMouseLeave:d,children:f})=>{let p=(0,u.useRef)(null),m=Vc(),h=(0,u.useRef)(0),g=(0,u.useRef)(0),_=(0,u.useRef)(),{userSelectionActive:v,elementsSelectable:y,dragging:b}=Bc(Sd,nr),x=()=>{m.setState({userSelectionActive:!1,userSelectionRect:null}),h.current=0,g.current=0},S=e=>{a?.(e),m.getState().resetSelectedElements(),m.setState({nodesSelectionActive:!1})},C=e=>{if(Array.isArray(n)&&n?.includes(2)){e.preventDefault();return}o?.(e)},w=s?e=>s(e):void 0,T=t=>{let{resetSelectedElements:n,domNode:i}=m.getState();if(_.current=i?.getBoundingClientRect(),!y||!e||t.button!==0||t.target!==p.current||!_.current)return;let{x:a,y:o}=dl(t,_.current);n(),m.setState({userSelectionRect:{width:0,height:0,startX:a,startY:o,x:a,y:o}}),r?.(t)},E=n=>{let{userSelectionRect:r,nodeInternals:i,edges:a,transform:o,onNodesChange:s,onEdgesChange:c,nodeOrigin:l,getNodes:u}=m.getState();if(!e||!_.current||!r)return;m.setState({userSelectionActive:!0,nodesSelectionActive:!1});let d=dl(n,_.current),f=r.startX??0,p=r.startY??0,v={...r,x:d.x<f?d.x:f,y:d.y<p?d.y:p,width:Math.abs(d.x-f),height:Math.abs(d.y-p)},y=u(),b=Zl(i,v,o,t===yl.Partial,!0,l),x=Ql(b,a).map(e=>e.id),S=b.map(e=>e.id);if(h.current!==S.length){h.current=S.length;let e=bd(y,S);e.length&&s?.(e)}if(g.current!==x.length){g.current=x.length;let e=bd(a,x);e.length&&c?.(e)}m.setState({userSelectionRect:v})},D=e=>{if(e.button!==0)return;let{userSelectionRect:t}=m.getState();!v&&t&&e.target===p.current&&S?.(e),m.setState({nodesSelectionActive:h.current>0}),x(),i?.(e)},O=e=>{v&&(m.setState({nodesSelectionActive:h.current>0}),i?.(e)),x()},k=y&&(e||v);return u.createElement(`div`,{className:Hn([`react-flow__pane`,{dragging:b,selection:e}]),onClick:k?void 0:xd(S,p),onContextMenu:xd(C,p),onWheel:xd(w,p),onMouseEnter:k?void 0:c,onMouseDown:k?T:void 0,onMouseMove:k?E:l,onMouseUp:k?D:void 0,onMouseLeave:k?O:d,ref:p,style:ad},f,u.createElement(md,null))});Cd.displayName=`Pane`;function wd(e,t){let n=e.parentNode||e.parentId;if(!n)return!1;let r=t.get(n);return r?r.selected?!0:wd(r,t):!1}function Td(e,t,n){let r=e;do{if(r?.matches(t))return!0;if(r===n.current)return!1;r=r.parentElement}while(r);return!1}function Ed(e,t,n,r){return Array.from(e.values()).filter(n=>(n.selected||n.id===r)&&(!n.parentNode||n.parentId||!wd(n,e))&&(n.draggable||t&&n.draggable===void 0)).map(e=>({id:e.id,position:e.position||{x:0,y:0},positionAbsolute:e.positionAbsolute||{x:0,y:0},distance:{x:n.x-(e.positionAbsolute?.x??0),y:n.y-(e.positionAbsolute?.y??0)},delta:{x:0,y:0},extent:e.extent,parentNode:e.parentNode||e.parentId,parentId:e.parentNode||e.parentId,width:e.width,height:e.height,expandParent:e.expandParent}))}function Dd(e,t){return!t||t===`parent`?t:[t[0],[t[1][0]-(e.width||0),t[1][1]-(e.height||0)]]}function Od(e,t,n,r,i=[0,0],a){let o=Dd(e,e.extent||r),s=o,c=e.parentNode||e.parentId;if(e.extent===`parent`&&!e.expandParent)if(c&&e.width&&e.height){let t=n.get(c),{x:r,y:a}=Yl(t,i).positionAbsolute;s=t&&il(r)&&il(a)&&il(t.width)&&il(t.height)?[[r+e.width*i[0],a+e.height*i[1]],[r+t.width-e.width+e.width*i[0],a+t.height-e.height+e.height*i[1]]]:s}else a?.(`005`,Rc.error005()),s=o;else if(e.extent&&c&&e.extent!==`parent`){let{x:t,y:r}=Yl(n.get(c),i).positionAbsolute;s=[[e.extent[0][0]+t,e.extent[0][1]+r],[e.extent[1][0]+t,e.extent[1][1]+r]]}let l={x:0,y:0};c&&(l=Yl(n.get(c),i).positionAbsolute);let u=s&&s!==`parent`?Jc(t,s):t;return{position:{x:u.x-l.x,y:u.y-l.y},positionAbsolute:u}}function kd({nodeId:e,dragItems:t,nodeInternals:n}){let r=t.map(e=>({...n.get(e.id),position:e.position,positionAbsolute:e.positionAbsolute}));return[e?r.find(t=>t.id===e):r[0],r]}var Ad=(e,t,n,r)=>{let i=t.querySelectorAll(e);if(!i||!i.length)return null;let a=Array.from(i),o=t.getBoundingClientRect(),s={x:o.width*r[0],y:o.height*r[1]};return a.map(e=>{let t=e.getBoundingClientRect();return{id:e.getAttribute(`data-handleid`),position:e.getAttribute(`data-handlepos`),x:(t.left-o.left-s.x)/n,y:(t.top-o.top-s.y)/n,...Kc(e)}})};function jd(e,t,n){return n===void 0?n:r=>{let i=t().nodeInternals.get(e);i&&n(r,{...i})}}function Md({id:e,store:t,unselect:n=!1,nodeRef:r}){let{addSelectedNodes:i,unselectNodesAndEdges:a,multiSelectionActive:o,nodeInternals:s,onError:c}=t.getState(),l=s.get(e);if(!l){c?.(`012`,Rc.error012(e));return}t.setState({nodesSelectionActive:!1}),l.selected?(n||l.selected&&o)&&(a({nodes:[l],edges:[]}),requestAnimationFrame(()=>r?.current?.blur())):i([e])}function Nd(){let e=Vc();return(0,u.useCallback)(({sourceEvent:t})=>{let{transform:n,snapGrid:r,snapToGrid:i}=e.getState(),a=t.touches?t.touches[0].clientX:t.clientX,o=t.touches?t.touches[0].clientY:t.clientY,s={x:(a-n[0])/n[2],y:(o-n[1])/n[2]};return{xSnapped:i?r[0]*Math.round(s.x/r[0]):s.x,ySnapped:i?r[1]*Math.round(s.y/r[1]):s.y,...s}},[])}function Pd(e){return(t,n,r)=>e?.(t,r)}function Fd({nodeRef:e,disabled:t=!1,noDragClassName:n,handleSelector:r,nodeId:i,isSelectable:a,selectNodesOnDrag:o}){let s=Vc(),[c,l]=(0,u.useState)(!1),d=(0,u.useRef)([]),f=(0,u.useRef)({x:null,y:null}),p=(0,u.useRef)(0),m=(0,u.useRef)(null),h=(0,u.useRef)({x:0,y:0}),g=(0,u.useRef)(null),_=(0,u.useRef)(!1),v=(0,u.useRef)(!1),y=(0,u.useRef)(!1),b=Nd();return(0,u.useEffect)(()=>{if(e?.current){let c=sa(e.current),u=({x:e,y:t})=>{let{nodeInternals:n,onNodeDrag:r,onSelectionDrag:a,updateNodePositions:o,nodeExtent:c,snapGrid:u,snapToGrid:p,nodeOrigin:m,onError:h}=s.getState();f.current={x:e,y:t};let _=!1,v={x:0,y:0,x2:0,y2:0};if(d.current.length>1&&c&&(v=$c(Xl(d.current,m))),d.current=d.current.map(r=>{let i={x:e-r.distance.x,y:t-r.distance.y};p&&(i.x=u[0]*Math.round(i.x/u[0]),i.y=u[1]*Math.round(i.y/u[1]));let a=[[c[0][0],c[0][1]],[c[1][0],c[1][1]]];d.current.length>1&&c&&!r.extent&&(a[0][0]=r.positionAbsolute.x-v.x+c[0][0],a[1][0]=r.positionAbsolute.x+(r.width??0)-v.x2+c[1][0],a[0][1]=r.positionAbsolute.y-v.y+c[0][1],a[1][1]=r.positionAbsolute.y+(r.height??0)-v.y2+c[1][1]);let o=Od(r,i,n,a,m,h);return _=_||r.position.x!==o.position.x||r.position.y!==o.position.y,r.position=o.position,r.positionAbsolute=o.positionAbsolute,r}),!_)return;o(d.current,!0,!0),l(!0);let y=i?r:Pd(a);if(y&&g.current){let[e,t]=kd({nodeId:i,dragItems:d.current,nodeInternals:n});y(g.current,e,t)}},x=()=>{if(!m.current)return;let[e,t]=Xc(h.current,m.current);if(e!==0||t!==0){let{transform:n,panBy:r}=s.getState();f.current.x=(f.current.x??0)-e/n[2],f.current.y=(f.current.y??0)-t/n[2],r({x:e,y:t})&&u(f.current)}p.current=requestAnimationFrame(x)},S=t=>{let{nodeInternals:n,multiSelectionActive:r,nodesDraggable:c,unselectNodesAndEdges:l,onNodeDragStart:u,onSelectionDragStart:p}=s.getState();v.current=!0;let m=i?u:Pd(p);(!o||!a)&&!r&&i&&(n.get(i)?.selected||l()),i&&a&&o&&Md({id:i,store:s,nodeRef:e});let h=b(t);if(f.current=h,d.current=Ed(n,c,h,i),m&&d.current){let[e,r]=kd({nodeId:i,dragItems:d.current,nodeInternals:n});m(t.sourceEvent,e,r)}};if(t)c.on(`.drag`,null);else{let t=Sa().on(`start`,e=>{let{domNode:t,nodeDragThreshold:n}=s.getState();n===0&&S(e),y.current=!1,f.current=b(e),m.current=t?.getBoundingClientRect()||null,h.current=dl(e.sourceEvent,m.current)}).on(`drag`,e=>{let t=b(e),{autoPanOnNodeDrag:n,nodeDragThreshold:r}=s.getState();if(e.sourceEvent.type===`touchmove`&&e.sourceEvent.touches.length>1&&(y.current=!0),!y.current){if(!_.current&&v.current&&n&&(_.current=!0,x()),!v.current){let n=t.xSnapped-(f?.current?.x??0),i=t.ySnapped-(f?.current?.y??0);Math.sqrt(n*n+i*i)>r&&S(e)}(f.current.x!==t.xSnapped||f.current.y!==t.ySnapped)&&d.current&&v.current&&(g.current=e.sourceEvent,h.current=dl(e.sourceEvent,m.current),u(t))}}).on(`end`,e=>{if(!(!v.current||y.current)&&(l(!1),_.current=!1,v.current=!1,cancelAnimationFrame(p.current),d.current)){let{updateNodePositions:t,nodeInternals:n,onNodeDragStop:r,onSelectionDragStop:a}=s.getState(),o=i?r:Pd(a);if(t(d.current,!1,!1),o){let[t,r]=kd({nodeId:i,dragItems:d.current,nodeInternals:n});o(e.sourceEvent,t,r)}}}).filter(t=>{let i=t.target;return!t.button&&(!n||!Td(i,`.${n}`,e))&&(!r||Td(i,r,e))});return c.call(t),()=>{c.on(`.drag`,null)}}}},[e,t,n,r,a,s,i,o,b]),c}function Id(){let e=Vc();return(0,u.useCallback)(t=>{let{nodeInternals:n,nodeExtent:r,updateNodePositions:i,getNodes:a,snapToGrid:o,snapGrid:s,onError:c,nodesDraggable:l}=e.getState(),u=a().filter(e=>e.selected&&(e.draggable||l&&e.draggable===void 0)),d=o?s[0]:5,f=o?s[1]:5,p=t.isShiftPressed?4:1,m=t.x*d*p,h=t.y*f*p;i(u.map(e=>{if(e.positionAbsolute){let t={x:e.positionAbsolute.x+m,y:e.positionAbsolute.y+h};o&&(t.x=s[0]*Math.round(t.x/s[0]),t.y=s[1]*Math.round(t.y/s[1]));let{positionAbsolute:i,position:a}=Od(e,t,n,r,void 0,c);e.position=a,e.positionAbsolute=i}return e}),!0,!1)},[])}var Ld={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0}},Rd=e=>{let t=({id:t,type:n,data:r,xPos:i,yPos:a,xPosOrigin:o,yPosOrigin:s,selected:c,onClick:l,onMouseEnter:d,onMouseMove:f,onMouseLeave:p,onContextMenu:m,onDoubleClick:h,style:g,className:_,isDraggable:v,isSelectable:y,isConnectable:b,isFocusable:x,selectNodesOnDrag:S,sourcePosition:C,targetPosition:w,hidden:T,resizeObserver:E,dragHandle:D,zIndex:O,isParent:k,noDragClassName:A,noPanClassName:j,initialized:M,disableKeyboardA11y:N,ariaLabel:ee,rfId:P,hasHandleBounds:F})=>{let te=Vc(),I=(0,u.useRef)(null),ne=(0,u.useRef)(null),re=(0,u.useRef)(C),L=(0,u.useRef)(w),R=(0,u.useRef)(n),ie=y||v||l||d||f||p,ae=Id(),z=jd(t,te.getState,d),oe=jd(t,te.getState,f),se=jd(t,te.getState,p),ce=jd(t,te.getState,m),le=jd(t,te.getState,h),ue=e=>{let{nodeDragThreshold:n}=te.getState();if(y&&(!S||!v||n>0)&&Md({id:t,store:te,nodeRef:I}),l){let n=te.getState().nodeInternals.get(t);n&&l(e,{...n})}},de=e=>{ll(e)||N||(ol.includes(e.key)&&y?Md({id:t,store:te,unselect:e.key===`Escape`,nodeRef:I}):v&&c&&Object.prototype.hasOwnProperty.call(Ld,e.key)&&(te.setState({ariaLiveMessage:`Moved selected node ${e.key.replace(`Arrow`,``).toLowerCase()}. New position, x: ${~~i}, y: ${~~a}`}),ae({x:Ld[e.key].x,y:Ld[e.key].y,isShiftPressed:e.shiftKey})))};(0,u.useEffect)(()=>()=>{ne.current&&=(E?.unobserve(ne.current),null)},[]),(0,u.useEffect)(()=>{if(I.current&&!T){let e=I.current;(!M||!F||ne.current!==e)&&(ne.current&&E?.unobserve(ne.current),E?.observe(e),ne.current=e)}},[T,M,F]),(0,u.useEffect)(()=>{let e=R.current!==n,r=re.current!==C,i=L.current!==w;I.current&&(e||r||i)&&(e&&(R.current=n),r&&(re.current=C),i&&(L.current=w),te.getState().updateNodeDimensions([{id:t,nodeElement:I.current,forceUpdate:!0}]))},[t,n,C,w]);let fe=Fd({nodeRef:I,disabled:T||!v,noDragClassName:A,handleSelector:D,nodeId:t,isSelectable:y,selectNodesOnDrag:S});return T?null:u.createElement(`div`,{className:Hn([`react-flow__node`,`react-flow__node-${n}`,{[j]:v},_,{selected:c,selectable:y,parent:k,dragging:fe}]),ref:I,style:{zIndex:O,transform:`translate(${o}px,${s}px)`,pointerEvents:ie?`all`:`none`,visibility:M?`visible`:`hidden`,...g},"data-id":t,"data-testid":`rf__node-${t}`,onMouseEnter:z,onMouseMove:oe,onMouseLeave:se,onContextMenu:ce,onClick:ue,onDoubleClick:le,onKeyDown:x?de:void 0,tabIndex:x?0:void 0,role:x?`button`:void 0,"aria-describedby":N?void 0:`${Fu}-${P}`,"aria-label":ee},u.createElement(Bl,{value:t},u.createElement(e,{id:t,data:r,type:n,xPos:i,yPos:a,selected:c,isConnectable:b,sourcePosition:C,targetPosition:w,dragging:fe,dragHandle:D,zIndex:O})))};return t.displayName=`NodeWrapper`,(0,u.memo)(t)},zd=e=>({...Xl(e.getNodes().filter(e=>e.selected),e.nodeOrigin),transformString:`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]})`,userSelectionActive:e.userSelectionActive});function Bd({onSelectionContextMenu:e,noPanClassName:t,disableKeyboardA11y:n}){let r=Vc(),{width:i,height:a,x:o,y:s,transformString:c,userSelectionActive:l}=Bc(zd,nr),d=Id(),f=(0,u.useRef)(null);if((0,u.useEffect)(()=>{n||f.current?.focus({preventScroll:!0})},[n]),Fd({nodeRef:f}),l||!i||!a)return null;let p=e?t=>{e(t,r.getState().getNodes().filter(e=>e.selected))}:void 0;return u.createElement(`div`,{className:Hn([`react-flow__nodesselection`,`react-flow__container`,t]),style:{transform:c}},u.createElement(`div`,{ref:f,className:`react-flow__nodesselection-rect`,onContextMenu:p,tabIndex:n?void 0:-1,onKeyDown:n?void 0:e=>{Object.prototype.hasOwnProperty.call(Ld,e.key)&&d({x:Ld[e.key].x,y:Ld[e.key].y,isShiftPressed:e.shiftKey})},style:{width:i,height:a,top:s,left:o}}))}var Vd=(0,u.memo)(Bd),Hd=e=>e.nodesSelectionActive,Ud=({children:e,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:i,onPaneContextMenu:a,onPaneScroll:o,deleteKeyCode:s,onMove:c,onMoveStart:l,onMoveEnd:d,selectionKeyCode:f,selectionOnDrag:p,selectionMode:m,onSelectionStart:h,onSelectionEnd:g,multiSelectionKeyCode:_,panActivationKeyCode:v,zoomActivationKeyCode:y,elementsSelectable:b,zoomOnScroll:x,zoomOnPinch:S,panOnScroll:C,panOnScrollSpeed:w,panOnScrollMode:T,zoomOnDoubleClick:E,panOnDrag:D,defaultViewport:O,translateExtent:k,minZoom:A,maxZoom:j,preventScrolling:M,onSelectionContextMenu:N,noWheelClassName:ee,noPanClassName:P,disableKeyboardA11y:F})=>{let te=Bc(Hd),I=Vu(f),ne=Vu(v),re=ne||D,L=ne||C,R=I||p&&re!==!0;return rd({deleteKeyCode:s,multiSelectionKeyCode:_}),u.createElement(fd,{onMove:c,onMoveStart:l,onMoveEnd:d,onPaneContextMenu:a,elementsSelectable:b,zoomOnScroll:x,zoomOnPinch:S,panOnScroll:L,panOnScrollSpeed:w,panOnScrollMode:T,zoomOnDoubleClick:E,panOnDrag:!I&&re,defaultViewport:O,translateExtent:k,minZoom:A,maxZoom:j,zoomActivationKeyCode:y,preventScrolling:M,noWheelClassName:ee,noPanClassName:P},u.createElement(Cd,{onSelectionStart:h,onSelectionEnd:g,onPaneClick:t,onPaneMouseEnter:n,onPaneMouseMove:r,onPaneMouseLeave:i,onPaneContextMenu:a,onPaneScroll:o,panOnDrag:re,isSelecting:!!R,selectionMode:m},e,te&&u.createElement(Vd,{onSelectionContextMenu:N,noPanClassName:P,disableKeyboardA11y:F})))};Ud.displayName=`FlowRenderer`;var Wd=(0,u.memo)(Ud);function Gd(e){return Bc((0,u.useCallback)(t=>e?Zl(t.nodeInternals,{x:0,y:0,width:t.width,height:t.height},t.transform,!0):t.getNodes(),[e]))}function Kd(e){let t={input:Rd(e.input||yu),default:Rd(e.default||_u),output:Rd(e.output||xu),group:Rd(e.group||Su)},n=Object.keys(e).filter(e=>![`input`,`default`,`output`,`group`].includes(e)).reduce((t,n)=>(t[n]=Rd(e[n]||_u),t),{});return{...t,...n}}var qd=({x:e,y:t,width:n,height:r,origin:i})=>!n||!r||i[0]<0||i[1]<0||i[0]>1||i[1]>1?{x:e,y:t}:{x:e-n*i[0],y:t-r*i[1]},Jd=e=>({nodesDraggable:e.nodesDraggable,nodesConnectable:e.nodesConnectable,nodesFocusable:e.nodesFocusable,elementsSelectable:e.elementsSelectable,updateNodeDimensions:e.updateNodeDimensions,onError:e.onError}),Yd=e=>{let{nodesDraggable:t,nodesConnectable:n,nodesFocusable:r,elementsSelectable:i,updateNodeDimensions:a,onError:o}=Bc(Jd,nr),s=Gd(e.onlyRenderVisibleElements),c=(0,u.useRef)(),l=(0,u.useMemo)(()=>{if(typeof ResizeObserver>`u`)return null;let e=new ResizeObserver(e=>{a(e.map(e=>({id:e.target.getAttribute(`data-id`),nodeElement:e.target,forceUpdate:!0})))});return c.current=e,e},[]);return(0,u.useEffect)(()=>()=>{c?.current?.disconnect()},[]),u.createElement(`div`,{className:`react-flow__nodes`,style:ad},s.map(a=>{let s=a.type||`default`;e.nodeTypes[s]||(o?.(`003`,Rc.error003(s)),s=`default`);let c=e.nodeTypes[s]||e.nodeTypes.default,d=!!(a.draggable||t&&a.draggable===void 0),f=!!(a.selectable||i&&a.selectable===void 0),p=!!(a.connectable||n&&a.connectable===void 0),m=!!(a.focusable||r&&a.focusable===void 0),h=e.nodeExtent?Jc(a.positionAbsolute,e.nodeExtent):a.positionAbsolute,g=h?.x??0,_=h?.y??0,v=qd({x:g,y:_,width:a.width??0,height:a.height??0,origin:e.nodeOrigin});return u.createElement(c,{key:a.id,id:a.id,className:a.className,style:a.style,type:s,data:a.data,sourcePosition:a.sourcePosition||G.Bottom,targetPosition:a.targetPosition||G.Top,hidden:a.hidden,xPos:g,yPos:_,xPosOrigin:v.x,yPosOrigin:v.y,selectNodesOnDrag:e.selectNodesOnDrag,onClick:e.onNodeClick,onMouseEnter:e.onNodeMouseEnter,onMouseMove:e.onNodeMouseMove,onMouseLeave:e.onNodeMouseLeave,onContextMenu:e.onNodeContextMenu,onDoubleClick:e.onNodeDoubleClick,selected:!!a.selected,isDraggable:d,isSelectable:f,isConnectable:p,isFocusable:m,resizeObserver:l,dragHandle:a.dragHandle,zIndex:a[al]?.z??0,isParent:!!a[al]?.isParent,noDragClassName:e.noDragClassName,noPanClassName:e.noPanClassName,initialized:!!a.width&&!!a.height,rfId:e.rfId,disableKeyboardA11y:e.disableKeyboardA11y,ariaLabel:a.ariaLabel,hasHandleBounds:!!a[al]?.handleBounds})}))};Yd.displayName=`NodeRenderer`;var Xd=(0,u.memo)(Yd),Zd=(e,t,n)=>n===G.Left?e-t:n===G.Right?e+t:e,Qd=(e,t,n)=>n===G.Top?e-t:n===G.Bottom?e+t:e,$d=`react-flow__edgeupdater`,ef=({position:e,centerX:t,centerY:n,radius:r=10,onMouseDown:i,onMouseEnter:a,onMouseOut:o,type:s})=>u.createElement(`circle`,{onMouseDown:i,onMouseEnter:a,onMouseOut:o,className:Hn([$d,`${$d}-${s}`]),cx:Zd(t,r,e),cy:Qd(n,r,e),r,stroke:`transparent`,fill:`transparent`}),tf=()=>!0,nf=e=>{let t=({id:t,className:n,type:r,data:i,onClick:a,onEdgeDoubleClick:o,selected:s,animated:c,label:l,labelStyle:d,labelShowBg:f,labelBgStyle:p,labelBgPadding:m,labelBgBorderRadius:h,style:g,source:_,target:v,sourceX:y,sourceY:b,targetX:x,targetY:S,sourcePosition:C,targetPosition:w,elementsSelectable:T,hidden:E,sourceHandleId:D,targetHandleId:O,onContextMenu:k,onMouseEnter:A,onMouseMove:j,onMouseLeave:M,reconnectRadius:N,onReconnect:ee,onReconnectStart:P,onReconnectEnd:F,markerEnd:te,markerStart:I,rfId:ne,ariaLabel:re,isFocusable:L,isReconnectable:R,pathOptions:ie,interactionWidth:ae,disableKeyboardA11y:z})=>{let oe=(0,u.useRef)(null),[se,ce]=(0,u.useState)(!1),[le,ue]=(0,u.useState)(!1),de=Vc(),fe=(0,u.useMemo)(()=>`url('#${Wl(I,ne)}')`,[I,ne]),B=(0,u.useMemo)(()=>`url('#${Wl(te,ne)}')`,[te,ne]);if(E)return null;let pe=e=>{let{edges:n,addSelectedEdges:r,unselectNodesAndEdges:i,multiSelectionActive:o}=de.getState(),s=n.find(e=>e.id===t);s&&(T&&(de.setState({nodesSelectionActive:!1}),s.selected&&o?(i({nodes:[],edges:[s]}),oe.current?.blur()):r([t])),a&&a(e,s))},V=ml(t,de.getState,o),me=ml(t,de.getState,k),H=ml(t,de.getState,A),he=ml(t,de.getState,j),U=ml(t,de.getState,M),W=(e,n)=>{if(e.button!==0)return;let{edges:r,isValidConnection:i}=de.getState(),a=n?v:_,o=(n?O:D)||null,s=n?`target`:`source`,c=i||tf,l=n,u=r.find(e=>e.id===t);ue(!0),P?.(e,u,s),uu({event:e,handleId:o,nodeId:a,onConnect:e=>ee?.(u,e),isTarget:l,getState:de.getState,setState:de.setState,isValidConnection:c,edgeUpdaterType:s,onReconnectEnd:e=>{ue(!1),F?.(e,u,s)}})},ge=e=>W(e,!0),_e=e=>W(e,!1),ve=()=>ce(!0),ye=()=>ce(!1),be=!T&&!a;return u.createElement(`g`,{className:Hn([`react-flow__edge`,`react-flow__edge-${r}`,n,{selected:s,animated:c,inactive:be,updating:se}]),onClick:pe,onDoubleClick:V,onContextMenu:me,onMouseEnter:H,onMouseMove:he,onMouseLeave:U,onKeyDown:L?e=>{if(!z&&ol.includes(e.key)&&T){let{unselectNodesAndEdges:n,addSelectedEdges:r,edges:i}=de.getState();e.key===`Escape`?(oe.current?.blur(),n({edges:[i.find(e=>e.id===t)]})):r([t])}}:void 0,tabIndex:L?0:void 0,role:L?`button`:`img`,"data-testid":`rf__edge-${t}`,"aria-label":re===null?void 0:re||`Edge from ${_} to ${v}`,"aria-describedby":L?`${Iu}-${ne}`:void 0,ref:oe},!le&&u.createElement(e,{id:t,source:_,target:v,selected:s,animated:c,label:l,labelStyle:d,labelShowBg:f,labelBgStyle:p,labelBgPadding:m,labelBgBorderRadius:h,data:i,style:g,sourceX:y,sourceY:b,targetX:x,targetY:S,sourcePosition:C,targetPosition:w,sourceHandleId:D,targetHandleId:O,markerStart:fe,markerEnd:B,pathOptions:ie,interactionWidth:ae}),R&&u.createElement(u.Fragment,null,(R===`source`||R===!0)&&u.createElement(ef,{position:C,centerX:y,centerY:b,radius:N,onMouseDown:ge,onMouseEnter:ve,onMouseOut:ye,type:`source`}),(R===`target`||R===!0)&&u.createElement(ef,{position:w,centerX:x,centerY:S,radius:N,onMouseDown:_e,onMouseEnter:ve,onMouseOut:ye,type:`target`})))};return t.displayName=`EdgeWrapper`,(0,u.memo)(t)};function rf(e){let t={default:nf(e.default||Rl),straight:nf(e.bezier||Pl),step:nf(e.step||Ml),smoothstep:nf(e.step||jl),simplebezier:nf(e.simplebezier||wl)},n=Object.keys(e).filter(e=>![`default`,`bezier`].includes(e)).reduce((t,n)=>(t[n]=nf(e[n]||Rl),t),{});return{...t,...n}}function af(e,t,n=null){let r=(n?.x||0)+t.x,i=(n?.y||0)+t.y,a=n?.width||t.width,o=n?.height||t.height;switch(e){case G.Top:return{x:r+a/2,y:i};case G.Right:return{x:r+a,y:i+o/2};case G.Bottom:return{x:r+a/2,y:i+o};case G.Left:return{x:r,y:i+o/2}}}function of(e,t){return e?e.length===1||!t?e[0]:t&&e.find(e=>e.id===t)||null:null}var sf=(e,t,n,r,i,a)=>{let o=af(n,e,t),s=af(a,r,i);return{sourceX:o.x,sourceY:o.y,targetX:s.x,targetY:s.y}};function cf({sourcePos:e,targetPos:t,sourceWidth:n,sourceHeight:r,targetWidth:i,targetHeight:a,width:o,height:s,transform:c}){let l={x:Math.min(e.x,t.x),y:Math.min(e.y,t.y),x2:Math.max(e.x+n,t.x+i),y2:Math.max(e.y+r,t.y+a)};l.x===l.x2&&(l.x2+=1),l.y===l.y2&&(l.y2+=1);let u=$c({x:(0-c[0])/c[2],y:(0-c[1])/c[2],width:o/c[2],height:s/c[2]}),d=Math.max(0,Math.min(u.x2,l.x2)-Math.max(u.x,l.x)),f=Math.max(0,Math.min(u.y2,l.y2)-Math.max(u.y,l.y));return Math.ceil(d*f)>0}function lf(e){let t=e?.[al]?.handleBounds||null,n=t&&e?.width&&e?.height&&e?.positionAbsolute?.x!==void 0&&e?.positionAbsolute?.y!==void 0;return[{x:e?.positionAbsolute?.x||0,y:e?.positionAbsolute?.y||0,width:e?.width||0,height:e?.height||0},t,!!n]}var uf=[{level:0,isMaxLevel:!0,edges:[]}];function df(e,t,n=!1){let r=-1,i=e.reduce((e,i)=>{let a=il(i.zIndex),o=a?i.zIndex:0;if(n){let e=t.get(i.target),n=t.get(i.source),r=i.selected||e?.selected||n?.selected,s=Math.max(n?.[al]?.z||0,e?.[al]?.z||0,1e3);o=(a?i.zIndex:0)+(r?s:0)}return e[o]?e[o].push(i):e[o]=[i],r=o>r?o:r,e},{}),a=Object.entries(i).map(([e,t])=>{let n=+e;return{edges:t,level:n,isMaxLevel:n===r}});return a.length===0?uf:a}function ff(e,t,n){return df(Bc((0,u.useCallback)(n=>e?n.edges.filter(e=>{let r=t.get(e.source),i=t.get(e.target);return r?.width&&r?.height&&i?.width&&i?.height&&cf({sourcePos:r.positionAbsolute||{x:0,y:0},targetPos:i.positionAbsolute||{x:0,y:0},sourceWidth:r.width,sourceHeight:r.height,targetWidth:i.width,targetHeight:i.height,width:n.width,height:n.height,transform:n.transform})}):n.edges,[e,t])),t,n)}var pf=({color:e=`none`,strokeWidth:t=1})=>u.createElement(`polyline`,{style:{stroke:e,strokeWidth:t},strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`,points:`-5,-4 0,0 -5,4`}),mf=({color:e=`none`,strokeWidth:t=1})=>u.createElement(`polyline`,{style:{stroke:e,fill:e,strokeWidth:t},strokeLinecap:`round`,strokeLinejoin:`round`,points:`-5,-4 0,0 -5,4 -5,-4`}),hf={[xl.Arrow]:pf,[xl.ArrowClosed]:mf};function gf(e){let t=Vc();return(0,u.useMemo)(()=>Object.prototype.hasOwnProperty.call(hf,e)?hf[e]:(t.getState().onError?.(`009`,Rc.error009(e)),null),[e])}var _f=({id:e,type:t,color:n,width:r=12.5,height:i=12.5,markerUnits:a=`strokeWidth`,strokeWidth:o,orient:s=`auto-start-reverse`})=>{let c=gf(t);return c?u.createElement(`marker`,{className:`react-flow__arrowhead`,id:e,markerWidth:`${r}`,markerHeight:`${i}`,viewBox:`-10 -10 20 20`,markerUnits:a,orient:s,refX:`0`,refY:`0`},u.createElement(c,{color:n,strokeWidth:o})):null},vf=({defaultColor:e,rfId:t})=>n=>{let r=[];return n.edges.reduce((n,i)=>([i.markerStart,i.markerEnd].forEach(i=>{if(i&&typeof i==`object`){let a=Wl(i,t);r.includes(a)||(n.push({id:a,color:i.color||e,...i}),r.push(a))}}),n),[]).sort((e,t)=>e.id.localeCompare(t.id))},yf=({defaultColor:e,rfId:t})=>{let n=Bc((0,u.useCallback)(vf({defaultColor:e,rfId:t}),[e,t]),(e,t)=>!(e.length!==t.length||e.some((e,n)=>e.id!==t[n].id)));return u.createElement(`defs`,null,n.map(e=>u.createElement(_f,{id:e.id,key:e.id,type:e.type,color:e.color,width:e.width,height:e.height,markerUnits:e.markerUnits,strokeWidth:e.strokeWidth,orient:e.orient})))};yf.displayName=`MarkerDefinitions`;var bf=(0,u.memo)(yf),xf=e=>({nodesConnectable:e.nodesConnectable,edgesFocusable:e.edgesFocusable,edgesUpdatable:e.edgesUpdatable,elementsSelectable:e.elementsSelectable,width:e.width,height:e.height,connectionMode:e.connectionMode,nodeInternals:e.nodeInternals,onError:e.onError}),Sf=({defaultMarkerColor:e,onlyRenderVisibleElements:t,elevateEdgesOnSelect:n,rfId:r,edgeTypes:i,noPanClassName:a,onEdgeContextMenu:o,onEdgeMouseEnter:s,onEdgeMouseMove:c,onEdgeMouseLeave:l,onEdgeClick:d,onEdgeDoubleClick:f,onReconnect:p,onReconnectStart:m,onReconnectEnd:h,reconnectRadius:g,children:_,disableKeyboardA11y:v})=>{let{edgesFocusable:y,edgesUpdatable:b,elementsSelectable:x,width:S,height:C,connectionMode:w,nodeInternals:T,onError:E}=Bc(xf,nr),D=ff(t,T,n);return S?u.createElement(u.Fragment,null,D.map(({level:t,edges:n,isMaxLevel:_})=>u.createElement(`svg`,{key:t,style:{zIndex:t},width:S,height:C,className:`react-flow__edges react-flow__container`},_&&u.createElement(bf,{defaultColor:e,rfId:r}),u.createElement(`g`,null,n.map(e=>{let[t,n,_]=lf(T.get(e.source)),[S,C,D]=lf(T.get(e.target));if(!_||!D)return null;let O=e.type||`default`;i[O]||(E?.(`011`,Rc.error011(O)),O=`default`);let k=i[O]||i.default,A=w===_l.Strict?C.target:(C.target??[]).concat(C.source??[]),j=of(n.source,e.sourceHandle),M=of(A,e.targetHandle),N=j?.position||G.Bottom,ee=M?.position||G.Top,P=!!(e.focusable||y&&e.focusable===void 0),F=e.reconnectable||e.updatable,te=p!==void 0&&(F||b&&F===void 0);if(!j||!M)return E?.(`008`,Rc.error008(j,e)),null;let{sourceX:I,sourceY:ne,targetX:re,targetY:L}=sf(t,j,N,S,M,ee);return u.createElement(k,{key:e.id,id:e.id,className:Hn([e.className,a]),type:O,data:e.data,selected:!!e.selected,animated:!!e.animated,hidden:!!e.hidden,label:e.label,labelStyle:e.labelStyle,labelShowBg:e.labelShowBg,labelBgStyle:e.labelBgStyle,labelBgPadding:e.labelBgPadding,labelBgBorderRadius:e.labelBgBorderRadius,style:e.style,source:e.source,target:e.target,sourceHandleId:e.sourceHandle,targetHandleId:e.targetHandle,markerEnd:e.markerEnd,markerStart:e.markerStart,sourceX:I,sourceY:ne,targetX:re,targetY:L,sourcePosition:N,targetPosition:ee,elementsSelectable:x,onContextMenu:o,onMouseEnter:s,onMouseMove:c,onMouseLeave:l,onClick:d,onEdgeDoubleClick:f,onReconnect:p,onReconnectStart:m,onReconnectEnd:h,reconnectRadius:g,rfId:r,ariaLabel:e.ariaLabel,isFocusable:P,isReconnectable:te,pathOptions:`pathOptions`in e?e.pathOptions:void 0,interactionWidth:e.interactionWidth,disableKeyboardA11y:v})})))),_):null};Sf.displayName=`EdgeRenderer`;var Cf=(0,u.memo)(Sf),wf=e=>`translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]})`;function Tf({children:e}){let t=Bc(wf);return u.createElement(`div`,{className:`react-flow__viewport react-flow__container`,style:{transform:t}},e)}function Ef(e){let t=td(),n=(0,u.useRef)(!1);(0,u.useEffect)(()=>{!n.current&&t.viewportInitialized&&e&&(setTimeout(()=>e(t),1),n.current=!0)},[e,t.viewportInitialized])}var Df={[G.Left]:G.Right,[G.Right]:G.Left,[G.Top]:G.Bottom,[G.Bottom]:G.Top},Of=({nodeId:e,handleType:t,style:n,type:r=bl.Bezier,CustomComponent:i,connectionStatus:a})=>{let{fromNode:o,handleId:s,toX:c,toY:l,connectionMode:d}=Bc((0,u.useCallback)(t=>({fromNode:t.nodeInternals.get(e),handleId:t.connectionHandleId,toX:(t.connectionPosition.x-t.transform[0])/t.transform[2],toY:(t.connectionPosition.y-t.transform[1])/t.transform[2],connectionMode:t.connectionMode}),[e]),nr),f=o?.[al]?.handleBounds,p=f?.[t];if(d===_l.Loose&&(p||=f?.[t===`source`?`target`:`source`]),!o||!p)return null;let m=s?p.find(e=>e.id===s):p[0],h=m?m.x+m.width/2:(o.width??0)/2,g=m?m.y+m.height/2:o.height??0,_=(o.positionAbsolute?.x??0)+h,v=(o.positionAbsolute?.y??0)+g,y=m?.position,b=y?Df[y]:null;if(!y||!b)return null;if(i)return u.createElement(i,{connectionLineType:r,connectionLineStyle:n,fromNode:o,fromHandle:m,fromX:_,fromY:v,toX:c,toY:l,fromPosition:y,toPosition:b,connectionStatus:a});let x=``,S={sourceX:_,sourceY:v,sourcePosition:y,targetX:c,targetY:l,targetPosition:b};return r===bl.Bezier?[x]=Ll(S):r===bl.Step?[x]=Al({...S,borderRadius:0}):r===bl.SmoothStep?[x]=Al(S):r===bl.SimpleBezier?[x]=Cl(S):x=`M${_},${v} ${c},${l}`,u.createElement(`path`,{d:x,fill:`none`,className:`react-flow__connection-path`,style:n})};Of.displayName=`ConnectionLine`;var kf=e=>({nodeId:e.connectionNodeId,handleType:e.connectionHandleType,nodesConnectable:e.nodesConnectable,connectionStatus:e.connectionStatus,width:e.width,height:e.height});function Af({containerStyle:e,style:t,type:n,component:r}){let{nodeId:i,handleType:a,nodesConnectable:o,width:s,height:c,connectionStatus:l}=Bc(kf,nr);return i&&a&&s&&o?u.createElement(`svg`,{style:e,width:s,height:c,className:`react-flow__edges react-flow__connectionline react-flow__container`},u.createElement(`g`,{className:Hn([`react-flow__connection`,l])},u.createElement(Of,{nodeId:i,handleType:a,style:t,type:n,CustomComponent:r,connectionStatus:l}))):null}function jf(e,t){return(0,u.useRef)(null),Vc(),(0,u.useMemo)(()=>t(e),[e])}var Mf=({nodeTypes:e,edgeTypes:t,onMove:n,onMoveStart:r,onMoveEnd:i,onInit:a,onNodeClick:o,onEdgeClick:s,onNodeDoubleClick:c,onEdgeDoubleClick:l,onNodeMouseEnter:d,onNodeMouseMove:f,onNodeMouseLeave:p,onNodeContextMenu:m,onSelectionContextMenu:h,onSelectionStart:g,onSelectionEnd:_,connectionLineType:v,connectionLineStyle:y,connectionLineComponent:b,connectionLineContainerStyle:x,selectionKeyCode:S,selectionOnDrag:C,selectionMode:w,multiSelectionKeyCode:T,panActivationKeyCode:E,zoomActivationKeyCode:D,deleteKeyCode:O,onlyRenderVisibleElements:k,elementsSelectable:A,selectNodesOnDrag:j,defaultViewport:M,translateExtent:N,minZoom:ee,maxZoom:P,preventScrolling:F,defaultMarkerColor:te,zoomOnScroll:I,zoomOnPinch:ne,panOnScroll:re,panOnScrollSpeed:L,panOnScrollMode:R,zoomOnDoubleClick:ie,panOnDrag:ae,onPaneClick:z,onPaneMouseEnter:oe,onPaneMouseMove:se,onPaneMouseLeave:ce,onPaneScroll:le,onPaneContextMenu:ue,onEdgeContextMenu:de,onEdgeMouseEnter:fe,onEdgeMouseMove:B,onEdgeMouseLeave:pe,onReconnect:V,onReconnectStart:me,onReconnectEnd:H,reconnectRadius:he,noDragClassName:U,noWheelClassName:W,noPanClassName:ge,elevateEdgesOnSelect:_e,disableKeyboardA11y:ve,nodeOrigin:ye,nodeExtent:be,rfId:xe})=>{let Se=jf(e,Kd),Ce=jf(t,rf);return Ef(a),u.createElement(Wd,{onPaneClick:z,onPaneMouseEnter:oe,onPaneMouseMove:se,onPaneMouseLeave:ce,onPaneContextMenu:ue,onPaneScroll:le,deleteKeyCode:O,selectionKeyCode:S,selectionOnDrag:C,selectionMode:w,onSelectionStart:g,onSelectionEnd:_,multiSelectionKeyCode:T,panActivationKeyCode:E,zoomActivationKeyCode:D,elementsSelectable:A,onMove:n,onMoveStart:r,onMoveEnd:i,zoomOnScroll:I,zoomOnPinch:ne,zoomOnDoubleClick:ie,panOnScroll:re,panOnScrollSpeed:L,panOnScrollMode:R,panOnDrag:ae,defaultViewport:M,translateExtent:N,minZoom:ee,maxZoom:P,onSelectionContextMenu:h,preventScrolling:F,noDragClassName:U,noWheelClassName:W,noPanClassName:ge,disableKeyboardA11y:ve},u.createElement(Tf,null,u.createElement(Cf,{edgeTypes:Ce,onEdgeClick:s,onEdgeDoubleClick:l,onlyRenderVisibleElements:k,onEdgeContextMenu:de,onEdgeMouseEnter:fe,onEdgeMouseMove:B,onEdgeMouseLeave:pe,onReconnect:V,onReconnectStart:me,onReconnectEnd:H,reconnectRadius:he,defaultMarkerColor:te,noPanClassName:ge,elevateEdgesOnSelect:!!_e,disableKeyboardA11y:ve,rfId:xe},u.createElement(Af,{style:y,type:v,component:b,containerStyle:x})),u.createElement(`div`,{className:`react-flow__edgelabel-renderer`}),u.createElement(Xd,{nodeTypes:Se,onNodeClick:o,onNodeDoubleClick:c,onNodeMouseEnter:d,onNodeMouseMove:f,onNodeMouseLeave:p,onNodeContextMenu:m,selectNodesOnDrag:j,onlyRenderVisibleElements:k,noPanClassName:ge,noDragClassName:U,disableKeyboardA11y:ve,nodeOrigin:ye,nodeExtent:be,rfId:xe})))};Mf.displayName=`GraphView`;var Nf=(0,u.memo)(Mf),Pf=[[-1/0,-1/0],[1/0,1/0]],Ff={rfId:`1`,width:0,height:0,transform:[0,0,1],nodeInternals:new Map,edges:[],onNodesChange:null,onEdgesChange:null,hasDefaultNodes:!1,hasDefaultEdges:!1,d3Zoom:null,d3Selection:null,d3ZoomHandler:void 0,minZoom:.5,maxZoom:2,translateExtent:Pf,nodeExtent:Pf,nodesSelectionActive:!1,userSelectionActive:!1,userSelectionRect:null,connectionNodeId:null,connectionHandleId:null,connectionHandleType:`source`,connectionPosition:{x:0,y:0},connectionStatus:null,connectionMode:_l.Strict,domNode:null,paneDragging:!1,noPanClassName:`nopan`,nodeOrigin:[0,0],nodeDragThreshold:0,snapGrid:[15,15],snapToGrid:!1,nodesDraggable:!0,nodesConnectable:!0,nodesFocusable:!0,edgesFocusable:!0,edgesUpdatable:!0,elementsSelectable:!0,elevateNodesOnSelect:!0,fitViewOnInit:!1,fitViewOnInitDone:!1,fitViewOnInitOptions:void 0,onSelectionChange:[],multiSelectionActive:!1,connectionStartHandle:null,connectionEndHandle:null,connectionClickStartHandle:null,connectOnClick:!0,ariaLiveMessage:``,autoPanOnConnect:!0,autoPanOnNodeDrag:!0,connectionRadius:20,onError:sl,isValidConnection:void 0},If=()=>tr((e,t)=>({...Ff,setNodes:n=>{let{nodeInternals:r,nodeOrigin:i,elevateNodesOnSelect:a}=t();e({nodeInternals:Ku(n,r,i,a)})},getNodes:()=>Array.from(t().nodeInternals.values()),setEdges:n=>{let{defaultEdgeOptions:r={}}=t();e({edges:n.map(e=>({...r,...e}))})},setDefaultNodesAndEdges:(n,r)=>{let i=n!==void 0,a=r!==void 0;e({nodeInternals:i?Ku(n,new Map,t().nodeOrigin,t().elevateNodesOnSelect):new Map,edges:a?r:[],hasDefaultNodes:i,hasDefaultEdges:a})},updateNodeDimensions:n=>{let{onNodesChange:r,nodeInternals:i,fitViewOnInit:a,fitViewOnInitDone:o,fitViewOnInitOptions:s,domNode:c,nodeOrigin:l}=t(),u=c?.querySelector(`.react-flow__viewport`);if(!u)return;let d=window.getComputedStyle(u),{m22:f}=new window.DOMMatrixReadOnly(d.transform),p=n.reduce((e,t)=>{let n=i.get(t.id);if(n?.hidden)i.set(n.id,{...n,[al]:{...n[al],handleBounds:void 0}});else if(n){let r=Kc(t.nodeElement);r.width&&r.height&&(n.width!==r.width||n.height!==r.height||t.forceUpdate)&&(i.set(n.id,{...n,[al]:{...n[al],handleBounds:{source:Ad(`.source`,t.nodeElement,f,l),target:Ad(`.target`,t.nodeElement,f,l)}},...r}),e.push({id:n.id,type:`dimensions`,dimensions:r}))}return e},[]);Gu(i,l);let m=o||a&&!o&&qu(t,{initial:!0,...s});e({nodeInternals:new Map(i),fitViewOnInitDone:m}),p?.length>0&&r?.(p)},updateNodePositions:(e,n=!0,r=!1)=>{let{triggerNodeChanges:i}=t();i(e.map(e=>{let t={id:e.id,type:`position`,dragging:r};return n&&(t.positionAbsolute=e.positionAbsolute,t.position=e.position),t}))},triggerNodeChanges:n=>{let{onNodesChange:r,nodeInternals:i,hasDefaultNodes:a,nodeOrigin:o,getNodes:s,elevateNodesOnSelect:c}=t();n?.length&&(a&&e({nodeInternals:Ku(_d(n,s()),i,o,c)}),r?.(n))},addSelectedNodes:n=>{let{multiSelectionActive:r,edges:i,getNodes:a}=t(),o,s=null;r?o=n.map(e=>yd(e,!0)):(o=bd(a(),n),s=bd(i,[])),Xu({changedNodes:o,changedEdges:s,get:t,set:e})},addSelectedEdges:n=>{let{multiSelectionActive:r,edges:i,getNodes:a}=t(),o,s=null;r?o=n.map(e=>yd(e,!0)):(o=bd(i,n),s=bd(a(),[])),Xu({changedNodes:s,changedEdges:o,get:t,set:e})},unselectNodesAndEdges:({nodes:n,edges:r}={})=>{let{edges:i,getNodes:a}=t(),o=n||a(),s=r||i;Xu({changedNodes:o.map(e=>(e.selected=!1,yd(e.id,!1))),changedEdges:s.map(e=>yd(e.id,!1)),get:t,set:e})},setMinZoom:n=>{let{d3Zoom:r,maxZoom:i}=t();r?.scaleExtent([n,i]),e({minZoom:n})},setMaxZoom:n=>{let{d3Zoom:r,minZoom:i}=t();r?.scaleExtent([i,n]),e({maxZoom:n})},setTranslateExtent:n=>{t().d3Zoom?.translateExtent(n),e({translateExtent:n})},resetSelectedElements:()=>{let{edges:n,getNodes:r}=t();Xu({changedNodes:r().filter(e=>e.selected).map(e=>yd(e.id,!1)),changedEdges:n.filter(e=>e.selected).map(e=>yd(e.id,!1)),get:t,set:e})},setNodeExtent:n=>{let{nodeInternals:r}=t();r.forEach(e=>{e.positionAbsolute=Jc(e.position,n)}),e({nodeExtent:n,nodeInternals:new Map(r)})},panBy:e=>{let{transform:n,width:r,height:i,d3Zoom:a,d3Selection:o,translateExtent:s}=t();if(!a||!o||!e.x&&!e.y)return!1;let c=wc.translate(n[0]+e.x,n[1]+e.y).scale(n[2]),l=[[0,0],[r,i]],u=a?.constrain()(c,l,s);return a.transform(o,u),n[0]!==u.x||n[1]!==u.y||n[2]!==u.k},cancelConnection:()=>e({connectionNodeId:Ff.connectionNodeId,connectionHandleId:Ff.connectionHandleId,connectionHandleType:Ff.connectionHandleType,connectionStatus:Ff.connectionStatus,connectionStartHandle:Ff.connectionStartHandle,connectionEndHandle:Ff.connectionEndHandle}),reset:()=>e({...Ff})}),Object.is),Lf=({children:e})=>{let t=(0,u.useRef)(null);return t.current||=If(),u.createElement(Lc,{value:t.current},e)};Lf.displayName=`ReactFlowProvider`;var Rf=({children:e})=>(0,u.useContext)(Ic)?u.createElement(u.Fragment,null,e):u.createElement(Lf,null,e);Rf.displayName=`ReactFlowWrapper`;var zf={input:yu,default:_u,output:xu,group:Su},Bf={default:Rl,straight:Pl,step:Ml,smoothstep:jl,simplebezier:wl},Vf=[0,0],Hf=[15,15],Uf={x:0,y:0,zoom:1},Wf={width:`100%`,height:`100%`,overflow:`hidden`,position:`relative`,zIndex:0},Gf=(0,u.forwardRef)(({nodes:e,edges:t,defaultNodes:n,defaultEdges:r,className:i,nodeTypes:a=zf,edgeTypes:o=Bf,onNodeClick:s,onEdgeClick:c,onInit:l,onMove:d,onMoveStart:f,onMoveEnd:p,onConnect:m,onConnectStart:h,onConnectEnd:g,onClickConnectStart:_,onClickConnectEnd:v,onNodeMouseEnter:y,onNodeMouseMove:b,onNodeMouseLeave:x,onNodeContextMenu:S,onNodeDoubleClick:C,onNodeDragStart:w,onNodeDrag:T,onNodeDragStop:E,onNodesDelete:D,onEdgesDelete:O,onSelectionChange:k,onSelectionDragStart:A,onSelectionDrag:j,onSelectionDragStop:M,onSelectionContextMenu:N,onSelectionStart:ee,onSelectionEnd:P,connectionMode:F=_l.Strict,connectionLineType:te=bl.Bezier,connectionLineStyle:I,connectionLineComponent:ne,connectionLineContainerStyle:re,deleteKeyCode:L=`Backspace`,selectionKeyCode:R=`Shift`,selectionOnDrag:ie=!1,selectionMode:ae=yl.Full,panActivationKeyCode:z=`Space`,multiSelectionKeyCode:oe=fl()?`Meta`:`Control`,zoomActivationKeyCode:se=fl()?`Meta`:`Control`,snapToGrid:ce=!1,snapGrid:le=Hf,onlyRenderVisibleElements:ue=!1,selectNodesOnDrag:de=!0,nodesDraggable:fe,nodesConnectable:B,nodesFocusable:pe,nodeOrigin:V=Vf,edgesFocusable:me,edgesUpdatable:H,elementsSelectable:he,defaultViewport:U=Uf,minZoom:W=.5,maxZoom:ge=2,translateExtent:_e=Pf,preventScrolling:ve=!0,nodeExtent:ye,defaultMarkerColor:be=`#b1b1b7`,zoomOnScroll:xe=!0,zoomOnPinch:Se=!0,panOnScroll:Ce=!1,panOnScrollSpeed:we=.5,panOnScrollMode:Te=vl.Free,zoomOnDoubleClick:Ee=!0,panOnDrag:De=!0,onPaneClick:Oe,onPaneMouseEnter:ke,onPaneMouseMove:Ae,onPaneMouseLeave:je,onPaneScroll:Me,onPaneContextMenu:Ne,children:Pe,onEdgeContextMenu:Fe,onEdgeDoubleClick:Ie,onEdgeMouseEnter:Le,onEdgeMouseMove:Re,onEdgeMouseLeave:ze,onEdgeUpdate:Be,onEdgeUpdateStart:Ve,onEdgeUpdateEnd:He,onReconnect:Ue,onReconnectStart:We,onReconnectEnd:Ge,reconnectRadius:Ke=10,edgeUpdaterRadius:qe=10,onNodesChange:Je,onEdgesChange:Ye,noDragClassName:Xe=`nodrag`,noWheelClassName:Ze=`nowheel`,noPanClassName:Qe=`nopan`,fitView:$e=!1,fitViewOptions:et,connectOnClick:tt=!0,attributionPosition:nt,proOptions:rt,defaultEdgeOptions:it,elevateNodesOnSelect:at=!0,elevateEdgesOnSelect:ot=!1,disableKeyboardA11y:st=!1,autoPanOnConnect:ct=!0,autoPanOnNodeDrag:lt=!0,connectionRadius:ut=20,isValidConnection:dt,onError:ft,style:pt,id:mt,nodeDragThreshold:ht,...gt},_t)=>{let vt=mt||`1`;return u.createElement(`div`,{...gt,style:{...pt,...Wf},ref:_t,className:Hn([`react-flow`,i]),"data-testid":`rf__wrapper`,id:mt},u.createElement(Rf,null,u.createElement(Nf,{onInit:l,onMove:d,onMoveStart:f,onMoveEnd:p,onNodeClick:s,onEdgeClick:c,onNodeMouseEnter:y,onNodeMouseMove:b,onNodeMouseLeave:x,onNodeContextMenu:S,onNodeDoubleClick:C,nodeTypes:a,edgeTypes:o,connectionLineType:te,connectionLineStyle:I,connectionLineComponent:ne,connectionLineContainerStyle:re,selectionKeyCode:R,selectionOnDrag:ie,selectionMode:ae,deleteKeyCode:L,multiSelectionKeyCode:oe,panActivationKeyCode:z,zoomActivationKeyCode:se,onlyRenderVisibleElements:ue,selectNodesOnDrag:de,defaultViewport:U,translateExtent:_e,minZoom:W,maxZoom:ge,preventScrolling:ve,zoomOnScroll:xe,zoomOnPinch:Se,zoomOnDoubleClick:Ee,panOnScroll:Ce,panOnScrollSpeed:we,panOnScrollMode:Te,panOnDrag:De,onPaneClick:Oe,onPaneMouseEnter:ke,onPaneMouseMove:Ae,onPaneMouseLeave:je,onPaneScroll:Me,onPaneContextMenu:Ne,onSelectionContextMenu:N,onSelectionStart:ee,onSelectionEnd:P,onEdgeContextMenu:Fe,onEdgeDoubleClick:Ie,onEdgeMouseEnter:Le,onEdgeMouseMove:Re,onEdgeMouseLeave:ze,onReconnect:Ue??Be,onReconnectStart:We??Ve,onReconnectEnd:Ge??He,reconnectRadius:Ke??qe,defaultMarkerColor:be,noDragClassName:Xe,noWheelClassName:Ze,noPanClassName:Qe,elevateEdgesOnSelect:ot,rfId:vt,disableKeyboardA11y:st,nodeOrigin:V,nodeExtent:ye}),u.createElement(Mu,{nodes:e,edges:t,defaultNodes:n,defaultEdges:r,onConnect:m,onConnectStart:h,onConnectEnd:g,onClickConnectStart:_,onClickConnectEnd:v,nodesDraggable:fe,nodesConnectable:B,nodesFocusable:pe,edgesFocusable:me,edgesUpdatable:H,elementsSelectable:he,elevateNodesOnSelect:at,minZoom:W,maxZoom:ge,nodeExtent:ye,onNodesChange:Je,onEdgesChange:Ye,snapToGrid:ce,snapGrid:le,connectionMode:F,translateExtent:_e,connectOnClick:tt,defaultEdgeOptions:it,fitView:$e,fitViewOptions:et,onNodesDelete:D,onEdgesDelete:O,onNodeDragStart:w,onNodeDrag:T,onNodeDragStop:E,onSelectionDrag:j,onSelectionDragStart:A,onSelectionDragStop:M,noPanClassName:Qe,nodeOrigin:V,rfId:vt,autoPanOnConnect:ct,autoPanOnNodeDrag:lt,onError:ft,connectionRadius:ut,isValidConnection:dt,nodeDragThreshold:ht}),u.createElement(Ou,{onSelectionChange:k}),Pe,u.createElement(Wc,{proOptions:rt,position:nt}),u.createElement(Bu,{rfId:vt,disableKeyboardA11y:st})))});Gf.displayName=`ReactFlow`;function Kf(){let e=Vc();return(0,u.useCallback)(t=>{let{domNode:n,updateNodeDimensions:r}=e.getState(),i=(Array.isArray(t)?t:[t]).reduce((e,t)=>{let r=n?.querySelector(`.react-flow__node[data-id="${t}"]`);return r&&e.push({id:t,nodeElement:r,forceUpdate:!0}),e},[]);requestAnimationFrame(()=>r(i))},[])}var qf=e=>e.getNodes();function Jf(){return Bc(qf,nr)}var Yf=class e{source;target;constructor(e,t,n,r){this.source={node:e,connector:n},this.target={node:t,connector:r}}cloneWithNewSource(t,n){return new e(t,this.target.node,n,this.target.connector)}cloneWithNewTarget(t,n){return new e(this.source.node,t,this.source.connector,n)}get targetTypeDef(){return this.target.connector.typeDef}get sourceTypeDef(){return this.source.connector.typeDef}get targetType(){return this.target.connector.type}get sourceType(){return this.source.connector.type}},Xf=function(e){return e.NODES_UPDATED=`nodes:updated`,e.COMPILE_REQUEST=`compile:request`,e.UI_UPDATE_REQUEST=`ui_update:request`,e.STORE_SHADER=`store:shader`,e.STORE_PREVIEW_SHADER=`store:preview_shader`,e.STORE_FUNCTION=`store:function`,e.CUSTOM_FN_FORCED_DISCONNECT=`custom_fn:forced_disconnect`,e.SHADER_ERROR=`shader:error`,e.REMOVE_EDGE_REQUEST=`remove:edge_request`,e.UPDATE_UNIFORM=`shader:uniform_update`,e.PROJECT_LOADED=`project:loaded`,e}({}),Zf=class{static listeners=new Map;static subscribe(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>{let n=this.listeners.get(e);n&&(n.delete(t),n.size===0&&this.listeners.delete(e))}}static publish(...e){let[t,n]=e,r=this.listeners.get(t);if(r){let e=Array.from(r);for(let r of e)try{r(n)}catch(e){console.error(`[NotificationManager] Error in subscriber for ${t}:`,e)}}}static clear(){this.listeners.clear()}},Qf=(e=5)=>Math.random().toString(36).substring(2,2+e),$f=class{_type;_originalType;variable;name;isConnected=!1;value;parentInfo;customFormula=`{entrada}`;triggerNodeCompile;hasExternal=!1;isExternalConnected=!1;isColor=!1;shouldRenderHandle=!0;constructor(e,t,n,r){this.parentInfo=n,this._originalType=ln.resolve(e.type||`genType`),this._type=this._originalType,this.variable=t,this.name=e.name,this.isColor=e.isColor||!1,this.isColor&&(this.shouldRenderHandle=!1),this.value=this._type.parseDefaultValue(e.default_value),this.triggerNodeCompile=e=>{r(e)}}get typeDef(){return this._type}set typeDef(e){this._type=e}get originalTypeDef(){return this._originalType}set originalTypeDef(e){this._originalType=e}get type(){return this._type.id}set type(e){this._type=ln.resolve(e)}get originalType(){return this._originalType.id}set originalType(e){this._originalType=ln.resolve(e)}isNumericType(){return this._type instanceof fn}changeValue=(e,t)=>{this.value=e,this.triggerNodeCompile(t)};changeType(e){let t=ln.resolve(e);this._type!==t&&(this._type=t,this.triggerNodeCompile())}updateVariable(e){this.variable=e}setCustomFormula(e){this.customFormula=e,this.triggerNodeCompile()}resetCustomFormula(){this.setCustomFormula(`{entrada}`)}renderCollapsedConnector(e,t){return null}renderExternalCollapsedConnector(e,t){return null}},ep=6.5,K=e();function tp({id:e,type:t,position:n,dataType:r,size:i=ep,style:a={},...o}){let s=i/2,c=n===G.Left,l=n===G.Right,u={position:`absolute`,top:`50%`,transform:`translateY(-50%)`,width:i,height:i,zIndex:10,border:`none`,...a};return c&&(u.left=-s),l&&(u.right=-s),(0,K.jsx)(hu,{id:e,type:t,position:n,className:`fn-handle !bg-type-${r}`,style:u,...o})}var np=class extends $f{port=`input`;linkedConnector=null;constructor(e,t,n,r){super(e,t,n,r)}setIsConnected(e){this.isConnected!==e&&(this.isConnected=e,!e&&this.originalTypeDef.isPolymorphic&&this.changeType(this.originalTypeDef))}setLinkedConnector(e){if(!e){this.removeLinkedConnector();return}this.linkedConnector=e,this.setIsConnected(!0)}removeLinkedConnector(){this.linkedConnector=null,this.setIsConnected(!1)}getValue(){if(!this.isConnected)return this.typeDef.formatGLSLValue(this.value);let e=this.linkedConnector?.variable||``;return this.customFormula&&this.customFormula!==`{entrada}`?this.customFormula.replace(/{entrada}/g,e):e}renderCollapsedConnector(e,t){return(0,K.jsx)(tp,{id:this.name,type:`target`,position:G.Left,dataType:this.type,style:{top:`${100*(e+1)/(t+1)}%`}},this.name)}renderExternalCollapsedConnector(e,t){let n=`var(--color-${this.type}, #22d3ee)`;return(0,K.jsx)(hu,{id:this.name,type:`source`,position:G.Right,className:`fn-handle`,style:{position:`absolute`,top:`${100*(e+1)/(t+1)}%`,transform:`translateY(-50%)`,width:24,height:24,zIndex:10,right:-12,background:`transparent`,border:`none`,boxShadow:`none`,borderRadius:0,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,K.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 10 10`,children:(0,K.jsx)(`path`,{d:`M8 1.5 L2 5 L8 8.5 Z`,fill:n,stroke:`#ffffff`,strokeWidth:`1`,strokeLinejoin:`round`})})},`${this.name}-external`)}},rp=class extends $f{port=`output`;connectedConnectors=[];constructor(e,t,n,r){super(e,t,n,r)}addConnector(e){this.connectedConnectors.push(e),this.isConnected=!0}removeConnector(e){this.connectedConnectors=this.connectedConnectors.filter(t=>t!==e),this.connectedConnectors.length===0&&(this.isConnected=!1)}cleanConnector(){this.connectedConnectors=[],this.isConnected=!1}triggerConnectedNodesCompile(){for(let e of this.connectedConnectors)e.triggerNodeCompile()}renderCollapsedConnector(e,t){return(0,K.jsx)(tp,{id:this.name,type:`source`,position:G.Right,dataType:this.type,style:{top:`${100*(e+1)/(t+1)}%`}},this.name)}renderExternalCollapsedConnector(e,t){let n=`var(--color-${this.type}, #22d3ee)`;return(0,K.jsx)(hu,{id:this.name,type:`target`,position:G.Left,className:`fn-handle`,style:{position:`absolute`,top:`${100*(e+1)/(t+1)}%`,transform:`translateY(-50%)`,width:12,height:12,zIndex:10,left:-6,background:`transparent`,border:`none`,boxShadow:`none`,borderRadius:0,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,K.jsx)(`svg`,{width:`12`,height:`12`,viewBox:`0 0 10 10`,children:(0,K.jsx)(`path`,{d:`M2 1.5 L8 5 L2 8.5 Z`,fill:n,stroke:`#ffffff`,strokeWidth:`1`,strokeLinejoin:`round`})})},`${this.name}-external`)}},ip=class{inputConnectors={};outputConnectors={};parentInfo;constructor(e,t){this.parentInfo={graphId:t.graphId||``,nodeType:t.definition.type||``,nodeId:t.nodeId,nodeDefName:t.definition.name},this.outputConnectors=this.setupConnectors(e.outputs||[],rp,t),this.inputConnectors=this.setupConnectors(e.inputs||[],np,t)}renderCollapsedHandles(){let e=Object.values(this.inputConnectors),t=Object.values(this.outputConnectors);return(0,K.jsxs)(K.Fragment,{children:[e.map((t,n)=>(0,K.jsxs)(u.Fragment,{children:[t.shouldRenderHandle&&t.renderCollapsedConnector(n,e.length),t.hasExternal&&t.isExternalConnected&&t.renderExternalCollapsedConnector(n,e.length)]},t.name)),t.map((e,n)=>(0,K.jsxs)(u.Fragment,{children:[e.shouldRenderHandle&&e.renderCollapsedConnector(n,t.length),e.hasExternal&&e.isExternalConnected&&e.renderExternalCollapsedConnector(n,t.length)]},e.name))]})}getFirstNameAndPort(){let e=Object.keys(this.inputConnectors)[0];if(e)return{name:e,port:`input`};let t=Object.keys(this.outputConnectors)[0];if(t)return{name:t,port:`output`}}getInput(e){return this.inputConnectors[e]}getOutput(e){return this.outputConnectors[e]}get(e){return this.inputConnectors[e]??this.outputConnectors[e]}triggerConnectedNodesCompile(e){let t=this.outputConnectors[e];t&&t.triggerConnectedNodesCompile()}createVariableName(e,t){if(e.isConstant){if(!t.definition.shaderName)throw Error(`Constant node ${t.nodeId} has no shaderName`);return t.definition.shaderName}let n=t?.nodeId.split(`_`).at(-1);return`${t?.definition.id.replace(/ /g,`_`)}_${e.name.replace(/ /g,`_`)}_${n}`}setupConnectors(e,t,n){if(!this.parentInfo)throw Error(`No existe informacion sobre el padre de este connector.`);let r={};for(let i of e||[]){let e=new t(i,this.createVariableName(i,n),this.parentInfo,e=>{n.compile(e)});r[i.name]=e}return r}updateList(e,t){let n=[],r=(e,r,i)=>{let a=Object.keys(e),o=r.map(e=>e.name),s=r.filter(e=>!a.includes(e.name)),c=a.filter(e=>!o.includes(e)).map(t=>e[t]),l=r.filter(e=>a.includes(e.name)).map(t=>({existing:e[t.name],newDef:t}));for(let t of c)n.push(t.name),delete e[t.name];for(let{existing:e,newDef:t}of l){let r=e.typeDef,i=ln.resolve(t.type||`genType`);(!i.isPolymorphic||e.typeDef.isPolymorphic&&!e.isConnected)&&(e.typeDef=i),e.originalTypeDef=i,e.port=t.port,e.typeDef!==r&&n.push(e.name)}let u=this.setupConnectors(s,i,t);Object.assign(e,u)};return r(this.inputConnectors,e.inputs||[],np),r(this.outputConnectors,e.outputs||[],rp),n}serialize(){let e=e=>{let t={};for(let[n,r]of Object.entries(e))t[n]={value:r.value,type:r.type,customFormula:r.customFormula,hasExternal:r.hasExternal,isExternalConnected:r.isExternalConnected};return t};return{inputConnectors:e(this.inputConnectors),outputConnectors:e(this.outputConnectors)}}},ap=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),op=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),sp=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),cp=e=>{let t=sp(e);return t.charAt(0).toUpperCase()+t.slice(1)},lp={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},up=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},dp=(0,u.createContext)({}),fp=()=>(0,u.useContext)(dp),pp=(0,u.forwardRef)(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>{let{size:l=24,strokeWidth:d=2,absoluteStrokeWidth:f=!1,color:p=`currentColor`,className:m=``}=fp()??{},h=r??f?Number(n??d)*24/Number(t??l):n??d;return(0,u.createElement)(`svg`,{ref:c,...lp,width:t??l??lp.width,height:t??l??lp.height,stroke:e??p,strokeWidth:h,className:ap(`lucide`,m,i),...!a&&!up(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,u.createElement)(e,t)),...Array.isArray(a)?a:[a]])}),mp=(e,t)=>{let n=(0,u.forwardRef)(({className:n,...r},i)=>(0,u.createElement)(pp,{ref:i,iconNode:t,className:ap(`lucide-${op(cp(e))}`,`lucide-${e}`,n),...r}));return n.displayName=cp(e),n},hp=mp(`camera-off`,[[`path`,{d:`M14.564 14.558a3 3 0 1 1-4.122-4.121`,key:`1rnrzw`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M20 20H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 .819-.175`,key:`1x3arw`}],[`path`,{d:`M9.695 4.024A2 2 0 0 1 10.004 4h3.993a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v7.344`,key:`1i84u0`}]]),gp=mp(`camera`,[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`,key:`18u6gg`}],[`circle`,{cx:`12`,cy:`13`,r:`3`,key:`1vg3eu`}]]),_p=mp(`chevrons-up-down`,[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]),vp=mp(`headphone-off`,[[`path`,{d:`M21 14h-1.343`,key:`1jdnxi`}],[`path`,{d:`M9.128 3.47A9 9 0 0 1 21 12v3.343`,key:`6kipu2`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3`,key:`9x50f4`}],[`path`,{d:`M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364`,key:`1bkxnm`}]]),yp=mp(`headphones`,[[`path`,{d:`M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3`,key:`1xhozi`}]]),bp=mp(`image-off`,[[`line`,{x1:`2`,x2:`22`,y1:`2`,y2:`22`,key:`a6p6uj`}],[`path`,{d:`M10.41 10.41a2 2 0 1 1-2.83-2.83`,key:`1bzlo9`}],[`line`,{x1:`13.5`,x2:`6`,y1:`13.5`,y2:`21`,key:`1q0aeu`}],[`line`,{x1:`18`,x2:`21`,y1:`12`,y2:`15`,key:`5mozeu`}],[`path`,{d:`M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59`,key:`mmje98`}],[`path`,{d:`M21 15V5a2 2 0 0 0-2-2H9`,key:`43el77`}]]),xp=mp(`image`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]),Sp=mp(`mic-off`,[[`path`,{d:`M12 19v3`,key:`npa21l`}],[`path`,{d:`M15 9.34V5a3 3 0 0 0-5.68-1.33`,key:`1gzdoj`}],[`path`,{d:`M16.95 16.95A7 7 0 0 1 5 12v-2`,key:`cqa7eg`}],[`path`,{d:`M18.89 13.23A7 7 0 0 0 19 12v-2`,key:`16hl24`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M9 9v3a3 3 0 0 0 5.12 2.12`,key:`r2i35w`}]]),Cp=mp(`mic`,[[`path`,{d:`M12 19v3`,key:`npa21l`}],[`path`,{d:`M19 10v2a7 7 0 0 1-14 0v-2`,key:`1vc78b`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`13`,rx:`3`,key:`s6n7sd`}]]),wp=mp(`radio`,[[`path`,{d:`M16.247 7.761a6 6 0 0 1 0 8.478`,key:`1fwjs5`}],[`path`,{d:`M19.075 4.933a10 10 0 0 1 0 14.134`,key:`ehdyv1`}],[`path`,{d:`M4.925 19.067a10 10 0 0 1 0-14.134`,key:`1q22gi`}],[`path`,{d:`M7.753 16.239a6 6 0 0 1 0-8.478`,key:`r2q7qm`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}]]),Tp=mp(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),Ep=mp(`settings-2`,[[`path`,{d:`M14 17H5`,key:`gfn3mx`}],[`path`,{d:`M19 7h-9`,key:`6i9tg`}],[`circle`,{cx:`17`,cy:`17`,r:`3`,key:`18b49y`}],[`circle`,{cx:`7`,cy:`7`,r:`3`,key:`dfmy0x`}]]),Dp=mp(`split`,[[`path`,{d:`M16 3h5v5`,key:`1806ms`}],[`path`,{d:`M8 3H3v5`,key:`15dfkv`}],[`path`,{d:`M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3`,key:`1qrqzj`}],[`path`,{d:`m15 9 6-6`,key:`ko1vev`}]]),Op=mp(`unplug`,[[`path`,{d:`m19 5 3-3`,key:`yk6iyv`}],[`path`,{d:`m2 22 3-3`,key:`19mgm9`}],[`path`,{d:`M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z`,key:`goz73y`}],[`path`,{d:`M7.5 13.5 10 11`,key:`7xgeeb`}],[`path`,{d:`M10.5 16.5 13 14`,key:`10btkg`}],[`path`,{d:`m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z`,key:`1snsnr`}]]);function kp(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Ap(...e){return t=>{let n=!1,r=e.map(e=>{let r=kp(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():kp(e[t],null)}}}}function jp(...e){return u.useCallback(Ap(...e),e)}var Mp=Symbol.for(`react.lazy`),Np=u.use;function Pp(e){return typeof e==`object`&&!!e&&`then`in e}function Fp(e){return typeof e==`object`&&!!e&&`$$typeof`in e&&e.$$typeof===Mp&&`_payload`in e&&Pp(e._payload)}function Ip(e){let t=Rp(e),n=u.forwardRef((e,n)=>{let{children:r,...i}=e;Fp(r)&&typeof Np==`function`&&(r=Np(r._payload));let a=u.Children.toArray(r),o=a.find(Bp);if(o){let e=o.props.children,r=a.map(t=>t===o?u.Children.count(e)>1?u.Children.only(null):u.isValidElement(e)?e.props.children:null:t);return(0,K.jsx)(t,{...i,ref:n,children:u.isValidElement(e)?u.cloneElement(e,void 0,r):null})}return(0,K.jsx)(t,{...i,ref:n,children:r})});return n.displayName=`${e}.Slot`,n}var Lp=Ip(`Slot`);function Rp(e){let t=u.forwardRef((e,t)=>{let{children:n,...r}=e;if(Fp(n)&&typeof Np==`function`&&(n=Np(n._payload)),u.isValidElement(n)){let e=Hp(n),i=Vp(r,n.props);return n.type!==u.Fragment&&(i.ref=t?Ap(t,e):e),u.cloneElement(n,i)}return u.Children.count(n)>1?u.Children.only(null):null});return t.displayName=`${e}.SlotClone`,t}var zp=Symbol(`radix.slottable`);function Bp(e){return u.isValidElement(e)&&typeof e.type==`function`&&`__radixId`in e.type&&e.type.__radixId===zp}function Vp(e,t){let n={...t};for(let r in t){let i=e[r],a=t[r];/^on[A-Z]/.test(r)?i&&a?n[r]=(...e)=>{let t=a(...e);return i(...e),t}:i&&(n[r]=i):r===`style`?n[r]={...i,...a}:r===`className`&&(n[r]=[i,a].filter(Boolean).join(` `))}return{...e,...n}}function Hp(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}function Up(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`)if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=Up(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n);return r}function Wp(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=Up(e))&&(r&&(r+=` `),r+=t);return r}var Gp=e=>typeof e==`boolean`?`${e}`:e===0?`0`:e,Kp=Wp,qp=(e,t)=>n=>{if(t?.variants==null)return Kp(e,n?.class,n?.className);let{variants:r,defaultVariants:i}=t,a=Object.keys(r).map(e=>{let t=n?.[e],a=i?.[e];if(t===null)return null;let o=Gp(t)||Gp(a);return r[e][o]}),o=n&&Object.entries(n).reduce((e,t)=>{let[n,r]=t;return r===void 0||(e[n]=r),e},{});return Kp(e,a,t?.compoundVariants?.reduce((e,t)=>{let{class:n,className:r,...a}=t;return Object.entries(a).every(e=>{let[t,n]=e;return Array.isArray(n)?n.includes({...i,...o}[t]):{...i,...o}[t]===n})?[...e,n,r]:e},[]),n?.class,n?.className)},Jp=(e,t)=>{let n=Array(e.length+t.length);for(let t=0;t<e.length;t++)n[t]=e[t];for(let r=0;r<t.length;r++)n[e.length+r]=t[r];return n},Yp=(e,t)=>({classGroupId:e,validator:t}),Xp=(e=new Map,t=null,n)=>({nextPart:e,validators:t,classGroupId:n}),Zp=`-`,Qp=[],$p=`arbitrary..`,em=e=>{let t=rm(e),{conflictingClassGroups:n,conflictingClassGroupModifiers:r}=e;return{getClassGroupId:e=>{if(e.startsWith(`[`)&&e.endsWith(`]`))return nm(e);let n=e.split(Zp);return tm(n,n[0]===``&&n.length>1?1:0,t)},getConflictingClassGroupIds:(e,t)=>{if(t){let t=r[e],i=n[e];return t?i?Jp(i,t):t:i||Qp}return n[e]||Qp}}},tm=(e,t,n)=>{if(e.length-t===0)return n.classGroupId;let r=e[t],i=n.nextPart.get(r);if(i){let n=tm(e,t+1,i);if(n)return n}let a=n.validators;if(a===null)return;let o=t===0?e.join(Zp):e.slice(t).join(Zp),s=a.length;for(let e=0;e<s;e++){let t=a[e];if(t.validator(o))return t.classGroupId}},nm=e=>e.slice(1,-1).indexOf(`:`)===-1?void 0:(()=>{let t=e.slice(1,-1),n=t.indexOf(`:`),r=t.slice(0,n);return r?$p+r:void 0})(),rm=e=>{let{theme:t,classGroups:n}=e;return im(n,t)},im=(e,t)=>{let n=Xp();for(let r in e){let i=e[r];am(i,n,r,t)}return n},am=(e,t,n,r)=>{let i=e.length;for(let a=0;a<i;a++){let i=e[a];om(i,t,n,r)}},om=(e,t,n,r)=>{if(typeof e==`string`){sm(e,t,n);return}if(typeof e==`function`){cm(e,t,n,r);return}lm(e,t,n,r)},sm=(e,t,n)=>{let r=e===``?t:um(t,e);r.classGroupId=n},cm=(e,t,n,r)=>{if(dm(e)){am(e(r),t,n,r);return}t.validators===null&&(t.validators=[]),t.validators.push(Yp(n,e))},lm=(e,t,n,r)=>{let i=Object.entries(e),a=i.length;for(let e=0;e<a;e++){let[a,o]=i[e];am(o,um(t,a),n,r)}},um=(e,t)=>{let n=e,r=t.split(Zp),i=r.length;for(let e=0;e<i;e++){let t=r[e],i=n.nextPart.get(t);i||(i=Xp(),n.nextPart.set(t,i)),n=i}return n},dm=e=>`isThemeGetter`in e&&e.isThemeGetter===!0,fm=e=>{if(e<1)return{get:()=>void 0,set:()=>{}};let t=0,n=Object.create(null),r=Object.create(null),i=(i,a)=>{n[i]=a,t++,t>e&&(t=0,r=n,n=Object.create(null))};return{get(e){let t=n[e];if(t!==void 0)return t;if((t=r[e])!==void 0)return i(e,t),t},set(e,t){e in n?n[e]=t:i(e,t)}}},pm=`!`,mm=`:`,hm=[],gm=(e,t,n,r,i)=>({modifiers:e,hasImportantModifier:t,baseClassName:n,maybePostfixModifierPosition:r,isExternal:i}),_m=e=>{let{prefix:t,experimentalParseClassName:n}=e,r=e=>{let t=[],n=0,r=0,i=0,a,o=e.length;for(let s=0;s<o;s++){let o=e[s];if(n===0&&r===0){if(o===mm){t.push(e.slice(i,s)),i=s+1;continue}if(o===`/`){a=s;continue}}o===`[`?n++:o===`]`?n--:o===`(`?r++:o===`)`&&r--}let s=t.length===0?e:e.slice(i),c=s,l=!1;s.endsWith(pm)?(c=s.slice(0,-1),l=!0):s.startsWith(pm)&&(c=s.slice(1),l=!0);let u=a&&a>i?a-i:void 0;return gm(t,l,c,u)};if(t){let e=t+mm,n=r;r=t=>t.startsWith(e)?n(t.slice(e.length)):gm(hm,!1,t,void 0,!0)}if(n){let e=r;r=t=>n({className:t,parseClassName:e})}return r},vm=e=>{let t=new Map;return e.orderSensitiveModifiers.forEach((e,n)=>{t.set(e,1e6+n)}),e=>{let n=[],r=[];for(let i=0;i<e.length;i++){let a=e[i],o=a[0]===`[`,s=t.has(a);o||s?(r.length>0&&(r.sort(),n.push(...r),r=[]),n.push(a)):r.push(a)}return r.length>0&&(r.sort(),n.push(...r)),n}},ym=e=>({cache:fm(e.cacheSize),parseClassName:_m(e),sortModifiers:vm(e),...em(e)}),bm=/\s+/,xm=(e,t)=>{let{parseClassName:n,getClassGroupId:r,getConflictingClassGroupIds:i,sortModifiers:a}=t,o=[],s=e.trim().split(bm),c=``;for(let e=s.length-1;e>=0;--e){let t=s[e],{isExternal:l,modifiers:u,hasImportantModifier:d,baseClassName:f,maybePostfixModifierPosition:p}=n(t);if(l){c=t+(c.length>0?` `+c:c);continue}let m=!!p,h=r(m?f.substring(0,p):f);if(!h){if(!m){c=t+(c.length>0?` `+c:c);continue}if(h=r(f),!h){c=t+(c.length>0?` `+c:c);continue}m=!1}let g=u.length===0?``:u.length===1?u[0]:a(u).join(`:`),_=d?g+pm:g,v=_+h;if(o.indexOf(v)>-1)continue;o.push(v);let y=i(h,m);for(let e=0;e<y.length;++e){let t=y[e];o.push(_+t)}c=t+(c.length>0?` `+c:c)}return c},Sm=(...e)=>{let t=0,n,r,i=``;for(;t<e.length;)(n=e[t++])&&(r=Cm(n))&&(i&&(i+=` `),i+=r);return i},Cm=e=>{if(typeof e==`string`)return e;let t,n=``;for(let r=0;r<e.length;r++)e[r]&&(t=Cm(e[r]))&&(n&&(n+=` `),n+=t);return n},wm=(e,...t)=>{let n,r,i,a,o=o=>(n=ym(t.reduce((e,t)=>t(e),e())),r=n.cache.get,i=n.cache.set,a=s,s(o)),s=e=>{let t=r(e);if(t)return t;let a=xm(e,n);return i(e,a),a};return a=o,(...e)=>a(Sm(...e))},Tm=[],Em=e=>{let t=t=>t[e]||Tm;return t.isThemeGetter=!0,t},Dm=/^\[(?:(\w[\w-]*):)?(.+)\]$/i,Om=/^\((?:(\w[\w-]*):)?(.+)\)$/i,km=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,Am=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,jm=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,Mm=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,Nm=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,Pm=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,Fm=e=>km.test(e),Im=e=>!!e&&!Number.isNaN(Number(e)),Lm=e=>!!e&&Number.isInteger(Number(e)),Rm=e=>e.endsWith(`%`)&&Im(e.slice(0,-1)),zm=e=>Am.test(e),Bm=()=>!0,Vm=e=>jm.test(e)&&!Mm.test(e),Hm=()=>!1,Um=e=>Nm.test(e),Wm=e=>Pm.test(e),Gm=e=>!q(e)&&!J(e),Km=e=>sh(e,dh,Hm),q=e=>Dm.test(e),qm=e=>sh(e,fh,Vm),Jm=e=>sh(e,ph,Im),Ym=e=>sh(e,hh,Bm),Xm=e=>sh(e,mh,Hm),Zm=e=>sh(e,lh,Hm),Qm=e=>sh(e,uh,Wm),$m=e=>sh(e,gh,Um),J=e=>Om.test(e),eh=e=>ch(e,fh),th=e=>ch(e,mh),nh=e=>ch(e,lh),rh=e=>ch(e,dh),ih=e=>ch(e,uh),ah=e=>ch(e,gh,!0),oh=e=>ch(e,hh,!0),sh=(e,t,n)=>{let r=Dm.exec(e);return r?r[1]?t(r[1]):n(r[2]):!1},ch=(e,t,n=!1)=>{let r=Om.exec(e);return r?r[1]?t(r[1]):n:!1},lh=e=>e===`position`||e===`percentage`,uh=e=>e===`image`||e===`url`,dh=e=>e===`length`||e===`size`||e===`bg-size`,fh=e=>e===`length`,ph=e=>e===`number`,mh=e=>e===`family-name`,hh=e=>e===`number`||e===`weight`,gh=e=>e===`shadow`,_h=wm(()=>{let e=Em(`color`),t=Em(`font`),n=Em(`text`),r=Em(`font-weight`),i=Em(`tracking`),a=Em(`leading`),o=Em(`breakpoint`),s=Em(`container`),c=Em(`spacing`),l=Em(`radius`),u=Em(`shadow`),d=Em(`inset-shadow`),f=Em(`text-shadow`),p=Em(`drop-shadow`),m=Em(`blur`),h=Em(`perspective`),g=Em(`aspect`),_=Em(`ease`),v=Em(`animate`),y=()=>[`auto`,`avoid`,`all`,`avoid-page`,`page`,`left`,`right`,`column`],b=()=>[`center`,`top`,`bottom`,`left`,`right`,`top-left`,`left-top`,`top-right`,`right-top`,`bottom-right`,`right-bottom`,`bottom-left`,`left-bottom`],x=()=>[...b(),J,q],S=()=>[`auto`,`hidden`,`clip`,`visible`,`scroll`],C=()=>[`auto`,`contain`,`none`],w=()=>[J,q,c],T=()=>[Fm,`full`,`auto`,...w()],E=()=>[Lm,`none`,`subgrid`,J,q],D=()=>[`auto`,{span:[`full`,Lm,J,q]},Lm,J,q],O=()=>[Lm,`auto`,J,q],k=()=>[`auto`,`min`,`max`,`fr`,J,q],A=()=>[`start`,`end`,`center`,`between`,`around`,`evenly`,`stretch`,`baseline`,`center-safe`,`end-safe`],j=()=>[`start`,`end`,`center`,`stretch`,`center-safe`,`end-safe`],M=()=>[`auto`,...w()],N=()=>[Fm,`auto`,`full`,`dvw`,`dvh`,`lvw`,`lvh`,`svw`,`svh`,`min`,`max`,`fit`,...w()],ee=()=>[Fm,`screen`,`full`,`dvw`,`lvw`,`svw`,`min`,`max`,`fit`,...w()],P=()=>[Fm,`screen`,`full`,`lh`,`dvh`,`lvh`,`svh`,`min`,`max`,`fit`,...w()],F=()=>[e,J,q],te=()=>[...b(),nh,Zm,{position:[J,q]}],I=()=>[`no-repeat`,{repeat:[``,`x`,`y`,`space`,`round`]}],ne=()=>[`auto`,`cover`,`contain`,rh,Km,{size:[J,q]}],re=()=>[Rm,eh,qm],L=()=>[``,`none`,`full`,l,J,q],R=()=>[``,Im,eh,qm],ie=()=>[`solid`,`dashed`,`dotted`,`double`],ae=()=>[`normal`,`multiply`,`screen`,`overlay`,`darken`,`lighten`,`color-dodge`,`color-burn`,`hard-light`,`soft-light`,`difference`,`exclusion`,`hue`,`saturation`,`color`,`luminosity`],z=()=>[Im,Rm,nh,Zm],oe=()=>[``,`none`,m,J,q],se=()=>[`none`,Im,J,q],ce=()=>[`none`,Im,J,q],le=()=>[Im,J,q],ue=()=>[Fm,`full`,...w()];return{cacheSize:500,theme:{animate:[`spin`,`ping`,`pulse`,`bounce`],aspect:[`video`],blur:[zm],breakpoint:[zm],color:[Bm],container:[zm],"drop-shadow":[zm],ease:[`in`,`out`,`in-out`],font:[Gm],"font-weight":[`thin`,`extralight`,`light`,`normal`,`medium`,`semibold`,`bold`,`extrabold`,`black`],"inset-shadow":[zm],leading:[`none`,`tight`,`snug`,`normal`,`relaxed`,`loose`],perspective:[`dramatic`,`near`,`normal`,`midrange`,`distant`,`none`],radius:[zm],shadow:[zm],spacing:[`px`,Im],text:[zm],"text-shadow":[zm],tracking:[`tighter`,`tight`,`normal`,`wide`,`wider`,`widest`]},classGroups:{aspect:[{aspect:[`auto`,`square`,Fm,q,J,g]}],container:[`container`],columns:[{columns:[Im,q,J,s]}],"break-after":[{"break-after":y()}],"break-before":[{"break-before":y()}],"break-inside":[{"break-inside":[`auto`,`avoid`,`avoid-page`,`avoid-column`]}],"box-decoration":[{"box-decoration":[`slice`,`clone`]}],box:[{box:[`border`,`content`]}],display:[`block`,`inline-block`,`inline`,`flex`,`inline-flex`,`table`,`inline-table`,`table-caption`,`table-cell`,`table-column`,`table-column-group`,`table-footer-group`,`table-header-group`,`table-row-group`,`table-row`,`flow-root`,`grid`,`inline-grid`,`contents`,`list-item`,`hidden`],sr:[`sr-only`,`not-sr-only`],float:[{float:[`right`,`left`,`none`,`start`,`end`]}],clear:[{clear:[`left`,`right`,`both`,`none`,`start`,`end`]}],isolation:[`isolate`,`isolation-auto`],"object-fit":[{object:[`contain`,`cover`,`fill`,`none`,`scale-down`]}],"object-position":[{object:x()}],overflow:[{overflow:S()}],"overflow-x":[{"overflow-x":S()}],"overflow-y":[{"overflow-y":S()}],overscroll:[{overscroll:C()}],"overscroll-x":[{"overscroll-x":C()}],"overscroll-y":[{"overscroll-y":C()}],position:[`static`,`fixed`,`absolute`,`relative`,`sticky`],inset:[{inset:T()}],"inset-x":[{"inset-x":T()}],"inset-y":[{"inset-y":T()}],start:[{"inset-s":T(),start:T()}],end:[{"inset-e":T(),end:T()}],"inset-bs":[{"inset-bs":T()}],"inset-be":[{"inset-be":T()}],top:[{top:T()}],right:[{right:T()}],bottom:[{bottom:T()}],left:[{left:T()}],visibility:[`visible`,`invisible`,`collapse`],z:[{z:[Lm,`auto`,J,q]}],basis:[{basis:[Fm,`full`,`auto`,s,...w()]}],"flex-direction":[{flex:[`row`,`row-reverse`,`col`,`col-reverse`]}],"flex-wrap":[{flex:[`nowrap`,`wrap`,`wrap-reverse`]}],flex:[{flex:[Im,Fm,`auto`,`initial`,`none`,q]}],grow:[{grow:[``,Im,J,q]}],shrink:[{shrink:[``,Im,J,q]}],order:[{order:[Lm,`first`,`last`,`none`,J,q]}],"grid-cols":[{"grid-cols":E()}],"col-start-end":[{col:D()}],"col-start":[{"col-start":O()}],"col-end":[{"col-end":O()}],"grid-rows":[{"grid-rows":E()}],"row-start-end":[{row:D()}],"row-start":[{"row-start":O()}],"row-end":[{"row-end":O()}],"grid-flow":[{"grid-flow":[`row`,`col`,`dense`,`row-dense`,`col-dense`]}],"auto-cols":[{"auto-cols":k()}],"auto-rows":[{"auto-rows":k()}],gap:[{gap:w()}],"gap-x":[{"gap-x":w()}],"gap-y":[{"gap-y":w()}],"justify-content":[{justify:[...A(),`normal`]}],"justify-items":[{"justify-items":[...j(),`normal`]}],"justify-self":[{"justify-self":[`auto`,...j()]}],"align-content":[{content:[`normal`,...A()]}],"align-items":[{items:[...j(),{baseline:[``,`last`]}]}],"align-self":[{self:[`auto`,...j(),{baseline:[``,`last`]}]}],"place-content":[{"place-content":A()}],"place-items":[{"place-items":[...j(),`baseline`]}],"place-self":[{"place-self":[`auto`,...j()]}],p:[{p:w()}],px:[{px:w()}],py:[{py:w()}],ps:[{ps:w()}],pe:[{pe:w()}],pbs:[{pbs:w()}],pbe:[{pbe:w()}],pt:[{pt:w()}],pr:[{pr:w()}],pb:[{pb:w()}],pl:[{pl:w()}],m:[{m:M()}],mx:[{mx:M()}],my:[{my:M()}],ms:[{ms:M()}],me:[{me:M()}],mbs:[{mbs:M()}],mbe:[{mbe:M()}],mt:[{mt:M()}],mr:[{mr:M()}],mb:[{mb:M()}],ml:[{ml:M()}],"space-x":[{"space-x":w()}],"space-x-reverse":[`space-x-reverse`],"space-y":[{"space-y":w()}],"space-y-reverse":[`space-y-reverse`],size:[{size:N()}],"inline-size":[{inline:[`auto`,...ee()]}],"min-inline-size":[{"min-inline":[`auto`,...ee()]}],"max-inline-size":[{"max-inline":[`none`,...ee()]}],"block-size":[{block:[`auto`,...P()]}],"min-block-size":[{"min-block":[`auto`,...P()]}],"max-block-size":[{"max-block":[`none`,...P()]}],w:[{w:[s,`screen`,...N()]}],"min-w":[{"min-w":[s,`screen`,`none`,...N()]}],"max-w":[{"max-w":[s,`screen`,`none`,`prose`,{screen:[o]},...N()]}],h:[{h:[`screen`,`lh`,...N()]}],"min-h":[{"min-h":[`screen`,`lh`,`none`,...N()]}],"max-h":[{"max-h":[`screen`,`lh`,...N()]}],"font-size":[{text:[`base`,n,eh,qm]}],"font-smoothing":[`antialiased`,`subpixel-antialiased`],"font-style":[`italic`,`not-italic`],"font-weight":[{font:[r,oh,Ym]}],"font-stretch":[{"font-stretch":[`ultra-condensed`,`extra-condensed`,`condensed`,`semi-condensed`,`normal`,`semi-expanded`,`expanded`,`extra-expanded`,`ultra-expanded`,Rm,q]}],"font-family":[{font:[th,Xm,t]}],"font-features":[{"font-features":[q]}],"fvn-normal":[`normal-nums`],"fvn-ordinal":[`ordinal`],"fvn-slashed-zero":[`slashed-zero`],"fvn-figure":[`lining-nums`,`oldstyle-nums`],"fvn-spacing":[`proportional-nums`,`tabular-nums`],"fvn-fraction":[`diagonal-fractions`,`stacked-fractions`],tracking:[{tracking:[i,J,q]}],"line-clamp":[{"line-clamp":[Im,`none`,J,Jm]}],leading:[{leading:[a,...w()]}],"list-image":[{"list-image":[`none`,J,q]}],"list-style-position":[{list:[`inside`,`outside`]}],"list-style-type":[{list:[`disc`,`decimal`,`none`,J,q]}],"text-alignment":[{text:[`left`,`center`,`right`,`justify`,`start`,`end`]}],"placeholder-color":[{placeholder:F()}],"text-color":[{text:F()}],"text-decoration":[`underline`,`overline`,`line-through`,`no-underline`],"text-decoration-style":[{decoration:[...ie(),`wavy`]}],"text-decoration-thickness":[{decoration:[Im,`from-font`,`auto`,J,qm]}],"text-decoration-color":[{decoration:F()}],"underline-offset":[{"underline-offset":[Im,`auto`,J,q]}],"text-transform":[`uppercase`,`lowercase`,`capitalize`,`normal-case`],"text-overflow":[`truncate`,`text-ellipsis`,`text-clip`],"text-wrap":[{text:[`wrap`,`nowrap`,`balance`,`pretty`]}],indent:[{indent:w()}],"vertical-align":[{align:[`baseline`,`top`,`middle`,`bottom`,`text-top`,`text-bottom`,`sub`,`super`,J,q]}],whitespace:[{whitespace:[`normal`,`nowrap`,`pre`,`pre-line`,`pre-wrap`,`break-spaces`]}],break:[{break:[`normal`,`words`,`all`,`keep`]}],wrap:[{wrap:[`break-word`,`anywhere`,`normal`]}],hyphens:[{hyphens:[`none`,`manual`,`auto`]}],content:[{content:[`none`,J,q]}],"bg-attachment":[{bg:[`fixed`,`local`,`scroll`]}],"bg-clip":[{"bg-clip":[`border`,`padding`,`content`,`text`]}],"bg-origin":[{"bg-origin":[`border`,`padding`,`content`]}],"bg-position":[{bg:te()}],"bg-repeat":[{bg:I()}],"bg-size":[{bg:ne()}],"bg-image":[{bg:[`none`,{linear:[{to:[`t`,`tr`,`r`,`br`,`b`,`bl`,`l`,`tl`]},Lm,J,q],radial:[``,J,q],conic:[Lm,J,q]},ih,Qm]}],"bg-color":[{bg:F()}],"gradient-from-pos":[{from:re()}],"gradient-via-pos":[{via:re()}],"gradient-to-pos":[{to:re()}],"gradient-from":[{from:F()}],"gradient-via":[{via:F()}],"gradient-to":[{to:F()}],rounded:[{rounded:L()}],"rounded-s":[{"rounded-s":L()}],"rounded-e":[{"rounded-e":L()}],"rounded-t":[{"rounded-t":L()}],"rounded-r":[{"rounded-r":L()}],"rounded-b":[{"rounded-b":L()}],"rounded-l":[{"rounded-l":L()}],"rounded-ss":[{"rounded-ss":L()}],"rounded-se":[{"rounded-se":L()}],"rounded-ee":[{"rounded-ee":L()}],"rounded-es":[{"rounded-es":L()}],"rounded-tl":[{"rounded-tl":L()}],"rounded-tr":[{"rounded-tr":L()}],"rounded-br":[{"rounded-br":L()}],"rounded-bl":[{"rounded-bl":L()}],"border-w":[{border:R()}],"border-w-x":[{"border-x":R()}],"border-w-y":[{"border-y":R()}],"border-w-s":[{"border-s":R()}],"border-w-e":[{"border-e":R()}],"border-w-bs":[{"border-bs":R()}],"border-w-be":[{"border-be":R()}],"border-w-t":[{"border-t":R()}],"border-w-r":[{"border-r":R()}],"border-w-b":[{"border-b":R()}],"border-w-l":[{"border-l":R()}],"divide-x":[{"divide-x":R()}],"divide-x-reverse":[`divide-x-reverse`],"divide-y":[{"divide-y":R()}],"divide-y-reverse":[`divide-y-reverse`],"border-style":[{border:[...ie(),`hidden`,`none`]}],"divide-style":[{divide:[...ie(),`hidden`,`none`]}],"border-color":[{border:F()}],"border-color-x":[{"border-x":F()}],"border-color-y":[{"border-y":F()}],"border-color-s":[{"border-s":F()}],"border-color-e":[{"border-e":F()}],"border-color-bs":[{"border-bs":F()}],"border-color-be":[{"border-be":F()}],"border-color-t":[{"border-t":F()}],"border-color-r":[{"border-r":F()}],"border-color-b":[{"border-b":F()}],"border-color-l":[{"border-l":F()}],"divide-color":[{divide:F()}],"outline-style":[{outline:[...ie(),`none`,`hidden`]}],"outline-offset":[{"outline-offset":[Im,J,q]}],"outline-w":[{outline:[``,Im,eh,qm]}],"outline-color":[{outline:F()}],shadow:[{shadow:[``,`none`,u,ah,$m]}],"shadow-color":[{shadow:F()}],"inset-shadow":[{"inset-shadow":[`none`,d,ah,$m]}],"inset-shadow-color":[{"inset-shadow":F()}],"ring-w":[{ring:R()}],"ring-w-inset":[`ring-inset`],"ring-color":[{ring:F()}],"ring-offset-w":[{"ring-offset":[Im,qm]}],"ring-offset-color":[{"ring-offset":F()}],"inset-ring-w":[{"inset-ring":R()}],"inset-ring-color":[{"inset-ring":F()}],"text-shadow":[{"text-shadow":[`none`,f,ah,$m]}],"text-shadow-color":[{"text-shadow":F()}],opacity:[{opacity:[Im,J,q]}],"mix-blend":[{"mix-blend":[...ae(),`plus-darker`,`plus-lighter`]}],"bg-blend":[{"bg-blend":ae()}],"mask-clip":[{"mask-clip":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]},`mask-no-clip`],"mask-composite":[{mask:[`add`,`subtract`,`intersect`,`exclude`]}],"mask-image-linear-pos":[{"mask-linear":[Im]}],"mask-image-linear-from-pos":[{"mask-linear-from":z()}],"mask-image-linear-to-pos":[{"mask-linear-to":z()}],"mask-image-linear-from-color":[{"mask-linear-from":F()}],"mask-image-linear-to-color":[{"mask-linear-to":F()}],"mask-image-t-from-pos":[{"mask-t-from":z()}],"mask-image-t-to-pos":[{"mask-t-to":z()}],"mask-image-t-from-color":[{"mask-t-from":F()}],"mask-image-t-to-color":[{"mask-t-to":F()}],"mask-image-r-from-pos":[{"mask-r-from":z()}],"mask-image-r-to-pos":[{"mask-r-to":z()}],"mask-image-r-from-color":[{"mask-r-from":F()}],"mask-image-r-to-color":[{"mask-r-to":F()}],"mask-image-b-from-pos":[{"mask-b-from":z()}],"mask-image-b-to-pos":[{"mask-b-to":z()}],"mask-image-b-from-color":[{"mask-b-from":F()}],"mask-image-b-to-color":[{"mask-b-to":F()}],"mask-image-l-from-pos":[{"mask-l-from":z()}],"mask-image-l-to-pos":[{"mask-l-to":z()}],"mask-image-l-from-color":[{"mask-l-from":F()}],"mask-image-l-to-color":[{"mask-l-to":F()}],"mask-image-x-from-pos":[{"mask-x-from":z()}],"mask-image-x-to-pos":[{"mask-x-to":z()}],"mask-image-x-from-color":[{"mask-x-from":F()}],"mask-image-x-to-color":[{"mask-x-to":F()}],"mask-image-y-from-pos":[{"mask-y-from":z()}],"mask-image-y-to-pos":[{"mask-y-to":z()}],"mask-image-y-from-color":[{"mask-y-from":F()}],"mask-image-y-to-color":[{"mask-y-to":F()}],"mask-image-radial":[{"mask-radial":[J,q]}],"mask-image-radial-from-pos":[{"mask-radial-from":z()}],"mask-image-radial-to-pos":[{"mask-radial-to":z()}],"mask-image-radial-from-color":[{"mask-radial-from":F()}],"mask-image-radial-to-color":[{"mask-radial-to":F()}],"mask-image-radial-shape":[{"mask-radial":[`circle`,`ellipse`]}],"mask-image-radial-size":[{"mask-radial":[{closest:[`side`,`corner`],farthest:[`side`,`corner`]}]}],"mask-image-radial-pos":[{"mask-radial-at":b()}],"mask-image-conic-pos":[{"mask-conic":[Im]}],"mask-image-conic-from-pos":[{"mask-conic-from":z()}],"mask-image-conic-to-pos":[{"mask-conic-to":z()}],"mask-image-conic-from-color":[{"mask-conic-from":F()}],"mask-image-conic-to-color":[{"mask-conic-to":F()}],"mask-mode":[{mask:[`alpha`,`luminance`,`match`]}],"mask-origin":[{"mask-origin":[`border`,`padding`,`content`,`fill`,`stroke`,`view`]}],"mask-position":[{mask:te()}],"mask-repeat":[{mask:I()}],"mask-size":[{mask:ne()}],"mask-type":[{"mask-type":[`alpha`,`luminance`]}],"mask-image":[{mask:[`none`,J,q]}],filter:[{filter:[``,`none`,J,q]}],blur:[{blur:oe()}],brightness:[{brightness:[Im,J,q]}],contrast:[{contrast:[Im,J,q]}],"drop-shadow":[{"drop-shadow":[``,`none`,p,ah,$m]}],"drop-shadow-color":[{"drop-shadow":F()}],grayscale:[{grayscale:[``,Im,J,q]}],"hue-rotate":[{"hue-rotate":[Im,J,q]}],invert:[{invert:[``,Im,J,q]}],saturate:[{saturate:[Im,J,q]}],sepia:[{sepia:[``,Im,J,q]}],"backdrop-filter":[{"backdrop-filter":[``,`none`,J,q]}],"backdrop-blur":[{"backdrop-blur":oe()}],"backdrop-brightness":[{"backdrop-brightness":[Im,J,q]}],"backdrop-contrast":[{"backdrop-contrast":[Im,J,q]}],"backdrop-grayscale":[{"backdrop-grayscale":[``,Im,J,q]}],"backdrop-hue-rotate":[{"backdrop-hue-rotate":[Im,J,q]}],"backdrop-invert":[{"backdrop-invert":[``,Im,J,q]}],"backdrop-opacity":[{"backdrop-opacity":[Im,J,q]}],"backdrop-saturate":[{"backdrop-saturate":[Im,J,q]}],"backdrop-sepia":[{"backdrop-sepia":[``,Im,J,q]}],"border-collapse":[{border:[`collapse`,`separate`]}],"border-spacing":[{"border-spacing":w()}],"border-spacing-x":[{"border-spacing-x":w()}],"border-spacing-y":[{"border-spacing-y":w()}],"table-layout":[{table:[`auto`,`fixed`]}],caption:[{caption:[`top`,`bottom`]}],transition:[{transition:[``,`all`,`colors`,`opacity`,`shadow`,`transform`,`none`,J,q]}],"transition-behavior":[{transition:[`normal`,`discrete`]}],duration:[{duration:[Im,`initial`,J,q]}],ease:[{ease:[`linear`,`initial`,_,J,q]}],delay:[{delay:[Im,J,q]}],animate:[{animate:[`none`,v,J,q]}],backface:[{backface:[`hidden`,`visible`]}],perspective:[{perspective:[h,J,q]}],"perspective-origin":[{"perspective-origin":x()}],rotate:[{rotate:se()}],"rotate-x":[{"rotate-x":se()}],"rotate-y":[{"rotate-y":se()}],"rotate-z":[{"rotate-z":se()}],scale:[{scale:ce()}],"scale-x":[{"scale-x":ce()}],"scale-y":[{"scale-y":ce()}],"scale-z":[{"scale-z":ce()}],"scale-3d":[`scale-3d`],skew:[{skew:le()}],"skew-x":[{"skew-x":le()}],"skew-y":[{"skew-y":le()}],transform:[{transform:[J,q,``,`none`,`gpu`,`cpu`]}],"transform-origin":[{origin:x()}],"transform-style":[{transform:[`3d`,`flat`]}],translate:[{translate:ue()}],"translate-x":[{"translate-x":ue()}],"translate-y":[{"translate-y":ue()}],"translate-z":[{"translate-z":ue()}],"translate-none":[`translate-none`],accent:[{accent:F()}],appearance:[{appearance:[`none`,`auto`]}],"caret-color":[{caret:F()}],"color-scheme":[{scheme:[`normal`,`dark`,`light`,`light-dark`,`only-dark`,`only-light`]}],cursor:[{cursor:[`auto`,`default`,`pointer`,`wait`,`text`,`move`,`help`,`not-allowed`,`none`,`context-menu`,`progress`,`cell`,`crosshair`,`vertical-text`,`alias`,`copy`,`no-drop`,`grab`,`grabbing`,`all-scroll`,`col-resize`,`row-resize`,`n-resize`,`e-resize`,`s-resize`,`w-resize`,`ne-resize`,`nw-resize`,`se-resize`,`sw-resize`,`ew-resize`,`ns-resize`,`nesw-resize`,`nwse-resize`,`zoom-in`,`zoom-out`,J,q]}],"field-sizing":[{"field-sizing":[`fixed`,`content`]}],"pointer-events":[{"pointer-events":[`auto`,`none`]}],resize:[{resize:[`none`,``,`y`,`x`]}],"scroll-behavior":[{scroll:[`auto`,`smooth`]}],"scroll-m":[{"scroll-m":w()}],"scroll-mx":[{"scroll-mx":w()}],"scroll-my":[{"scroll-my":w()}],"scroll-ms":[{"scroll-ms":w()}],"scroll-me":[{"scroll-me":w()}],"scroll-mbs":[{"scroll-mbs":w()}],"scroll-mbe":[{"scroll-mbe":w()}],"scroll-mt":[{"scroll-mt":w()}],"scroll-mr":[{"scroll-mr":w()}],"scroll-mb":[{"scroll-mb":w()}],"scroll-ml":[{"scroll-ml":w()}],"scroll-p":[{"scroll-p":w()}],"scroll-px":[{"scroll-px":w()}],"scroll-py":[{"scroll-py":w()}],"scroll-ps":[{"scroll-ps":w()}],"scroll-pe":[{"scroll-pe":w()}],"scroll-pbs":[{"scroll-pbs":w()}],"scroll-pbe":[{"scroll-pbe":w()}],"scroll-pt":[{"scroll-pt":w()}],"scroll-pr":[{"scroll-pr":w()}],"scroll-pb":[{"scroll-pb":w()}],"scroll-pl":[{"scroll-pl":w()}],"snap-align":[{snap:[`start`,`end`,`center`,`align-none`]}],"snap-stop":[{snap:[`normal`,`always`]}],"snap-type":[{snap:[`none`,`x`,`y`,`both`]}],"snap-strictness":[{snap:[`mandatory`,`proximity`]}],touch:[{touch:[`auto`,`none`,`manipulation`]}],"touch-x":[{"touch-pan":[`x`,`left`,`right`]}],"touch-y":[{"touch-pan":[`y`,`up`,`down`]}],"touch-pz":[`touch-pinch-zoom`],select:[{select:[`none`,`text`,`all`,`auto`]}],"will-change":[{"will-change":[`auto`,`scroll`,`contents`,`transform`,J,q]}],fill:[{fill:[`none`,...F()]}],"stroke-w":[{stroke:[Im,eh,qm,Jm]}],stroke:[{stroke:[`none`,...F()]}],"forced-color-adjust":[{"forced-color-adjust":[`auto`,`none`]}]},conflictingClassGroups:{overflow:[`overflow-x`,`overflow-y`],overscroll:[`overscroll-x`,`overscroll-y`],inset:[`inset-x`,`inset-y`,`inset-bs`,`inset-be`,`start`,`end`,`top`,`right`,`bottom`,`left`],"inset-x":[`right`,`left`],"inset-y":[`top`,`bottom`],flex:[`basis`,`grow`,`shrink`],gap:[`gap-x`,`gap-y`],p:[`px`,`py`,`ps`,`pe`,`pbs`,`pbe`,`pt`,`pr`,`pb`,`pl`],px:[`pr`,`pl`],py:[`pt`,`pb`],m:[`mx`,`my`,`ms`,`me`,`mbs`,`mbe`,`mt`,`mr`,`mb`,`ml`],mx:[`mr`,`ml`],my:[`mt`,`mb`],size:[`w`,`h`],"font-size":[`leading`],"fvn-normal":[`fvn-ordinal`,`fvn-slashed-zero`,`fvn-figure`,`fvn-spacing`,`fvn-fraction`],"fvn-ordinal":[`fvn-normal`],"fvn-slashed-zero":[`fvn-normal`],"fvn-figure":[`fvn-normal`],"fvn-spacing":[`fvn-normal`],"fvn-fraction":[`fvn-normal`],"line-clamp":[`display`,`overflow`],rounded:[`rounded-s`,`rounded-e`,`rounded-t`,`rounded-r`,`rounded-b`,`rounded-l`,`rounded-ss`,`rounded-se`,`rounded-ee`,`rounded-es`,`rounded-tl`,`rounded-tr`,`rounded-br`,`rounded-bl`],"rounded-s":[`rounded-ss`,`rounded-es`],"rounded-e":[`rounded-se`,`rounded-ee`],"rounded-t":[`rounded-tl`,`rounded-tr`],"rounded-r":[`rounded-tr`,`rounded-br`],"rounded-b":[`rounded-br`,`rounded-bl`],"rounded-l":[`rounded-tl`,`rounded-bl`],"border-spacing":[`border-spacing-x`,`border-spacing-y`],"border-w":[`border-w-x`,`border-w-y`,`border-w-s`,`border-w-e`,`border-w-bs`,`border-w-be`,`border-w-t`,`border-w-r`,`border-w-b`,`border-w-l`],"border-w-x":[`border-w-r`,`border-w-l`],"border-w-y":[`border-w-t`,`border-w-b`],"border-color":[`border-color-x`,`border-color-y`,`border-color-s`,`border-color-e`,`border-color-bs`,`border-color-be`,`border-color-t`,`border-color-r`,`border-color-b`,`border-color-l`],"border-color-x":[`border-color-r`,`border-color-l`],"border-color-y":[`border-color-t`,`border-color-b`],translate:[`translate-x`,`translate-y`,`translate-none`],"translate-none":[`translate`,`translate-x`,`translate-y`,`translate-z`],"scroll-m":[`scroll-mx`,`scroll-my`,`scroll-ms`,`scroll-me`,`scroll-mbs`,`scroll-mbe`,`scroll-mt`,`scroll-mr`,`scroll-mb`,`scroll-ml`],"scroll-mx":[`scroll-mr`,`scroll-ml`],"scroll-my":[`scroll-mt`,`scroll-mb`],"scroll-p":[`scroll-px`,`scroll-py`,`scroll-ps`,`scroll-pe`,`scroll-pbs`,`scroll-pbe`,`scroll-pt`,`scroll-pr`,`scroll-pb`,`scroll-pl`],"scroll-px":[`scroll-pr`,`scroll-pl`],"scroll-py":[`scroll-pt`,`scroll-pb`],touch:[`touch-x`,`touch-y`,`touch-pz`],"touch-x":[`touch`],"touch-y":[`touch`],"touch-pz":[`touch`]},conflictingClassGroupModifiers:{"font-size":[`leading`]},orderSensitiveModifiers:[`*`,`**`,`after`,`backdrop`,`before`,`details-content`,`file`,`first-letter`,`first-line`,`marker`,`placeholder`,`selection`]}});function vh(...e){return _h(Wp(e))}var yh=qp(`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0`,{variants:{variant:{default:`bg-primary text-primary-foreground shadow hover:bg-primary/90`,destructive:`bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90`,outline:`border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground`,secondary:`bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80`,ghost:`hover:bg-accent hover:text-accent-foreground`,link:`text-primary underline-offset-4 hover:underline`},size:{default:`h-9 px-4 py-2`,sm:`h-8 rounded-md px-3 text-xs`,lg:`h-10 rounded-md px-8`,icon:`h-9 w-9`}},defaultVariants:{variant:`default`,size:`default`}}),bh=u.forwardRef(({className:e,variant:t,size:n,asChild:r=!1,...i},a)=>(0,K.jsx)(r?Lp:`button`,{className:vh(yh({variant:t,size:n,className:e})),ref:a,...i}));bh.displayName=`Button`,typeof window<`u`&&window.document&&window.document.createElement;function xh(e,t,{checkForDefaultPrevented:n=!0}={}){return function(r){if(e?.(r),n===!1||!r.defaultPrevented)return t?.(r)}}function Sh(e,t){let n=u.createContext(t),r=e=>{let{children:t,...r}=e,i=u.useMemo(()=>r,Object.values(r));return(0,K.jsx)(n.Provider,{value:i,children:t})};r.displayName=e+`Provider`;function i(r){let i=u.useContext(n);if(i)return i;if(t!==void 0)return t;throw Error(`\`${r}\` must be used within \`${e}\``)}return[r,i]}function Ch(e,t=[]){let n=[];function r(t,r){let i=u.createContext(r),a=n.length;n=[...n,r];let o=t=>{let{scope:n,children:r,...o}=t,s=n?.[e]?.[a]||i,c=u.useMemo(()=>o,Object.values(o));return(0,K.jsx)(s.Provider,{value:c,children:r})};o.displayName=t+`Provider`;function s(n,o){let s=o?.[e]?.[a]||i,c=u.useContext(s);if(c)return c;if(r!==void 0)return r;throw Error(`\`${n}\` must be used within \`${t}\``)}return[o,s]}let i=()=>{let t=n.map(e=>u.createContext(e));return function(n){let r=n?.[e]||t;return u.useMemo(()=>({[`__scope${e}`]:{...n,[e]:r}}),[n,r])}};return i.scopeName=e,[r,wh(i,...t)]}function wh(...e){let t=e[0];if(e.length===1)return t;let n=()=>{let n=e.map(e=>({useScope:e(),scopeName:e.scopeName}));return function(e){let r=n.reduce((t,{useScope:n,scopeName:r})=>{let i=n(e)[`__scope${r}`];return{...t,...i}},{});return u.useMemo(()=>({[`__scope${t.scopeName}`]:r}),[r])}};return n.scopeName=t.scopeName,n}var Th=globalThis?.document?u.useLayoutEffect:()=>{},Eh=u.useInsertionEffect||Th;function Dh({prop:e,defaultProp:t,onChange:n=()=>{},caller:r}){let[i,a,o]=Oh({defaultProp:t,onChange:n}),s=e!==void 0,c=s?e:i;{let t=u.useRef(e!==void 0);u.useEffect(()=>{let e=t.current;e!==s&&console.warn(`${r} is changing from ${e?`controlled`:`uncontrolled`} to ${s?`controlled`:`uncontrolled`}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),t.current=s},[s,r])}return[c,u.useCallback(t=>{if(s){let n=kh(t)?t(e):t;n!==e&&o.current?.(n)}else a(t)},[s,e,a,o])]}function Oh({defaultProp:e,onChange:t}){let[n,r]=u.useState(e),i=u.useRef(n),a=u.useRef(t);return Eh(()=>{a.current=t},[t]),u.useEffect(()=>{i.current!==n&&(a.current?.(n),i.current=n)},[n,i]),[n,r,a]}function kh(e){return typeof e==`function`}function Ah(e){let t=jh(e),n=u.forwardRef((e,n)=>{let{children:r,...i}=e,a=u.Children.toArray(r),o=a.find(Nh);if(o){let e=o.props.children,r=a.map(t=>t===o?u.Children.count(e)>1?u.Children.only(null):u.isValidElement(e)?e.props.children:null:t);return(0,K.jsx)(t,{...i,ref:n,children:u.isValidElement(e)?u.cloneElement(e,void 0,r):null})}return(0,K.jsx)(t,{...i,ref:n,children:r})});return n.displayName=`${e}.Slot`,n}function jh(e){let t=u.forwardRef((e,t)=>{let{children:n,...r}=e;if(u.isValidElement(n)){let e=Fh(n),i=Ph(r,n.props);return n.type!==u.Fragment&&(i.ref=t?Ap(t,e):e),u.cloneElement(n,i)}return u.Children.count(n)>1?u.Children.only(null):null});return t.displayName=`${e}.SlotClone`,t}var Mh=Symbol(`radix.slottable`);function Nh(e){return u.isValidElement(e)&&typeof e.type==`function`&&`__radixId`in e.type&&e.type.__radixId===Mh}function Ph(e,t){let n={...t};for(let r in t){let i=e[r],a=t[r];/^on[A-Z]/.test(r)?i&&a?n[r]=(...e)=>{let t=a(...e);return i(...e),t}:i&&(n[r]=i):r===`style`?n[r]={...i,...a}:r===`className`&&(n[r]=[i,a].filter(Boolean).join(` `))}return{...e,...n}}function Fh(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}var Ih=[`a`,`button`,`div`,`form`,`h2`,`h3`,`img`,`input`,`label`,`li`,`nav`,`ol`,`p`,`select`,`span`,`svg`,`ul`].reduce((e,t)=>{let n=Ah(`Primitive.${t}`),r=u.forwardRef((e,r)=>{let{asChild:i,...a}=e,o=i?n:t;return typeof window<`u`&&(window[Symbol.for(`radix-ui`)]=!0),(0,K.jsx)(o,{...a,ref:r})});return r.displayName=`Primitive.${t}`,{...e,[t]:r}},{});function Lh(e,t){return u.useReducer((e,n)=>t[e][n]??e,e)}var Rh=e=>{let{present:t,children:n}=e,r=zh(t),i=typeof n==`function`?n({present:r.isPresent}):u.Children.only(n),a=jp(r.ref,Vh(i));return typeof n==`function`||r.isPresent?u.cloneElement(i,{ref:a}):null};Rh.displayName=`Presence`;function zh(e){let[t,n]=u.useState(),r=u.useRef(null),i=u.useRef(e),a=u.useRef(`none`),[o,s]=Lh(e?`mounted`:`unmounted`,{mounted:{UNMOUNT:`unmounted`,ANIMATION_OUT:`unmountSuspended`},unmountSuspended:{MOUNT:`mounted`,ANIMATION_END:`unmounted`},unmounted:{MOUNT:`mounted`}});return u.useEffect(()=>{let e=Bh(r.current);a.current=o===`mounted`?e:`none`},[o]),Th(()=>{let t=r.current,n=i.current;if(n!==e){let r=a.current,o=Bh(t);e?s(`MOUNT`):o===`none`||t?.display===`none`?s(`UNMOUNT`):s(n&&r!==o?`ANIMATION_OUT`:`UNMOUNT`),i.current=e}},[e,s]),Th(()=>{if(t){let e,n=t.ownerDocument.defaultView??window,o=a=>{let o=Bh(r.current).includes(CSS.escape(a.animationName));if(a.target===t&&o&&(s(`ANIMATION_END`),!i.current)){let r=t.style.animationFillMode;t.style.animationFillMode=`forwards`,e=n.setTimeout(()=>{t.style.animationFillMode===`forwards`&&(t.style.animationFillMode=r)})}},c=e=>{e.target===t&&(a.current=Bh(r.current))};return t.addEventListener(`animationstart`,c),t.addEventListener(`animationcancel`,o),t.addEventListener(`animationend`,o),()=>{n.clearTimeout(e),t.removeEventListener(`animationstart`,c),t.removeEventListener(`animationcancel`,o),t.removeEventListener(`animationend`,o)}}else s(`ANIMATION_END`)},[t,s]),{isPresent:[`mounted`,`unmountSuspended`].includes(o),ref:u.useCallback(e=>{r.current=e?getComputedStyle(e):null,n(e)},[])}}function Bh(e){return e?.animationName||`none`}function Vh(e){let t=Object.getOwnPropertyDescriptor(e.props,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning;return n?e.ref:(t=Object.getOwnPropertyDescriptor(e,`ref`)?.get,n=t&&`isReactWarning`in t&&t.isReactWarning,n?e.props.ref:e.props.ref||e.ref)}var Hh=u.useId||(()=>void 0),Uh=0;function Wh(e){let[t,n]=u.useState(Hh());return Th(()=>{e||n(e=>e??String(Uh++))},[e]),e||(t?`radix-${t}`:``)}var Gh=`Collapsible`,[Kh,qh]=Ch(Gh),[Jh,Yh]=Kh(Gh),Xh=u.forwardRef((e,t)=>{let{__scopeCollapsible:n,open:r,defaultOpen:i,disabled:a,onOpenChange:o,...s}=e,[c,l]=Dh({prop:r,defaultProp:i??!1,onChange:o,caller:Gh});return(0,K.jsx)(Jh,{scope:n,disabled:a,contentId:Wh(),open:c,onOpenToggle:u.useCallback(()=>l(e=>!e),[l]),children:(0,K.jsx)(Ih.div,{"data-state":ng(c),"data-disabled":a?``:void 0,...s,ref:t})})});Xh.displayName=Gh;var Zh=`CollapsibleTrigger`,Qh=u.forwardRef((e,t)=>{let{__scopeCollapsible:n,...r}=e,i=Yh(Zh,n);return(0,K.jsx)(Ih.button,{type:`button`,"aria-controls":i.contentId,"aria-expanded":i.open||!1,"data-state":ng(i.open),"data-disabled":i.disabled?``:void 0,disabled:i.disabled,...r,ref:t,onClick:xh(e.onClick,i.onOpenToggle)})});Qh.displayName=Zh;var $h=`CollapsibleContent`,eg=u.forwardRef((e,t)=>{let{forceMount:n,...r}=e,i=Yh($h,e.__scopeCollapsible);return(0,K.jsx)(Rh,{present:n||i.open,children:({present:e})=>(0,K.jsx)(tg,{...r,ref:t,present:e})})});eg.displayName=$h;var tg=u.forwardRef((e,t)=>{let{__scopeCollapsible:n,present:r,children:i,...a}=e,o=Yh($h,n),[s,c]=u.useState(r),l=u.useRef(null),d=jp(t,l),f=u.useRef(0),p=f.current,m=u.useRef(0),h=m.current,g=o.open||s,_=u.useRef(g),v=u.useRef(void 0);return u.useEffect(()=>{let e=requestAnimationFrame(()=>_.current=!1);return()=>cancelAnimationFrame(e)},[]),Th(()=>{let e=l.current;if(e){v.current=v.current||{transitionDuration:e.style.transitionDuration,animationName:e.style.animationName},e.style.transitionDuration=`0s`,e.style.animationName=`none`;let t=e.getBoundingClientRect();f.current=t.height,m.current=t.width,_.current||(e.style.transitionDuration=v.current.transitionDuration,e.style.animationName=v.current.animationName),c(r)}},[o.open,r]),(0,K.jsx)(Ih.div,{"data-state":ng(o.open),"data-disabled":o.disabled?``:void 0,id:o.contentId,hidden:!g,...a,ref:d,style:{"--radix-collapsible-content-height":p?`${p}px`:void 0,"--radix-collapsible-content-width":h?`${h}px`:void 0,...e.style},children:g&&i})});function ng(e){return e?`open`:`closed`}var rg=Xh,ig=Qh,ag=eg,og=(0,u.createContext)({isPreview:!1});function sg({children:e,width:t,className:n=``,hasError:r=!1,selected:i=!1}){let{isPreview:a}=(0,u.useContext)(og);return(0,K.jsx)(`div`,{className:vh(`m-none border-2 h-[44px] flex items-center rounded-sm`,a?`border-preview`:i?`border-selected`:`border-slate-700`,`shadow-[0_1px_24px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.04)]`,`text-slate-300 text-[12px] overflow-visible relative`,r?`bg-error`:`bg-slate-950`,n),style:{width:t},children:e})}function cg({children:e}){return(0,K.jsx)(`span`,{className:` justify-center flex items-center min-h-5 px-[12px] text-xs text-slate-200 tracking-[0.02em] whitespace-nowrap overflow-hidden truncate flex-1`,children:e})}function lg({nodeData:e,children:t,collapsedChildren:n,action:r,width:i=250,showTrigger:a=!0,hasError:o=!1,selected:s=!1,triggerIcon:c=(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(_p,{}),(0,K.jsx)(`span`,{className:`sr-only`,children:`Detalles`})]})}){let[l,d]=(0,u.useState)(!1);return(0,K.jsxs)(rg,{open:l,onOpenChange:d,style:{width:i},children:[(0,K.jsxs)(sg,{width:i,hasError:o,selected:s,children:[(0,K.jsx)(cg,{children:e.definition.name}),r,a&&(0,K.jsx)(ig,{asChild:!0,children:(0,K.jsx)(bh,{variant:`ghost`,size:`icon`,className:`size-6 mr-2`,children:c})})]}),(0,K.jsx)(ag,{className:`flex flex-col gap-2 w-full min-w-0`,children:t}),!l&&n]})}var ug=class{graphId;nodeId;definition;connectors;precompiledCode=``;changeNodeEvent;compiledLineRange=null;hasError=!1;defaultDefinitionId;updateCounter=0;cachedSerialization;handlesFingerprint=``;setCompiledLineRange(e){this.compiledLineRange=e}checkError(e){if(e===null||this.compiledLineRange===null){this.hasError=!1;return}this.hasError=e>=this.compiledLineRange.from&&e<=this.compiledLineRange.to}constructor(e,t,n){this.graphId=e,this.nodeId=t,this.definition=n,this.defaultDefinitionId=n.id,this.connectors=new ip(this.definition,this),this.updateHandlesFingerprint()}updateHandlesFingerprint(){let e=this.definition?.inputs||[],t=this.definition?.outputs||[];this.handlesFingerprint=[...e.map(e=>e.name),...t.map(e=>e.name)].join(`,`)}getInputConnector(e){return this.connectors.getInput(e)}getOutputConnector(e){return this.connectors.getOutput(e)}changeTypeOnConnector(e,t){this.connectors.get(e)?.changeType(t)}connect(e,t,n){e===`output`?this.getOutputConnector(t)?.addConnector(n):e===`input`&&this.getInputConnector(t)?.setLinkedConnector(n)}disconnect(e,t,n){e===`output`?this.getOutputConnector(t)?.removeConnector(n):e===`input`&&this.getInputConnector(t)?.removeLinkedConnector()}getOutputReplaceRules(){let e=[];return(this.definition.outputs||[]).forEach(t=>{let n=this.getOutputConnector(t.name);if(n){let r=RegExp(`\\$\\{\\s*${t.name}\\s*\\}`,`g`);e.push({regex:r,value:`${n.typeDef.glslName} ${n.variable}`})}}),e}getInputReplaceRules(){let e=[];return(this.definition.inputs||[]).forEach(t=>{let n=this.getInputConnector(t.name);if(n){let r=n.getValue(),i=RegExp(`\\$\\{\\s*${t.name}\\s*\\}`,`g`);e.push({regex:i,value:r})}}),e}compile(e=!1){let t=this.definition;if(!t||!t.codeTemplate)return;let n=t.codeTemplate;this.getOutputReplaceRules().forEach(e=>{n=n.replace(e.regex,e.value)}),this.getInputReplaceRules().forEach(e=>{n=n.replace(e.regex,e.value)}),this.precompiledCode=n,this.informNodeUpdate(e)}informNodeUpdate(e=!1){this.updateCounter++,this.cachedSerialization=this.serializeData(),this.graphId&&Zf.publish(Xf.NODES_UPDATED,{graphId:this.graphId,skipSaveState:e})}serializeData(){return{definitionId:this.defaultDefinitionId,connectors:this.connectors.serialize(),customData:this.getCustomSerializationData(),updateCounter:this.updateCounter}}getConnectingNodeIds(){let e=[];return(this.definition.inputs||[]).forEach(t=>{let n=this.getInputConnector(t.name);if(n&&n.isConnected&&n.linkedConnector){let t=n.linkedConnector.parentInfo.nodeId;t&&e.push(t)}}),e}render(e){return(0,K.jsx)(lg,{nodeData:this,hasError:this.hasError,collapsedChildren:this.connectors.renderCollapsedHandles(),width:this.getWidth(),showTrigger:!1,selected:e,children:(0,K.jsx)(K.Fragment,{})})}};function dg({data:e,selected:t=!1}){let n=e.getInputConnector(`in`),r=e.getOutputConnector(`return`),i=n?.type??`genType`,a=r?.type??`genType`,o=e.hasError?`bg-error`:`bg-slate-950`;return(0,K.jsxs)(`div`,{className:`relative w-12 h-12 rounded-full border-[3px] ${t?`border-selected`:`border-slate-700`} shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing ${o}`,children:[n&&(0,K.jsx)(tp,{id:`in`,type:`target`,position:G.Left,dataType:i}),(0,K.jsx)(`button`,{className:`w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300 transition-colors shadow-sm outline-none border border-slate-500`,children:(0,K.jsx)(Ep,{size:16})}),r&&(0,K.jsx)(tp,{id:`return`,type:`source`,position:G.Right,dataType:a})]})}var fg=class extends ug{kind=`swizzle`;channels;constructor(e,t,n){super(e,t,n),this.channels=[]}syncDefaultChannels(e,t,n=!1){e instanceof fn&&t instanceof fn&&(n||this.channels.length!==t.componentCount)&&(this.channels=t.getDefaultSwizzleFrom(e))}changeTypeOnConnector(e,t){let n=ln.resolve(t),r=this.getInputConnector(`in`),i=this.getOutputConnector(`return`),a=e===`in`?n:r?.typeDef,o=e===`return`?n:i?.typeDef;this.syncDefaultChannels(a,o),super.changeTypeOnConnector(e,n)}connect(e,t,n){super.connect(e,t,n)}disconnect(e,t,n){super.disconnect(e,t,n);let r=this.getInputConnector(`in`),i=this.getOutputConnector(`return`);e===`input`&&!r?.isConnected?r?.changeType(wn):e===`output`&&!i?.isConnected&&i?.changeType(wn)}getWidth(){return 48}getCustomSerializationData(){return{channels:this.channels}}updateConnectorsTypes(e){let t=this.getInputConnector(`in`),n=this.getOutputConnector(`return`),r=e.in?ln.resolve(e.in):t?.typeDef,i=e.out?ln.resolve(e.out):n?.typeDef;this.syncDefaultChannels(r,i,!0),t&&r&&e.in&&t.changeType(r),n&&i&&e.out&&n.changeType(i),this.compile()}validateSwizzle(){let e=this.getInputConnector(`in`),t=this.getOutputConnector(`return`);this.syncDefaultChannels(e?.typeDef,t?.typeDef),this.compile()}resetSwizzle(){let e=this.getInputConnector(`in`),t=this.getOutputConnector(`return`);this.syncDefaultChannels(e?.typeDef,t?.typeDef,!0),this.compile()}updateSwizzle(e,t){this.channels=e,this.compile(t)}getOutputReplaceRules(){let e=this.getOutputConnector(`return`);if(!e)return[];let t=[],n=RegExp(`\\$\\{\\s*${e.name}\\.type\\s*\\}`,`g`);t.push({regex:n,value:e.typeDef.glslName});let r=RegExp(`\\$\\{\\s*${e.name}\\s*\\}`,`g`);return t.push({regex:r,value:e.variable}),t}getInputReplaceRules(){let e=this.getInputConnector(`in`),t=this.getOutputConnector(`return`);if(!e||!t||!e.linkedConnector)return[];let n=e.typeDef,r=t.typeDef;if(!(n instanceof fn)||!(r instanceof fn))return[];this.syncDefaultChannels(n,r);let i=e.linkedConnector.variable;return[{regex:RegExp(`\\$\\{\\s*${e.name}\\.glsl\\s*\\}`,`g`),value:r.buildGLSLSwizzle(this.channels,i,n)}]}render(e){return(0,K.jsx)(dg,{data:this,selected:e})}};function pg({data:e,selected:t=!1}){let n=e.hasError?`bg-error`:`bg-slate-950`;return(0,K.jsxs)(`div`,{className:`relative w-12 h-12 rounded-lg border-[3px] ${t?`border-selected`:`border-slate-700`} shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing ${n}`,children:[(0,K.jsx)(`div`,{className:`w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center text-slate-300 shadow-sm border border-slate-600 pointer-events-none`,children:(0,K.jsx)(Dp,{size:16})}),e.connectors.renderCollapsedHandles()]})}var mg=class extends ug{kind=`decompose`;inputType=wn;constructor(e,t,n){super(e,t,n)}getWidth(){return 48}getCustomSerializationData(){return{inputType:this.inputType.id}}render(e){return(0,K.jsx)(pg,{data:this,selected:e})}updateInputType(e){let t=ln.resolve(e);if(this.inputType===t)return;this.inputType=t;let n=this.getInputConnector(`in`);if(n&&n.typeDef!==t&&n.changeType(t),t instanceof fn){this.definition.outputs=t.getDecomposeOutputs(),this.definition.codeTemplate=t.getDecomposeCodeTemplate();let e=this.connectors.updateList(this.definition,this);e.length>0&&this.graphId&&Zf.publish(Xf.REMOVE_EDGE_REQUEST,{nodeId:this.nodeId,connectorNames:e})}else this.definition.codeTemplate=``,this.precompiledCode=``;this.updateHandlesFingerprint(),this.compile()}changeTypeOnConnector(e,t){super.changeTypeOnConnector(e,t),e===`in`&&this.updateInputType(t)}connect(e,t,n){if(super.connect(e,t,n),e===`input`&&t===`in`){let e=n.typeDef.isPolymorphic?this.inputType:n.typeDef;this.updateInputType(e)}}disconnect(e,t,n){super.disconnect(e,t,n);let r=this.getInputConnector(`in`);e===`input`&&t===`in`&&!r?.isConnected&&this.updateInputType(wn)}},hg=class extends ug{kind=`category`;id;name;tab;subDefinitions;constructor(e,t,n){super(e,t,n);let r=this.definition.subDefinitions?.[0];this.id=r?.id,this.name=r?.name,this.tab=r?.tab,this.subDefinitions=this.definition?.subDefinitions||[],this.definition=r,this.connectors=new ip(this.definition,this),this.updateHandlesFingerprint()}updateCategory(e){let t=this.subDefinitions?.find(t=>t.id===e);if(t){this.id=t.id,this.name=t.name,this.tab=t.tab,this.definition=t;let e=this.connectors.updateList(this.definition,this);e.length>0&&Zf.publish(Xf.REMOVE_EDGE_REQUEST,{nodeId:this.nodeId,connectorNames:e}),this.updateHandlesFingerprint()}this.compile()}getWidth(){return 200}getCustomSerializationData(){return{id:this.id,name:this.name,tab:this.tab}}render(e){return(0,K.jsx)(lg,{nodeData:this,hasError:this.hasError,collapsedChildren:this.connectors.renderCollapsedHandles(),width:this.getWidth(),showTrigger:!1,selected:e,children:(0,K.jsx)(K.Fragment,{children:`  `})})}},gg=class extends ug{kind=`custom_fn`;constructor(e,t,n){super(e,t,n),this.definition.id===`custom_fn`&&this.updateFnIdAndName(`fn_${Qf(6)}`)}updateFnIdAndName(e,t=e){this.definition.id=e,this.definition.name=t,this.defaultDefinitionId=e}updateDefinition(e){if(!e)return;this.definition=e;let t=this.connectors.updateList(this.definition,this);t.length>0&&Zf.publish(Xf.REMOVE_EDGE_REQUEST,{nodeId:this.nodeId,connectorNames:t}),this.updateHandlesFingerprint(),this.compile()}getWidth(){return 200}getCustomSerializationData(){}render(e){return(0,K.jsx)(lg,{nodeData:this,hasError:this.hasError,collapsedChildren:this.connectors.renderCollapsedHandles(),width:this.getWidth(),showTrigger:!1,selected:e,children:(0,K.jsx)(K.Fragment,{})})}},_g={fn_input:`arg`,fn_return:`fn`},vg=class extends ug{kind=`fn_variable`;port;connector;constructor(e,t,n){super(e,t,n);let r=Qf(4),i=_g[n.id]||`var`;n.id===`fn_return`?this.definition.name=`return`:this.definition.name=`${i}_${r}`;let a=this.connectors.getFirstNameAndPort();a&&(this.port=a.port,this.port===`input`?this.connector=this.getInputConnector(a.name):this.port===`output`&&(this.connector=this.getOutputConnector(a.name)),this.connector&&(this.connector.updateVariable(this.definition.name),this.connector.hasExternal=!0))}getArgDef(){let e=this.connector?this.connector.typeDef.glslName:bn.glslName;return{name:this.definition.name,type:e}}updateName(e){this.definition.name=e,this.connector&&(this.connector.updateVariable(this.definition.name),this.connector instanceof rp&&this.connector.triggerConnectedNodesCompile()),this.informNodeUpdate()}updateType(e){this.connector&&this.connector.changeType(e),this.informNodeUpdate()}getWidth(){return 180}getCustomSerializationData(){return{name:this.definition.name}}syncExternalConnection(e,t){this.connector&&(this.connector.isExternalConnected=e,this.informNodeUpdate())}renderDisconnectButton(e){return e?(0,K.jsxs)(bh,{variant:`ghost`,size:`icon`,onClick:()=>{Zf.publish(Xf.CUSTOM_FN_FORCED_DISCONNECT,{customFnId:this.graphId,portName:e})},className:`nodrag size-5 p-0 text-slate-400 hover:text-black`,children:[(0,K.jsx)(Op,{className:`size-3.5`}),(0,K.jsx)(`span`,{className:`sr-only`,children:`Desconectar`})]}):null}render(e){let t=this.definition.id===`fn_return`?`return`:this.definition.name,n=this.connector?.isExternalConnected??!1;return(0,K.jsxs)(sg,{className:`flex-col h-auto items-stretch p-1.5 gap-1`,width:this.getWidth(),hasError:this.hasError,selected:e,children:[(0,K.jsx)(cg,{children:(0,K.jsxs)(`span`,{className:`flex items-center gap-1 justify-center overflow-hidden`,children:[(0,K.jsx)(`span`,{className:`truncate`,children:this.definition.name}),n&&this.renderDisconnectButton(t)]})}),this.connectors.renderCollapsedHandles()]})}},yg=class extends ug{kind=`variable`;getWidth(){return 100}getCustomSerializationData(){}getValueSummary(){let e=Object.values(this.connectors.inputConnectors);return e.length===0?``:e.map(e=>e.isConnected?`●`:String(e.value)).join(`
`)}render(e){let t=this.getValueSummary();return(0,K.jsxs)(sg,{className:`h-auto py-1`,width:this.getWidth(),hasError:this.hasError,selected:e,children:[t&&(0,K.jsx)(`span`,{className:`text-[10px] font-mono text-muted-foreground select-none whitespace-pre-line w-full text-center px-2 leading-none`,children:t}),this.connectors.renderCollapsedHandles()]})}},bg=u.forwardRef(({className:e,type:t,...n},r)=>(0,K.jsx)(`input`,{type:t,className:vh(`flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm`,e),ref:r,...n}));bg.displayName=`Input`;var xg={text:`text-amber-500`,bg:`bg-amber-500`,dotShadow:`shadow-[0_0_10px_rgba(245,158,11,0.85)] ring-amber-500/30`,fillGrad:`from-amber-600/20 to-amber-500`,tickShadow:`bg-amber-500/80 shadow-[0_0_4px_rgba(245,158,11,0.7)]`,reticle:`bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.85)]`},Sg=[{value:100,label:`100`},{value:1,label:`1`},{value:.01,label:`0.01`},{value:1e-4,label:`0.0001`}];function Cg({dragInfo:e,value:t,label:n,centerOnScreen:r=!0}){if(!e)return null;let{dx:i=0,dy:a=0,sensitivity:o=.01}=e,s=-200,c=Math.max(0,Math.min(100,(a-s)/(400-s)*100)),l=Math.log10(o),u=Sg.reduce((e,t)=>Math.abs(Math.log10(t.value)-l)<Math.abs(Math.log10(e.value)-l)?t:e).value;return r?(0,Fc.createPortal)((0,K.jsx)(`div`,{className:`fixed inset-0 flex items-center justify-center pointer-events-none select-none z-50 animate-in fade-in zoom-in-95 duration-150`,children:(0,K.jsxs)(`div`,{className:`relative w-72 h-32 bg-transparent rounded-md p-3.5 flex flex-row items-stretch gap-3.5 overflow-hidden`,children:[(0,K.jsx)(`div`,{className:`relative z-10 w-16 h-full flex flex-col items-end justify-center pr-2.5`,children:(0,K.jsxs)(`div`,{className:`relative w-[1.5px] h-full flex items-center justify-center my-1`,children:[(0,K.jsx)(`div`,{className:`absolute top-0 bottom-0 w-[1.5px] bg-white/40 shadow-[0_0_2px_rgba(0,0,0,0.9)] rounded-full`}),(0,K.jsx)(`div`,{className:vh(`absolute bottom-0 w-[1.5px] bg-gradient-to-t rounded-full transition-all duration-75 shadow-[0_0_4px_rgba(0,0,0,0.8)]`,xg.fillGrad),style:{height:`${c}%`}}),Sg.map(({value:e,label:t})=>{let n=(Math.log10(e)+4)/6*100,r=e===u;return(0,K.jsxs)(`div`,{className:`absolute right-full pr-1.5 flex items-center text-[10px] font-mono leading-none`,style:n===100?{top:0,transform:`none`}:n===0?{bottom:0,transform:`none`}:{bottom:`${n}%`,transform:`translateY(50%)`},children:[(0,K.jsx)(`span`,{className:vh(`drop-shadow-[0_1px_2px_rgba(0,0,0,1)] [text-shadow:_0_1px_2px_#000,_0_0_3px_#000]`,r?vh(xg.text,`font-bold text-[11px]`):`text-slate-200 font-medium`),children:t}),(0,K.jsx)(`div`,{className:vh(`w-1.5 h-[1px] ml-1.5`,r?xg.tickShadow:`bg-white/70 shadow-[0_0_2px_rgba(0,0,0,1)]`)})]},e)}),(0,K.jsx)(`div`,{className:vh(`absolute w-3 h-3 rounded-full border border-white ring-2 transition-all duration-75 shadow-[0_0_4px_rgba(0,0,0,1)]`,xg.bg,xg.dotShadow),style:{bottom:`calc(${c}% - 6px)`}})]})}),(0,K.jsxs)(`div`,{className:`relative z-10 flex-1 h-full flex flex-col justify-between`,children:[(0,K.jsxs)(`div`,{className:`flex-1 flex flex-col items-center justify-center gap-1.5`,children:[n&&(0,K.jsx)(`span`,{className:`text-[11px] font-mono text-slate-200 uppercase tracking-widest leading-none mb-0.5 truncate max-w-[180px] text-center font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,1)] [text-shadow:_0_1px_3px_#000,_0_0_2px_#000]`,children:n}),(0,K.jsx)(`span`,{className:`text-3xl font-extrabold font-mono text-white tracking-tight leading-none text-center drop-shadow-[0_2px_4px_rgba(0,0,0,1)] [text-shadow:_0_1px_3px_#000,_0_0_6px_rgba(0,0,0,0.9),_0_0_2px_#000]`,children:t}),(0,K.jsxs)(`span`,{className:vh(`text-sm font-mono font-bold leading-none text-center flex items-center gap-1 transition-colors duration-150 drop-shadow-[0_1px_2px_rgba(0,0,0,1)] [text-shadow:_0_1px_3px_rgba(0,0,0,0.9)]`,xg.text),children:[`±`,o]})]}),(0,K.jsxs)(`div`,{className:`relative w-full h-6 flex items-center justify-center overflow-hidden border-t border-white/20 pt-1 shrink-0`,children:[(0,K.jsx)(`div`,{className:`absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_right,transparent_0%,black_20%,black_80%,transparent_100%)] flex items-center justify-center`,children:(0,K.jsx)(`div`,{className:`flex items-center gap-[6px] transition-transform duration-75`,style:{transform:`translateX(${i%24}px)`},children:Array.from({length:33},(e,t)=>(0,K.jsx)(`div`,{className:vh(`rounded-full transition-colors`,(t-16)%4==0?`w-[1.5px] h-3 bg-white shadow-[0_0_3px_rgba(0,0,0,1)]`:`w-[1px] h-1.5 bg-slate-300 shadow-[0_0_2px_rgba(0,0,0,1)]`)},t))})}),(0,K.jsx)(`div`,{className:vh(`absolute left-1/2 -translate-x-1/2 w-[2px] h-3.5 rounded-full z-20 shadow-[0_0_4px_rgba(0,0,0,1),0_0_8px_rgba(245,158,11,0.85)]`,xg.reticle)})]})]})]})}),document.body):(0,K.jsxs)(`div`,{className:`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 z-50 flex flex-col items-center pointer-events-none select-none animate-in fade-in slide-in-from-bottom-2 duration-150`,children:[(0,K.jsxs)(`div`,{className:`w-44 min-w-[176px] max-w-[176px] h-20 bg-slate-950/95 border border-slate-800/80 backdrop-blur-md rounded-md p-2.5 shadow-2xl flex items-center gap-2 overflow-hidden`,children:[(0,K.jsx)(`div`,{className:`w-14 shrink-0 h-full relative flex items-center justify-end pr-1.5`,children:(0,K.jsxs)(`div`,{className:`relative w-[1.5px] h-full flex items-center justify-center my-1`,children:[(0,K.jsx)(`div`,{className:`absolute top-0 bottom-0 w-[1.5px] bg-slate-800/80 rounded-full`}),(0,K.jsx)(`div`,{className:vh(`absolute bottom-0 w-[1.5px] bg-gradient-to-t rounded-full transition-all duration-75`,xg.fillGrad),style:{height:`${c}%`}}),Sg.map(({value:e,label:t})=>{let n=(Math.log10(e)+4)/6*100,r=e===u;return(0,K.jsxs)(`div`,{className:`absolute right-full pr-1.5 flex items-center text-[7.5px] font-mono text-slate-500 leading-none`,style:n===100?{top:0,transform:`none`}:n===0?{bottom:0,transform:`none`}:{bottom:`${n}%`,transform:`translateY(50%)`},children:[(0,K.jsx)(`span`,{className:vh(r?vh(xg.text,`font-bold`):``),children:t}),(0,K.jsx)(`div`,{className:vh(`w-1 h-[1px] ml-1`,r?xg.tickShadow:`bg-slate-700`)})]},e)}),(0,K.jsx)(`div`,{className:vh(`absolute w-2.5 h-2.5 rounded-full border border-white/90 ring-2 transition-all duration-75`,xg.bg,xg.dotShadow),style:{bottom:`calc(${c}% - 5px)`}})]})}),(0,K.jsxs)(`div`,{className:`flex-1 min-w-0 h-full flex flex-col justify-center items-center gap-0.5 overflow-hidden`,children:[n&&(0,K.jsx)(`span`,{className:`text-[8px] font-mono text-slate-500 uppercase tracking-wider leading-none truncate max-w-full text-center mb-0.5`,children:n}),(0,K.jsx)(`span`,{className:`truncate max-w-full text-sm font-bold font-mono text-white tracking-tight leading-none text-center`,children:t}),(0,K.jsxs)(`span`,{className:vh(`truncate max-w-full text-xs font-mono font-bold leading-none text-center mt-0.5`,xg.text),children:[`±`,o]})]})]}),(0,K.jsx)(`div`,{className:`w-2.5 h-2.5 rotate-45 bg-slate-950 border-r border-b border-slate-800/80 -mt-1.5 shadow-lg`})]})}function wg(e,t){if(e===0)return 0;let n=10**(t-Math.ceil(Math.log10(e<0?-e:e)));return Math.round(e*n)/n}function Tg({value:e=0,onChange:t,label:r,min:i=void 0,max:a=void 0,type:o=`float`,size:s=`panel`,centeredHUD:c=!0,className:l}){let d=.01,[f,p]=(0,u.useState)(!1),[m,h]=(0,u.useState)(e?.toString()||`0`),[g,_]=(0,u.useState)(null),{styles:v}=n(),y=(e,n=!1)=>{t&&t(e,n)},b=(0,u.useRef)(!1),x=(0,u.useRef)(0),S=(0,u.useRef)(0),C=(0,u.useRef)(0),w=(0,u.useRef)({x:0,y:0}),T=(0,u.useCallback)((e,t)=>{let n=parseFloat(e);if(isNaN(n))return 0;if(o===`integer`)return Math.round(n);let r=4;if(t!==void 0){let e=t.toString();r=e.includes(`e-`)?parseInt(e.split(`e-`)[1],10):e.includes(`.`)?e.split(`.`)[1].length:0}return r=Math.min(4,r),parseFloat(n.toFixed(r))},[o]),E=t=>{if(t.button!==0)return;t.stopPropagation(),b.current=!0,w.current={x:t.clientX,y:t.clientY},x.current=0,S.current=0,C.current=parseFloat(e)||0,_({dx:0,dy:0,sensitivity:d,sensMultiplier:1});let n=T(C.current),r=e=>{if(!b.current)return;let t=e.clientX-w.current.x,r=e.clientY-w.current.y;w.current={x:e.clientX,y:e.clientY},S.current+=t,x.current+=-r;let o=Math.max(-200,Math.min(400,x.current));x.current=o;let s=10**(o/100),c=wg(d*s,2),l=t*c;C.current+=l;let u=Math.round(C.current/c)*c;i!==void 0&&(u=Math.max(i,u)),a!==void 0&&(u=Math.min(a,u));let f=T(u,c);n=f,y(f,!0),_({dx:S.current,dy:o,sensitivity:c,sensMultiplier:s})},o=()=>{b.current&&y(n,!1),b.current=!1,_(null),document.removeEventListener(`mousemove`,r),document.removeEventListener(`mouseup`,o),document.body.style.cursor=``,document.body.style.userSelect=``};document.addEventListener(`mousemove`,r),document.addEventListener(`mouseup`,o),document.body.style.cursor=`ew-resize`,document.body.style.userSelect=`none`},D=t=>{t.stopPropagation(),p(!0),h(e?.toString()||`0`)},O=()=>{let e=parseFloat(m);isNaN(e)&&(e=0),i!==void 0&&(e=Math.max(i,e)),a!==void 0&&(e=Math.min(a,e)),y(T(e)),p(!1)},k=e=>{e.key===`Enter`?O():e.key===`Escape`&&p(!1)},A=s===`node`?`text-[9px]`:`text-[11px]`;return f?(0,K.jsx)(`div`,{className:vh(`w-full nodrag group relative`,l),children:(0,K.jsx)(bg,{autoFocus:!0,className:vh(v.input,`h-full w-full text-center px-0.5 font-mono rounded`,A,l),value:m,onChange:e=>h(e.target.value),onBlur:O,onKeyDown:k})}):(0,K.jsxs)(`div`,{className:vh(`w-full nodrag group relative`,l),children:[(0,K.jsx)(Cg,{dragInfo:g,value:e,label:r,centerOnScreen:c}),(0,K.jsxs)(bh,{variant:`ghost`,onMouseDown:E,onDoubleClick:D,className:vh(`w-full h-full text-center p-0 font-mono rounded`,A,v.button,l),children:[(0,K.jsx)(`div`,{className:`absolute inset-0 pointer-events-none rounded-md`}),(0,K.jsxs)(`span`,{className:`truncate px-0.5 relative z-10 w-full text-center`,children:[r&&(0,K.jsxs)(`span`,{className:`opacity-40 mr-1.5`,children:[r,`:`]}),(0,K.jsx)(`span`,{className:``,children:e})]})]})]})}var Eg={1:`w-24`,2:`w-16`,3:`w-14`,4:`w-10`},Dg={1:`w-24`,2:`w-20`,3:`w-12`,4:`w-12`};function Og({type:e,value:t,onChange:n,forceCount:r,size:i=`panel`,centeredHUD:a}){let o=e instanceof fn?e:null,s=o?o.componentCount:1,c=s===1,l=o?o.labels:[`f`],u=Array.isArray(t)?t:[t],d=(e,t,r)=>{if(c)n(t,r);else{let i=[...u];for(;i.length<s;)i.push(0);i[e]=t,n(i,r)}},f=(i===`node`?Eg:Dg)[r??s]||(i===`node`?`w-7`:`w-12`),p=i===`node`?`h-6`:`h-7`;return(0,K.jsx)(`div`,{className:`flex flex-row items-center pr-1 gap-1`,children:l.map((e,t)=>(0,K.jsx)(`div`,{className:`flex items-center`,children:(0,K.jsx)(Tg,{value:u[t]??0,onChange:(e,n)=>d(t,e,n),className:`${f} ${p}`,size:i,centeredHUD:a})},e))})}var kg=1e3,Ag=1001,jg=1002,Mg=1003,Ng=1004,Pg=1005,Fg=1006,Ig=1007,Lg=1008,Rg=1009,zg=1010,Bg=1011,Vg=1012,Hg=1013,Ug=1014,Wg=1015,Gg=1016,Kg=1017,qg=1018,Jg=1020,Yg=35902,Xg=35899,Zg=1021,Qg=1022,$g=1023,e_=1026,t_=1027,n_=1028,r_=1029,i_=1030,a_=1031,o_=1033,s_=33776,c_=33777,l_=33778,u_=33779,d_=35840,f_=35841,p_=35842,m_=35843,h_=36196,g_=37492,__=37496,v_=37488,y_=37489,b_=37490,x_=37491,S_=37808,C_=37809,w_=37810,T_=37811,E_=37812,D_=37813,O_=37814,k_=37815,A_=37816,j_=37817,M_=37818,N_=37819,P_=37820,F_=37821,I_=36492,L_=36494,R_=36495,z_=36283,B_=36284,V_=36285,H_=36286,U_=2300,W_=2301,G_=2302,K_=2303,q_=2400,J_=2401,Y_=2402,X_=3200,Z_=`srgb`,Q_=`srgb-linear`,$_=`linear`,ev=`srgb`,tv=7680,nv=35044,rv=2e3;function iv(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function av(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ov(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function sv(){let e=ov(`canvas`);return e.style.display=`block`,e}var cv={},lv=null;function uv(...e){let t=`THREE.`+e.shift();lv?lv(`log`,t,...e):console.log(t,...e)}function dv(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Y(...e){e=dv(e);let t=`THREE.`+e.shift();if(lv)lv(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function X(...e){e=dv(e);let t=`THREE.`+e.shift();if(lv)lv(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fv(...e){let t=e.join(` `);t in cv||(cv[t]=!0,Y(...e))}function pv(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mv={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},hv=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gv=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_v=Math.PI/180,vv=180/Math.PI;function yv(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(gv[e&255]+gv[e>>8&255]+gv[e>>16&255]+gv[e>>24&255]+`-`+gv[t&255]+gv[t>>8&255]+`-`+gv[t>>16&15|64]+gv[t>>24&255]+`-`+gv[n&63|128]+gv[n>>8&255]+`-`+gv[n>>16&255]+gv[n>>24&255]+gv[r&255]+gv[r>>8&255]+gv[r>>16&255]+gv[r>>24&255]).toLowerCase()}function bv(e,t,n){return Math.max(t,Math.min(n,e))}function xv(e,t){return(e%t+t)%t}function Sv(e,t,n){return(1-n)*e+n*t}function Cv(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function wv(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Tv=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bv(this.x,e.x,t.x),this.y=bv(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bv(this.x,e,t),this.y=bv(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bv(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ev=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Y(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bv(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ov.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ov.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bv(this.x,e.x,t.x),this.y=bv(this.y,e.y,t.y),this.z=bv(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bv(this.x,e,t),this.y=bv(this.y,e,t),this.z=bv(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dv.copy(this).projectOnVector(e),this.sub(Dv)}reflect(e){return this.sub(Dv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bv(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dv=new Z,Ov=new Ev,kv=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Av.makeScale(e,t)),this}rotate(e){return this.premultiply(Av.makeRotation(-e)),this}translate(e,t){return this.premultiply(Av.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Av=new kv,jv=new kv().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mv=new kv().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nv(){let e={enabled:!0,workingColorSpace:Q_,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Fv(e.r),e.g=Fv(e.g),e.b=Fv(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Iv(e.r),e.g=Iv(e.g),e.b=Iv(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?$_:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return fv(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return fv(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Q_]:{primaries:t,whitePoint:r,transfer:$_,toXYZ:jv,fromXYZ:Mv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Z_},outputColorSpaceConfig:{drawingBufferColorSpace:Z_}},[Z_]:{primaries:t,whitePoint:r,transfer:ev,toXYZ:jv,fromXYZ:Mv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Z_}}}),e}var Pv=Nv();function Fv(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Iv(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Lv,Rv=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lv===void 0&&(Lv=ov(`canvas`)),Lv.width=e.width,Lv.height=e.height;let t=Lv.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Lv}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ov(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Fv(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Fv(t[e]/255)*255):t[e]=Fv(t[e]);return{data:t,width:e.width,height:e.height}}else return Y(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},zv=0,Bv=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,`id`,{value:zv++}),this.uuid=yv(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Vv(r[t].image)):e.push(Vv(r[t]))}else e=Vv(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Vv(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Rv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Y(`Texture: Unable to serialize Texture.`),{})}var Hv=0,Uv=new Z,Wv=class e extends hv{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ag,i=Ag,a=Fg,o=Lg,s=$g,c=Rg,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,`id`,{value:Hv++}),this.uuid=yv(),this.name=``,this.source=new Bv(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Tv(0,0),this.repeat=new Tv(1,1),this.center=new Tv(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kv,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uv).x}get height(){return this.source.getSize(Uv).y}get depth(){return this.source.getSize(Uv).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Y(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Y(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kg:e.x-=Math.floor(e.x);break;case Ag:e.x=e.x<0?0:1;break;case jg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kg:e.y-=Math.floor(e.y);break;case Ag:e.y=e.y<0?0:1;break;case jg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wv.DEFAULT_IMAGE=null,Wv.DEFAULT_MAPPING=300,Wv.DEFAULT_ANISOTROPY=1;var Gv=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bv(this.x,e.x,t.x),this.y=bv(this.y,e.y,t.y),this.z=bv(this.z,e.z,t.z),this.w=bv(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bv(this.x,e,t),this.y=bv(this.y,e,t),this.z=bv(this.z,e,t),this.w=bv(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bv(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kv=class extends hv{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fg,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gv(0,0,e,t),this.scissorTest=!1,this.viewport=new Gv(0,0,e,t),this.textures=[];let r=new Wv({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fg,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bv(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},qv=class extends Kv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jv=class extends Wv{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mg,this.minFilter=Mg,this.wrapR=Ag,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yv=class extends Wv{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mg,this.minFilter=Mg,this.wrapR=Ag,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xv=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zv.setFromMatrixColumn(e,0).length(),i=1/Zv.setFromMatrixColumn(e,1).length(),a=1/Zv.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($v,e,ey)}lookAt(e,t,n){let r=this.elements;return ry.subVectors(e,t),ry.lengthSq()===0&&(ry.z=1),ry.normalize(),ty.crossVectors(n,ry),ty.lengthSq()===0&&(Math.abs(n.z)===1?ry.x+=1e-4:ry.z+=1e-4,ry.normalize(),ty.crossVectors(n,ry)),ty.normalize(),ny.crossVectors(ry,ty),r[0]=ty.x,r[4]=ny.x,r[8]=ry.x,r[1]=ty.y,r[5]=ny.y,r[9]=ry.y,r[2]=ty.z,r[6]=ny.z,r[10]=ry.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zv.set(r[0],r[1],r[2]).length(),o=Zv.set(r[4],r[5],r[6]).length(),s=Zv.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qv.copy(this);let c=1/a,l=1/o,u=1/s;return Qv.elements[0]*=c,Qv.elements[1]*=c,Qv.elements[2]*=c,Qv.elements[4]*=l,Qv.elements[5]*=l,Qv.elements[6]*=l,Qv.elements[8]*=u,Qv.elements[9]*=u,Qv.elements[10]*=u,t.setFromRotationMatrix(Qv),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=rv,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=rv,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zv=new Z,Qv=new Xv,$v=new Z(0,0,0),ey=new Z(1,1,1),ty=new Z,ny=new Z,ry=new Z,iy=new Xv,ay=new Ev,oy=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(bv(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-bv(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(bv(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-bv(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(bv(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-bv(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Y(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iy,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ay.setFromEuler(this),this.setFromQuaternion(ay,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oy.DEFAULT_ORDER=`XYZ`;var sy=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},cy=0,ly=new Z,uy=new Ev,dy=new Xv,fy=new Z,py=new Z,my=new Z,hy=new Ev,gy=new Z(1,0,0),_y=new Z(0,1,0),vy=new Z(0,0,1),yy={type:`added`},by={type:`removed`},xy={type:`childadded`,child:null},Sy={type:`childremoved`,child:null},Cy=class e extends hv{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,`id`,{value:cy++}),this.uuid=yv(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new oy,r=new Ev,i=new Z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xv},normalMatrix:{value:new kv}}),this.matrix=new Xv,this.matrixWorld=new Xv,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uy.setFromAxisAngle(e,t),this.quaternion.multiply(uy),this}rotateOnWorldAxis(e,t){return uy.setFromAxisAngle(e,t),this.quaternion.premultiply(uy),this}rotateX(e){return this.rotateOnAxis(gy,e)}rotateY(e){return this.rotateOnAxis(_y,e)}rotateZ(e){return this.rotateOnAxis(vy,e)}translateOnAxis(e,t){return ly.copy(e).applyQuaternion(this.quaternion),this.position.add(ly.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gy,e)}translateY(e){return this.translateOnAxis(_y,e)}translateZ(e){return this.translateOnAxis(vy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dy.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fy.copy(e):fy.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),py.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dy.lookAt(py,fy,this.up):dy.lookAt(fy,py,this.up),this.quaternion.setFromRotationMatrix(dy),r&&(dy.extractRotation(r.matrixWorld),uy.setFromRotationMatrix(dy),this.quaternion.premultiply(uy.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(X(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yy),xy.child=e,this.dispatchEvent(xy),xy.child=null):X(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(by),Sy.child=e,this.dispatchEvent(Sy),Sy.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dy.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dy.multiply(e.parent.matrixWorld)),e.applyMatrix4(dy),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yy),xy.child=e,this.dispatchEvent(xy),xy.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(py,e,my),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(py,hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Cy.DEFAULT_UP=new Z(0,1,0),Cy.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cy.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wy=class extends Cy{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ty={type:`move`},Ey=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wy,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wy,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wy,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position),s=.02,l=.005;c.inputState.pinching&&o>s+l?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=s-l&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wy;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oy={h:0,s:0,l:0},ky={h:0,s:0,l:0};function Ay(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var jy=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Z_){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pv.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pv.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pv.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pv.workingColorSpace){if(e=xv(e,1),t=bv(t,0,1),n=bv(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ay(i,r,e+1/3),this.g=Ay(i,r,e),this.b=Ay(i,r,e-1/3)}return Pv.colorSpaceToWorking(this,r),this}setStyle(e,t=Z_){function n(t){t!==void 0&&parseFloat(t)<1&&Y(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Y(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Y(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Z_){let n=Dy[e.toLowerCase()];return n===void 0?Y(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fv(e.r),this.g=Fv(e.g),this.b=Fv(e.b),this}copyLinearToSRGB(e){return this.r=Iv(e.r),this.g=Iv(e.g),this.b=Iv(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Z_){return Pv.workingToColorSpace(My.copy(this),e),Math.round(bv(My.r*255,0,255))*65536+Math.round(bv(My.g*255,0,255))*256+Math.round(bv(My.b*255,0,255))}getHexString(e=Z_){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pv.workingColorSpace){Pv.workingToColorSpace(My.copy(this),t);let n=My.r,r=My.g,i=My.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Pv.workingColorSpace){return Pv.workingToColorSpace(My.copy(this),t),e.r=My.r,e.g=My.g,e.b=My.b,e}getStyle(e=Z_){Pv.workingToColorSpace(My.copy(this),e);let t=My.r,n=My.g,r=My.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Oy),this.setHSL(Oy.h+e,Oy.s+t,Oy.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oy),e.getHSL(ky);let n=Sv(Oy.h,ky.h,t),r=Sv(Oy.s,ky.s,t),i=Sv(Oy.l,ky.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},My=new jy;jy.NAMES=Dy;var Ny=class extends Cy{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oy,this.environmentIntensity=1,this.environmentRotation=new oy,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Py=new Z,Fy=new Z,Iy=new Z,Ly=new Z,Ry=new Z,zy=new Z,By=new Z,Vy=new Z,Hy=new Z,Uy=new Z,Wy=new Gv,Gy=new Gv,Ky=new Gv,qy=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Py.subVectors(e,t),r.cross(Py);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Py.subVectors(r,t),Fy.subVectors(n,t),Iy.subVectors(e,t);let a=Py.dot(Py),o=Py.dot(Fy),s=Py.dot(Iy),c=Fy.dot(Fy),l=Fy.dot(Iy),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ly)===null?!1:Ly.x>=0&&Ly.y>=0&&Ly.x+Ly.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ly)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ly.x),s.addScaledVector(a,Ly.y),s.addScaledVector(o,Ly.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Wy.setScalar(0),Gy.setScalar(0),Ky.setScalar(0),Wy.fromBufferAttribute(e,t),Gy.fromBufferAttribute(e,n),Ky.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wy,i.x),a.addScaledVector(Gy,i.y),a.addScaledVector(Ky,i.z),a}static isFrontFacing(e,t,n,r){return Py.subVectors(n,t),Fy.subVectors(e,t),Py.cross(Fy).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Py.subVectors(this.c,this.b),Fy.subVectors(this.a,this.b),Py.cross(Fy).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ry.subVectors(r,n),zy.subVectors(i,n),Vy.subVectors(e,n);let s=Ry.dot(Vy),c=zy.dot(Vy);if(s<=0&&c<=0)return t.copy(n);Hy.subVectors(e,r);let l=Ry.dot(Hy),u=zy.dot(Hy);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Ry,a);Uy.subVectors(e,i);let f=Ry.dot(Uy),p=zy.dot(Uy);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zy,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return By.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(By,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ry,a).addScaledVector(zy,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jy=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xy.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xy.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xy.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Xy):Xy.fromBufferAttribute(r,t),Xy.applyMatrix4(e.matrixWorld),this.expandByPoint(Xy);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Zy.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Zy.copy(e.boundingBox)),Zy.applyMatrix4(e.matrixWorld),this.union(Zy)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xy),Xy.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ib),ab.subVectors(this.max,ib),Qy.subVectors(e.a,ib),$y.subVectors(e.b,ib),eb.subVectors(e.c,ib),tb.subVectors($y,Qy),nb.subVectors(eb,$y),rb.subVectors(Qy,eb);let t=[0,-tb.z,tb.y,0,-nb.z,nb.y,0,-rb.z,rb.y,tb.z,0,-tb.x,nb.z,0,-nb.x,rb.z,0,-rb.x,-tb.y,tb.x,0,-nb.y,nb.x,0,-rb.y,rb.x,0];return!cb(t,Qy,$y,eb,ab)||(t=[1,0,0,0,1,0,0,0,1],!cb(t,Qy,$y,eb,ab))?!1:(ob.crossVectors(tb,nb),t=[ob.x,ob.y,ob.z],cb(t,Qy,$y,eb,ab))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xy).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xy).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yy[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yy[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yy[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yy[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yy[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yy[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yy[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yy[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yy),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yy=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Xy=new Z,Zy=new Jy,Qy=new Z,$y=new Z,eb=new Z,tb=new Z,nb=new Z,rb=new Z,ib=new Z,ab=new Z,ob=new Z,sb=new Z;function cb(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){sb.fromArray(e,a);let o=i.x*Math.abs(sb.x)+i.y*Math.abs(sb.y)+i.z*Math.abs(sb.z),s=t.dot(sb),c=n.dot(sb),l=r.dot(sb);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lb=new Z,ub=new Tv,db=0,fb=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,`id`,{value:db++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=nv,this.updateRanges=[],this.gpuType=Wg,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ub.fromBufferAttribute(this,t),ub.applyMatrix3(e),this.setXY(t,ub.x,ub.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lb.fromBufferAttribute(this,t),lb.applyMatrix3(e),this.setXYZ(t,lb.x,lb.y,lb.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lb.fromBufferAttribute(this,t),lb.applyMatrix4(e),this.setXYZ(t,lb.x,lb.y,lb.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lb.fromBufferAttribute(this,t),lb.applyNormalMatrix(e),this.setXYZ(t,lb.x,lb.y,lb.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lb.fromBufferAttribute(this,t),lb.transformDirection(e),this.setXYZ(t,lb.x,lb.y,lb.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cv(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wv(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cv(t,this.array)),t}setX(e,t){return this.normalized&&(t=wv(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cv(t,this.array)),t}setY(e,t){return this.normalized&&(t=wv(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cv(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wv(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cv(t,this.array)),t}setW(e,t){return this.normalized&&(t=wv(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wv(t,this.array),n=wv(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wv(t,this.array),n=wv(n,this.array),r=wv(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=wv(t,this.array),n=wv(n,this.array),r=wv(r,this.array),i=wv(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},pb=class extends fb{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mb=class extends fb{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hb=class extends fb{constructor(e,t,n){super(new Float32Array(e),t,n)}},gb=new Jy,_b=new Z,vb=new Z,yb=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gb.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_b.subVectors(e,this.center);let t=_b.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_b,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vb.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_b.copy(e.center).add(vb)),this.expandByPoint(_b.copy(e.center).sub(vb))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bb=0,xb=new Xv,Sb=new Cy,Cb=new Z,wb=new Jy,Tb=new Jy,Eb=new Z,Db=class e extends hv{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,`id`,{value:bb++}),this.uuid=yv(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iv(e)?mb:pb)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new kv().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xb.makeRotationFromQuaternion(e),this.applyMatrix4(xb),this}rotateX(e){return xb.makeRotationX(e),this.applyMatrix4(xb),this}rotateY(e){return xb.makeRotationY(e),this.applyMatrix4(xb),this}rotateZ(e){return xb.makeRotationZ(e),this.applyMatrix4(xb),this}translate(e,t,n){return xb.makeTranslation(e,t,n),this.applyMatrix4(xb),this}scale(e,t,n){return xb.makeScale(e,t,n),this.applyMatrix4(xb),this}lookAt(e){return Sb.lookAt(e),Sb.updateMatrix(),this.applyMatrix4(Sb.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cb).negate(),this.translate(Cb.x,Cb.y,Cb.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hb(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Y(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jy);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){X(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wb.setFromBufferAttribute(n),this.morphTargetsRelative?(Eb.addVectors(this.boundingBox.min,wb.min),this.boundingBox.expandByPoint(Eb),Eb.addVectors(this.boundingBox.max,wb.max),this.boundingBox.expandByPoint(Eb)):(this.boundingBox.expandByPoint(wb.min),this.boundingBox.expandByPoint(wb.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&X(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yb);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){X(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(wb.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tb.setFromBufferAttribute(n),this.morphTargetsRelative?(Eb.addVectors(wb.min,Tb.min),wb.expandByPoint(Eb),Eb.addVectors(wb.max,Tb.max),wb.expandByPoint(Eb)):(wb.expandByPoint(Tb.min),wb.expandByPoint(Tb.max))}wb.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Eb.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Eb));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Eb.fromBufferAttribute(a,t),o&&(Cb.fromBufferAttribute(e,t),Eb.add(Cb)),r=Math.max(r,n.distanceToSquared(Eb))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&X(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){X(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new fb(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let c=new Z,l=new Z,u=new Z,d=new Tv,f=new Tv,p=new Tv,m=new Z,h=new Z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Z,y=new Z,b=new Z,x=new Z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new fb(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Eb.fromBufferAttribute(e,t),Eb.normalize(),e.setXYZ(t,Eb.x,Eb.y,Eb.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fb(a,r,i)}if(this.index===null)return Y(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ob=0,kb=class extends hv{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,`id`,{value:Ob++}),this.uuid=yv(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jy(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tv,this.stencilZFail=tv,this.stencilZPass=tv,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Y(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Y(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ab=new Z,jb=new Z,Mb=new Z,Nb=new Z,Pb=new Z,Fb=new Z,Ib=new Z,Lb=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ab)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ab.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ab.copy(this.origin).addScaledVector(this.direction,t),Ab.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jb.copy(e).add(t).multiplyScalar(.5),Mb.copy(t).sub(e).normalize(),Nb.copy(this.origin).sub(jb);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Mb),o=Nb.dot(this.direction),s=-Nb.dot(Mb),c=Nb.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jb).addScaledVector(Mb,d),f}intersectSphere(e,t){Ab.subVectors(e.center,this.origin);let n=Ab.dot(this.direction),r=Ab.dot(Ab)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ab)!==null}intersectTriangle(e,t,n,r,i){Pb.subVectors(t,e),Fb.subVectors(n,e),Ib.crossVectors(Pb,Fb);let a=this.direction.dot(Ib),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Nb.subVectors(this.origin,e);let s=o*this.direction.dot(Fb.crossVectors(Nb,Fb));if(s<0)return null;let c=o*this.direction.dot(Pb.cross(Nb));if(c<0||s+c>a)return null;let l=-o*Nb.dot(Ib);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rb=class extends kb{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new jy(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oy,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zb=new Xv,Bb=new Lb,Vb=new yb,Hb=new Z,Ub=new Z,Wb=new Z,Gb=new Z,Kb=new Z,qb=new Z,Jb=new Z,Yb=new Z,Xb=class extends Cy{constructor(e=new Db,t=new Rb){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){qb.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Kb.fromBufferAttribute(s,e),a?qb.addScaledVector(Kb,r):qb.addScaledVector(Kb.sub(t),r))}t.add(qb)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vb.copy(n.boundingSphere),Vb.applyMatrix4(i),Bb.copy(e.ray).recast(e.near),!(Vb.containsPoint(Bb.origin)===!1&&(Bb.intersectSphere(Vb,Hb)===null||Bb.origin.distanceToSquared(Hb)>(e.far-e.near)**2))&&(zb.copy(i).invert(),Bb.copy(e.ray).applyMatrix4(zb),!(n.boundingBox!==null&&Bb.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bb)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Qb(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Qb(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Qb(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Qb(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function Zb(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Yb.copy(s),Yb.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Yb);return l<n.near||l>n.far?null:{distance:l,point:Yb.clone(),object:e}}function Qb(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ub),e.getVertexPosition(c,Wb),e.getVertexPosition(l,Gb);let u=Zb(e,t,n,r,Ub,Wb,Gb,Jb);if(u){let e=new Z;qy.getBarycoord(Jb,Ub,Wb,Gb,e),i&&(u.uv=qy.getInterpolatedAttribute(i,s,c,l,e,new Tv)),a&&(u.uv1=qy.getInterpolatedAttribute(a,s,c,l,e,new Tv)),o&&(u.normal=qy.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};qy.getNormal(Ub,Wb,Gb,t.normal),u.face=t,u.barycoord=e}return u}var $b=class extends Wv{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Mg,l=Mg,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ex=new Z,tx=new Z,nx=new kv,rx=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ex.subVectors(n,t).cross(tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ex),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nx.getNormalMatrix(e),r=this.coplanarPoint(ex).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ix=new yb,ax=new Tv(.5,.5),ox=new Z,sx=class{constructor(e=new rx,t=new rx,n=new rx,r=new rx,i=new rx,a=new rx){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rv,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ix.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ix.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ix)}intersectsSprite(e){return ix.center.set(0,0,0),ix.radius=.7071067811865476+ax.distanceTo(e.center),ix.applyMatrix4(e.matrixWorld),this.intersectsSphere(ix)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ox.x=r.normal.x>0?e.max.x:e.min.x,ox.y=r.normal.y>0?e.max.y:e.min.y,ox.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ox)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cx=class extends Wv{constructor(e,t,n,r,i=Fg,a=Fg,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let l=this;function u(){l.needsUpdate=!0,l._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}`requestVideoFrameCallback`in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!(`requestVideoFrameCallback`in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},lx=class extends Wv{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ux=class extends Wv{constructor(e,t,n=Ug,r,i,a,o=Mg,s=Mg,c,l=e_,u=1){if(l!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bv(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},dx=class extends ux{constructor(e,t=Ug,n=301,r,i,a=Mg,o=Mg,s,c=e_){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fx=class extends Wv{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},px=class e extends Db{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hb(c,3)),this.setAttribute(`normal`,new hb(l,3)),this.setAttribute(`uv`,new hb(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mx=class e extends Db{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hb(p,3)),this.setAttribute(`normal`,new hb(m,3)),this.setAttribute(`uv`,new hb(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function hx(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Y(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function gx(e){let t={};for(let n=0;n<e.length;n++){let r=hx(e[n]);for(let e in r)t[e]=r[e]}return t}function _x(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vx(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pv.workingColorSpace}var yx={clone:hx,merge:gx},bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sx=class extends kb{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hx(e.uniforms),this.uniformsGroups=_x(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cx=class extends Sx{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wx=class extends kb{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=X_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tx=class extends kb{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ex(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Dx=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Ox=class extends Dx{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:q_,endingEnd:q_}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case J_:i=e,o=2*t-n;break;case Y_:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case J_:a=e,s=2*n-t;break;case Y_:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},kx=class extends Dx{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ax=class extends Dx{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jx=class extends Dx{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Mx=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ex(t,this.TimeBufferType),this.values=Ex(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ex(e.times,Array),values:Ex(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ax(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ox(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jx(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case U_:t=this.InterpolantFactoryMethodDiscrete;break;case W_:t=this.InterpolantFactoryMethodLinear;break;case G_:t=this.InterpolantFactoryMethodSmooth;break;case K_:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return Y(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return U_;case this.InterpolantFactoryMethodLinear:return W_;case this.InterpolantFactoryMethodSmooth:return G_;case this.InterpolantFactoryMethodBezier:return K_}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(X(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(X(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){X(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){X(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&av(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){X(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===G_,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mx.prototype.ValueTypeName=``,Mx.prototype.TimeBufferType=Float32Array,Mx.prototype.ValueBufferType=Float32Array,Mx.prototype.DefaultInterpolation=W_;var Nx=class extends Mx{constructor(e,t,n){super(e,t,n)}};Nx.prototype.ValueTypeName=`bool`,Nx.prototype.ValueBufferType=Array,Nx.prototype.DefaultInterpolation=U_,Nx.prototype.InterpolantFactoryMethodLinear=void 0,Nx.prototype.InterpolantFactoryMethodSmooth=void 0;var Px=class extends Mx{constructor(e,t,n,r){super(e,t,n,r)}};Px.prototype.ValueTypeName=`color`;var Fx=class extends Mx{constructor(e,t,n,r){super(e,t,n,r)}};Fx.prototype.ValueTypeName=`number`;var Ix=class extends Dx{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Ev.slerpFlat(i,0,a,c-o,a,c,s);return i}},Lx=class extends Mx{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ix(this.times,this.values,this.getValueSize(),e)}};Lx.prototype.ValueTypeName=`quaternion`,Lx.prototype.InterpolantFactoryMethodSmooth=void 0;var Rx=class extends Mx{constructor(e,t,n){super(e,t,n)}};Rx.prototype.ValueTypeName=`string`,Rx.prototype.ValueBufferType=Array,Rx.prototype.DefaultInterpolation=U_,Rx.prototype.InterpolantFactoryMethodLinear=void 0,Rx.prototype.InterpolantFactoryMethodSmooth=void 0;var zx=class extends Mx{constructor(e,t,n,r){super(e,t,n,r)}};zx.prototype.ValueTypeName=`vector`;var Bx={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Vx(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Vx(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Vx(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Hx=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Ux=class{constructor(e){this.manager=e===void 0?Hx:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ux.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Wx=new WeakMap,Gx=class extends Ux{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Bx.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Wx.get(a);e===void 0&&(e=[],Wx.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ov(`img`);function s(){l(),t&&t(this);let n=Wx.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Wx.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Bx.remove(`image:${e}`);let n=Wx.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Wx.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bx.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Kx=class extends Ux{constructor(e){super(e)}load(e,t,n,r){let i=new Wv,a=new Gx(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},qx=new Z,Jx=new Ev,Yx=new Z,Xx=class extends Cy{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Xv,this.projectionMatrix=new Xv,this.projectionMatrixInverse=new Xv,this.coordinateSystem=rv,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qx,Jx,Yx),Yx.x===1&&Yx.y===1&&Yx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qx,Jx,Yx.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(qx,Jx,Yx),Yx.x===1&&Yx.y===1&&Yx.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qx,Jx,Yx.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zx=new Z,Qx=new Tv,$x=new Tv,eS=class extends Xx{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vv*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_v*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vv*2*Math.atan(Math.tan(_v*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zx.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zx.x,Zx.y).multiplyScalar(-e/Zx.z),Zx.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zx.x,Zx.y).multiplyScalar(-e/Zx.z)}getViewSize(e,t){return this.getViewBounds(e,Qx,$x),t.subVectors($x,Qx)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_v*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tS=class extends Xx{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nS=-90,rS=1,iS=class extends Cy{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eS(nS,rS,e,t);r.layers=this.layers,this.add(r);let i=new eS(nS,rS,e,t);i.layers=this.layers,this.add(i);let a=new eS(nS,rS,e,t);a.layers=this.layers,this.add(a);let o=new eS(nS,rS,e,t);o.layers=this.layers,this.add(o);let s=new eS(nS,rS,e,t);s.layers=this.layers,this.add(s);let c=new eS(nS,rS,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},aS=class extends eS{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},oS=`\\[\\]\\.:\\/`,sS=RegExp(`[`+oS+`]`,`g`),cS=`[^`+oS+`]`,lS=`[^`+oS.replace(`\\.`,``)+`]`,uS=`((?:WC+[\\/:])*)`.replace(`WC`,cS),dS=`(WCOD+)?`.replace(`WCOD`,lS),fS=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cS),pS=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cS),mS=RegExp(`^`+uS+dS+fS+pS+`$`),hS=[`material`,`materials`,`bones`,`map`],gS=class{constructor(e,t,n){let r=n||_S.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_S=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sS,``)}static parseTrackName(e){let t=mS.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hS.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Y(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){X(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){X(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){X(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){X(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){X(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){X(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){X(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;X(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){X(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){X(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_S.Composite=gS,_S.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_S.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_S.prototype.GetterByBindingType=[_S.prototype._getValue_direct,_S.prototype._getValue_array,_S.prototype._getValue_arrayElement,_S.prototype._getValue_toArray],_S.prototype.SetterByBindingTypeAndVersioning=[[_S.prototype._setValue_direct,_S.prototype._setValue_direct_setNeedsUpdate,_S.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_S.prototype._setValue_array,_S.prototype._setValue_array_setNeedsUpdate,_S.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_S.prototype._setValue_arrayElement,_S.prototype._setValue_arrayElement_setNeedsUpdate,_S.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_S.prototype._setValue_fromArray,_S.prototype._setValue_fromArray_setNeedsUpdate,_S.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vS=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Y(`THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function yS(e,t,n,r){let i=bS(r);switch(n){case Zg:return e*t;case n_:return e*t/i.components*i.byteLength;case r_:return e*t/i.components*i.byteLength;case i_:return e*t*2/i.components*i.byteLength;case a_:return e*t*2/i.components*i.byteLength;case Qg:return e*t*3/i.components*i.byteLength;case $g:return e*t*4/i.components*i.byteLength;case o_:return e*t*4/i.components*i.byteLength;case s_:case c_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case l_:case u_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case f_:case m_:return Math.max(e,16)*Math.max(t,8)/4;case d_:case p_:return Math.max(e,8)*Math.max(t,8)/2;case h_:case g_:case v_:case y_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case __:case b_:case x_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case S_:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case C_:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case w_:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case T_:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case E_:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case D_:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case O_:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case k_:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case A_:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case j_:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case M_:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case N_:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case P_:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case F_:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case I_:case L_:case R_:return Math.ceil(e/4)*Math.ceil(t/4)*16;case z_:case B_:return Math.ceil(e/4)*Math.ceil(t/4)*8;case V_:case H_:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function bS(e){switch(e){case Rg:case zg:return{byteLength:1,components:1};case Vg:case Bg:case Gg:return{byteLength:2,components:1};case Kg:case qg:return{byteLength:2,components:4};case Ug:case Hg:case Wg:return{byteLength:4,components:1};case Yg:case Xg:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`183`}})),typeof window<`u`&&(window.__THREE__?Y(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`183`);function xS(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function SS(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new jy(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kv},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kv}},envmap:{envMap:{value:null},envMapRotation:{value:new kv},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kv}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kv}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kv},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kv},normalScale:{value:new Tv(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kv},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kv}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kv}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kv}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jy(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jy(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0},uvTransform:{value:new kv}},sprite:{diffuse:{value:new jy(16777215)},opacity:{value:1},center:{value:new Tv(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kv},alphaMap:{value:null},alphaMapTransform:{value:new kv},alphaTest:{value:0}}},CS={basic:{uniforms:gx([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:gx([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new jy(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:gx([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new jy(0)},specular:{value:new jy(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:gx([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new jy(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:gx([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new jy(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:gx([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:gx([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:gx([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:gx([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:gx([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:gx([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new kv},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kv}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:gx([$.common,$.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:gx([$.lights,$.fog,{color:{value:new jy(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};CS.physical={uniforms:gx([CS.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kv},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kv},clearcoatNormalScale:{value:new Tv(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kv},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kv},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kv},sheen:{value:0},sheenColor:{value:new jy(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kv},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kv},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kv},transmissionSamplerSize:{value:new Tv},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kv},attenuationDistance:{value:0},attenuationColor:{value:new jy(0)},specularColor:{value:new jy(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kv},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kv},anisotropyVector:{value:new Tv},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kv}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var wS={r:0,b:0,g:0},TS=new oy,ES=new Xv;function DS(e,t,n,r,i,a){let o=new jy(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Xb(new px(1,1,1),new Sx({name:`BackgroundCubeMaterial`,uniforms:hx(CS.backgroundCube.uniforms),vertexShader:CS.backgroundCube.vertexShader,fragmentShader:CS.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,`envMap`,{get:function(){return this.uniforms.envMap.value}}),r.update(l)),TS.copy(n.backgroundRotation),TS.x*=-1,TS.y*=-1,TS.z*=-1,i.isCubeTexture&&i.isRenderTargetTexture===!1&&(TS.y*=-1,TS.z*=-1),l.material.uniforms.envMap.value=i,l.material.uniforms.flipEnvMap.value=i.isCubeTexture&&i.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ES.makeRotationFromEuler(TS)),l.material.toneMapped=Pv.getTransfer(i.colorSpace)!==ev,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Xb(new mx(2,2),new Sx({name:`BackgroundMaterial`,uniforms:hx(CS.background.uniforms),vertexShader:CS.background.vertexShader,fragmentShader:CS.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,`map`,{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Pv.getTransfer(i.colorSpace)!==ev,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(wS,vx(e)),n.buffers.color.setClear(wS.r,wS.g,wS.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function OS(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function kS(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}function c(e,i,a,s){if(a===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)o(e[t],i[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,i,0,s,0,a);let t=0;for(let e=0;e<a;e++)t+=i[e]*s[e];n.update(t,r,1)}}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function AS(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Y(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function jS(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rx,s=new kv,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var MS=4,NS=[.125,.215,.35,.446,.526,.582],PS=20,FS=256,IS=new tS,LS=new jy,RS=null,zS=0,BS=0,VS=!1,HS=new Z,US=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=HS}=i;RS=this._renderer.getRenderTarget(),zS=this._renderer.getActiveCubeFace(),BS=this._renderer.getActiveMipmapLevel(),VS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=XS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=YS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(RS,zS,BS),this._renderer.xr.enabled=VS,e.scissorTest=!1,KS(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),RS=this._renderer.getRenderTarget(),zS=this._renderer.getActiveCubeFace(),BS=this._renderer.getActiveMipmapLevel(),VS=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fg,minFilter:Fg,generateMipmaps:!1,type:Gg,format:$g,colorSpace:Q_,depthBuffer:!1},r=GS(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=GS(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=WS(r)),this._blurMaterial=JS(r,e,t),this._ggxMaterial=qS(r,e,t)}return r}_compileMaterial(e){let t=new Xb(new Db,e);this._renderer.compile(t,IS)}_sceneToCubeUV(e,t,n,r,i){let a=new eS(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(LS),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xb(new px,new Rb({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(LS),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;KS(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=XS()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=YS());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;KS(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,IS)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-MS?n-d+MS:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,KS(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,IS),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,KS(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,IS)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&X(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*PS-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):PS;m>PS&&Y(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${PS}`);let h=[],g=0;for(let e=0;e<PS;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];KS(t,3*v*(r>_-MS?r-_+MS:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,IS)}};function WS(e){let t=[],n=[],r=[],i=e,a=e-MS+1+NS.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-MS?s=NS[o-e+MS-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Db;h.setAttribute(`position`,new fb(f,3)),h.setAttribute(`uv`,new fb(p,2)),h.setAttribute(`faceIndex`,new fb(m,1)),r.push(new Xb(h,null)),i>MS&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function GS(e,t,n){let r=new qv(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function KS(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function qS(e,t,n){return new Sx({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:FS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ZS(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function JS(e,t,n){let r=new Float32Array(PS),i=new Z(0,1,0);return new Sx({name:`SphericalGaussianBlur`,defines:{n:PS,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ZS(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function YS(){return new Sx({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ZS(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function XS(){return new Sx({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ZS(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ZS(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var QS=class extends qv{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1};this.texture=new lx([n,n,n,n,n,n]),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new px(5,5,5),i=new Sx({name:`CubemapFromEquirect`,uniforms:hx(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Xb(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Fg),new iS(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function $S(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new QS(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new US(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new US(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function eC(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fv(`WebGLRenderer: `+e+` extension not supported.`),t}}}function tC(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?mb:pb)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function nC(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}function d(e,i,s,c){if(s===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)l(e[t]/o,i[t],c[t]);else{u.multiDrawElementsInstancedWEBGL(r,i,0,a,e,0,c,0,s);let t=0;for(let e=0;e<s;e++)t+=i[e]*c[e];n.update(t,r,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function rC(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:X(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function iC(e,t,n){let r=new WeakMap,i=new Gv;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Jv(h,p,m,u);g.type=Wg,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new Tv(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function aC(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var oC={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sC(e,t,n,r,i){let a=new qv(t,n,{type:e,depthBuffer:r,stencilBuffer:i}),o=new qv(t,n,{type:Gg,depthBuffer:!1,stencilBuffer:!1}),s=new Db;s.setAttribute(`position`,new hb([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new hb([0,2,0,0,2,0],2));let c=new Cx({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new Xb(s,c),u=new tS(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],_=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,_=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return _===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return _},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Pv.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=oC[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var cC=new Wv,lC=new ux(1,1),uC=new Jv,dC=new Yv,fC=new lx,pC=[],mC=[],hC=new Float32Array(16),gC=new Float32Array(9),_C=new Float32Array(4);function vC(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=pC[i];if(a===void 0&&(a=new Float32Array(i),pC[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function yC(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function bC(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function xC(e,t){let n=mC[t];n===void 0&&(n=new Int32Array(t),mC[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function SC(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function CC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yC(n,t))return;e.uniform2fv(this.addr,t),bC(n,t)}}function wC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yC(n,t))return;e.uniform3fv(this.addr,t),bC(n,t)}}function TC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yC(n,t))return;e.uniform4fv(this.addr,t),bC(n,t)}}function EC(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yC(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),bC(n,t)}else{if(yC(n,r))return;_C.set(r),e.uniformMatrix2fv(this.addr,!1,_C),bC(n,r)}}function DC(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yC(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),bC(n,t)}else{if(yC(n,r))return;gC.set(r),e.uniformMatrix3fv(this.addr,!1,gC),bC(n,r)}}function OC(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(yC(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),bC(n,t)}else{if(yC(n,r))return;hC.set(r),e.uniformMatrix4fv(this.addr,!1,hC),bC(n,r)}}function kC(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function AC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yC(n,t))return;e.uniform2iv(this.addr,t),bC(n,t)}}function jC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yC(n,t))return;e.uniform3iv(this.addr,t),bC(n,t)}}function MC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yC(n,t))return;e.uniform4iv(this.addr,t),bC(n,t)}}function NC(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function PC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yC(n,t))return;e.uniform2uiv(this.addr,t),bC(n,t)}}function FC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yC(n,t))return;e.uniform3uiv(this.addr,t),bC(n,t)}}function IC(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yC(n,t))return;e.uniform4uiv(this.addr,t),bC(n,t)}}function LC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(lC.compareFunction=n.isReversedDepthBuffer()?518:515,a=lC):a=cC,n.setTexture2D(t||a,i)}function RC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||dC,i)}function zC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||fC,i)}function BC(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||uC,i)}function VC(e){switch(e){case 5126:return SC;case 35664:return CC;case 35665:return wC;case 35666:return TC;case 35674:return EC;case 35675:return DC;case 35676:return OC;case 5124:case 35670:return kC;case 35667:case 35671:return AC;case 35668:case 35672:return jC;case 35669:case 35673:return MC;case 5125:return NC;case 36294:return PC;case 36295:return FC;case 36296:return IC;case 35678:case 36198:case 36298:case 36306:case 35682:return LC;case 35679:case 36299:case 36307:return RC;case 35680:case 36300:case 36308:case 36293:return zC;case 36289:case 36303:case 36311:case 36292:return BC}}function HC(e,t){e.uniform1fv(this.addr,t)}function UC(e,t){let n=vC(t,this.size,2);e.uniform2fv(this.addr,n)}function WC(e,t){let n=vC(t,this.size,3);e.uniform3fv(this.addr,n)}function GC(e,t){let n=vC(t,this.size,4);e.uniform4fv(this.addr,n)}function KC(e,t){let n=vC(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function qC(e,t){let n=vC(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function JC(e,t){let n=vC(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function YC(e,t){e.uniform1iv(this.addr,t)}function XC(e,t){e.uniform2iv(this.addr,t)}function ZC(e,t){e.uniform3iv(this.addr,t)}function QC(e,t){e.uniform4iv(this.addr,t)}function $C(e,t){e.uniform1uiv(this.addr,t)}function ew(e,t){e.uniform2uiv(this.addr,t)}function tw(e,t){e.uniform3uiv(this.addr,t)}function nw(e,t){e.uniform4uiv(this.addr,t)}function rw(e,t,n){let r=this.cache,i=t.length,a=xC(n,i);yC(r,a)||(e.uniform1iv(this.addr,a),bC(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?lC:cC;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function iw(e,t,n){let r=this.cache,i=t.length,a=xC(n,i);yC(r,a)||(e.uniform1iv(this.addr,a),bC(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||dC,a[e])}function aw(e,t,n){let r=this.cache,i=t.length,a=xC(n,i);yC(r,a)||(e.uniform1iv(this.addr,a),bC(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||fC,a[e])}function ow(e,t,n){let r=this.cache,i=t.length,a=xC(n,i);yC(r,a)||(e.uniform1iv(this.addr,a),bC(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||uC,a[e])}function sw(e){switch(e){case 5126:return HC;case 35664:return UC;case 35665:return WC;case 35666:return GC;case 35674:return KC;case 35675:return qC;case 35676:return JC;case 5124:case 35670:return YC;case 35667:case 35671:return XC;case 35668:case 35672:return ZC;case 35669:case 35673:return QC;case 5125:return $C;case 36294:return ew;case 36295:return tw;case 36296:return nw;case 35678:case 36198:case 36298:case 36306:case 35682:return rw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return aw;case 36289:case 36303:case 36311:case 36292:return ow}}var cw=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=VC(t.type)}},lw=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sw(t.type)}},uw=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dw=/(\w+)(\])?(\[|\.)?/g;function fw(e,t){e.seq.push(t),e.map[t.id]=t}function pw(e,t,n){let r=e.name,i=r.length;for(dw.lastIndex=0;;){let a=dw.exec(r),o=dw.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fw(n,l===void 0?new cw(s,e,t):new lw(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new uw(s),fw(n,e)),n=e}}}var mw=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pw(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hw(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gw=37297,_w=0;function vw(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yw=new kv;function bw(e){Pv._getMatrix(yw,Pv.workingColorSpace,e);let t=`mat3( ${yw.elements.map(e=>e.toFixed(4))} )`;switch(Pv.getTransfer(e)){case $_:return[t,`LinearTransferOETF`];case ev:return[t,`sRGBTransferOETF`];default:return Y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xw(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vw(e.getShaderSource(t),r)}else return i}function Sw(e,t){let n=bw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Cw={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ww(e,t){let n=Cw[t];return n===void 0?(Y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Tw=new Z;function Ew(){return Pv.getLuminanceCoefficients(Tw),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tw.x.toFixed(4)}, ${Tw.y.toFixed(4)}, ${Tw.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Dw(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Aw).join(`
`)}function Ow(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function kw(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Aw(e){return e!==``}function jw(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mw(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pw(e){return e.replace(Nw,Iw)}var Fw=new Map;function Iw(e,t){let n=Q[t];if(n===void 0){let e=Fw.get(t);if(e!==void 0)n=Q[e],Y(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Pw(n)}var Lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rw(e){return e.replace(Lw,zw)}function zw(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Bw(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Vw={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Hw(e){return Vw[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Uw={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Ww(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Uw[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Gw={302:`ENVMAP_MODE_REFRACTION`};function Kw(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Gw[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var qw={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Jw(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:qw[e.combine]||`ENVMAP_BLENDING_NONE`}function Yw(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Xw(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Hw(n),l=Ww(n),u=Kw(n),d=Jw(n),f=Yw(n),p=Dw(n),m=Ow(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Aw).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Aw).join(`
`),_.length>0&&(_+=`
`)):(g=[Bw(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Aw).join(`
`),_=[Bw(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:ww(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,Sw(`linearToOutputTexel`,n.outputColorSpace),Ew(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Aw).join(`
`)),o=Pw(o),o=jw(o,n),o=Mw(o,n),s=Pw(s),s=jw(s,n),s=Mw(s,n),o=Rw(o),s=Rw(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=hw(i,i.VERTEX_SHADER,y),S=hw(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=xw(i,x,`vertex`),n=xw(i,S,`fragment`);X(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):Y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new mw(i,h),T=kw(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,gw)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_w++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Zw=0,Qw=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $w(e),t.set(e,n)),n}},$w=class{constructor(e){this.id=Zw++,this.code=e,this.usedTimes=0}};function eT(e,t,n,r,i,a){let o=new sy,s=new Qw,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h){let g=u.fog,_=h.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=b&&b.mapping===306?b.image.height:null,S=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&Y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(S){let e=CS[S];E=e.vertexShader,D=e.fragmentShader}else E=i.vertexShader,D=i.fragmentShader,s.update(i),O=s.getVertexShaderID(i),k=s.getFragmentShaderID(i);let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,ee=!!i.map,P=!!i.matcap,F=!!b,te=!!i.aoMap,I=!!i.lightMap,ne=!!i.bumpMap,re=!!i.normalMap,L=!!i.displacementMap,R=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,z=i.anisotropy>0,oe=i.clearcoat>0,se=i.dispersion>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=z&&!!i.anisotropyMap,fe=oe&&!!i.clearcoatMap,B=oe&&!!i.clearcoatNormalMap,pe=oe&&!!i.clearcoatRoughnessMap,V=ce&&!!i.iridescenceMap,me=ce&&!!i.iridescenceThicknessMap,H=le&&!!i.sheenColorMap,he=le&&!!i.sheenRoughnessMap,U=!!i.specularMap,W=!!i.specularColorMap,ge=!!i.specularIntensityMap,_e=ue&&!!i.transmissionMap,ve=ue&&!!i.thicknessMap,ye=!!i.gradientMap,be=!!i.alphaMap,xe=i.alphaTest>0,Se=!!i.alphaHash,Ce=!!i.extensions,we=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=e.toneMapping);let Te={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Q_,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:P,envMap:F,envMapMode:F&&b.mapping,envMapCubeUVHeight:x,aoMap:te,lightMap:I,bumpMap:ne,normalMap:re,displacementMap:L,emissiveMap:R,normalMapObjectSpace:re&&i.normalMapType===1,normalMapTangentSpace:re&&i.normalMapType===0,metalnessMap:ie,roughnessMap:ae,anisotropy:z,anisotropyMap:de,clearcoat:oe,clearcoatMap:fe,clearcoatNormalMap:B,clearcoatRoughnessMap:pe,dispersion:se,iridescence:ce,iridescenceMap:V,iridescenceThicknessMap:me,sheen:le,sheenColorMap:H,sheenRoughnessMap:he,specularMap:U,specularColorMap:W,specularIntensityMap:ge,transmission:ue,transmissionMap:_e,thicknessMap:ve,gradientMap:ye,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:be,alphaTest:xe,alphaHash:Se,combine:i.combine,mapUv:ee&&m(i.map.channel),aoMapUv:te&&m(i.aoMap.channel),lightMapUv:I&&m(i.lightMap.channel),bumpMapUv:ne&&m(i.bumpMap.channel),normalMapUv:re&&m(i.normalMap.channel),displacementMapUv:L&&m(i.displacementMap.channel),emissiveMapUv:R&&m(i.emissiveMap.channel),metalnessMapUv:ie&&m(i.metalnessMap.channel),roughnessMapUv:ae&&m(i.roughnessMap.channel),anisotropyMapUv:de&&m(i.anisotropyMap.channel),clearcoatMapUv:fe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:B&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:V&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:me&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:H&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(i.sheenRoughnessMap.channel),specularMapUv:U&&m(i.specularMap.channel),specularColorMapUv:W&&m(i.specularColorMap.channel),specularIntensityMapUv:ge&&m(i.specularIntensityMap.channel),transmissionMapUv:_e&&m(i.transmissionMap.channel),thicknessMapUv:ve&&m(i.thicknessMap.channel),alphaMapUv:be&&m(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(re||z),vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!_.attributes.uv&&(ee||be),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&re===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:h.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:we,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Pv.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&Pv.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ce&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ce&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=CS[t];n=yx.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Xw(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function tT(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function nT(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function rT(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function iT(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||nT),r.length>1&&r.sort(t||rT),i.length>1&&i.sort(t||rT)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function aT(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new iT,e.set(t,[i])):n>=r.length?(i=new iT,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function oT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Z,color:new jy};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new jy,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new jy,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new jy,groundColor:new jy};break;case`RectAreaLight`:n={color:new jy,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=n,n}}}function sT(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tv};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tv};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tv,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var cT=0;function lT(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function uT(e){let t=new oT,n=sT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new Xv,o=new Xv;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(lT);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=cT++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function dT(e){let t=new uT(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function fT(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new dT(e),t.set(n,[a])):r>=i.length?(a=new dT(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var pT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,hT=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],gT=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],_T=new Xv,vT=new Z,yT=new Z;function bT(e,t,n){let r=new sx,i=new Tv,a=new Tv,o=new Gv,s=new wx,c=new Tx,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Sx({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tv},radius:{value:4}},vertexShader:pT,fragmentShader:mT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Db;m.setAttribute(`position`,new fb(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Xb(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Y(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Y(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new qv(i.x,i.y,{format:i_,type:Gg,minFilter:Fg,magFilter:Fg,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ux(i.x,i.y,Wg),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=e_,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mg,d.map.depthTexture.magFilter=Mg}else l.isPointLight?(d.map=new QS(i.x),d.map.depthTexture=new dx(i.x,Ug)):(d.map=new qv(i.x,i.y),d.map.depthTexture=new ux(i.x,i.y,Ug)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=e_,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Fg,d.map.depthTexture.magFilter=Fg):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mg,d.map.depthTexture.magFilter=Mg);d.camera.updateProjectionMatrix()}let g=d.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<g;t++){if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),vT.setFromMatrixPosition(l.matrixWorld),e.position.copy(vT),yT.copy(e.position),yT.add(hT[t]),e.up.copy(gT[t]),e.lookAt(yT),e.updateMatrixWorld(),n.makeTranslation(-vT.x,-vT.y,-vT.z),_T.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_T,e.coordinateSystem,e.reversedDepth)}else d.updateMatrices(l);r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new qv(i.x,i.y,{format:i_,type:Gg})),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xT(e,t){function n(){let t=!1,n=new Gv,r=null,i=new Gv(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mv[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new jy(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(ee)[1]),M=N>=1);let P=null,F={},te=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ne=new Gv().fromArray(te),re=new Gv().fromArray(I);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ie(e.DEPTH_TEST),o.setFunc(3),fe(!1),B(1),ie(e.CULL_FACE),ue(0);function ie(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ae(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function z(t,n){return d[t]===n?!1:(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function oe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function se(t){return m===t?!1:(e.useProgram(t),m=t,!0)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0){h===!0&&(ae(e.BLEND),h=!1);return}if(h===!1&&(ie(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:X(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:X(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:X(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:X(`WebGLState: Invalid blending: `,t);break}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}return}a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(ce[n],ce[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function de(t,n){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let r=t.side===1;n&&(r=!r),fe(r),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),V(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function B(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function pe(t){t!==O&&(M&&e.lineWidth(t),O=t)}function V(t,n,r){t?(ie(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ae(e.POLYGON_OFFSET_FILL)}function me(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)}function H(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function he(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function U(){let t=F[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function W(){try{e.compressedTexImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}}function _e(){try{e.texSubImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}}function ve(){try{e.texSubImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}}function ye(){try{e.compressedTexSubImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}}function xe(){try{e.texStorage2D(...arguments)}catch(e){X(`WebGLState:`,e)}}function Se(){try{e.texStorage3D(...arguments)}catch(e){X(`WebGLState:`,e)}}function Ce(){try{e.texImage2D(...arguments)}catch(e){X(`WebGLState:`,e)}}function we(){try{e.texImage3D(...arguments)}catch(e){X(`WebGLState:`,e)}}function Te(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))}function Ee(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))}function De(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Oe(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},P=null,F={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new jy(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,A=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ie,disable:ae,bindFramebuffer:z,drawBuffers:oe,useProgram:se,setBlending:ue,setMaterial:de,setFlipSided:fe,setCullFace:B,setLineWidth:pe,setPolygonOffset:V,setScissorTest:me,activeTexture:H,bindTexture:he,unbindTexture:U,compressedTexImage2D:W,compressedTexImage3D:ge,texImage2D:Ce,texImage3D:we,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:xe,texStorage3D:Se,texSubImage2D:_e,texSubImage3D:ve,compressedTexSubImage2D:ye,compressedTexSubImage3D:be,scissor:Te,viewport:Ee,reset:ke}}function ST(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Tv,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):ov(`canvas`)}function h(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);d===void 0&&(d=m(n,a));let o=t?m(n,a):d;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&Y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function g(e){return e.generateMipmaps}function _(t){e.generateMipmap(t)}function v(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];Y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(s=e.R11F_G11F_B10F)),r===e.RGBA){let t=o?$_:Pv.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function b(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function x(e,t){return g(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),w(t),t.isVideoTexture&&u.delete(t)}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),E(t)}function w(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}function E(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let D=0;function O(){D=0}function k(){let e=D;return e>=i.maxTextures&&Y(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),D+=1,e}function A(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function j(t,i){let a=r.get(t);if(t.isVideoTexture&&me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function M(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){R(a,t,i);return}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){R(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version){ie(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let P={[kg]:e.REPEAT,[Ag]:e.CLAMP_TO_EDGE,[jg]:e.MIRRORED_REPEAT},F={[Mg]:e.NEAREST,[Ng]:e.NEAREST_MIPMAP_NEAREST,[Pg]:e.NEAREST_MIPMAP_LINEAR,[Fg]:e.LINEAR,[Ig]:e.LINEAR_MIPMAP_NEAREST,[Lg]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Y(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=A(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function L(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=e.getParameter(e.UNPACK_ROW_LENGTH),l=e.getParameter(e.UNPACK_SKIP_PIXELS),u=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;e.pixelStorei(e.UNPACK_SKIP_PIXELS,u),e.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,c),e.pixelStorei(e.UNPACK_SKIP_PIXELS,l),e.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function R(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+s);let t=Pv.getPrimaries(Pv.workingColorSpace),r=o.colorSpace===``?null:Pv.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=h(o.image,!1,i.maxTextureSize);p=H(o,p);let m=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=y(o.internalFormat,m,v,o.colorSpace,o.isVideoTexture);I(c,o);let C,w=o.mipmaps,T=o.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=x(o,p);if(o.isDepthTexture)S=b(o.format===t_,o.type),E&&(T?n.texStorage2D(e.TEXTURE_2D,1,S,p.width,p.height):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,null));else if(o.isDataTexture)if(w.length>0){T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data);o.generateMipmaps=!1}else T?(E&&n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height),D&&L(o,p,m,v)):n.texImage2D(e.TEXTURE_2D,0,S,p.width,p.height,0,m,v,p.data);else if(o.isCompressedTexture)if(o.isCompressedArrayTexture){T&&E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,w[0].width,w[0].height,p.depth);for(let t=0,r=w.length;t<r;t++)if(C=w[t],o.format!==1023)if(m!==null)if(T){if(D)if(o.layerUpdates.size>0){let r=yS(C.width,C.height,o.format,o.type);for(let i of o.layerUpdates){let a=C.data.subarray(i*r/C.data.BYTES_PER_ELEMENT,(i+1)*r/C.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,C.width,C.height,1,m,a)}o.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,C.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,C.data,0,0);else Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else T?D&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,C.width,C.height,p.depth,m,v,C.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,S,C.width,C.height,p.depth,0,m,v,C.data)}else{T&&E&&n.texStorage2D(e.TEXTURE_2D,O,S,w[0].width,w[0].height);for(let t=0,r=w.length;t<r;t++)C=w[t],o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,v,C.data):n.texImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,m,v,C.data):m===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,C.width,C.height,m,C.data):n.compressedTexImage2D(e.TEXTURE_2D,t,S,C.width,C.height,0,C.data)}else if(o.isDataArrayTexture)if(T){if(E&&n.texStorage3D(e.TEXTURE_2D_ARRAY,O,S,p.width,p.height,p.depth),D)if(o.layerUpdates.size>0){let t=yS(p.width,p.height,o.format,o.type);for(let r of o.layerUpdates){let i=p.data.subarray(r*t/p.data.BYTES_PER_ELEMENT,(r+1)*t/p.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,p.width,p.height,1,m,v,i)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isData3DTexture)T?(E&&n.texStorage3D(e.TEXTURE_3D,O,S,p.width,p.height,p.depth),D&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,p.width,p.height,p.depth,m,v,p.data)):n.texImage3D(e.TEXTURE_3D,0,S,p.width,p.height,p.depth,0,m,v,p.data);else if(o.isFramebufferTexture){if(E)if(T)n.texStorage2D(e.TEXTURE_2D,O,S,p.width,p.height);else{let t=p.width,r=p.height;for(let i=0;i<O;i++)n.texImage2D(e.TEXTURE_2D,i,S,t,r,0,m,v,null),t>>=1,r>>=1}}else if(w.length>0){if(T&&E){let t=he(w[0]);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}for(let t=0,r=w.length;t<r;t++)C=w[t],T?D&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m,v,C):n.texImage2D(e.TEXTURE_2D,t,S,m,v,C);o.generateMipmaps=!1}else if(T){if(E){let t=he(p);n.texStorage2D(e.TEXTURE_2D,O,S,t.width,t.height)}D&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,m,v,p)}else n.texImage2D(e.TEXTURE_2D,0,S,m,v,p);g(o)&&_(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Pv.getPrimaries(Pv.workingColorSpace),r=o.colorSpace===``?null:Pv.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=h(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=H(o,m[e]);let v=m[0],b=a.convert(o.format,o.colorSpace),S=a.convert(o.type),C=y(o.internalFormat,b,S,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=x(o,v);I(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,v.width,v.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,b,S,i.data):b===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,b,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,b,S,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,b,S,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,b,S,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,b,S,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,b,S,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,b,S,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,b,S,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,b,S,i.image[t])}}}g(o)&&_(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function z(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=b(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;V(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,c,l,o.colorSpace);V(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,(!l.__webglTexture||i.depthTexture.image.width!==i.width||i.depthTexture.image.height!==i.height)&&(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,S)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),I(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else j(i.depthTexture,0);let u=l.__webglTexture,d=pe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)V(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`Unknown depthTexture format`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer)if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),z(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),z(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,i){let a=r.get(t);n!==void 0&&ae(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)}function le(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,C);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&V(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=y(r.internalFormat,i,o,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),z(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),I(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ae(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);g(i)&&_(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),I(c,a),ae(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),g(a)&&_(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),I(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ae(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);g(i)&&_(r),n.unbindTexture()}t.depthBuffer&&se(t)}function ue(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(g(a)){let t=v(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),_(t),n.unbindTexture()}}}let de=[],fe=[];function B(t){if(t.samples>0){if(V(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,fe.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(de.push(l),fe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function pe(e){return Math.min(i.maxSamples,e.samples)}function V(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function H(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Pv.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):X(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=O,this.setTexture2D=j,this.setTexture2DArray=M,this.setTexture3D=N,this.setTextureCube=ee,this.rebindTextures=ce,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=V,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function CT(e,t){function n(n,r=``){let i,a=Pv.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var wT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ET=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sx({vertexShader:wT,fragmentShader:TT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xb(new mx(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},DT=class extends hv{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ET,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Tv,C=null,w=new eS;w.viewport=new Gv;let T=new eS;T.viewport=new Gv;let E=[w,T],D=new aS,O=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ey,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ey,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ey,b[e]=t),t.getHandSpace()};function A(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function j(){r.removeEventListener(`select`,A),r.removeEventListener(`selectstart`,A),r.removeEventListener(`selectend`,A),r.removeEventListener(`squeeze`,A),r.removeEventListener(`squeezestart`,A),r.removeEventListener(`squeezeend`,A),r.removeEventListener(`end`,j),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}O=null,k=null,h.reset();for(let e in g)delete g[e];e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,A),r.addEventListener(`selectstart`,A),r.addEventListener(`selectend`,A),r.addEventListener(`squeeze`,A),r.addEventListener(`squeezestart`,A),r.addEventListener(`squeezeend`,A),r.addEventListener(`end`,j),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?t_:e_,a=_.stencil?Jg:Ug);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new qv(d.textureWidth,d.textureHeight,{format:$g,type:Rg,depthTexture:new ux(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new qv(f.framebufferWidth,f.framebufferHeight,{format:$g,type:Rg,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let N=new Z,ee=new Z;function P(e,t,n){N.setFromMatrixPosition(t.matrixWorld),ee.setFromMatrixPosition(n.matrixWorld);let r=N.distanceTo(ee),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function F(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),D.near=T.near=w.near=t,D.far=T.far=w.far=n,(O!==D.near||k!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,k=D.far),D.layers.mask=e.layers.mask|6,w.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;let i=e.parent,a=D.cameras;F(D,i);for(let e=0;e<a.length;e++)F(a[e],i);a.length===2?P(D,w,T):D.projectionMatrix.copy(w.projectionMatrix),te(e,D,i)};function te(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=vv*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(D)},this.getCameraTexture=function(e){return g[e]};let I=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==D.cameras.length&&(D.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=E[n];o===void 0&&(o=new eS,o.layers.enable(n),o.viewport=new Gv,E[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(D.matrix.copy(o.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),i===!0&&D.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fx,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new xS;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},OT=new oy,kT=new Xv;function AT(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,vx(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,OT.copy(o),OT.x*=-1,OT.y*=-1,OT.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(OT.y*=-1,OT.z*=-1),e.envMapRotation.value.setFromMatrix4(kT.makeRotationFromEuler(OT)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function jT(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return X(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):Y(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var MT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),NT=null;function PT(){return NT===null&&(NT=new $b(MT,16,16,i_,Gg),NT.name=`DFG_LUT`,NT.minFilter=Fg,NT.magFilter=Fg,NT.wrapS=Ag,NT.wrapT=Ag,NT.generateMipmaps=!1,NT.needsUpdate=!0),NT}var FT=class{constructor(e={}){let{canvas:t=sv(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rg}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([o_,a_,r_]),g=new Set([Rg,Ug,Vg,Jg,Kg,qg]),_=new Uint32Array(4),v=new Int32Array(4),y=null,b=null,x=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,T=!1;this._outputColorSpace=Z_;let E=0,D=0,O=null,k=-1,A=null,j=new Gv,M=new Gv,N=null,ee=new jy(0),P=0,F=t.width,te=t.height,I=1,ne=null,re=null,L=new Gv(0,0,F,te),R=new Gv(0,0,F,te),ie=!1,ae=new sx,z=!1,oe=!1,se=new Xv,ce=new Z,le=new Gv,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function fe(){return O===null?I:1}let B=n;function pe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r183`),t.addEventListener(`webglcontextlost`,Fe,!1),t.addEventListener(`webglcontextrestored`,Ie,!1),t.addEventListener(`webglcontextcreationerror`,Le,!1),B===null){let t=`webgl2`;if(B=pe(t,e),B===null)throw pe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw X(`WebGLRenderer: `+e.message),e}let V,me,H,he,U,W,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me;function Ne(){V=new eC(B),V.init(),Ae=new CT(B,V),me=new AS(B,V,e,Ae),H=new xT(B,V),me.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),he=new rC(B),U=new tT,W=new ST(B,V,H,U,me,Ae,he),ge=new $S(w),_e=new SS(B),je=new OS(B,_e),ve=new tC(B,_e,he,je),ye=new aC(B,ve,_e,je,he),De=new iC(B,me,W),we=new jS(U),be=new eT(w,ge,V,me,je,we),xe=new AT(w,U),Se=new aT,Ce=new fT(V),Ee=new DS(w,ge,H,ye,p,s),Te=new bT(w,ye,me),Me=new jT(B,he,me,H),Oe=new kS(B,V,he),ke=new nC(B,V,he),he.programs=be.programs,w.capabilities=me,w.extensions=V,w.properties=U,w.renderLists=Se,w.shadowMap=Te,w.state=H,w.info=he}Ne(),m!==1009&&(C=new sC(m,t.width,t.height,r,i));let Pe=new DT(w,B);this.xr=Pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=V.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=V.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(F,te,!1))},this.getSize=function(e){return e.set(F,te)},this.setSize=function(e,n,r=!0){if(Pe.isPresenting){Y(`WebGLRenderer: Can't change size while VR device is presenting.`);return}F=e,te=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(F*I,te*I).floor()},this.setDrawingBufferSize=function(e,n,r){F=e,te=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){console.error(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){console.warn(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}C.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(j)},this.getViewport=function(e){return e.copy(L)},this.setViewport=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),H.viewport(j.copy(L).multiplyScalar(I).round())},this.getScissor=function(e){return e.copy(R)},this.setScissor=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),H.scissor(M.copy(R).multiplyScalar(I).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){H.setScissorTest(ie=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(O!==null){let t=O.texture.format;e=h.has(t)}if(e){let e=O.texture.type,t=g.has(e),n=Ee.getClearColor(),r=Ee.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Fe,!1),t.removeEventListener(`webglcontextrestored`,Ie,!1),t.removeEventListener(`webglcontextcreationerror`,Le,!1),Ee.dispose(),Se.dispose(),Ce.dispose(),U.dispose(),ge.dispose(),ye.dispose(),je.dispose(),Me.dispose(),be.dispose(),Pe.dispose(),Pe.removeEventListener(`sessionstart`,We),Pe.removeEventListener(`sessionend`,Ge),Ke.stop()};function Fe(e){e.preventDefault(),uv(`WebGLRenderer: Context Lost.`),T=!0}function Ie(){uv(`WebGLRenderer: Context Restored.`),T=!1;let e=he.autoReset,t=Te.enabled,n=Te.autoUpdate,r=Te.needsUpdate,i=Te.type;Ne(),he.autoReset=e,Te.enabled=t,Te.autoUpdate=n,Te.needsUpdate=r,Te.type=i}function Le(e){X(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Re(e){let t=e.target;t.removeEventListener(`dispose`,Re),ze(t)}function ze(e){Be(e),U.remove(e)}function Be(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){be.releaseProgram(e)}),e.isShaderMaterial&&be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=tt(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;je.setup(i,r,s,n,c);let h,g=Oe;if(c!==null&&(h=_e.get(c),g=ke,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*fe()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*fe()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh)if(i._multiDrawInstances!==null)fv(`WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(V.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?_e.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ve(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Qe(e,t,n),e.side=0,e.needsUpdate=!0,Qe(e,t,n),e.side=2):Qe(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),b=Ce.get(n),b.init(t),S.push(b),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(b.pushLight(e),e.castShadow&&b.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(b.pushLight(e),e.castShadow&&b.pushShadow(e))}),b.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Ve(a,n,e),r.add(a)}else Ve(t,n,e),r.add(t)}),b=S.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){U.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}V.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let He=null;function Ue(e){He&&He(e)}function We(){Ke.stop()}function Ge(){Ke.start()}let Ke=new xS;Ke.setAnimationLoop(Ue),typeof self<`u`&&Ke.setContext(self),this.setAnimationLoop=function(e){He=e,Pe.setAnimationLoop(e),e===null?Ke.stop():Ke.start()},Pe.addEventListener(`sessionstart`,We),Pe.addEventListener(`sessionend`,Ge),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){X(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(T===!0)return;let n=Pe.enabled===!0&&Pe.isPresenting===!0,r=C!==null&&(O===null||n)&&C.begin(w,O);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(t),t=Pe.getCamera()),e.isScene===!0&&e.onBeforeRender(w,e,t,O),b=Ce.get(e,S.length),b.init(t),S.push(b),se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ae.setFromProjectionMatrix(se,rv,t.reversedDepth),oe=this.localClippingEnabled,z=we.init(this.clippingPlanes,oe),y=Se.get(e,x.length),y.init(),x.push(y),Pe.enabled===!0&&Pe.isPresenting===!0){let e=w.xr.getDepthSensingMesh();e!==null&&qe(e,t,-1/0,w.sortObjects)}qe(e,t,0,w.sortObjects),y.finish(),w.sortObjects===!0&&y.sort(ne,re),de=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,de&&Ee.addToRenderList(y,e),this.info.render.frame++,z===!0&&we.beginShadows();let i=b.state.shadowsArray;if(Te.render(i,e,t),z===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&C.hasRenderPass())===!1){let n=y.opaque,r=y.transmissive;if(b.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ye(n,r,e,a)}de&&Ee.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Je(y,e,n,n.viewport)}}else r.length>0&&Ye(n,r,e,t),de&&Ee.render(e),Je(y,e,t)}O!==null&&D===0&&(W.updateMultisampleRenderTarget(O),W.updateRenderTargetMipmap(O)),r&&C.end(w),e.isScene===!0&&e.onAfterRender(w,e,t),je.resetDefaultState(),k=-1,A=null,S.pop(),S.length>0?(b=S[S.length-1],z===!0&&we.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,x.pop(),y=x.length>0?x[x.length-1]:null};function qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)b.pushLight(e),e.castShadow&&b.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ae.intersectsSprite(e)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(se);let t=ye.update(e),i=e.material;i.visible&&y.push(e,t,i,n,le.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ae.intersectsObject(e))){let t=ye.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),le.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(se)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&y.push(e,t,s,n,le.z,o)}}else i.visible&&y.push(e,t,i,n,le.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)qe(i[e],t,n,r)}function Je(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;b.setupLightsView(n),z===!0&&we.setGlobalState(w.clippingPlanes,n),r&&H.viewport(j.copy(r)),i.length>0&&Xe(i,t,n),a.length>0&&Xe(a,t,n),o.length>0&&Xe(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Ye(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[r.id]===void 0){let e=V.has(`EXT_color_buffer_half_float`)||V.has(`EXT_color_buffer_float`);b.state.transmissionRenderTarget[r.id]=new qv(1,1,{generateMipmaps:!0,type:e?Gg:Rg,minFilter:Lg,samples:Math.max(4,me.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pv.workingColorSpace})}let a=b.state.transmissionRenderTarget[r.id],o=r.viewport||j;a.setSize(o.z*w.transmissionResolutionScale,o.w*w.transmissionResolutionScale);let s=w.getRenderTarget(),c=w.getActiveCubeFace(),l=w.getActiveMipmapLevel();w.setRenderTarget(a),w.getClearColor(ee),P=w.getClearAlpha(),P<1&&w.setClearColor(16777215,.5),w.clear(),de&&Ee.render(n);let u=w.toneMapping;w.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),b.setupLightsView(r),z===!0&&we.setGlobalState(w.clippingPlanes,r),Xe(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),V.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ze(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}w.setRenderTarget(s,c,l),w.setClearColor(ee,P),d!==void 0&&(r.viewport=d),w.toneMapping=u}function Xe(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ze(o,t,n,s,l,c)}}function Ze(e,t,n,r,i,a){e.onBeforeRender(w,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(w,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,w.renderBufferDirect(n,t,r,i,e,a),i.side=2):w.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(w,t,n,r,i,a)}function Qe(e,t,n){t.isScene!==!0&&(t=ue);let r=U.get(e),i=b.state.lights,a=b.state.shadowsArray,o=i.state.version,s=be.getParameters(e,i.state,a,t,n),c=be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Re),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return et(e,s),d}else s.uniforms=be.getUniforms(e),e.onBeforeCompile(s,w),d=be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=we.uniform),et(e,s),r.needsLights=rt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=d,r.uniformsList=null,d}function $e(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mw.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function et(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tt(e,t,n,r,i){t.isScene!==!0&&(t=ue),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=O===null?w.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Q_,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(h=w.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),y=b.state.lights;if(z===!0&&(oe===!0||e!==A)){let t=e===A&&r.id===k;we.setState(r,e,t)}let x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?x=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==we.numPlanes||v.numIntersection!==we.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h?v.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,v.__version=r.version);let S=v.currentProgram;x===!0&&(S=Qe(r,t,i));let C=!1,T=!1,E=!1,D=S.getUniforms(),j=v.uniforms;if(H.useProgram(S.program)&&(C=!0,T=!0,E=!0),r.id!==k&&(k=r.id,T=!0),C||A!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(B,`projectionMatrix`,e.projectionMatrix),D.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(B,ce.setFromMatrixPosition(e.matrixWorld)),me.logarithmicDepthBuffer&&D.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),A!==e&&(A=e,T=!0,E=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&D.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,W),y.state.spotShadowMap.length>0&&D.setValue(B,`spotShadowMap`,y.state.spotShadowMap,W),y.state.pointShadowMap.length>0&&D.setValue(B,`pointShadowMap`,y.state.pointShadowMap,W)),i.isSkinnedMesh){D.setOptional(B,i,`bindMatrix`),D.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(B,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(D.setOptional(B,i,`batchingTexture`),D.setValue(B,`batchingTexture`,i._matricesTexture,W),D.setOptional(B,i,`batchingIdTexture`),D.setValue(B,`batchingIdTexture`,i._indirectTexture,W),D.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(B,`batchingColorTexture`,i._colorsTexture,W));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&De.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=PT()),T&&(D.setValue(B,`toneMappingExposure`,w.toneMappingExposure),v.needsLights&&nt(j,E),a&&r.fog===!0&&xe.refreshFogUniforms(j,a),xe.refreshMaterialUniforms(j,r,I,te,b.state.transmissionRenderTarget[e.id]),mw.upload(B,$e(v),j,W)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mw.upload(B,$e(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(B,`center`,i.center),D.setValue(B,`modelViewMatrix`,i.modelViewMatrix),D.setValue(B,`normalMatrix`,i.normalMatrix),D.setValue(B,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Me.update(n,S),Me.bind(n,S)}}return S}function nt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function rt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let it=B.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){O=e,E=t,D=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),j.copy(e.viewport),M.copy(e.scissor),N=e.scissorTest,H.viewport(j),H.scissor(M),H.setScissorTest(N),k=-1;return}else if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,j.copy(e.viewport),M.copy(e.scissor),N=e.scissorTest}else j.copy(L).multiplyScalar(I).floor(),M.copy(R).multiplyScalar(I).floor(),N=ie;if(n!==0&&(r=it),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(j),H.scissor(M),H.setScissorTest(N),i){let r=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}k=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!me.textureFormatReadable(c)){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!me.textureTypeReadable(l)){X(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ae.convert(c),Ae.convert(l),a)}finally{let e=O===null?null:U.get(O).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!me.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!me.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ae.convert(l),Ae.convert(u),0);let f=O===null?null:U.get(O).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pv(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()};let at=B.createFramebuffer(),ot=B.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ae.convert(t.format),_=Ae.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(B.UNPACK_ROW_LENGTH),b=B.getParameter(B.UNPACK_IMAGE_HEIGHT),x=B.getParameter(B.UNPACK_SKIP_PIXELS),S=B.getParameter(B.UNPACK_SKIP_ROWS),C=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,l),B.pixelStorei(B.UNPACK_SKIP_ROWS,u),B.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,at),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,ot);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(B.UNPACK_ROW_LENGTH,y),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(B.UNPACK_SKIP_PIXELS,x),B.pixelStorei(B.UNPACK_SKIP_ROWS,S),B.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){E=0,D=0,O=null,H.reset(),je.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return rv}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pv._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pv._getUnpackColorSpace()}},IT=class{target;bind(e){this.target=e,this.updateTarget()}updateTarget(){this.target&&(this.target.value=this.getTexture())}},LT=class extends IT{textureProvider;fallbackTexture;constructor(e){super(),this.textureProvider=e,this.fallbackTexture=new $b(new Uint8Array([0,0,0,255]),1,1,$g),this.fallbackTexture.needsUpdate=!0}setTextureProvider(e){this.textureProvider=e,this.updateTarget()}getTexture(){return(this.textureProvider?this.textureProvider():null)||this.fallbackTexture}setData(e,t){}update(){if(this.textureProvider&&this.target){let e=this.textureProvider()||this.fallbackTexture;this.target.value!==e&&(this.target.value=e)}}dispose(){this.textureProvider=void 0,this.fallbackTexture.dispose()}},RT=class{name;type;uniformKind;constructor(e,t,n){this.name=e,this.type=t,this.uniformKind=n}update(){}dispose(){}};function zT(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function BT(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}function VT(){return!!(globalThis||window).isTauri}var HT;(function(e){e.WINDOW_RESIZED=`tauri://resize`,e.WINDOW_MOVED=`tauri://move`,e.WINDOW_CLOSE_REQUESTED=`tauri://close-requested`,e.WINDOW_DESTROYED=`tauri://destroyed`,e.WINDOW_FOCUS=`tauri://focus`,e.WINDOW_BLUR=`tauri://blur`,e.WINDOW_SCALE_FACTOR_CHANGED=`tauri://scale-change`,e.WINDOW_THEME_CHANGED=`tauri://theme-changed`,e.WINDOW_CREATED=`tauri://window-created`,e.WINDOW_SUSPENDED=`tauri://suspended`,e.WINDOW_RESUMED=`tauri://resumed`,e.WEBVIEW_CREATED=`tauri://webview-created`,e.DRAG_ENTER=`tauri://drag-enter`,e.DRAG_OVER=`tauri://drag-over`,e.DRAG_DROP=`tauri://drag-drop`,e.DRAG_LEAVE=`tauri://drag-leave`})(HT||={});async function UT(e,t){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,t),await BT(`plugin:event|unlisten`,{event:e,eventId:t})}async function WT(e,t,n){return BT(`plugin:event|listen`,{event:e,target:typeof n?.target==`string`?{kind:`AnyLabel`,label:n.target}:n?.target??{kind:`Any`},handler:zT(t)}).then(t=>async()=>UT(e,t))}var GT=class e{static instanceRef;subscribers=new Map;unlistenOsc;isListening=!1;defaultPort=9e3;isDesktop;constructor(){this.isDesktop=typeof window<`u`&&VT(),e.instanceRef=this}static getInstance(){return e.instanceRef}get isDesktopRuntime(){return this.isDesktop}get isOscActive(){return this.isListening}get subscriberCount(){return this.subscribers.size}get port(){return this.defaultPort}registerOscSubscriber(e,t,n){this.subscribers.set(e,{address:t,callback:n}),this.subscribers.size>0&&!this.isListening&&this.startOscListening()}updateOscAddress(e,t){let n=this.subscribers.get(e);n&&(n.address=t)}unregisterOscSubscriber(e){this.subscribers.delete(e),this.subscribers.size===0&&this.isListening&&this.stopOscListening()}async startOscListening(){if(!(!this.isDesktop||this.isListening)){this.isListening=!0;try{await BT(`start_osc`,{port:this.defaultPort}),this.unlistenOsc=await WT(`osc-event`,e=>{this.handleOscEvent(e.payload)})}catch(e){console.error(`[ConnectionsManager] Failed to start OSC listener:`,e),this.isListening=!1}}}async stopOscListening(){if(this.isListening&&(this.isListening=!1,this.unlistenOsc&&=(this.unlistenOsc(),void 0),this.isDesktop))try{await BT(`stop_osc`)}catch(e){console.error(`[ConnectionsManager] Failed to stop OSC listener:`,e)}}handleOscEvent(e){if(!e||!e.address)return;let t=(e.args||[]).map(e=>{if(typeof e==`number`)return e;if(typeof e==`boolean`)return e?1:0;let t=parseFloat(String(e));return isNaN(t)?0:t});for(let n of this.subscribers.values())n.address===e.address&&n.callback(t)}},KT=class{static isOscCapable(e){return`osc`in e}static enableOsc(e,t,n){if(!e||!this.isOscCapable(e))return;let r=GT.getInstance(),i=r?.isDesktopRuntime??!1;e.osc.enabled=t&&i,e.osc.address=n,r&&i&&(e.osc.enabled&&e.osc.callback?r.registerOscSubscriber(e.name,e.osc.address,e.osc.callback):r.unregisterOscSubscriber(e.name))}static setOscAddress(e,t){!e||!this.isOscCapable(e)||(e.osc.address=t,e.osc.enabled&&GT.getInstance()?.updateOscAddress(e.name,t))}static isOscEnabled(e){return!e||!this.isOscCapable(e)?!1:e.osc.enabled}static getOscAddress(e){return!e||!this.isOscCapable(e)?e?`/${e.name}`:``:e.osc.address}static cleanup(e){this.isOscCapable(e)&&e.osc.enabled&&(GT.getInstance()?.unregisterOscSubscriber(e.name),e.osc.enabled=!1)}},qT=class extends RT{threeUniform;osc;constructor(e,t=0,n=`float`){super(e,n,`scalar`),this.threeUniform={value:t},this.osc={address:`/${e}`,enabled:!1,callback:e=>{this.setValue(e[0]??0,`osc`)}}}setValue(e,t){let n=typeof e==`number`?e:Number(e)||0;if(this.threeUniform.value=n,t===`manual`){let e=`uniform_${this.name}`,t=Rn.getNodeDef(e);t?.outputs?.[0]&&(t.outputs[0].default_value=String(n))}}},JT=class extends RT{componentCount;threeUniform;osc;constructor(e,t,n,r=`vec${t}`){super(e,r,`vector`),this.componentCount=t,this.threeUniform={value:this.createThreeVector(t,n)},this.osc={address:`/${e}`,enabled:!1,callback:e=>{let t=[];for(let n=0;n<this.componentCount;n++)t.push(e[n]??0);this.setValue(t,`osc`)}}}getComponentCount(){return this.componentCount}setValues(...e){this.threeUniform.value.fromArray(e)}setValue(e,t){if(this.threeUniform.value.fromArray(e),t===`manual`){let t=`uniform_${this.name}`,n=Rn.getNodeDef(t);n?.outputs?.[0]&&(n.outputs[0].default_value=e.join(`|`))}}createThreeVector(e,t=[]){let n=[t[0]??0,t[1]??0,t[2]??0,t[3]??0];switch(e){case 2:return new Tv(n[0],n[1]);case 3:return new Z(n[0],n[1],n[2]);case 4:return new Gv(n[0],n[1],n[2],n[3]);default:throw Error(`Unsupported vector uniform component count: ${e}`)}}},YT=class extends IT{texture;loader=new Kx;imageSrc=null;constructor(){super(),this.texture=new $b(new Uint8Array([0,0,0,255]),1,1,$g),this.texture.needsUpdate=!0}loadFromUrl(e,t){this.imageSrc=e,this.loader.load(e,e=>{this.texture.dispose(),this.texture=e,this.texture.wrapS=kg,this.texture.wrapT=kg,this.texture.minFilter=Fg,this.texture.magFilter=Fg,this.texture.needsUpdate=!0,this.updateTarget(),t?.()},void 0,e=>{console.error(`[ImageSampler] Error loading image texture:`,e)})}getImageSrc(){return this.imageSrc}getTexture(){return this.texture}setData(e){typeof e==`string`&&e&&this.loadFromUrl(e)}update(){}dispose(){this.texture.dispose()}},XT=class extends IT{audioContext=null;analyser=null;sourceNode=null;audioElement=null;texture;dataArray;timeArray;textureData;isPlaying=!1;audioSrcName=null;url=``;constructor(){super(),this.textureData=new Uint8Array(512*2*4),this.dataArray=new Uint8Array(new ArrayBuffer(512)),this.timeArray=new Uint8Array(new ArrayBuffer(512)),this.texture=new $b(this.textureData,512,2,$g,Rg),this.texture.minFilter=Fg,this.texture.magFilter=Fg,this.texture.wrapS=Ag,this.texture.wrapT=Ag,this.texture.needsUpdate=!0}initAudioContext(){this.audioContext||=new(window.AudioContext||window.webkitAudioContext),this.audioContext.state===`suspended`&&this.audioContext.resume()}ensureAudioPipeline(){this.initAudioContext(),this.audioElement||(this.audioElement=new Audio,this.audioElement.crossOrigin=`anonymous`,this.audioElement.loop=!0),this.audioContext&&!this.sourceNode&&(this.analyser=this.audioContext.createAnalyser(),this.analyser.fftSize=1024,this.sourceNode=this.audioContext.createMediaElementSource(this.audioElement),this.sourceNode.connect(this.analyser),this.analyser.connect(this.audioContext.destination))}loadFromUrl(e,t){this.url!==e&&(this.url=e,this.ensureAudioPipeline(),this.audioElement&&(this.audioElement.pause(),this.audioElement.src=e,this.audioElement.load()),this.isPlaying=!1,this.updateTarget(),t?.())}play(){if(!this.audioElement)return;this.initAudioContext();let e=this.audioElement.play();e===void 0?this.isPlaying=!0:e.then(()=>{this.isPlaying=!0}).catch(e=>{console.warn(`[AudioSampler] Play error:`,e),this.isPlaying=!1})}pause(){this.audioElement&&(this.audioElement.pause(),this.isPlaying=!1)}togglePlay(){this.isPlaying?this.pause():this.play()}getIsPlaying(){return this.isPlaying}getAudioSrcName(){return this.audioSrcName}getTexture(){return this.texture}setData(e,t){t===`play`?this.play():t===`pause`&&this.pause(),e&&this.loadFromUrl(e)}update(){if(this.analyser){this.analyser.getByteFrequencyData(this.dataArray),this.analyser.getByteTimeDomainData(this.timeArray);for(let e=0;e<512;e++){let t=this.dataArray[e]??0,n=e*4;this.textureData[n]=t,this.textureData[n+1]=t,this.textureData[n+2]=t,this.textureData[n+3]=255;let r=this.timeArray[e]??128,i=(512+e)*4;this.textureData[i]=r,this.textureData[i+1]=r,this.textureData[i+2]=r,this.textureData[i+3]=255}this.texture.needsUpdate=!0}}dispose(){this.audioElement&&=(this.audioElement.pause(),this.audioElement.src=``,null),this.sourceNode&&=(this.sourceNode.disconnect(),null),this.analyser&&=(this.analyser.disconnect(),null),this.audioContext&&=(this.audioContext.close(),null),this.texture.dispose()}},ZT=class extends IT{videoElement=null;videoTexture=null;fallbackTexture;stream=null;isActive=!1;errorState=null;constructor(){super(),this.fallbackTexture=new $b(new Uint8Array([0,0,0,255]),1,1,$g),this.fallbackTexture.needsUpdate=!0}async startCamera(){if(!this.isActive){this.errorState=null;try{this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720}}}),this.videoElement=document.createElement(`video`),this.videoElement.autoplay=!0,this.videoElement.playsInline=!0,this.videoElement.muted=!0,this.videoElement.srcObject=this.stream,await this.videoElement.play(),this.videoTexture=new cx(this.videoElement),this.videoTexture.minFilter=Fg,this.videoTexture.magFilter=Fg,this.videoTexture.format=$g,this.isActive=!0,this.updateTarget()}catch(e){console.error(`[CameraSampler] Failed to access camera:`,e),this.errorState=e?.message||`Cámara no accesible`,this.isActive=!1}}}stopCamera(){this.stream&&=(this.stream.getTracks().forEach(e=>e.stop()),null),this.videoElement&&=(this.videoElement.pause(),this.videoElement.srcObject=null,null),this.videoTexture&&=(this.videoTexture.dispose(),null),this.isActive=!1,this.updateTarget()}toggleCamera(){this.isActive?this.stopCamera():this.startCamera()}getIsActive(){return this.isActive}getErrorState(){return this.errorState}getTexture(){return this.videoTexture||this.fallbackTexture}setData(e,t){t===`active`?this.startCamera():t===`inactive`&&this.stopCamera()}update(){this.videoTexture&&this.isActive&&(this.videoTexture.needsUpdate=!0)}dispose(){this.stopCamera(),this.fallbackTexture.dispose()}},QT=class extends IT{audioContext=null;analyser=null;streamNode=null;stream=null;texture;dataArray;timeArray;textureData;isActive=!1;errorState=null;currentLevel=0;constructor(){super(),this.textureData=new Uint8Array(512*2*4),this.dataArray=new Uint8Array(new ArrayBuffer(512)),this.timeArray=new Uint8Array(new ArrayBuffer(512)),this.texture=new $b(this.textureData,512,2,$g,Rg),this.texture.minFilter=Fg,this.texture.magFilter=Fg,this.texture.wrapS=Ag,this.texture.wrapT=Ag,this.texture.needsUpdate=!0}async startMicrophone(){if(!this.isActive){this.errorState=null;try{this.stream=await navigator.mediaDevices.getUserMedia({audio:!0}),this.audioContext=new(window.AudioContext||window.webkitAudioContext),this.audioContext.state===`suspended`&&await this.audioContext.resume(),this.analyser=this.audioContext.createAnalyser(),this.analyser.fftSize=1024,this.streamNode=this.audioContext.createMediaStreamSource(this.stream),this.streamNode.connect(this.analyser),this.isActive=!0,this.updateTarget()}catch(e){console.error(`[MicrophoneSampler] Failed to access microphone:`,e),this.errorState=e?.message||`Micrófono no accesible`,this.isActive=!1}}}stopMicrophone(){this.stream&&=(this.stream.getTracks().forEach(e=>e.stop()),null),this.streamNode&&=(this.streamNode.disconnect(),null),this.audioContext&&=(this.audioContext.close(),null),this.analyser=null,this.isActive=!1,this.currentLevel=0,this.updateTarget()}toggleMicrophone(){this.isActive?this.stopMicrophone():this.startMicrophone()}getIsActive(){return this.isActive}getErrorState(){return this.errorState}getCurrentLevel(){return this.currentLevel}getTexture(){return this.texture}setData(e,t){t===`active`?this.startMicrophone():t===`inactive`&&this.stopMicrophone()}update(){if(!this.analyser||!this.isActive)return;this.analyser.getByteFrequencyData(this.dataArray),this.analyser.getByteTimeDomainData(this.timeArray);let e=0;for(let t=0;t<512;t++){let n=this.dataArray[t]??0;e+=n;let r=t*4;this.textureData[r]=n,this.textureData[r+1]=n,this.textureData[r+2]=n,this.textureData[r+3]=255;let i=this.timeArray[t]??128,a=(512+t)*4;this.textureData[a]=i,this.textureData[a+1]=i,this.textureData[a+2]=i,this.textureData[a+3]=255}this.currentLevel=Math.round(e/512/255*100),this.texture.needsUpdate=!0}dispose(){this.stopMicrophone(),this.texture.dispose()}},$T=class{static create(e){switch(e){case`camera`:return new ZT;case`mic`:return new QT;case`audio`:return new XT;case`feedback`:return new LT;default:return new YT}}},eE=class e extends RT{threeUniform;sampler;static fallbackTexture;constructor(t,n=`image`,r,i=`sampler`){super(t,i,`sampler`),this.threeUniform={value:e.getFallbackTexture()},this.sampler=$T.create(n),this.sampler.bind(this.threeUniform),r!=null&&this.setValue(r)}static getFallbackTexture(){return e.fallbackTexture||(e.fallbackTexture=new $b(new Uint8Array([0,0,0,255]),1,1,$g),e.fallbackTexture.needsUpdate=!0),e.fallbackTexture}setValue(e,t,n){e!=null&&this.sampler.setData(e,n)}update(){this.sampler.update()}dispose(){this.sampler.dispose()}},tE=class{static create(e){let{name:t,type:n,uniformKind:r,componentCount:i,value:a,subType:o}=e;switch(r){case`sampler`:return new eE(t,o??`image`,a??void 0,n);case`scalar`:return new qT(t,typeof a==`number`?a:0,n);case`vector`:if(!i)throw Error(`Vector uniform "${t}" requires a componentCount`);return new JT(t,i,Array.isArray(a)?a:void 0,n)}}},nE=new Set([`u_resolution`,`u_time`,`u_mouse`,`u_camera`,`u_mic`,`u_feedback`]),rE=new class{definitions=new Map;onStructureChange;constructor(e){this.onStructureChange=e,this.initDefaultUniforms(),this.subscribeToEvents()}setOnStructureChange(e){this.onStructureChange=e}initDefaultUniforms(){let e=new qT(`u_time`,0),t=new JT(`u_mouse`,2,[.5,.5],`vec2`),n=new eE(`u_camera`,`camera`),r=new eE(`u_mic`,`mic`),i=new eE(`u_feedback`,`feedback`);this.definitions.set(`u_time`,e),this.definitions.set(`u_mouse`,t),this.definitions.set(`u_camera`,n),this.definitions.set(`u_mic`,r),this.definitions.set(`u_feedback`,i)}setFeedbackTextureProvider(e){let t=this.definitions.get(`u_feedback`);t instanceof eE&&t.sampler instanceof LT&&t.sampler.setTextureProvider(e)}getUniforms(e){let t={};for(let[e,n]of this.definitions)t[e]=n.threeUniform;for(let[n,r]of Object.entries(e))t[n]=r;return t}setMouse(e,t){let n=this.definitions.get(`u_mouse`);n instanceof JT&&n.setValues(e,t)}setTime(e){let t=this.definitions.get(`u_time`);t instanceof qT&&t.setValue(e)}subscribeToEvents(){Zf.subscribe(Xf.UPDATE_UNIFORM,e=>{if(!e||!e.name)return;let{name:t,value:n,state:r,source:i}=e;this.hasUniform(t)&&this.setUniformValue(t,n,i,r)})}addUniform(e){if(nE.has(e.name))return;let t=tE.create(e);this.definitions.set(e.name,t),this.onStructureChange?.()}removeUniform(e){if(nE.has(e))return;let t=this.definitions.get(e);t&&(KT.cleanup(t),t.dispose(),this.definitions.delete(e),this.onStructureChange?.())}enableOsc(e,t,n){KT.enableOsc(this.definitions.get(e),t,n)}setOscAddress(e,t){KT.setOscAddress(this.definitions.get(e),t)}isOscEnabled(e){return KT.isOscEnabled(this.definitions.get(e))}getOscAddress(e){return KT.getOscAddress(this.definitions.get(e))}setUniformValue(e,t,n,r){let i=this.definitions.get(e);i&&i.setValue(t,n,r)}setUniforms(e){let t=new Set(e.map(e=>e.name));for(let e of Array.from(this.definitions.keys()))t.has(e)||this.removeUniform(e);for(let t of e){if(nE.has(t.name))continue;let e=this.definitions.get(t.name);!e||e.type!==t.type||e.uniformKind!==t.uniformKind?this.addUniform(t):t.value!==void 0&&this.setUniformValue(t.name,t.value)}}hasUniform(e){return this.definitions.has(e)}updateSamplers(){for(let e of this.definitions.values())e.update()}},iE=class{renderTargetA;renderTargetB;currentReadTarget;currentWriteTarget;displayScene;displayCamera;displayMaterial;displayMesh;constructor(e,t,n=1){let r=Math.max(1,Math.floor(e*n)),i=Math.max(1,Math.floor(t*n)),a={minFilter:Fg,magFilter:Fg,format:$g,type:Gg,depthBuffer:!1,stencilBuffer:!1};this.renderTargetA=new qv(r,i,a),this.renderTargetB=new qv(r,i,a),this.currentReadTarget=this.renderTargetA,this.currentWriteTarget=this.renderTargetB,this.displayScene=new Ny,this.displayCamera=new tS(-1,1,1,-1,.1,10),this.displayCamera.position.z=1,this.displayMaterial=new Sx({vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          gl_FragColor = texture2D(tDiffuse, vUv);
        }
      `,uniforms:{tDiffuse:{value:this.renderTargetB.texture}},depthTest:!1,depthWrite:!1,blending:0}),this.displayMesh=new Xb(new mx(2,2),this.displayMaterial),this.displayMesh.frustumCulled=!1,this.displayScene.add(this.displayMesh)}getWriteTarget(){return this.currentWriteTarget}getReadTarget(){return this.currentReadTarget}getTexture(){return this.currentReadTarget.texture}present(e){e.setRenderTarget(null),this.displayMaterial.uniforms.tDiffuse.value=this.currentWriteTarget.texture,e.render(this.displayScene,this.displayCamera);let t=this.currentReadTarget;this.currentReadTarget=this.currentWriteTarget,this.currentWriteTarget=t}setSize(e,t,n=1){let r=Math.max(1,Math.floor(e*n)),i=Math.max(1,Math.floor(t*n));this.renderTargetA.setSize(r,i),this.renderTargetB.setSize(r,i)}dispose(){this.displayMesh.geometry.dispose(),this.displayMaterial.dispose(),this.renderTargetA.dispose(),this.renderTargetB.dispose()}},aE=class{canvas;renderer;scene;camera;geometry;mesh;isVisible=!0;isAutoResize;width;height;resolutionUniform;feedbackBuffer;isFeedbackEnabled=!1;constructor(e={}){let{id:t,width:n=window.innerWidth,height:r=window.innerHeight,isAutoResize:i=!1,clearColor:a=657930,alpha:o=!0,appendToBody:s=!1,useRenderTarget:c=!1,style:l={}}=e;this.isAutoResize=i,this.width=n,this.height=r,this.scene=new Ny,this.camera=new tS(-1,1,1,-1,.1,10),this.camera.position.z=1,this.renderer=new FT({alpha:o,antialias:!1}),this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(n,r),this.renderer.setClearColor(a,1);let u=new Tv;this.renderer.getDrawingBufferSize(u),this.resolutionUniform={value:[u.x,u.y]},this.canvas=this.renderer.domElement,t&&(this.canvas.id=t),Object.assign(this.canvas.style,l),s&&(document.body?document.body.appendChild(this.canvas):window.addEventListener(`DOMContentLoaded`,()=>document.body.appendChild(this.canvas))),this.geometry=new mx(2,2);let d=new Rb({visible:!1});this.mesh=new Xb(this.geometry,d),this.mesh.frustumCulled=!1,this.scene.add(this.mesh),c&&this.setFeedbackEnabled(!0)}setFeedbackEnabled(e){if(this.isFeedbackEnabled=e,e&&!this.feedbackBuffer){let e=new Tv;this.renderer.getDrawingBufferSize(e),this.feedbackBuffer=new iE(e.x,e.y,1)}}setMaterial(e){this.mesh.material=e}setSize(e,t,n){this.width=e,this.height=t,this.renderer.setSize(e,t,n??this.isAutoResize);let r=new Tv;this.renderer.getDrawingBufferSize(r),this.resolutionUniform.value=[r.x,r.y],this.feedbackBuffer?.setSize(r.x,r.y,1)}render(){this.isVisible&&(this.isFeedbackEnabled&&this.feedbackBuffer?(this.renderer.setRenderTarget(this.feedbackBuffer.getWriteTarget()),this.renderer.render(this.scene,this.camera),this.feedbackBuffer.present(this.renderer)):this.renderer.render(this.scene,this.camera))}getFeedbackTexture(){return this.isFeedbackEnabled?this.feedbackBuffer?.getTexture()??null:null}setVisible(e){this.isVisible=e}getVisible(){return this.isVisible}mount(e){e.appendChild(this.canvas)}unmount(){this.canvas.parentElement&&this.canvas.parentElement.removeChild(this.canvas)}dispose(){this.unmount(),this.geometry.dispose(),this.feedbackBuffer?.dispose(),this.renderer.dispose()}},oE=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sE=`
uniform vec2 u_resolution;
void main() { 
  gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); 
}
`,cE=class{renderer;customUniforms;material;validationScene;validationCamera;validationMaterial;validationMesh;validationRenderTarget;constructor(e,t,n=sE){this.renderer=e,this.customUniforms=t,this.material=new Sx({vertexShader:oE,fragmentShader:n,uniforms:rE.getUniforms(this.customUniforms)}),this.validationScene=new Ny,this.validationCamera=new tS(-1,1,1,-1,.1,10),this.validationCamera.position.z=1,this.validationMaterial=new Sx({vertexShader:oE,fragmentShader:`void main() { gl_FragColor = vec4(0.0); }`,uniforms:rE.getUniforms(this.customUniforms)}),this.validationMesh=new Xb(new mx(2,2),this.validationMaterial),this.validationScene.add(this.validationMesh),this.validationRenderTarget=new qv(1,1)}syncUniforms(){this.material.uniforms=rE.getUniforms(this.customUniforms),this.material.needsUpdate=!0}updateShader(e,t){if(t&&Array.isArray(t)&&rE.setUniforms(t),!e||e.includes(`Graph empty`))return!1;if(this.material.fragmentShader===e)return!0;let n=!1,r=``,i=``,a=null,o=this.renderer.debug,s=o.onShaderError;o.onShaderError=(t,o,s,c)=>{n=!0,r=t.getShaderInfoLog(c)||`Shader compilation failed`;try{let n=/ERROR: 0:(\d+)/.exec(r);if(n&&c){let r=parseInt(n[1],10),o=t.getShaderSource(c)||``,s=e.replace(/\r\n/g,`
`).replace(/\s+$/,``),l=o.replace(/\r\n/g,`
`).replace(/\s+$/,``),u=s.split(`
`),d=r-(l.split(`
`).length-u.length),f=e.replace(/\r\n/g,`
`).split(`
`);d>=1&&d<=f.length&&(a=d,i=f[d-1])}}catch(e){console.error(`[ShaderPipeline] Error parsing shader error line:`,e)}};let c=new Sx({vertexShader:this.validationMaterial.vertexShader,fragmentShader:e,uniforms:rE.getUniforms(this.customUniforms)});this.validationMesh.material=c;try{if(this.renderer.setRenderTarget(this.validationRenderTarget),this.renderer.render(this.validationScene,this.validationCamera),this.renderer.setRenderTarget(null),n)throw Error(r);return this.material.fragmentShader=e,this.material.uniforms=rE.getUniforms(this.customUniforms),this.material.needsUpdate=!0,!0}catch(e){console.error(`[ShaderPipeline] Error during material update:`,e);let t=e instanceof Error?e.message:String(e);return Zf.publish(Xf.SHADER_ERROR,{error:t,problemLine:i,problemLineNumber:a}),!1}finally{this.renderer.setRenderTarget(null),o.onShaderError=s,c.dispose(),this.validationMesh.material=this.validationMaterial}}dispose(){this.material.dispose(),this.validationMaterial.dispose(),this.validationRenderTarget.dispose()}},lE=new class{mainViewport;mainPipeline;previewViewport;previewPipeline;clock=new vS;constructor(){this.mainViewport=new aE({id:`standalone-shader-canvas`,isAutoResize:!0,appendToBody:!0,clearColor:657930,alpha:!0,style:{position:`fixed`,top:`0`,left:`0`,width:`100vw`,height:`100vh`,zIndex:`0`,pointerEvents:`none`}}),this.mainPipeline=new cE(this.mainViewport.renderer,{u_resolution:this.mainViewport.resolutionUniform}),this.mainViewport.setMaterial(this.mainPipeline.material),this.previewViewport=new aE({id:`preview-shader-canvas`,isAutoResize:!1,width:256,height:256,appendToBody:!1,clearColor:1118481,alpha:!0,style:{width:`100%`,height:`100%`,display:`block`}}),this.previewViewport.setVisible(!1),this.previewPipeline=new cE(this.previewViewport.renderer,{u_resolution:this.previewViewport.resolutionUniform}),this.previewViewport.setMaterial(this.previewPipeline.material),rE.setFeedbackTextureProvider(()=>this.mainViewport.getFeedbackTexture()),rE.setOnStructureChange(()=>{this.mainPipeline.syncUniforms(),this.previewPipeline.syncUniforms()}),window.addEventListener(`resize`,this.handleResize),window.addEventListener(`mousemove`,this.handleMouseMove),this.animate()}handleResize=()=>{if(this.mainViewport.setSize(window.innerWidth,window.innerHeight),this.previewViewport.canvas.parentElement){let e=this.previewViewport.canvas.parentElement.getBoundingClientRect();e.width>0&&e.height>0&&this.setPreviewSize(e.width,e.height)}};handleMouseMove=e=>{rE.setMouse(e.clientX/window.innerWidth,1-e.clientY/window.innerHeight)};animate=()=>{requestAnimationFrame(this.animate),rE.setTime(this.clock.getElapsedTime()),rE.updateSamplers(),this.mainViewport.getVisible()&&this.mainViewport.render(),this.previewViewport.getVisible()&&this.previewViewport.render()};updateShader=(e,t)=>{let n=t?.some(e=>e.name===`u_feedback`)??!1;this.mainViewport.setFeedbackEnabled(n),this.mainPipeline.updateShader(e,t)};updatePreviewShader=(e,t)=>{let n=t?.some(e=>e.name===`u_feedback`)??!1;this.previewViewport.setFeedbackEnabled(n),this.previewPipeline.updateShader(e,t)};setPreviewVisible(e){this.previewViewport.setVisible(e)}setPreviewSize=(e,t)=>{this.previewViewport.setSize(e,t)}},uE=class{static uniformManager=rE;static renderer=lE;static updateShader(e,t){this.renderer.updateShader(e,t)}static updatePreviewShader(e,t){this.renderer.updatePreviewShader(e,t)}static setPreviewVisible(e){this.renderer.setPreviewVisible(e)}static setPreviewSize(e,t){this.renderer.setPreviewSize(e,t)}static getPreviewCanvas(){return this.renderer.previewViewport.canvas}static addUniform(e){this.uniformManager.addUniform(e)}static setUniformValue(e,t,n){this.uniformManager.setUniformValue(e,t,n)}static removeUniform(e){this.uniformManager.removeUniform(e)}static enableOsc(e,t,n){this.uniformManager.enableOsc(e,t,n)}static setOscAddress(e,t){this.uniformManager.setOscAddress(e,t)}static isOscEnabled(e){return this.uniformManager.isOscEnabled(e)}static getOscAddress(e){return this.uniformManager.getOscAddress(e)}static setUniforms(e){this.uniformManager.setUniforms(e)}static hasUniform(e){return this.uniformManager.hasUniform(e)}static getUniformManager(){return this.uniformManager}};Zf.subscribe(Xf.STORE_PREVIEW_SHADER,({code:e,uniforms:t})=>{uE.updatePreviewShader(e,t)});var dE=class extends ug{kind=`uniform`;name;type;realDefinition;constructor(e,t,n){if(super(e,t,n),!this.definition?.name)throw Error(`UniformNodeData: definition for node ${t} must have a name.`);this.name=this.definition.name,this.type=ln.resolve(this.definition.outputs[0].type),this.realDefinition=Rn.getNodeDef(this.definition.id)||this.definition}onUniformValueChange=e=>{Zf.publish(Xf.UPDATE_UNIFORM,{name:this.name,value:e,source:`manual`})};getWidth(){return 200}getCustomSerializationData(){return{oscEnabled:uE.isOscEnabled(this.name),oscAddress:uE.getOscAddress(this.name)}}render(e){let t=Object.values(this.connectors.outputConnectors),n=uE.isOscEnabled(this.name);return(0,K.jsxs)(sg,{className:`flex-col h-auto items-stretch p-1.5 gap-1`,width:this.getWidth(),hasError:this.hasError,selected:e,children:[(0,K.jsx)(cg,{children:(0,K.jsxs)(`span`,{className:`flex items-center gap-1 justify-center overflow-hidden`,children:[(0,K.jsx)(`span`,{className:`truncate`,children:this.definition.name}),n&&(0,K.jsx)(`span`,{title:`OSC Activado`,className:`flex items-center`,children:(0,K.jsx)(wp,{className:`size-3.5 text-slate-400 shrink-0`})})]})}),!n&&(0,K.jsx)(`div`,{className:`flex justify-center w-full`,children:t.map(e=>(0,K.jsx)(Og,{type:e.typeDef,value:e.value,onChange:e=>this.onUniformValueChange(e),size:`node`,centeredHUD:!1},e.name))}),this.connectors.renderCollapsedHandles()]})}},fE=class extends ug{kind=`sampler`;name;type;subType;data;state;constructor(e,t,n){if(super(e,t,n),!this.definition?.name)throw Error(`SamplerNodeData: definition for node ${t} must have a name.`);this.name=this.definition.name,this.type=ln.resolve(this.definition.outputs?.[0]?.type??this.definition.type),this.subType=this.definition.subType;let r=this.definition.outputs[0].default_value??null,i=this.definition.outputs[0].state??`pause`;this.state=this.subType===`audio`?i:this.subType===`feedback`?`active`:`inactive`,this.data=[`audio`,`image`].includes(this.subType)?r:this.subType===`feedback`?`active`:`inactive`,r&&[`audio`,`image`].includes(this.subType)&&this.publishNodeChange()}onSamplerDataChange=e=>{this.data=e,this.publishNodeChange()};onSamplerStateChange=e=>{this.state=e,this.publishNodeChange()};publishNodeChange(){Zf.publish(Xf.UPDATE_UNIFORM,{name:this.name,value:this.data,state:this.state,source:`manual`})}isSamplerActive(){return this.state===`active`||this.state===`play`}renderSamplerIcon(){let e=this.isSamplerActive(),t=`size-3.5 shrink-0 ${e?`text-cyan-400`:`text-slate-500`}`;switch(this.subType){case`camera`:return e?(0,K.jsx)(gp,{className:t}):(0,K.jsx)(hp,{className:t});case`mic`:return e?(0,K.jsx)(Cp,{className:t}):(0,K.jsx)(Sp,{className:t});case`audio`:return e?(0,K.jsx)(yp,{className:t}):(0,K.jsx)(vp,{className:t});case`feedback`:return(0,K.jsx)(Tp,{className:t});default:return e?(0,K.jsx)(xp,{className:t}):(0,K.jsx)(bp,{className:t})}}getWidth(){return 180}getCustomSerializationData(){return{samplerKind:this.subType}}render(e){return(0,K.jsxs)(sg,{className:`flex-col h-auto items-stretch p-1.5 gap-1`,width:this.getWidth(),hasError:this.hasError,selected:e,children:[(0,K.jsx)(cg,{children:(0,K.jsxs)(`span`,{className:`flex items-center gap-1.5 justify-center overflow-hidden`,children:[this.renderSamplerIcon(),(0,K.jsx)(`span`,{className:`truncate`,children:this.definition.name})]})}),this.connectors.renderCollapsedHandles()]})}},pE=class extends ug{kind=`native`;id;name;tab;subDefinitions;constructor(e,t,n){super(e,t,n);let r=this.definition.subDefinitions?.[0];this.id=r?.id,this.name=r?.name,this.tab=r?.tab,this.subDefinitions=this.definition?.subDefinitions||[],this.definition=r,this.connectors=new ip(this.definition,this)}changeTypeOnConnector(e,t){super.changeTypeOnConnector(e,t),e!==`return`&&this.updateReturnType()}updateReturnType(){let e=this.getOutputConnector(`return`);if(!e)return;if(!e.originalTypeDef.isPolymorphic){e.changeType(e.originalTypeDef);return}if(e.isConnected)return;let t=Object.values(this.connectors.inputConnectors).map(e=>e.typeDef);e.changeType(ln.getHighestRankType(t))}connect(e,t,n){super.connect(e,t,n),this.updateReturnType()}disconnect(e,t,n){super.disconnect(e,t,n),this.updateReturnType()}updateNativeCategory(e){let t=this.subDefinitions?.find(t=>t.id===e);if(t){this.id=t.id,this.name=t.name,this.tab=t.tab,this.definition=t;let e=this.connectors.updateList(t,this);e.length>0&&Zf.publish(Xf.REMOVE_EDGE_REQUEST,{nodeId:this.nodeId,connectorNames:e}),this.updateReturnType()}this.compile()}getWidth(){return 200}getCustomSerializationData(){return{id:this.id,name:this.name,tab:this.tab}}},mE=class extends ug{kind=`generic`;getWidth(){return 200}getCustomSerializationData(){}};function hE(e,t,n){switch(n.type){case`swizzle`:return new fg(e,t,n);case`decompose`:return new mg(e,t,n);case`category`:return new hg(e,t,n);case`custom_fn`:return new gg(e,t,n);case`fn_variable`:return new vg(e,t,n);case`variable`:return new yg(e,t,n);case`uniform`:return new dE(e,t,n);case`sampler`:return new fE(e,t,n);case`native`:return new pE(e,t,n);default:return new mE(e,t,n)}}function gE(e,t){return e.data?.definition?.id===t||e.data?.defaultDefinitionId===t}function _E(e,t,n){let r=null;n&&(r=n.workspaceManager.activeGraphId===e.id?!1:!Object.values(n.workspaceManager.graphs).some(t=>t.nodes.some(t=>gE(t,e.id))));let i={allowed:!0,canDelete:r,nodeName:e.name||e.id};if(!e.constraints)return i;let{singleton:a,allowedWorkspaces:o}=e.constraints;return o&&o.length>0&&!o.includes(t.type)?(i.allowed=!1,i.reason=`workspace`,i):a&&t.nodes.some(t=>gE(t,e.id))?(i.allowed=!1,i.reason=`singleton`,i):i}function vE(e){return{...e.serializeData(),updateCounter:e.updateCounter}}function yE(e,t=!1){let n=e.data.cachedSerialization||vE(e.data);return structuredClone({id:e.id,type:e.type||`generic`,position:e.position||{x:0,y:0},...n,...t?{isCut:!0}:{}})}function bE(e,t){let n=new Map;for(let t of e)n.set(t.id,{inputs:new Set,outputs:new Set});for(let e of t)e.target&&e.targetHandle&&n.get(e.target)?.inputs.add(e.targetHandle),e.source&&e.sourceHandle&&n.get(e.source)?.outputs.add(e.sourceHandle);for(let t of e){let e=n.get(t.id),r=e?.inputs||new Set,i=e?.outputs||new Set;if(t.definitionId===`decompose`||t.type===`decompose`){r.size===0&&i.size===0&&(t.connectors?.inputConnectors?.in&&(t.connectors.inputConnectors.in.type=wn.id),t.connectors&&(t.connectors.outputConnectors={}),t.customData={inputType:wn.id});continue}if(t.definitionId===`swizzle`||t.type===`swizzle`)continue;let a=Rn.getNodeDef(t.definitionId),o=(t.customData?.id&&a?.subDefinitions?a.subDefinitions.find(e=>e.id===t.customData.id):a)||a;if(o&&t.connectors){for(let e of o.inputs||[])if(ln.tryGet(e.type)?.isPolymorphic&&!r.has(e.name)){let n=t.connectors.inputConnectors[e.name];n&&(n.type=wn.id)}let e=(o.outputs||[]).find(e=>e.name===`return`);if((e?ln.tryGet(e.type):void 0)?.isPolymorphic&&t.connectors.outputConnectors?.return){let e=Object.values(t.connectors.inputConnectors).map(e=>e.type);t.connectors.outputConnectors.return.type=ln.getHighestRankType(e).id}}}}function xE(e,t){let n=e.data;if(n.updateCounter=t.updateCounter,t.customData&&(n instanceof fg?n.channels=t.customData.channels||[]:n instanceof mg&&t.customData.inputType?n.updateInputType(t.customData.inputType):n instanceof hg&&t.customData.id?n.updateCategory(t.customData.id):n instanceof pE&&t.customData.id?n.updateNativeCategory(t.customData.id):n instanceof vg&&t.customData.name?n.updateName(t.customData.name):n instanceof dE&&(t.customData.oscAddress!==void 0&&uE.setOscAddress(n.name,t.customData.oscAddress),t.customData.oscEnabled&&uE.enableOsc(n.name,!0,t.customData.oscAddress))),t.connectors){let e=(e,t)=>{if(e)for(let[n,r]of Object.entries(e)){let e=t[n];e&&(e.value=r.value,e.typeDef=ln.resolve(r.type),r.customFormula&&(e.customFormula=r.customFormula),r.hasExternal!==void 0&&(e.hasExternal=r.hasExternal),r.isExternalConnected!==void 0&&(e.isExternalConnected=r.isExternalConnected))}};e(t.connectors.inputConnectors,n.connectors.inputConnectors),e(t.connectors.outputConnectors,n.connectors.outputConnectors)}}function SE(e){return{id:e.id,source:e.source,target:e.target,sourceHandle:e.sourceHandle??null,targetHandle:e.targetHandle??null,type:e.type||`typed`}}function CE(e){let t={id:e.id,name:e.name,type:e.type,nodes:e.nodes.map(e=>yE(e)),edges:e.edges.map(e=>SE(e))};return bE(t.nodes,t.edges),t}function wE(e,t=!1,n){let r=e.nodes.filter(e=>e.selected),i=new Set(r.map(e=>e.id)),a=e.edges.filter(e=>i.has(e.source)&&i.has(e.target)),o={nodes:r.map(e=>yE(e,t)),edges:a.map(e=>SE(e)),copyPosition:n};return bE(o.nodes,o.edges),o}function TE(e,t,n){let r=[];for(let i of e){let e=n?.get(i.source)||i.source,a=n?.get(i.target)||i.target;if(e&&a){let o=t.find(t=>t.item.id===e),s=t.find(e=>e.item.id===a);if(o&&s&&i.sourceHandle&&i.targetHandle){let t=o.item,c=s.item,l=t.data.getOutputConnector(i.sourceHandle),u=c.data.getInputConnector(i.targetHandle);if(l&&u){let o=AE({source:e,sourceHandle:i.sourceHandle,target:a,targetHandle:i.targetHandle},new Yf(t,c,l,u));i.id&&!n&&(o.item.id=i.id),r.push(o)}}}}return r}function EE(e,t,n){let r=t.nodes.map(t=>jE(e,t));return{nodeChanges:r,edgeChanges:TE(t.edges,r)}}function DE(e,t,n={x:40,y:40},r=40){if(e&&t&&typeof e.x==`number`&&typeof e.y==`number`&&typeof t.x==`number`&&typeof t.y==`number`){let n=t.x-e.x,i=t.y-e.y;if(Math.hypot(n,i)>r)return{x:n,y:i}}return n}function OE(e,t,n,r){for(let t of e.nodes)t.selected=!1;for(let t of e.edges)t.selected=!1;let a=new Map,o=[],{x:s,y:c}=DE(t.copyPosition,r);for(let r of t.nodes){let t=n(r.definitionId);if(!t){console.warn(`[Clipboard] Definition not found for definition ID "${r.definitionId}"`);continue}let l=_E(t,e);if(!l.allowed){l.reason===`singleton`?i.error(`Solo puede existir un nodo ${l.nodeName} en este grafico`):l.reason===`workspace`&&i.error(`El nodo ${l.nodeName} no existe en este tipo de grafico.`);continue}let u={...r,position:{x:(r.position?.x??0)+s,y:(r.position?.y??0)+c}},d=jE(e.id,u,{needsNewId:!0}),f=d.item;f.selected=!0,a.set(r.id,f.id),o.push(d)}return{nodeChanges:o,edgeChanges:TE(t.edges,o,a)}}function kE(e,t,n){let r=ln.getConversion(n.sourceType,n.targetType);if(r===`direct`)return{nodeChanges:[],edgeChanges:[AE(t,n)]};if(r===`swizzle`){let r=ME(e,{defId:`swizzle`,position:{x:(n.source.node.position.x+n.target.node.position.x)/2,y:(n.source.node.position.y+n.target.node.position.y)/2}}),i=r.item,a=i.data.getInputConnector(`in`),o=i.data.getOutputConnector(`return`),s={...t,target:i.id,targetHandle:`in`},c={...t,source:i.id,sourceHandle:`return`},l=n.cloneWithNewTarget(i,a),u=kE(e,c,n.cloneWithNewSource(i,o)),d=kE(e,s,l);return{nodeChanges:[r,...u.nodeChanges,...d.nodeChanges],edgeChanges:[...u.edgeChanges,...d.edgeChanges]}}else if(r===`reconfig_genType`){let r=ln.resolve(n.sourceType);if(ln.resolve(n.targetType).isPolymorphic){let r=n.target.connector;return n.target.node.data.changeTypeOnConnector(r.name,n.sourceType),kE(e,t,n)}else if(r.isPolymorphic){let r=n.source.connector;return n.source.node.data.changeTypeOnConnector(r.name,n.targetType),kE(e,t,n)}}return{nodeChanges:[],edgeChanges:[]}}function AE(e,t){let n=`e-${e.source}-${e.sourceHandle}-${e.target}-${e.targetHandle}-${Qf()}`;return{type:`add`,item:{...e,id:n,type:`typed`,data:t}}}function jE(e,t,n){let r=n?.needsNewId?void 0:{initialId:t.id},i=ME(e,{defId:t.definitionId,position:t.position},r),a=i.item;return xE(a,t),i}function ME(e,t,n){let{defId:r,position:i}=t,a=Rn.getNodeDef(r);if(!a)throw Error(`Node definition not found for: ${r}`);a={...a};let o=n?.initialId??`${a.id}_${Qf()}`,s=hE(e,o,a);return{type:`add`,item:{id:o,type:a.type,position:i,data:s}}}function NE(e){return{id:e,type:`remove`}}function PE(e){return NE(e)}function FE(e){return NE(e)}function IE(e,t){return{id:e,type:`position`,position:t}}function LE(e){return{type:`compile`,item:e}}function RE(e,t,n){return{source:e.source,sourceHandle:e.sourceHandle,target:t??e.target,targetHandle:n??e.targetHandle}}var zE=class{id;name;nodes;edges;notifyGraphManager;_showPreview=!1;_previewNodeId=void 0;isNodePreviewable(e){if(!e||e.type===`render`)return!1;let t=Object.values(e.data?.connectors?.outputConnectors||{})[0];return t?t.typeDef.isPreviewable:!1}get showPreview(){return!this._showPreview||!this.previewNode?!1:this.isNodePreviewable(this.previewNode)}set showPreview(e){this._showPreview=e}get previewNode(){return this._previewNodeId?this.nodes.find(e=>e.id===this._previewNodeId):void 0}setPreviewNode(e){let t=this.nodes.find(t=>t.id===e);!t||!this.isNodePreviewable(t)||(this._previewNodeId=e,this._showPreview=!0,this.requestCompile(!0),this.requestUiUpdate())}closePreview(){this._showPreview=!1,this._previewNodeId=void 0,this.requestCompile(!0),this.requestUiUpdate()}undoStack=[];redoStack=[];maxHistory=50;isRestoringState=!1;pendingUiUpdate=!1;pendingCompile=!1;updateScheduled=!1;needsHistorySnapshot=!1;requestUiUpdate(){this.pendingUiUpdate=!0,this.scheduleNotificationFlush()}requestCompile(e=!1){this.pendingCompile=!0,e||(this.needsHistorySnapshot=!0),this.scheduleNotificationFlush()}scheduleNotificationFlush(){this.updateScheduled||(this.updateScheduled=!0,queueMicrotask(()=>{let e=this.id,t=this.pendingCompile,n=this.pendingUiUpdate;this.pendingCompile=!1,this.pendingUiUpdate=!1,this.updateScheduled=!1,t&&(this.needsHistorySnapshot&&=(this.pushState(),!1),Zf.publish(Xf.COMPILE_REQUEST,{graphId:e})),n&&Zf.publish(Xf.UI_UPDATE_REQUEST,{graphId:e})}))}constructor(e,t){this.id=e,t?this.name=t:(console.error(`Name was not provided for graph ${e}. Using id as name.`),this.name=e),this.nodes=[],this.edges=[],Zf.subscribe(Xf.NODES_UPDATED,({graphId:e,skipSaveState:t,updateUI:n=!0,triggerCompile:r=!0})=>{this.id===e&&(r&&this.requestCompile(t),n&&this.requestUiUpdate())}),Zf.subscribe(Xf.REMOVE_EDGE_REQUEST,({nodeId:e,connectorNames:t})=>{this.nodes.some(t=>t.id===e)&&this.removeEdgesForConnectors(e,t)})}updateName(e){this.name=e.replace(/[^a-zA-Z0-9_]/g,`_`).replace(/^[0-9]/,`_$&`)||this.id,this.requestCompile()}getUniforms(){let e=new Map;for(let t of this.nodes)if((t.type===`uniform`||t.type===`sampler`)&&t.data){let n=t.data,r=n.getOutputConnector(`return`);e.set(n.name,{name:n.name,...n.type.toUniformContract(),subType:n instanceof fE?n.subType:void 0,value:n instanceof fE?n.data:r?.value})}return e}updateUniformNodes(e,t,n){let r=!1;for(let i of this.nodes)if(i.type===`uniform`||i.type===`sampler`){let a=i.data;if(a.name===e){if(t!=null){let e=a.getOutputConnector(`return`);e&&!this.isValueEqual(e.value,t)&&(e.value=t,r=!0)}a instanceof fE&&(t!=null&&typeof t==`string`&&a.data!==t&&(a.data=t,r=!0),n!==void 0&&(a.state=n,r=!0))}}return r&&this.requestUiUpdate(),r}isValueEqual(e,t){return e===t?!0:Array.isArray(e)&&Array.isArray(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):!1}updateCustomFnDefinition(e,t){for(let n of this.nodes)if(n.type===`custom_fn`){let r=n.data;r.definition.id===e&&r.updateDefinition(t)}}onNodesChange(e){this.nodes=_d(e.filter(e=>e.type!==`compile`),this.nodes);let t=e.filter(e=>e.type===`add`||e.type===`compile`);for(let e of t){let t=e.item;t&&t.data&&t.data.compile()}this._previewNodeId&&e.some(e=>e.type===`remove`&&e.id===this._previewNodeId)&&(this._previewNodeId=void 0,this._showPreview=!1),this.requestUiUpdate();let n=[`dimensions`,`position`,`select`,`reset`];e.some(e=>!n.includes(e.type))&&this.requestCompile()}onEdgesChange(e){let t=e.filter(e=>e.type===`remove`),n=[];for(let e of t){let t=this.edges.find(t=>t.id===e.id)?.data;n.push(t?.target.node),this.informNodesDisconnect(t)}let r=e.filter(e=>e.type===`add`);for(let e of r){let t=e.item?.data;n.push(t?.target.node),this.informNodesConnect(t)}this.edges=vd(e,this.edges),this.onNodesChange(n.map(e=>LE(e)))}removeEdgesForConnectors(e,t){let n=this.edges.filter(n=>{let r=n.data;if(!r)return!1;let i=r.source.node.id===e,a=r.target.node.id===e,o=t.includes(r.source.connector.name),s=t.includes(r.target.connector.name);return i&&o||a&&s}),r=this.nodes.find(t=>t.id===e);if(r&&this.onNodesChange([LE(r)]),n.length>0){let e=n.map(e=>PE(e.id));this.onEdgesChange(e)}}deleteConnectedEdgesIfExist(e){let t=this.edges.find(t=>t.target===e.target&&t.targetHandle===e.targetHandle);t&&this.disconnectEdge(t.id)}getAndragonConnectionData(e){let t=this.nodes.find(t=>t.id===e.source),n=this.nodes.find(t=>t.id===e.target);if(!t||!n)throw Error(`Source or target node not found for connection: ${e.sourceHandle} to ${e.targetHandle}`);return new Yf(t,n,t.data.getOutputConnector(e.sourceHandle),n.data.getInputConnector(e.targetHandle))}notifyEndpointsCustomFnChange(e,t){this.notifyGraphManager&&this.notifyGraphManager(t,{customFnId:e.node.data.definition.id,connectorName:e.connector.name})}informNodesConnect(e){e.source.node.data.connect(`output`,e.source.connector.name,e.target.connector),e.target.node.data.connect(`input`,e.target.connector.name,e.source.connector),e.source.node.type===`custom_fn`&&this.notifyEndpointsCustomFnChange(e.source,`connectCustomFn`),e.target.node.type===`custom_fn`&&this.notifyEndpointsCustomFnChange(e.target,`connectCustomFn`)}informNodesDisconnect(e){e.source.node.data.disconnect(`output`,e.source.connector.name,e.target.connector),e.target.node.data.disconnect(`input`,e.target.connector.name,e.source.connector),e.source.node.type===`custom_fn`&&this.notifyEndpointsCustomFnChange(e.source,`disconnectCustomFn`),e.target.node.type===`custom_fn`&&this.notifyEndpointsCustomFnChange(e.target,`disconnectCustomFn`)}removeNode(e){let t=FE(e);this.onNodesChange([t])}removeNodes(e){let t=e.map(e=>FE(e));t.length>0&&this.onNodesChange(t)}addNode(e){let t=ME(this.id,e);this.onNodesChange([t])}addNodesAndEdges(e,t){let n=e.map(e=>({type:`add`,item:e}));n.length>0&&this.onNodesChange(n);let r=t.map(e=>({type:`add`,item:e}));r.length>0&&this.onEdgesChange(r)}applyChanges(e){e.nodeChanges.length>0&&this.onNodesChange(e.nodeChanges),e.edgeChanges.length>0&&this.onEdgesChange(e.edgeChanges);let t=e.nodeChanges.map(e=>e.item);this.validateAndResetConnectors(t)}validateAndResetConnectors(e){let t=e||this.nodes;for(let e of t)if(!(!e.data||!e.data.connectors)){for(let t of Object.values(e.data.connectors.outputConnectors))this.edges.filter(n=>n.source===e.id&&n.sourceHandle===t.name).length===0&&t.cleanConnector();for(let t of Object.values(e.data.connectors.inputConnectors))this.edges.some(n=>n.target===e.id&&n.targetHandle===t.name)||t.removeLinkedConnector();e.data instanceof pE?e.data.updateReturnType():e.data instanceof fg&&e.data.validateSwizzle()}}disconnectEdge(e){let t=PE(e);this.onEdgesChange([t])}connectEdge(e){this.deleteConnectedEdgesIfExist(e);let t=this.getAndragonConnectionData(e),n=kE(this.id,e,t);this.onNodesChange(n.nodeChanges),this.onEdgesChange(n.edgeChanges)}reconnectEdge(e,t,n,r){let i=this.edges.find(n=>n.source===e&&n.sourceHandle===t);if(!i)return;let a=n,o=r,s=this.nodes.find(e=>e.id===i.target);if(s&&s.type===`swizzle`){let e=this.edges.find(e=>e.source===s.id),t=!!e||!!n;if(e&&(a||=e.target,o||=e.targetHandle??void 0),this.removeNode(s.id),!t)return}else this.disconnectEdge(i.id);let c=RE(i,a,o);this.connectEdge(c)}updateNodeLineMappings(e){for(let t of this.nodes)if(t.data){let n=e[t.id]||null;t.data.setCompiledLineRange(n)}}pushState(){if(this.isRestoringState)return;let e=CE(this),t=this.undoStack[this.undoStack.length-1];t&&JSON.stringify(t)===JSON.stringify(e)||(this.undoStack.push(e),this.undoStack.length>this.maxHistory&&this.undoStack.shift(),this.redoStack=[])}clearHistory(){this.undoStack=[],this.redoStack=[]}undo(){if(this.undoStack.length<=1)return;let e=this.undoStack.pop();this.redoStack.push(e);let t=this.undoStack[this.undoStack.length-1];this.restoreState(t)}redo(){if(this.redoStack.length===0)return;let e=this.redoStack.pop();this.undoStack.push(e),this.restoreState(e)}restoreState(e){this.isRestoringState=!0;try{let t=[],n=[],r=new Set(e.nodes.map(e=>e.id)),i=this.nodes.filter(e=>!r.has(e.id)),a=[];for(let e of i)t.push(FE(e.id));for(let n of e.nodes){let e=this.nodes.find(e=>e.id===n.id);if(e)(e.position.x!==n.position.x||e.position.y!==n.position.y)&&t.push(IE(e.id,n.position)),e.data.updateCounter!==n.updateCounter&&(xE(e,n),t.push(LE(e)));else{let e=jE(this.id,n);a.push(e.item),t.push(e)}}let o=new Set(e.edges.map(e=>e.id)),s=this.edges.filter(e=>!o.has(e.id));for(let e of s)n.push(PE(e.id));for(let t of e.edges)if(!this.edges.some(e=>e.id===t.id)){let e=this.nodes.find(e=>e.id===t.source)||a.find(e=>e.id===t.source),r=this.nodes.find(e=>e.id===t.target)||a.find(e=>e.id===t.target);if(e&&r){let i=e.data.getOutputConnector(t.sourceHandle),a=r.data.getInputConnector(t.targetHandle),o=AE({source:t.source,sourceHandle:t.sourceHandle,target:t.target,targetHandle:t.targetHandle},new Yf(e,r,i,a)),s=o.item;s.id=t.id,n.push(o)}}t.length>0&&this.onNodesChange(t),n.length>0&&this.onEdgesChange(n)}finally{queueMicrotask(()=>{this.isRestoringState=!1})}}checkNodeErrors(e){for(let t of this.nodes)t.data&&t.data.checkError(e)}},BE=class extends zE{type=`shader`;constructor(e,t){super(e,t??e)}},VE=class extends zE{type=`function`;get showPreview(){return!1}set showPreview(e){}setPreviewNode(e){}constructor(e,t){super(e,t)}syncCustomFunctionConnection(e,t){let n=t===`return`?`fn_return`:`fn_input`,r=this.nodes.find(e=>e.type===`fn_variable`&&e.data.definition.id===n&&(n===`fn_return`||e.data.definition.name===t));r&&typeof r.data.syncExternalConnection==`function`&&r.data.syncExternalConnection(e,t)}},HE=class{activeGraphState;graphs;constructor(){this.activeGraphState={id:`main`,type:`shader`},this.graphs={},this.createGraph(`main`,`shader`),Zf.subscribe(Xf.CUSTOM_FN_FORCED_DISCONNECT,({customFnId:e,portName:t})=>{this.forcedDisconnectCustomFnEdges(e,t)})}get activeGraphId(){return this.activeGraphState.id}get activeGraphType(){return this.activeGraphState.type}get activeGraph(){if(!this.graphs[this.activeGraphState.id])throw Error(`Graph not found: ${this.activeGraphState.id}`);return this.graphs[this.activeGraphState.id]}getGraph(e){return this.graphs[e]}setActiveGraph(e){return this.graphs[e]?(this.activeGraphState.id!=e&&(this.activeGraphState={id:e,type:this.graphs[e].type}),!0):!1}buildGraph(e,t){return t===`shader`?new BE(e):t===`function`?new VE(e,(this.graphs.main?.nodes.find(t=>t.data.definition.id===e))?.data?.definition?.name||Rn.getNodeDef(e)?.name):(console.error(`Unknown graph type ${t} for id ${e}.`),new BE(e))}createGraph(e,t=`shader`,n=!1){if(!this.graphs[e]){let r=!0;if(t==`function`&&!n&&(r=!!this.graphs.main?.nodes.find(t=>t.data.definition.id==e)||!!Rn.getNodeDef(e)),r){let n=this.buildGraph(e,t);return n.notifyGraphManager=(e,t)=>{let{customFnId:n,connectorName:r}=t;switch(e){case`connectCustomFn`:this.propagateCustomFnConnectToWorkspace(n,r);break;case`disconnectCustomFn`:this.propagateCustomFnDisconnectToWorkspace(n,r);break}},this.graphs[e]=n,n.pushState(),!0}}return!1}propagateCustomFnConnectToWorkspace(e,t){let n=this.getGraph(e);if(!n)throw Error(`Graph not found: ${e}`);n instanceof VE&&n.syncCustomFunctionConnection(!0,t)}isCustomFnNode(e,t){return e?.type===`custom_fn`&&e?.data?.definition?.id===t}propagateCustomFnDisconnectToWorkspace(e,t){let n=this.getGraph(e);if(!n)throw Error(`Graph not found: ${e}`);let r=!1;for(let n in this.graphs)if(r=this.graphs[n].nodes.some(n=>this.isCustomFnNode(n,e)&&n.data.connectors.get(t)?.isConnected),r)break;r||n instanceof VE&&n.syncCustomFunctionConnection(!1,t)}forcedDisconnectCustomFnEdges(e,t){for(let n in this.graphs){let r=this.graphs[n],i=[];for(let n of r.edges)[{node:n.data?.source?.node,handle:n.sourceHandle},{node:n.data?.target?.node,handle:n.targetHandle}].some(n=>this.isCustomFnNode(n.node,e)&&n.handle===t)&&i.push(n.id);if(i.length>0){let e=i.map(e=>({id:e,type:`remove`}));r.onEdgesChange(e)}}}updateUniformAcrossGraphs(e,t,n){for(let r in this.graphs)this.graphs[r].updateUniformNodes(e,t,n)}updateDefinitionAcrossWorkspaces(e,t){for(let n in this.graphs)n!==e&&this.graphs[n].updateCustomFnDefinition(e,t)}},UE=class{lastScreenPosition={x:typeof window<`u`?window.innerWidth/2:0,y:typeof window<`u`?window.innerHeight/2:0};flowProjector;setScreenPosition(e,t){this.lastScreenPosition={x:e,y:t}}getScreenPosition(){return{...this.lastScreenPosition}}setFlowProjector(e){this.flowProjector=e}getFlowPosition(){if(this.flowProjector)return this.flowProjector(this.lastScreenPosition)}},WE=class{workspaceManager;navigateHandler;constructor(e){this.workspaceManager=e}setNavigator(e){this.navigateHandler=e}navigateTo(e){this.navigateHandler?this.navigateHandler(e):console.warn(`[NavigationService] navigateHandler is not registered`)}navigateToGraph(e){let t=this.workspaceManager.getGraph(e);if(!t)return;let n=`/`;t.type===`function`?n=`/function/${t.id}`:t.type===`shader`&&(n=t.id===`main`?`/`:`/shader/${t.id}`),this.navigateTo(n)}editCustomNode(e){this.navigateTo(`/function/${e}`)}},GE=class{openNavigationMenuHandler;setNavigationMenuHandler(e){this.openNavigationMenuHandler=e}openNavigationMenu(e){this.openNavigationMenuHandler?.(e)}},KE=class{engine;isBound=!1;constructor(e){this.engine=e}bind(){this.isBound||(window.addEventListener(`keydown`,this.handleKeyDown),this.isBound=!0,console.log(`[GraphKeyboardShortcutService] Bound keyboard listener`))}unbind(){this.isBound&&(window.removeEventListener(`keydown`,this.handleKeyDown),this.isBound=!1,console.log(`[GraphKeyboardShortcutService] Unbound keyboard listener`))}handleKeyDown=e=>{let t=document.activeElement;if(t){let e=t.tagName.toLowerCase(),n=t.getAttribute(`contenteditable`)===`true`||t.hasAttribute(`contenteditable`);if(e===`input`||e===`textarea`||n)return}if(!(e.ctrlKey||e.metaKey))return;let n=e.key.toLowerCase();n===`c`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Copy shortcut (Ctrl+C)`),this.engine.copySelected()):n===`v`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Paste shortcut (Ctrl+V)`),this.engine.pasteSelected()):n===`x`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Cut shortcut (Ctrl+X)`)):n===`a`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Select All shortcut (Ctrl+A)`),this.engine.selectAll()):n===`d`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Duplicate shortcut (Ctrl+D)`),this.engine.duplicateSelected()):n===`e`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Navigation Menu shortcut (Ctrl+E)`),this.engine.openNavigationMenu()):n===`z`?(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Undo shortcut (Ctrl+Z)`),this.engine.undo()):n===`y`&&(e.preventDefault(),console.log(`[GraphKeyboardShortcutService] Detected Redo shortcut (Ctrl+Y)`),this.engine.redo())}},qE=class{mouse;navigation;ui;keyboard;constructor(e){this.mouse=new UE,this.navigation=new WE(e.workspaceManager),this.ui=new GE,this.keyboard=new KE(e)}bind(e){e.screenToFlowPosition&&this.mouse.setFlowProjector(e.screenToFlowPosition),e.navigate&&this.navigation.setNavigator(e.navigate),this.keyboard.bind();let t=e=>{this.mouse.setScreenPosition(e.clientX,e.clientY)};return window.addEventListener(`mousemove`,t,{passive:!0}),()=>{this.keyboard.unbind(),window.removeEventListener(`mousemove`,t),this.mouse.setFlowProjector(void 0),this.navigation.setNavigator(void 0)}}},JE=new class{workspaceManager;compiler;connectionsManager;services;isBatchLoading=!1;constructor(){this.connectionsManager=new GT,this.compiler=new Vn,this.workspaceManager=new HE,this.services=new qE(this),Zf.subscribe(Xf.COMPILE_REQUEST,({graphId:e})=>{this.compileWorkspace(e)}),Zf.subscribe(Xf.SHADER_ERROR,({error:e})=>{console.error(`[Engine] Shader compilation/rendering error:`,e)}),Zf.subscribe(Xf.UPDATE_UNIFORM,({name:e,value:t,source:n,state:r})=>{n!==`osc`&&(Rn.updateUniformDefaultValue(e,t,r),this.workspaceManager.updateUniformAcrossGraphs(e,t,r))})}setWorkspace(e,t=`shader`){return this.workspaceManager.setActiveGraph(e)?!0:this.workspaceManager.createGraph(e,t)?this.workspaceManager.setActiveGraph(e):!1}onNodeDrop(e){this.workspaceManager.activeGraph.addNode(e)}onEdgeConnect(e){this.workspaceManager.activeGraph.connectEdge(e)}changeNodesEvent(e){this.workspaceManager.activeGraph.onNodesChange(e)}changeEdgesEvent(e){this.workspaceManager.activeGraph.onEdgesChange(e)}setPreviewNode(e){this.workspaceManager.activeGraph.setPreviewNode(e)}closePreview(){this.workspaceManager.activeGraph.closePreview()}createCompactTree(e,t=!0){let n=e?this.workspaceManager.getGraph(e):this.workspaceManager.activeGraph;return n?this.compiler.produceCompactTree(n,t):[]}compileWorkspace(e){let t=this.workspaceManager.getGraph(e);if(!t)return;let n=this.compiler.compileGraph(t,e);if(n){if(n.type===`shader`)n.lineMappings&&t.updateNodeLineMappings(n.lineMappings),Zf.publish(Xf.STORE_SHADER,{code:n.shaderCode,uniforms:n.uniforms}),n.preview&&Zf.publish(Xf.STORE_PREVIEW_SHADER,{code:n.preview.shaderCode,uniforms:n.preview.uniforms});else if(n.type===`function`){Rn.registerCustomFunction(e,n.functionCode),Rn.registerCustomNode(n.nodeDefinition);let t=n.nodeDefinition.id,r=n.nodeDefinition;this.isBatchLoading||this.workspaceManager.updateDefinitionAcrossWorkspaces(t,r),Zf.publish(Xf.STORE_FUNCTION,{code:n.functionCode.fn})}}}checkNodeErrors(e){let t=this.workspaceManager.activeGraph;t&&(t.checkNodeErrors(e),t.requestUiUpdate())}exportProjectData(){let e={};for(let[t,n]of Object.entries(this.workspaceManager.graphs))e[t]=CE(n);return{version:`2.0.0`,timestamp:new Date().toISOString(),activeGraphId:this.workspaceManager.activeGraphId,graphs:e,customNodes:Rn.getCustomNodes(),customFunctions:Rn.getCustomFunctions()}}async saveProject(e){try{let t=this.exportProjectData(),n=JSON.stringify(t,null,2),r=e||`andragon_project_${Date.now()}.dragon`;if(typeof window<`u`&&VT())try{if(await BT(`save_project_file`,{content:n,defaultName:r})){console.log(`[Persistence] Desktop save successful`),i.success(`Proyecto guardado exitosamente`);return}}catch(e){if(e?.message?.includes?.(`cancelled`)||e===`cancelled`){console.log(`[Persistence] Save cancelled by user`);return}try{let e=await BT(`plugin:dialog|save`,{options:{filters:[{name:`Andragon Project`,extensions:[`dragon`]}],defaultPath:r}});if(!e){console.log(`[Persistence] Save cancelled by user`);return}await BT(`plugin:fs|write_text_file`,{path:e,contents:n}),console.log(`[Persistence] Desktop save via dialog plugin successful`),i.success(`Proyecto guardado exitosamente`);return}catch{console.warn(`[Persistence] Tauri native save unavailable, falling back to Web File System API`)}}if(typeof window<`u`&&`showSaveFilePicker`in window)try{let e=await(await window.showSaveFilePicker({suggestedName:r,types:[{description:`Andragon Project (*.dragon)`,accept:{"application/json":[`.dragon`]}}]})).createWritable();await e.write(n),await e.close(),console.log(`[Persistence] Save successful`),i.success(`Proyecto guardado exitosamente`);return}catch(e){if(e.name===`AbortError`){console.log(`[Persistence] Save cancelled by user`);return}console.warn(`[Persistence] showSaveFilePicker failed, falling back to download link:`,e)}let a=new Blob([n],{type:`application/json`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=r,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(o),console.log(`[Persistence] Save successful`),i.success(`Proyecto guardado exitosamente`)}catch(e){console.error(`[Persistence] Error saving project:`,e),i.error(`Error al guardar el proyecto`)}}loadProject(e){this.isBatchLoading=!0;try{Rn.loadCustomLibrary(e.customNodes||{},e.customFunctions||{}),this.workspaceManager.graphs={};let t=[];for(let[n,r]of Object.entries(e.graphs)){this.workspaceManager.createGraph(n,r.type,!0);let e=this.workspaceManager.getGraph(n);if(e){let i=EE(n,r,e=>Rn.getNodeDef(e));t.push({graph:e,changes:i})}}for(let{graph:e,changes:n}of t.reverse())e.applyChanges(n);let n=e.activeGraphId||`main`;this.workspaceManager.setActiveGraph(n),console.log(`[Persistence] Load successful`),Zf.publish(Xf.PROJECT_LOADED,{activeGraphId:n})}catch(e){console.error(`[Persistence] Error loading project:`,e),alert(`Error loading project. Check console for details.`)}finally{queueMicrotask(()=>{this.isBatchLoading=!1})}}copySelected(){let e=this.workspaceManager.activeGraph;if(!e){console.warn(`[Engine] No active graph to copy from`);return}let t=wE(e,!1,this.services.mouse.getFlowPosition());if(t.nodes.length===0)return;let n=JSON.stringify(t,null,2);navigator.clipboard.writeText(n).catch(e=>{console.error(`[Engine] Failed to copy to clipboard:`,e)})}cutSelected(){let e=this.workspaceManager.activeGraph;if(!e){console.warn(`[Engine] No active graph to cut from`);return}let t=wE(e,!0,this.services.mouse.getFlowPosition());if(t.nodes.length===0)return;let n=JSON.stringify(t,null,2);navigator.clipboard.writeText(n).then(()=>{console.log(`[Engine] Selected elements cut to clipboard`)}).catch(e=>{console.error(`[Engine] Failed to cut to clipboard:`,e)})}applySerializedToGraph(e,t,n){let r=OE(e,t,e=>Rn.getNodeDef(e),n),i=t.nodes.filter(e=>e.isCut);if(i.length>0){let t=i.map(e=>e.id);e.removeNodes(t)}e.applyChanges(r)}pasteSelected(){console.log(`[Engine] pasteSelected action triggered`),navigator.clipboard.readText().then(e=>{if(e)try{let t=JSON.parse(e);if(!t||!Array.isArray(t.nodes)||!Array.isArray(t.edges))return;let n=this.workspaceManager.activeGraph;if(n){let e=this.services.mouse.getFlowPosition();this.applySerializedToGraph(n,t,e)}}catch(e){console.error(`[Engine] Failed to parse clipboard JSON:`,e)}}).catch(e=>{console.error(`[Engine] Failed to read from clipboard:`,e)})}duplicateSelected(){let e=this.workspaceManager.activeGraph;if(!e)return;let t=this.services.mouse.getFlowPosition(),n=wE(e,!1,t);n.nodes.length!==0&&this.applySerializedToGraph(e,n,t)}selectAll(){let e=this.workspaceManager.activeGraph;if(!e)return;let t=e.nodes.map(e=>({id:e.id,type:`select`,selected:!0}));t.length>0&&e.onNodesChange(t)}deleteSelected(){let e=this.workspaceManager.activeGraph;if(!e)return;let t=e.nodes.filter(e=>e.selected).map(e=>e.id);t.length>0&&e.removeNodes(t)}undo(){let e=this.workspaceManager.activeGraph;e&&e.undo()}redo(){let e=this.workspaceManager.activeGraph;e&&e.redo()}editCustomNode(e){this.services.navigation.editCustomNode(e)}openNavigationMenu(){this.services.ui.openNavigationMenu(this.services.mouse.getScreenPosition())}navigateToGraph(e){this.services.navigation.navigateToGraph(e)}},YE=m(Ge((e,t)=>({engine:JE,nodes:[],edges:[],shaderCode:``,uniforms:[],displayCode:``,displayError:``,graphOpacity:100,cycleGraphOpacity:()=>{e(e=>{let t=[100,70,30,0],n=e.graphOpacity??100;e.graphOpacity=t[(t.indexOf(n)+1)%t.length]})},setErrorLine:t=>{e(e=>{e.errorLine=t})},syncWorkspaceWithEngine:()=>{let n=t().engine.workspaceManager.activeGraph;n&&e(e=>{e.nodes=n.nodes.map(e=>({...e})),e.edges=n.edges.map(e=>({...e}))})},syncNodesWithEngine:()=>{let n=t().engine.workspaceManager.activeGraph;n&&e(e=>{e.nodes=n.nodes.map(e=>({...e}))})},syncEdgesWithEngine:()=>{let n=t().engine.workspaceManager.activeGraph;n&&e(e=>{e.edges=n.edges.map(e=>({...e}))})},setShaderCode:t=>{e(e=>{e.shaderCode=t})},setUniforms:t=>{e(e=>{e.uniforms=t||[]})},setDisplayCode:t=>{e(e=>{e.displayCode=t})},setDisplayError:t=>{e(e=>{e.displayError=t})}})));Zf.subscribe(Xf.STORE_SHADER,({code:e,uniforms:t})=>{YE.getState().setDisplayCode(e),YE.getState().setDisplayError(``),YE.getState().setShaderCode(e),t&&YE.getState().setUniforms(t),YE.getState().setErrorLine(null),YE.getState().engine.checkNodeErrors(null)}),Zf.subscribe(Xf.STORE_FUNCTION,({code:e})=>{YE.getState().setDisplayCode(e)}),Zf.subscribe(Xf.UI_UPDATE_REQUEST,()=>{YE.getState().syncNodesWithEngine(),YE.getState().syncEdgesWithEngine()}),Zf.subscribe(Xf.SHADER_ERROR,({error:e,problemLine:t,problemLineNumber:n})=>{let r=e;n!==null&&t&&(r=`Line ${n}: "${t.trim()}"\n\n${e}`),YE.getState().setDisplayError(r),YE.getState().setErrorLine(n),YE.getState().engine.checkNodeErrors(n)});export{Zf as A,Kn as B,Tp as C,mp as D,xp as E,Lf as F,fn as G,Rn as H,Al as I,ln as K,Jf as L,Uc as M,G as N,tp as O,Gf as P,td as R,jp as S,Sp as T,jn as U,Wn as V,wn as W,vh as _,Og as a,Ip as b,og as c,Dh as d,Th as f,bh as g,xh as h,GT as i,pl as j,Xf as k,Wh as l,Ch as m,_E as n,Tg as o,Sh as p,uE as r,bg as s,YE as t,Rh as u,qp as v,Cp as w,Ap as x,Lp as y,Kf as z};