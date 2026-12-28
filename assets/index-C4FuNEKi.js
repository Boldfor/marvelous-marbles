(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function gS(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var C0={exports:{}},Uc={},P0={exports:{}},Je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ro=Symbol.for("react.element"),xS=Symbol.for("react.portal"),_S=Symbol.for("react.fragment"),vS=Symbol.for("react.strict_mode"),SS=Symbol.for("react.profiler"),yS=Symbol.for("react.provider"),MS=Symbol.for("react.context"),ES=Symbol.for("react.forward_ref"),wS=Symbol.for("react.suspense"),bS=Symbol.for("react.memo"),TS=Symbol.for("react.lazy"),Wp=Symbol.iterator;function AS(t){return t===null||typeof t!="object"?null:(t=Wp&&t[Wp]||t["@@iterator"],typeof t=="function"?t:null)}var N0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D0=Object.assign,L0={};function da(t,e,n){this.props=t,this.context=e,this.refs=L0,this.updater=n||N0}da.prototype.isReactComponent={};da.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};da.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function I0(){}I0.prototype=da.prototype;function fh(t,e,n){this.props=t,this.context=e,this.refs=L0,this.updater=n||N0}var hh=fh.prototype=new I0;hh.constructor=fh;D0(hh,da.prototype);hh.isPureReactComponent=!0;var jp=Array.isArray,U0=Object.prototype.hasOwnProperty,ph={current:null},F0={key:!0,ref:!0,__self:!0,__source:!0};function k0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)U0.call(e,i)&&!F0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Ro,type:t,key:s,ref:a,props:r,_owner:ph.current}}function RS(t,e){return{$$typeof:Ro,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function mh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ro}function CS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xp=/\/+/g;function ru(t,e){return typeof t=="object"&&t!==null&&t.key!=null?CS(""+t.key):e.toString(36)}function Pl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Ro:case xS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+ru(a,0):i,jp(r)?(n="",t!=null&&(n=t.replace(Xp,"$&/")+"/"),Pl(r,e,n,"",function(c){return c})):r!=null&&(mh(r)&&(r=RS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Xp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",jp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+ru(s,o);a+=Pl(s,e,n,l,r)}else if(l=AS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+ru(s,o++),a+=Pl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Oo(t,e,n){if(t==null)return t;var i=[],r=0;return Pl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function PS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Sn={current:null},Nl={transition:null},NS={ReactCurrentDispatcher:Sn,ReactCurrentBatchConfig:Nl,ReactCurrentOwner:ph};function O0(){throw Error("act(...) is not supported in production builds of React.")}Je.Children={map:Oo,forEach:function(t,e,n){Oo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Oo(t,function(){e++}),e},toArray:function(t){return Oo(t,function(e){return e})||[]},only:function(t){if(!mh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Je.Component=da;Je.Fragment=_S;Je.Profiler=SS;Je.PureComponent=fh;Je.StrictMode=vS;Je.Suspense=wS;Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NS;Je.act=O0;Je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=D0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=ph.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)U0.call(e,l)&&!F0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Ro,type:t.type,key:r,ref:s,props:i,_owner:a}};Je.createContext=function(t){return t={$$typeof:MS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:yS,_context:t},t.Consumer=t};Je.createElement=k0;Je.createFactory=function(t){var e=k0.bind(null,t);return e.type=t,e};Je.createRef=function(){return{current:null}};Je.forwardRef=function(t){return{$$typeof:ES,render:t}};Je.isValidElement=mh;Je.lazy=function(t){return{$$typeof:TS,_payload:{_status:-1,_result:t},_init:PS}};Je.memo=function(t,e){return{$$typeof:bS,type:t,compare:e===void 0?null:e}};Je.startTransition=function(t){var e=Nl.transition;Nl.transition={};try{t()}finally{Nl.transition=e}};Je.unstable_act=O0;Je.useCallback=function(t,e){return Sn.current.useCallback(t,e)};Je.useContext=function(t){return Sn.current.useContext(t)};Je.useDebugValue=function(){};Je.useDeferredValue=function(t){return Sn.current.useDeferredValue(t)};Je.useEffect=function(t,e){return Sn.current.useEffect(t,e)};Je.useId=function(){return Sn.current.useId()};Je.useImperativeHandle=function(t,e,n){return Sn.current.useImperativeHandle(t,e,n)};Je.useInsertionEffect=function(t,e){return Sn.current.useInsertionEffect(t,e)};Je.useLayoutEffect=function(t,e){return Sn.current.useLayoutEffect(t,e)};Je.useMemo=function(t,e){return Sn.current.useMemo(t,e)};Je.useReducer=function(t,e,n){return Sn.current.useReducer(t,e,n)};Je.useRef=function(t){return Sn.current.useRef(t)};Je.useState=function(t){return Sn.current.useState(t)};Je.useSyncExternalStore=function(t,e,n){return Sn.current.useSyncExternalStore(t,e,n)};Je.useTransition=function(){return Sn.current.useTransition()};Je.version="18.3.1";P0.exports=Je;var me=P0.exports;const DS=gS(me);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var LS=me,IS=Symbol.for("react.element"),US=Symbol.for("react.fragment"),FS=Object.prototype.hasOwnProperty,kS=LS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,OS={key:!0,ref:!0,__self:!0,__source:!0};function B0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)FS.call(e,i)&&!OS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:IS,type:t,key:s,ref:a,props:r,_owner:kS.current}}Uc.Fragment=US;Uc.jsx=B0;Uc.jsxs=B0;C0.exports=Uc;var y=C0.exports,z0={exports:{}},Vn={},H0={exports:{}},G0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(F,H){var W=F.length;F.push(H);e:for(;0<W;){var ee=W-1>>>1,re=F[ee];if(0<r(re,H))F[ee]=H,F[W]=re,W=ee;else break e}}function n(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var H=F[0],W=F.pop();if(W!==H){F[0]=W;e:for(var ee=0,re=F.length,ne=re>>>1;ee<ne;){var X=2*(ee+1)-1,oe=F[X],ie=X+1,le=F[ie];if(0>r(oe,W))ie<re&&0>r(le,oe)?(F[ee]=le,F[ie]=W,ee=ie):(F[ee]=oe,F[X]=W,ee=X);else if(ie<re&&0>r(le,W))F[ee]=le,F[ie]=W,ee=ie;else break e}}return H}function r(F,H){var W=F.sortIndex-H.sortIndex;return W!==0?W:F.id-H.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,u=null,f=3,h=!1,m=!1,_=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(F){for(var H=n(c);H!==null;){if(H.callback===null)i(c);else if(H.startTime<=F)i(c),H.sortIndex=H.expirationTime,e(l,H);else break;H=n(c)}}function M(F){if(_=!1,S(F),!m)if(n(l)!==null)m=!0,k(b);else{var H=n(c);H!==null&&z(M,H.startTime-F)}}function b(F,H){m=!1,_&&(_=!1,p(E),E=-1),h=!0;var W=f;try{for(S(H),u=n(l);u!==null&&(!(u.expirationTime>H)||F&&!P());){var ee=u.callback;if(typeof ee=="function"){u.callback=null,f=u.priorityLevel;var re=ee(u.expirationTime<=H);H=t.unstable_now(),typeof re=="function"?u.callback=re:u===n(l)&&i(l),S(H)}else i(l);u=n(l)}if(u!==null)var ne=!0;else{var X=n(c);X!==null&&z(M,X.startTime-H),ne=!1}return ne}finally{u=null,f=W,h=!1}}var w=!1,v=null,E=-1,N=5,C=-1;function P(){return!(t.unstable_now()-C<N)}function R(){if(v!==null){var F=t.unstable_now();C=F;var H=!0;try{H=v(!0,F)}finally{H?I():(w=!1,v=null)}}else w=!1}var I;if(typeof x=="function")I=function(){x(R)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,B=G.port2;G.port1.onmessage=R,I=function(){B.postMessage(null)}}else I=function(){g(R,0)};function k(F){v=F,w||(w=!0,I())}function z(F,H){E=g(function(){F(t.unstable_now())},H)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,k(b))},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):N=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(F){switch(f){case 1:case 2:case 3:var H=3;break;default:H=f}var W=f;f=H;try{return F()}finally{f=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(F,H){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var W=f;f=F;try{return H()}finally{f=W}},t.unstable_scheduleCallback=function(F,H,W){var ee=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?ee+W:ee):W=ee,F){case 1:var re=-1;break;case 2:re=250;break;case 5:re=1073741823;break;case 4:re=1e4;break;default:re=5e3}return re=W+re,F={id:d++,callback:H,priorityLevel:F,startTime:W,expirationTime:re,sortIndex:-1},W>ee?(F.sortIndex=W,e(c,F),n(l)===null&&F===n(c)&&(_?(p(E),E=-1):_=!0,z(M,W-ee))):(F.sortIndex=re,e(l,F),m||h||(m=!0,k(b))),F},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(F){var H=f;return function(){var W=f;f=H;try{return F.apply(this,arguments)}finally{f=W}}}})(G0);H0.exports=G0;var BS=H0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zS=me,zn=BS;function he(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var V0=new Set,Ja={};function ls(t,e){Js(t,e),Js(t+"Capture",e)}function Js(t,e){for(Ja[t]=e,t=0;t<e.length;t++)V0.add(e[t])}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pd=Object.prototype.hasOwnProperty,HS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Kp={},$p={};function GS(t){return pd.call($p,t)?!0:pd.call(Kp,t)?!1:HS.test(t)?$p[t]=!0:(Kp[t]=!0,!1)}function VS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function WS(t,e,n,i){if(e===null||typeof e>"u"||VS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function yn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new yn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new yn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new yn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new yn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new yn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new yn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new yn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new yn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new yn(t,5,!1,t.toLowerCase(),null,!1,!1)});var gh=/[\-:]([a-z])/g;function xh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(gh,xh);rn[e]=new yn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(gh,xh);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(gh,xh);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!0,!0)});function _h(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(WS(e,n,r,i)&&(n=null),i||r===null?GS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var er=zS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Bo=Symbol.for("react.element"),Rs=Symbol.for("react.portal"),Cs=Symbol.for("react.fragment"),vh=Symbol.for("react.strict_mode"),md=Symbol.for("react.profiler"),W0=Symbol.for("react.provider"),j0=Symbol.for("react.context"),Sh=Symbol.for("react.forward_ref"),gd=Symbol.for("react.suspense"),xd=Symbol.for("react.suspense_list"),yh=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),X0=Symbol.for("react.offscreen"),Yp=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=Yp&&t[Yp]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Object.assign,su;function Da(t){if(su===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);su=e&&e[1]||""}return`
`+su+t}var au=!1;function ou(t,e){if(!t||au)return"";au=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{au=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Da(t):""}function jS(t){switch(t.tag){case 5:return Da(t.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return t=ou(t.type,!1),t;case 11:return t=ou(t.type.render,!1),t;case 1:return t=ou(t.type,!0),t;default:return""}}function _d(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Cs:return"Fragment";case Rs:return"Portal";case md:return"Profiler";case vh:return"StrictMode";case gd:return"Suspense";case xd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case j0:return(t.displayName||"Context")+".Consumer";case W0:return(t._context.displayName||"Context")+".Provider";case Sh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yh:return e=t.displayName||null,e!==null?e:_d(t.type)||"Memo";case or:e=t._payload,t=t._init;try{return _d(t(e))}catch{}}return null}function XS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _d(e);case 8:return e===vh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function wr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function K0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function KS(t){var e=K0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function zo(t){t._valueTracker||(t._valueTracker=KS(t))}function $0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=K0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ec(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vd(t,e){var n=e.checked;return Nt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function qp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=wr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Y0(t,e){e=e.checked,e!=null&&_h(t,"checked",e,!1)}function Sd(t,e){Y0(t,e);var n=wr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?yd(t,e.type,n):e.hasOwnProperty("defaultValue")&&yd(t,e.type,wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function yd(t,e,n){(e!=="number"||ec(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var La=Array.isArray;function Gs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+wr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Md(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(he(91));return Nt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Jp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(he(92));if(La(n)){if(1<n.length)throw Error(he(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:wr(n)}}function q0(t,e){var n=wr(e.value),i=wr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Qp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Z0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ed(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Z0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ho,J0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ho=Ho||document.createElement("div"),Ho.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ho.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Qa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$S=["Webkit","ms","Moz","O"];Object.keys(za).forEach(function(t){$S.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),za[e]=za[t]})});function Q0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||za.hasOwnProperty(t)&&za[t]?(""+e).trim():e+"px"}function ex(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Q0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var YS=Nt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wd(t,e){if(e){if(YS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(he(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(he(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(he(61))}if(e.style!=null&&typeof e.style!="object")throw Error(he(62))}}function bd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Td=null;function Mh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ad=null,Vs=null,Ws=null;function em(t){if(t=No(t)){if(typeof Ad!="function")throw Error(he(280));var e=t.stateNode;e&&(e=zc(e),Ad(t.stateNode,t.type,e))}}function tx(t){Vs?Ws?Ws.push(t):Ws=[t]:Vs=t}function nx(){if(Vs){var t=Vs,e=Ws;if(Ws=Vs=null,em(t),e)for(t=0;t<e.length;t++)em(e[t])}}function ix(t,e){return t(e)}function rx(){}var lu=!1;function sx(t,e,n){if(lu)return t(e,n);lu=!0;try{return ix(t,e,n)}finally{lu=!1,(Vs!==null||Ws!==null)&&(rx(),nx())}}function eo(t,e){var n=t.stateNode;if(n===null)return null;var i=zc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(he(231,e,typeof n));return n}var Rd=!1;if(Yi)try{var _a={};Object.defineProperty(_a,"passive",{get:function(){Rd=!0}}),window.addEventListener("test",_a,_a),window.removeEventListener("test",_a,_a)}catch{Rd=!1}function qS(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var Ha=!1,tc=null,nc=!1,Cd=null,ZS={onError:function(t){Ha=!0,tc=t}};function JS(t,e,n,i,r,s,a,o,l){Ha=!1,tc=null,qS.apply(ZS,arguments)}function QS(t,e,n,i,r,s,a,o,l){if(JS.apply(this,arguments),Ha){if(Ha){var c=tc;Ha=!1,tc=null}else throw Error(he(198));nc||(nc=!0,Cd=c)}}function cs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function ax(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function tm(t){if(cs(t)!==t)throw Error(he(188))}function ey(t){var e=t.alternate;if(!e){if(e=cs(t),e===null)throw Error(he(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return tm(r),t;if(s===i)return tm(r),e;s=s.sibling}throw Error(he(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(he(189))}}if(n.alternate!==i)throw Error(he(190))}if(n.tag!==3)throw Error(he(188));return n.stateNode.current===n?t:e}function ox(t){return t=ey(t),t!==null?lx(t):null}function lx(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=lx(t);if(e!==null)return e;t=t.sibling}return null}var cx=zn.unstable_scheduleCallback,nm=zn.unstable_cancelCallback,ty=zn.unstable_shouldYield,ny=zn.unstable_requestPaint,Ft=zn.unstable_now,iy=zn.unstable_getCurrentPriorityLevel,Eh=zn.unstable_ImmediatePriority,ux=zn.unstable_UserBlockingPriority,ic=zn.unstable_NormalPriority,ry=zn.unstable_LowPriority,dx=zn.unstable_IdlePriority,Fc=null,Ti=null;function sy(t){if(Ti&&typeof Ti.onCommitFiberRoot=="function")try{Ti.onCommitFiberRoot(Fc,t,void 0,(t.current.flags&128)===128)}catch{}}var fi=Math.clz32?Math.clz32:ly,ay=Math.log,oy=Math.LN2;function ly(t){return t>>>=0,t===0?32:31-(ay(t)/oy|0)|0}var Go=64,Vo=4194304;function Ia(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ia(o):(s&=a,s!==0&&(i=Ia(s)))}else a=n&~r,a!==0?i=Ia(a):s!==0&&(i=Ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-fi(e),r=1<<n,i|=t[n],e&=~r;return i}function cy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-fi(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=cy(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Pd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function fx(){var t=Go;return Go<<=1,!(Go&4194240)&&(Go=64),t}function cu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Co(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-fi(e),t[e]=n}function dy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-fi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function wh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-fi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ht=0;function hx(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var px,bh,mx,gx,xx,Nd=!1,Wo=[],mr=null,gr=null,xr=null,to=new Map,no=new Map,cr=[],fy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function im(t,e){switch(t){case"focusin":case"focusout":mr=null;break;case"dragenter":case"dragleave":gr=null;break;case"mouseover":case"mouseout":xr=null;break;case"pointerover":case"pointerout":to.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":no.delete(e.pointerId)}}function va(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=No(e),e!==null&&bh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function hy(t,e,n,i,r){switch(e){case"focusin":return mr=va(mr,t,e,n,i,r),!0;case"dragenter":return gr=va(gr,t,e,n,i,r),!0;case"mouseover":return xr=va(xr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return to.set(s,va(to.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,no.set(s,va(no.get(s)||null,t,e,n,i,r)),!0}return!1}function _x(t){var e=Wr(t.target);if(e!==null){var n=cs(e);if(n!==null){if(e=n.tag,e===13){if(e=ax(n),e!==null){t.blockedOn=e,xx(t.priority,function(){mx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Dl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Dd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Td=i,n.target.dispatchEvent(i),Td=null}else return e=No(n),e!==null&&bh(e),t.blockedOn=n,!1;e.shift()}return!0}function rm(t,e,n){Dl(t)&&n.delete(e)}function py(){Nd=!1,mr!==null&&Dl(mr)&&(mr=null),gr!==null&&Dl(gr)&&(gr=null),xr!==null&&Dl(xr)&&(xr=null),to.forEach(rm),no.forEach(rm)}function Sa(t,e){t.blockedOn===e&&(t.blockedOn=null,Nd||(Nd=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,py)))}function io(t){function e(r){return Sa(r,t)}if(0<Wo.length){Sa(Wo[0],t);for(var n=1;n<Wo.length;n++){var i=Wo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(mr!==null&&Sa(mr,t),gr!==null&&Sa(gr,t),xr!==null&&Sa(xr,t),to.forEach(e),no.forEach(e),n=0;n<cr.length;n++)i=cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<cr.length&&(n=cr[0],n.blockedOn===null);)_x(n),n.blockedOn===null&&cr.shift()}var js=er.ReactCurrentBatchConfig,sc=!0;function my(t,e,n,i){var r=ht,s=js.transition;js.transition=null;try{ht=1,Th(t,e,n,i)}finally{ht=r,js.transition=s}}function gy(t,e,n,i){var r=ht,s=js.transition;js.transition=null;try{ht=4,Th(t,e,n,i)}finally{ht=r,js.transition=s}}function Th(t,e,n,i){if(sc){var r=Dd(t,e,n,i);if(r===null)vu(t,e,i,ac,n),im(t,i);else if(hy(r,t,e,n,i))i.stopPropagation();else if(im(t,i),e&4&&-1<fy.indexOf(t)){for(;r!==null;){var s=No(r);if(s!==null&&px(s),s=Dd(t,e,n,i),s===null&&vu(t,e,i,ac,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else vu(t,e,i,null,n)}}var ac=null;function Dd(t,e,n,i){if(ac=null,t=Mh(i),t=Wr(t),t!==null)if(e=cs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=ax(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ac=t,null}function vx(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(iy()){case Eh:return 1;case ux:return 4;case ic:case ry:return 16;case dx:return 536870912;default:return 16}default:return 16}}var hr=null,Ah=null,Ll=null;function Sx(){if(Ll)return Ll;var t,e=Ah,n=e.length,i,r="value"in hr?hr.value:hr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Ll=r.slice(t,1<i?1-i:void 0)}function Il(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function jo(){return!0}function sm(){return!1}function Wn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?jo:sm,this.isPropagationStopped=sm,this}return Nt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=jo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=jo)},persist:function(){},isPersistent:jo}),e}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rh=Wn(fa),Po=Nt({},fa,{view:0,detail:0}),xy=Wn(Po),uu,du,ya,kc=Nt({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ch,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ya&&(ya&&t.type==="mousemove"?(uu=t.screenX-ya.screenX,du=t.screenY-ya.screenY):du=uu=0,ya=t),uu)},movementY:function(t){return"movementY"in t?t.movementY:du}}),am=Wn(kc),_y=Nt({},kc,{dataTransfer:0}),vy=Wn(_y),Sy=Nt({},Po,{relatedTarget:0}),fu=Wn(Sy),yy=Nt({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),My=Wn(yy),Ey=Nt({},fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wy=Wn(Ey),by=Nt({},fa,{data:0}),om=Wn(by),Ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ay={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ry={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Cy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ry[t])?!!e[t]:!1}function Ch(){return Cy}var Py=Nt({},Po,{key:function(t){if(t.key){var e=Ty[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ay[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ch,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ny=Wn(Py),Dy=Nt({},kc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),lm=Wn(Dy),Ly=Nt({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ch}),Iy=Wn(Ly),Uy=Nt({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fy=Wn(Uy),ky=Nt({},kc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Oy=Wn(ky),By=[9,13,27,32],Ph=Yi&&"CompositionEvent"in window,Ga=null;Yi&&"documentMode"in document&&(Ga=document.documentMode);var zy=Yi&&"TextEvent"in window&&!Ga,yx=Yi&&(!Ph||Ga&&8<Ga&&11>=Ga),cm=" ",um=!1;function Mx(t,e){switch(t){case"keyup":return By.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ex(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ps=!1;function Hy(t,e){switch(t){case"compositionend":return Ex(e);case"keypress":return e.which!==32?null:(um=!0,cm);case"textInput":return t=e.data,t===cm&&um?null:t;default:return null}}function Gy(t,e){if(Ps)return t==="compositionend"||!Ph&&Mx(t,e)?(t=Sx(),Ll=Ah=hr=null,Ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return yx&&e.locale!=="ko"?null:e.data;default:return null}}var Vy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Vy[t.type]:e==="textarea"}function wx(t,e,n,i){tx(i),e=oc(e,"onChange"),0<e.length&&(n=new Rh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,ro=null;function Wy(t){Ux(t,0)}function Oc(t){var e=Ls(t);if($0(e))return t}function jy(t,e){if(t==="change")return e}var bx=!1;if(Yi){var hu;if(Yi){var pu="oninput"in document;if(!pu){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),pu=typeof fm.oninput=="function"}hu=pu}else hu=!1;bx=hu&&(!document.documentMode||9<document.documentMode)}function hm(){Va&&(Va.detachEvent("onpropertychange",Tx),ro=Va=null)}function Tx(t){if(t.propertyName==="value"&&Oc(ro)){var e=[];wx(e,ro,t,Mh(t)),sx(Wy,e)}}function Xy(t,e,n){t==="focusin"?(hm(),Va=e,ro=n,Va.attachEvent("onpropertychange",Tx)):t==="focusout"&&hm()}function Ky(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Oc(ro)}function $y(t,e){if(t==="click")return Oc(e)}function Yy(t,e){if(t==="input"||t==="change")return Oc(e)}function qy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var pi=typeof Object.is=="function"?Object.is:qy;function so(t,e){if(pi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!pd.call(e,r)||!pi(t[r],e[r]))return!1}return!0}function pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mm(t,e){var n=pm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=pm(n)}}function Ax(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Ax(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Rx(){for(var t=window,e=ec();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ec(t.document)}return e}function Nh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Zy(t){var e=Rx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Ax(n.ownerDocument.documentElement,n)){if(i!==null&&Nh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=mm(n,s);var a=mm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Jy=Yi&&"documentMode"in document&&11>=document.documentMode,Ns=null,Ld=null,Wa=null,Id=!1;function gm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Id||Ns==null||Ns!==ec(i)||(i=Ns,"selectionStart"in i&&Nh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Wa&&so(Wa,i)||(Wa=i,i=oc(Ld,"onSelect"),0<i.length&&(e=new Rh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ns)))}function Xo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ds={animationend:Xo("Animation","AnimationEnd"),animationiteration:Xo("Animation","AnimationIteration"),animationstart:Xo("Animation","AnimationStart"),transitionend:Xo("Transition","TransitionEnd")},mu={},Cx={};Yi&&(Cx=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Bc(t){if(mu[t])return mu[t];if(!Ds[t])return t;var e=Ds[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Cx)return mu[t]=e[n];return t}var Px=Bc("animationend"),Nx=Bc("animationiteration"),Dx=Bc("animationstart"),Lx=Bc("transitionend"),Ix=new Map,xm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cr(t,e){Ix.set(t,e),ls(e,[t])}for(var gu=0;gu<xm.length;gu++){var xu=xm[gu],Qy=xu.toLowerCase(),eM=xu[0].toUpperCase()+xu.slice(1);Cr(Qy,"on"+eM)}Cr(Px,"onAnimationEnd");Cr(Nx,"onAnimationIteration");Cr(Dx,"onAnimationStart");Cr("dblclick","onDoubleClick");Cr("focusin","onFocus");Cr("focusout","onBlur");Cr(Lx,"onTransitionEnd");Js("onMouseEnter",["mouseout","mouseover"]);Js("onMouseLeave",["mouseout","mouseover"]);Js("onPointerEnter",["pointerout","pointerover"]);Js("onPointerLeave",["pointerout","pointerover"]);ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function _m(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,QS(i,e,void 0,t),t.currentTarget=null}function Ux(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;_m(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;_m(r,o,c),s=l}}}if(nc)throw t=Cd,nc=!1,Cd=null,t}function Et(t,e){var n=e[Bd];n===void 0&&(n=e[Bd]=new Set);var i=t+"__bubble";n.has(i)||(Fx(e,t,2,!1),n.add(i))}function _u(t,e,n){var i=0;e&&(i|=4),Fx(n,t,i,e)}var Ko="_reactListening"+Math.random().toString(36).slice(2);function ao(t){if(!t[Ko]){t[Ko]=!0,V0.forEach(function(n){n!=="selectionchange"&&(tM.has(n)||_u(n,!1,t),_u(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ko]||(e[Ko]=!0,_u("selectionchange",!1,e))}}function Fx(t,e,n,i){switch(vx(e)){case 1:var r=my;break;case 4:r=gy;break;default:r=Th}n=r.bind(null,e,n,t),r=void 0,!Rd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function vu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Wr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}sx(function(){var c=s,d=Mh(n),u=[];e:{var f=Ix.get(t);if(f!==void 0){var h=Rh,m=t;switch(t){case"keypress":if(Il(n)===0)break e;case"keydown":case"keyup":h=Ny;break;case"focusin":m="focus",h=fu;break;case"focusout":m="blur",h=fu;break;case"beforeblur":case"afterblur":h=fu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Iy;break;case Px:case Nx:case Dx:h=My;break;case Lx:h=Fy;break;case"scroll":h=xy;break;case"wheel":h=Oy;break;case"copy":case"cut":case"paste":h=wy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=lm}var _=(e&4)!==0,g=!_&&t==="scroll",p=_?f!==null?f+"Capture":null:f;_=[];for(var x=c,S;x!==null;){S=x;var M=S.stateNode;if(S.tag===5&&M!==null&&(S=M,p!==null&&(M=eo(x,p),M!=null&&_.push(oo(x,M,S)))),g)break;x=x.return}0<_.length&&(f=new h(f,m,null,n,d),u.push({event:f,listeners:_}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==Td&&(m=n.relatedTarget||n.fromElement)&&(Wr(m)||m[qi]))break e;if((h||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=c,m=m?Wr(m):null,m!==null&&(g=cs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=c),h!==m)){if(_=am,M="onMouseLeave",p="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(_=lm,M="onPointerLeave",p="onPointerEnter",x="pointer"),g=h==null?f:Ls(h),S=m==null?f:Ls(m),f=new _(M,x+"leave",h,n,d),f.target=g,f.relatedTarget=S,M=null,Wr(d)===c&&(_=new _(p,x+"enter",m,n,d),_.target=S,_.relatedTarget=g,M=_),g=M,h&&m)t:{for(_=h,p=m,x=0,S=_;S;S=ds(S))x++;for(S=0,M=p;M;M=ds(M))S++;for(;0<x-S;)_=ds(_),x--;for(;0<S-x;)p=ds(p),S--;for(;x--;){if(_===p||p!==null&&_===p.alternate)break t;_=ds(_),p=ds(p)}_=null}else _=null;h!==null&&vm(u,f,h,_,!1),m!==null&&g!==null&&vm(u,g,m,_,!0)}}e:{if(f=c?Ls(c):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var b=jy;else if(dm(f))if(bx)b=Yy;else{b=Ky;var w=Xy}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=$y);if(b&&(b=b(t,c))){wx(u,b,n,d);break e}w&&w(t,f,c),t==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&yd(f,"number",f.value)}switch(w=c?Ls(c):window,t){case"focusin":(dm(w)||w.contentEditable==="true")&&(Ns=w,Ld=c,Wa=null);break;case"focusout":Wa=Ld=Ns=null;break;case"mousedown":Id=!0;break;case"contextmenu":case"mouseup":case"dragend":Id=!1,gm(u,n,d);break;case"selectionchange":if(Jy)break;case"keydown":case"keyup":gm(u,n,d)}var v;if(Ph)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ps?Mx(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(yx&&n.locale!=="ko"&&(Ps||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ps&&(v=Sx()):(hr=d,Ah="value"in hr?hr.value:hr.textContent,Ps=!0)),w=oc(c,E),0<w.length&&(E=new om(E,t,null,n,d),u.push({event:E,listeners:w}),v?E.data=v:(v=Ex(n),v!==null&&(E.data=v)))),(v=zy?Hy(t,n):Gy(t,n))&&(c=oc(c,"onBeforeInput"),0<c.length&&(d=new om("onBeforeInput","beforeinput",null,n,d),u.push({event:d,listeners:c}),d.data=v))}Ux(u,e)})}function oo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function oc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=eo(t,n),s!=null&&i.unshift(oo(t,s,r)),s=eo(t,e),s!=null&&i.push(oo(t,s,r))),t=t.return}return i}function ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function vm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=eo(n,s),l!=null&&a.unshift(oo(n,l,o))):r||(l=eo(n,s),l!=null&&a.push(oo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var nM=/\r\n?/g,iM=/\u0000|\uFFFD/g;function Sm(t){return(typeof t=="string"?t:""+t).replace(nM,`
`).replace(iM,"")}function $o(t,e,n){if(e=Sm(e),Sm(t)!==e&&n)throw Error(he(425))}function lc(){}var Ud=null,Fd=null;function kd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Od=typeof setTimeout=="function"?setTimeout:void 0,rM=typeof clearTimeout=="function"?clearTimeout:void 0,ym=typeof Promise=="function"?Promise:void 0,sM=typeof queueMicrotask=="function"?queueMicrotask:typeof ym<"u"?function(t){return ym.resolve(null).then(t).catch(aM)}:Od;function aM(t){setTimeout(function(){throw t})}function Su(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),io(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);io(e)}function _r(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Mm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),Mi="__reactFiber$"+ha,lo="__reactProps$"+ha,qi="__reactContainer$"+ha,Bd="__reactEvents$"+ha,oM="__reactListeners$"+ha,lM="__reactHandles$"+ha;function Wr(t){var e=t[Mi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[qi]||n[Mi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Mm(t);t!==null;){if(n=t[Mi])return n;t=Mm(t)}return e}t=n,n=t.parentNode}return null}function No(t){return t=t[Mi]||t[qi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ls(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(he(33))}function zc(t){return t[lo]||null}var zd=[],Is=-1;function Pr(t){return{current:t}}function bt(t){0>Is||(t.current=zd[Is],zd[Is]=null,Is--)}function vt(t,e){Is++,zd[Is]=t.current,t.current=e}var br={},fn=Pr(br),An=Pr(!1),Jr=br;function Qs(t,e){var n=t.type.contextTypes;if(!n)return br;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Rn(t){return t=t.childContextTypes,t!=null}function cc(){bt(An),bt(fn)}function Em(t,e,n){if(fn.current!==br)throw Error(he(168));vt(fn,e),vt(An,n)}function kx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(he(108,XS(t)||"Unknown",r));return Nt({},n,i)}function uc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||br,Jr=fn.current,vt(fn,t),vt(An,An.current),!0}function wm(t,e,n){var i=t.stateNode;if(!i)throw Error(he(169));n?(t=kx(t,e,Jr),i.__reactInternalMemoizedMergedChildContext=t,bt(An),bt(fn),vt(fn,t)):bt(An),vt(An,n)}var Oi=null,Hc=!1,yu=!1;function Ox(t){Oi===null?Oi=[t]:Oi.push(t)}function cM(t){Hc=!0,Ox(t)}function Nr(){if(!yu&&Oi!==null){yu=!0;var t=0,e=ht;try{var n=Oi;for(ht=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Oi=null,Hc=!1}catch(r){throw Oi!==null&&(Oi=Oi.slice(t+1)),cx(Eh,Nr),r}finally{ht=e,yu=!1}}return null}var Us=[],Fs=0,dc=null,fc=0,Xn=[],Kn=0,Qr=null,Hi=1,Gi="";function Hr(t,e){Us[Fs++]=fc,Us[Fs++]=dc,dc=t,fc=e}function Bx(t,e,n){Xn[Kn++]=Hi,Xn[Kn++]=Gi,Xn[Kn++]=Qr,Qr=t;var i=Hi;t=Gi;var r=32-fi(i)-1;i&=~(1<<r),n+=1;var s=32-fi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Hi=1<<32-fi(e)+r|n<<r|i,Gi=s+t}else Hi=1<<s|n<<r|i,Gi=t}function Dh(t){t.return!==null&&(Hr(t,1),Bx(t,1,0))}function Lh(t){for(;t===dc;)dc=Us[--Fs],Us[Fs]=null,fc=Us[--Fs],Us[Fs]=null;for(;t===Qr;)Qr=Xn[--Kn],Xn[Kn]=null,Gi=Xn[--Kn],Xn[Kn]=null,Hi=Xn[--Kn],Xn[Kn]=null}var Bn=null,On=null,At=!1,ci=null;function zx(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function bm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,On=_r(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,On=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Qr!==null?{id:Hi,overflow:Gi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,On=null,!0):!1;default:return!1}}function Hd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Gd(t){if(At){var e=On;if(e){var n=e;if(!bm(t,e)){if(Hd(t))throw Error(he(418));e=_r(n.nextSibling);var i=Bn;e&&bm(t,e)?zx(i,n):(t.flags=t.flags&-4097|2,At=!1,Bn=t)}}else{if(Hd(t))throw Error(he(418));t.flags=t.flags&-4097|2,At=!1,Bn=t}}}function Tm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function Yo(t){if(t!==Bn)return!1;if(!At)return Tm(t),At=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!kd(t.type,t.memoizedProps)),e&&(e=On)){if(Hd(t))throw Hx(),Error(he(418));for(;e;)zx(t,e),e=_r(e.nextSibling)}if(Tm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(he(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){On=_r(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}On=null}}else On=Bn?_r(t.stateNode.nextSibling):null;return!0}function Hx(){for(var t=On;t;)t=_r(t.nextSibling)}function ea(){On=Bn=null,At=!1}function Ih(t){ci===null?ci=[t]:ci.push(t)}var uM=er.ReactCurrentBatchConfig;function Ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(he(309));var i=n.stateNode}if(!i)throw Error(he(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(he(284));if(!n._owner)throw Error(he(290,t))}return t}function qo(t,e){throw t=Object.prototype.toString.call(e),Error(he(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Am(t){var e=t._init;return e(t._payload)}function Gx(t){function e(p,x){if(t){var S=p.deletions;S===null?(p.deletions=[x],p.flags|=16):S.push(x)}}function n(p,x){if(!t)return null;for(;x!==null;)e(p,x),x=x.sibling;return null}function i(p,x){for(p=new Map;x!==null;)x.key!==null?p.set(x.key,x):p.set(x.index,x),x=x.sibling;return p}function r(p,x){return p=Mr(p,x),p.index=0,p.sibling=null,p}function s(p,x,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<x?(p.flags|=2,x):S):(p.flags|=2,x)):(p.flags|=1048576,x)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,x,S,M){return x===null||x.tag!==6?(x=Ru(S,p.mode,M),x.return=p,x):(x=r(x,S),x.return=p,x)}function l(p,x,S,M){var b=S.type;return b===Cs?d(p,x,S.props.children,M,S.key):x!==null&&(x.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&Am(b)===x.type)?(M=r(x,S.props),M.ref=Ma(p,x,S),M.return=p,M):(M=Hl(S.type,S.key,S.props,null,p.mode,M),M.ref=Ma(p,x,S),M.return=p,M)}function c(p,x,S,M){return x===null||x.tag!==4||x.stateNode.containerInfo!==S.containerInfo||x.stateNode.implementation!==S.implementation?(x=Cu(S,p.mode,M),x.return=p,x):(x=r(x,S.children||[]),x.return=p,x)}function d(p,x,S,M,b){return x===null||x.tag!==7?(x=Yr(S,p.mode,M,b),x.return=p,x):(x=r(x,S),x.return=p,x)}function u(p,x,S){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Ru(""+x,p.mode,S),x.return=p,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Bo:return S=Hl(x.type,x.key,x.props,null,p.mode,S),S.ref=Ma(p,null,x),S.return=p,S;case Rs:return x=Cu(x,p.mode,S),x.return=p,x;case or:var M=x._init;return u(p,M(x._payload),S)}if(La(x)||xa(x))return x=Yr(x,p.mode,S,null),x.return=p,x;qo(p,x)}return null}function f(p,x,S,M){var b=x!==null?x.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return b!==null?null:o(p,x,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Bo:return S.key===b?l(p,x,S,M):null;case Rs:return S.key===b?c(p,x,S,M):null;case or:return b=S._init,f(p,x,b(S._payload),M)}if(La(S)||xa(S))return b!==null?null:d(p,x,S,M,null);qo(p,S)}return null}function h(p,x,S,M,b){if(typeof M=="string"&&M!==""||typeof M=="number")return p=p.get(S)||null,o(x,p,""+M,b);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Bo:return p=p.get(M.key===null?S:M.key)||null,l(x,p,M,b);case Rs:return p=p.get(M.key===null?S:M.key)||null,c(x,p,M,b);case or:var w=M._init;return h(p,x,S,w(M._payload),b)}if(La(M)||xa(M))return p=p.get(S)||null,d(x,p,M,b,null);qo(x,M)}return null}function m(p,x,S,M){for(var b=null,w=null,v=x,E=x=0,N=null;v!==null&&E<S.length;E++){v.index>E?(N=v,v=null):N=v.sibling;var C=f(p,v,S[E],M);if(C===null){v===null&&(v=N);break}t&&v&&C.alternate===null&&e(p,v),x=s(C,x,E),w===null?b=C:w.sibling=C,w=C,v=N}if(E===S.length)return n(p,v),At&&Hr(p,E),b;if(v===null){for(;E<S.length;E++)v=u(p,S[E],M),v!==null&&(x=s(v,x,E),w===null?b=v:w.sibling=v,w=v);return At&&Hr(p,E),b}for(v=i(p,v);E<S.length;E++)N=h(v,p,E,S[E],M),N!==null&&(t&&N.alternate!==null&&v.delete(N.key===null?E:N.key),x=s(N,x,E),w===null?b=N:w.sibling=N,w=N);return t&&v.forEach(function(P){return e(p,P)}),At&&Hr(p,E),b}function _(p,x,S,M){var b=xa(S);if(typeof b!="function")throw Error(he(150));if(S=b.call(S),S==null)throw Error(he(151));for(var w=b=null,v=x,E=x=0,N=null,C=S.next();v!==null&&!C.done;E++,C=S.next()){v.index>E?(N=v,v=null):N=v.sibling;var P=f(p,v,C.value,M);if(P===null){v===null&&(v=N);break}t&&v&&P.alternate===null&&e(p,v),x=s(P,x,E),w===null?b=P:w.sibling=P,w=P,v=N}if(C.done)return n(p,v),At&&Hr(p,E),b;if(v===null){for(;!C.done;E++,C=S.next())C=u(p,C.value,M),C!==null&&(x=s(C,x,E),w===null?b=C:w.sibling=C,w=C);return At&&Hr(p,E),b}for(v=i(p,v);!C.done;E++,C=S.next())C=h(v,p,E,C.value,M),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?E:C.key),x=s(C,x,E),w===null?b=C:w.sibling=C,w=C);return t&&v.forEach(function(R){return e(p,R)}),At&&Hr(p,E),b}function g(p,x,S,M){if(typeof S=="object"&&S!==null&&S.type===Cs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Bo:e:{for(var b=S.key,w=x;w!==null;){if(w.key===b){if(b=S.type,b===Cs){if(w.tag===7){n(p,w.sibling),x=r(w,S.props.children),x.return=p,p=x;break e}}else if(w.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&Am(b)===w.type){n(p,w.sibling),x=r(w,S.props),x.ref=Ma(p,w,S),x.return=p,p=x;break e}n(p,w);break}else e(p,w);w=w.sibling}S.type===Cs?(x=Yr(S.props.children,p.mode,M,S.key),x.return=p,p=x):(M=Hl(S.type,S.key,S.props,null,p.mode,M),M.ref=Ma(p,x,S),M.return=p,p=M)}return a(p);case Rs:e:{for(w=S.key;x!==null;){if(x.key===w)if(x.tag===4&&x.stateNode.containerInfo===S.containerInfo&&x.stateNode.implementation===S.implementation){n(p,x.sibling),x=r(x,S.children||[]),x.return=p,p=x;break e}else{n(p,x);break}else e(p,x);x=x.sibling}x=Cu(S,p.mode,M),x.return=p,p=x}return a(p);case or:return w=S._init,g(p,x,w(S._payload),M)}if(La(S))return m(p,x,S,M);if(xa(S))return _(p,x,S,M);qo(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,x!==null&&x.tag===6?(n(p,x.sibling),x=r(x,S),x.return=p,p=x):(n(p,x),x=Ru(S,p.mode,M),x.return=p,p=x),a(p)):n(p,x)}return g}var ta=Gx(!0),Vx=Gx(!1),hc=Pr(null),pc=null,ks=null,Uh=null;function Fh(){Uh=ks=pc=null}function kh(t){var e=hc.current;bt(hc),t._currentValue=e}function Vd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Xs(t,e){pc=t,Uh=ks=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(bn=!0),t.firstContext=null)}function Jn(t){var e=t._currentValue;if(Uh!==t)if(t={context:t,memoizedValue:e,next:null},ks===null){if(pc===null)throw Error(he(308));ks=t,pc.dependencies={lanes:0,firstContext:t}}else ks=ks.next=t;return e}var jr=null;function Oh(t){jr===null?jr=[t]:jr.push(t)}function Wx(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Oh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Zi(t,i)}function Zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var lr=!1;function Bh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function jx(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ji(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ot&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Zi(t,n)}return r=i.interleaved,r===null?(e.next=e,Oh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Zi(t,n)}function Ul(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,wh(t,n)}}function Rm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function mc(t,e,n,i){var r=t.updateQueue;lr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,d=c=l=null,o=s;do{var f=o.lane,h=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,_=o;switch(f=e,h=n,_.tag){case 1:if(m=_.payload,typeof m=="function"){u=m.call(h,u,f);break e}u=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,f=typeof m=="function"?m.call(h,u,f):m,f==null)break e;u=Nt({},u,f);break e;case 2:lr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=h,l=u):d=d.next=h,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ts|=a,t.lanes=a,t.memoizedState=u}}function Cm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(he(191,r));r.call(i)}}}var Do={},Ai=Pr(Do),co=Pr(Do),uo=Pr(Do);function Xr(t){if(t===Do)throw Error(he(174));return t}function zh(t,e){switch(vt(uo,e),vt(co,t),vt(Ai,Do),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ed(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ed(e,t)}bt(Ai),vt(Ai,e)}function na(){bt(Ai),bt(co),bt(uo)}function Xx(t){Xr(uo.current);var e=Xr(Ai.current),n=Ed(e,t.type);e!==n&&(vt(co,t),vt(Ai,n))}function Hh(t){co.current===t&&(bt(Ai),bt(co))}var Rt=Pr(0);function gc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Mu=[];function Gh(){for(var t=0;t<Mu.length;t++)Mu[t]._workInProgressVersionPrimary=null;Mu.length=0}var Fl=er.ReactCurrentDispatcher,Eu=er.ReactCurrentBatchConfig,es=0,Pt=null,Xt=null,Zt=null,xc=!1,ja=!1,fo=0,dM=0;function on(){throw Error(he(321))}function Vh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!pi(t[n],e[n]))return!1;return!0}function Wh(t,e,n,i,r,s){if(es=s,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Fl.current=t===null||t.memoizedState===null?mM:gM,t=n(i,r),ja){s=0;do{if(ja=!1,fo=0,25<=s)throw Error(he(301));s+=1,Zt=Xt=null,e.updateQueue=null,Fl.current=xM,t=n(i,r)}while(ja)}if(Fl.current=_c,e=Xt!==null&&Xt.next!==null,es=0,Zt=Xt=Pt=null,xc=!1,e)throw Error(he(300));return t}function jh(){var t=fo!==0;return fo=0,t}function Si(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?Pt.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function Qn(){if(Xt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var e=Zt===null?Pt.memoizedState:Zt.next;if(e!==null)Zt=e,Xt=t;else{if(t===null)throw Error(he(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},Zt===null?Pt.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function ho(t,e){return typeof e=="function"?e(t):e}function wu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=Xt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((es&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,Pt.lanes|=d,ts|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,pi(i,e.memoizedState)||(bn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Pt.lanes|=s,ts|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function bu(t){var e=Qn(),n=e.queue;if(n===null)throw Error(he(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);pi(s,e.memoizedState)||(bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Kx(){}function $x(t,e){var n=Pt,i=Qn(),r=e(),s=!pi(i.memoizedState,r);if(s&&(i.memoizedState=r,bn=!0),i=i.queue,Xh(Zx.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Zt!==null&&Zt.memoizedState.tag&1){if(n.flags|=2048,po(9,qx.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(he(349));es&30||Yx(n,e,r)}return r}function Yx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function qx(t,e,n,i){e.value=n,e.getSnapshot=i,Jx(e)&&Qx(t)}function Zx(t,e,n){return n(function(){Jx(e)&&Qx(t)})}function Jx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!pi(t,n)}catch{return!0}}function Qx(t){var e=Zi(t,1);e!==null&&hi(e,t,1,-1)}function Pm(t){var e=Si();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ho,lastRenderedState:t},e.queue=t,t=t.dispatch=pM.bind(null,Pt,t),[e.memoizedState,t]}function po(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function e_(){return Qn().memoizedState}function kl(t,e,n,i){var r=Si();Pt.flags|=t,r.memoizedState=po(1|e,n,void 0,i===void 0?null:i)}function Gc(t,e,n,i){var r=Qn();i=i===void 0?null:i;var s=void 0;if(Xt!==null){var a=Xt.memoizedState;if(s=a.destroy,i!==null&&Vh(i,a.deps)){r.memoizedState=po(e,n,s,i);return}}Pt.flags|=t,r.memoizedState=po(1|e,n,s,i)}function Nm(t,e){return kl(8390656,8,t,e)}function Xh(t,e){return Gc(2048,8,t,e)}function t_(t,e){return Gc(4,2,t,e)}function n_(t,e){return Gc(4,4,t,e)}function i_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function r_(t,e,n){return n=n!=null?n.concat([t]):null,Gc(4,4,i_.bind(null,e,t),n)}function Kh(){}function s_(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function a_(t,e){var n=Qn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Vh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function o_(t,e,n){return es&21?(pi(n,e)||(n=fx(),Pt.lanes|=n,ts|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,bn=!0),t.memoizedState=n)}function fM(t,e){var n=ht;ht=n!==0&&4>n?n:4,t(!0);var i=Eu.transition;Eu.transition={};try{t(!1),e()}finally{ht=n,Eu.transition=i}}function l_(){return Qn().memoizedState}function hM(t,e,n){var i=yr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},c_(t))u_(e,n);else if(n=Wx(t,e,n,i),n!==null){var r=xn();hi(n,t,i,r),d_(n,e,i)}}function pM(t,e,n){var i=yr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(c_(t))u_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,pi(o,a)){var l=e.interleaved;l===null?(r.next=r,Oh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=Wx(t,e,r,i),n!==null&&(r=xn(),hi(n,t,i,r),d_(n,e,i))}}function c_(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function u_(t,e){ja=xc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function d_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,wh(t,n)}}var _c={readContext:Jn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},mM={readContext:Jn,useCallback:function(t,e){return Si().memoizedState=[t,e===void 0?null:e],t},useContext:Jn,useEffect:Nm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kl(4194308,4,i_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return kl(4,2,t,e)},useMemo:function(t,e){var n=Si();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Si();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=hM.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=Si();return t={current:t},e.memoizedState=t},useState:Pm,useDebugValue:Kh,useDeferredValue:function(t){return Si().memoizedState=t},useTransition:function(){var t=Pm(!1),e=t[0];return t=fM.bind(null,t[1]),Si().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=Si();if(At){if(n===void 0)throw Error(he(407));n=n()}else{if(n=e(),Jt===null)throw Error(he(349));es&30||Yx(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Nm(Zx.bind(null,i,s,t),[t]),i.flags|=2048,po(9,qx.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Si(),e=Jt.identifierPrefix;if(At){var n=Gi,i=Hi;n=(i&~(1<<32-fi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=fo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=dM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},gM={readContext:Jn,useCallback:s_,useContext:Jn,useEffect:Xh,useImperativeHandle:r_,useInsertionEffect:t_,useLayoutEffect:n_,useMemo:a_,useReducer:wu,useRef:e_,useState:function(){return wu(ho)},useDebugValue:Kh,useDeferredValue:function(t){var e=Qn();return o_(e,Xt.memoizedState,t)},useTransition:function(){var t=wu(ho)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Kx,useSyncExternalStore:$x,useId:l_,unstable_isNewReconciler:!1},xM={readContext:Jn,useCallback:s_,useContext:Jn,useEffect:Xh,useImperativeHandle:r_,useInsertionEffect:t_,useLayoutEffect:n_,useMemo:a_,useReducer:bu,useRef:e_,useState:function(){return bu(ho)},useDebugValue:Kh,useDeferredValue:function(t){var e=Qn();return Xt===null?e.memoizedState=t:o_(e,Xt.memoizedState,t)},useTransition:function(){var t=bu(ho)[0],e=Qn().memoizedState;return[t,e]},useMutableSource:Kx,useSyncExternalStore:$x,useId:l_,unstable_isNewReconciler:!1};function oi(t,e){if(t&&t.defaultProps){e=Nt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Wd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Nt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Vc={isMounted:function(t){return(t=t._reactInternals)?cs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=xn(),r=yr(t),s=ji(i,r);s.payload=e,n!=null&&(s.callback=n),e=vr(t,s,r),e!==null&&(hi(e,t,r,i),Ul(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=xn(),r=yr(t),s=ji(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=vr(t,s,r),e!==null&&(hi(e,t,r,i),Ul(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=xn(),i=yr(t),r=ji(n,i);r.tag=2,e!=null&&(r.callback=e),e=vr(t,r,i),e!==null&&(hi(e,t,i,n),Ul(e,t,i))}};function Dm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!so(n,i)||!so(r,s):!0}function f_(t,e,n){var i=!1,r=br,s=e.contextType;return typeof s=="object"&&s!==null?s=Jn(s):(r=Rn(e)?Jr:fn.current,i=e.contextTypes,s=(i=i!=null)?Qs(t,r):br),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Vc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Lm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Vc.enqueueReplaceState(e,e.state,null)}function jd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Bh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Jn(s):(s=Rn(e)?Jr:fn.current,r.context=Qs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Wd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Vc.enqueueReplaceState(r,r.state,null),mc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ia(t,e){try{var n="",i=e;do n+=jS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Tu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Xd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var _M=typeof WeakMap=="function"?WeakMap:Map;function h_(t,e,n){n=ji(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Sc||(Sc=!0,nf=i),Xd(t,e)},n}function p_(t,e,n){n=ji(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Xd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Xd(t,e),typeof i!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Im(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new _M;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=DM.bind(null,t,e,n),e.then(t,t))}function Um(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Fm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ji(-1,1),e.tag=2,vr(n,e,1))),n.lanes|=1),t)}var vM=er.ReactCurrentOwner,bn=!1;function gn(t,e,n,i){e.child=t===null?Vx(e,null,n,i):ta(e,t.child,n,i)}function km(t,e,n,i,r){n=n.render;var s=e.ref;return Xs(e,r),i=Wh(t,e,n,i,s,r),n=jh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(At&&n&&Dh(e),e.flags|=1,gn(t,e,i,r),e.child)}function Om(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!tp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,m_(t,e,s,i,r)):(t=Hl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:so,n(a,i)&&t.ref===e.ref)return Ji(t,e,r)}return e.flags|=1,t=Mr(s,i),t.ref=e.ref,t.return=e,e.child=t}function m_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(so(s,i)&&t.ref===e.ref)if(bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(bn=!0);else return e.lanes=t.lanes,Ji(t,e,r)}return Kd(t,e,n,i,r)}function g_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},vt(Bs,In),In|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,vt(Bs,In),In|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,vt(Bs,In),In|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,vt(Bs,In),In|=i;return gn(t,e,r,n),e.child}function x_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Kd(t,e,n,i,r){var s=Rn(n)?Jr:fn.current;return s=Qs(e,s),Xs(e,r),n=Wh(t,e,n,i,s,r),i=jh(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Ji(t,e,r)):(At&&i&&Dh(e),e.flags|=1,gn(t,e,n,r),e.child)}function Bm(t,e,n,i,r){if(Rn(n)){var s=!0;uc(e)}else s=!1;if(Xs(e,r),e.stateNode===null)Ol(t,e),f_(e,n,i),jd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Jn(c):(c=Rn(n)?Jr:fn.current,c=Qs(e,c));var d=n.getDerivedStateFromProps,u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Lm(e,a,i,c),lr=!1;var f=e.memoizedState;a.state=f,mc(e,i,a,r),l=e.memoizedState,o!==i||f!==l||An.current||lr?(typeof d=="function"&&(Wd(e,n,d,i),l=e.memoizedState),(o=lr||Dm(e,n,o,i,f,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,jx(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:oi(e.type,o),a.props=c,u=e.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Jn(l):(l=Rn(n)?Jr:fn.current,l=Qs(e,l));var h=n.getDerivedStateFromProps;(d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||f!==l)&&Lm(e,a,i,l),lr=!1,f=e.memoizedState,a.state=f,mc(e,i,a,r);var m=e.memoizedState;o!==u||f!==m||An.current||lr?(typeof h=="function"&&(Wd(e,n,h,i),m=e.memoizedState),(c=lr||Dm(e,n,c,i,f,m,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return $d(t,e,n,i,s,r)}function $d(t,e,n,i,r,s){x_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&wm(e,n,!1),Ji(t,e,s);i=e.stateNode,vM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ta(e,t.child,null,s),e.child=ta(e,null,o,s)):gn(t,e,o,s),e.memoizedState=i.state,r&&wm(e,n,!0),e.child}function __(t){var e=t.stateNode;e.pendingContext?Em(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Em(t,e.context,!1),zh(t,e.containerInfo)}function zm(t,e,n,i,r){return ea(),Ih(r),e.flags|=256,gn(t,e,n,i),e.child}var Yd={dehydrated:null,treeContext:null,retryLane:0};function qd(t){return{baseLanes:t,cachePool:null,transitions:null}}function v_(t,e,n){var i=e.pendingProps,r=Rt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),vt(Rt,r&1),t===null)return Gd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Xc(a,i,0,null),t=Yr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=qd(n),e.memoizedState=Yd,t):$h(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return SM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Mr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Mr(o,s):(s=Yr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?qd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Yd,i}return s=t.child,t=s.sibling,i=Mr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function $h(t,e){return e=Xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Zo(t,e,n,i){return i!==null&&Ih(i),ta(e,t.child,null,n),t=$h(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function SM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Tu(Error(he(422))),Zo(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Xc({mode:"visible",children:i.children},r,0,null),s=Yr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ta(e,t.child,null,a),e.child.memoizedState=qd(a),e.memoizedState=Yd,s);if(!(e.mode&1))return Zo(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(he(419)),i=Tu(s,i,void 0),Zo(t,e,a,i)}if(o=(a&t.childLanes)!==0,bn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Zi(t,r),hi(i,t,r,-1))}return ep(),i=Tu(Error(he(421))),Zo(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=LM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,On=_r(r.nextSibling),Bn=e,At=!0,ci=null,t!==null&&(Xn[Kn++]=Hi,Xn[Kn++]=Gi,Xn[Kn++]=Qr,Hi=t.id,Gi=t.overflow,Qr=e),e=$h(e,i.children),e.flags|=4096,e)}function Hm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Vd(t.return,e,n)}function Au(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function S_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=Rt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Hm(t,n,e);else if(t.tag===19)Hm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(vt(Rt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Au(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Au(e,!0,n,null,s);break;case"together":Au(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ol(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Ji(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ts|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(he(153));if(e.child!==null){for(t=e.child,n=Mr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Mr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function yM(t,e,n){switch(e.tag){case 3:__(e),ea();break;case 5:Xx(e);break;case 1:Rn(e.type)&&uc(e);break;case 4:zh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;vt(hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(vt(Rt,Rt.current&1),e.flags|=128,null):n&e.child.childLanes?v_(t,e,n):(vt(Rt,Rt.current&1),t=Ji(t,e,n),t!==null?t.sibling:null);vt(Rt,Rt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return S_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),vt(Rt,Rt.current),i)break;return null;case 22:case 23:return e.lanes=0,g_(t,e,n)}return Ji(t,e,n)}var y_,Zd,M_,E_;y_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Zd=function(){};M_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Xr(Ai.current);var s=null;switch(n){case"input":r=vd(t,r),i=vd(t,i),s=[];break;case"select":r=Nt({},r,{value:void 0}),i=Nt({},i,{value:void 0}),s=[];break;case"textarea":r=Md(t,r),i=Md(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=lc)}wd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ja.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ja.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Et("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};E_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ea(t,e){if(!At)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function MM(t,e,n){var i=e.pendingProps;switch(Lh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return Rn(e.type)&&cc(),ln(e),null;case 3:return i=e.stateNode,na(),bt(An),bt(fn),Gh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Yo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ci!==null&&(af(ci),ci=null))),Zd(t,e),ln(e),null;case 5:Hh(e);var r=Xr(uo.current);if(n=e.type,t!==null&&e.stateNode!=null)M_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(he(166));return ln(e),null}if(t=Xr(Ai.current),Yo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Mi]=e,i[lo]=s,t=(e.mode&1)!==0,n){case"dialog":Et("cancel",i),Et("close",i);break;case"iframe":case"object":case"embed":Et("load",i);break;case"video":case"audio":for(r=0;r<Ua.length;r++)Et(Ua[r],i);break;case"source":Et("error",i);break;case"img":case"image":case"link":Et("error",i),Et("load",i);break;case"details":Et("toggle",i);break;case"input":qp(i,s),Et("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Et("invalid",i);break;case"textarea":Jp(i,s),Et("invalid",i)}wd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&$o(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&$o(i.textContent,o,t),r=["children",""+o]):Ja.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Et("scroll",i)}switch(n){case"input":zo(i),Zp(i,s,!0);break;case"textarea":zo(i),Qp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=lc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Z0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Mi]=e,t[lo]=i,y_(t,e,!1,!1),e.stateNode=t;e:{switch(a=bd(n,i),n){case"dialog":Et("cancel",t),Et("close",t),r=i;break;case"iframe":case"object":case"embed":Et("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ua.length;r++)Et(Ua[r],t);r=i;break;case"source":Et("error",t),r=i;break;case"img":case"image":case"link":Et("error",t),Et("load",t),r=i;break;case"details":Et("toggle",t),r=i;break;case"input":qp(t,i),r=vd(t,i),Et("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Nt({},i,{value:void 0}),Et("invalid",t);break;case"textarea":Jp(t,i),r=Md(t,i),Et("invalid",t);break;default:r=i}wd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?ex(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&J0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Qa(t,l):typeof l=="number"&&Qa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ja.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Et("scroll",t):l!=null&&_h(t,s,l,a))}switch(n){case"input":zo(t),Zp(t,i,!1);break;case"textarea":zo(t),Qp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+wr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Gs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Gs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=lc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)E_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(he(166));if(n=Xr(uo.current),Xr(Ai.current),Yo(e)){if(i=e.stateNode,n=e.memoizedProps,i[Mi]=e,(s=i.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:$o(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$o(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Mi]=e,e.stateNode=i}return ln(e),null;case 13:if(bt(Rt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(At&&On!==null&&e.mode&1&&!(e.flags&128))Hx(),ea(),e.flags|=98560,s=!1;else if(s=Yo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(he(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(he(317));s[Mi]=e}else ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else ci!==null&&(af(ci),ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Rt.current&1?Kt===0&&(Kt=3):ep())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return na(),Zd(t,e),t===null&&ao(e.stateNode.containerInfo),ln(e),null;case 10:return kh(e.type._context),ln(e),null;case 17:return Rn(e.type)&&cc(),ln(e),null;case 19:if(bt(Rt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ea(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=gc(t),a!==null){for(e.flags|=128,Ea(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return vt(Rt,Rt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ft()>ra&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304)}else{if(!i)if(t=gc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ea(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!At)return ln(e),null}else 2*Ft()-s.renderingStartTime>ra&&n!==1073741824&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ft(),e.sibling=null,n=Rt.current,vt(Rt,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return Qh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?In&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(he(156,e.tag))}function EM(t,e){switch(Lh(e),e.tag){case 1:return Rn(e.type)&&cc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return na(),bt(An),bt(fn),Gh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Hh(e),null;case 13:if(bt(Rt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(he(340));ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return bt(Rt),null;case 4:return na(),null;case 10:return kh(e.type._context),null;case 22:case 23:return Qh(),null;case 24:return null;default:return null}}var Jo=!1,dn=!1,wM=typeof WeakSet=="function"?WeakSet:Set,Ae=null;function Os(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Lt(t,e,i)}else n.current=null}function Jd(t,e,n){try{n()}catch(i){Lt(t,e,i)}}var Gm=!1;function bM(t,e){if(Ud=sc,t=Rx(),Nh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,u=t,f=null;t:for(;;){for(var h;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(h=u.firstChild)!==null;)f=u,u=h;for(;;){if(u===t)break t;if(f===n&&++c===r&&(o=a),f===s&&++d===i&&(l=a),(h=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fd={focusedElem:t,selectionRange:n},sc=!1,Ae=e;Ae!==null;)if(e=Ae,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ae=t;else for(;Ae!==null;){e=Ae;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var _=m.memoizedProps,g=m.memoizedState,p=e.stateNode,x=p.getSnapshotBeforeUpdate(e.elementType===e.type?_:oi(e.type,_),g);p.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(he(163))}}catch(M){Lt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ae=t;break}Ae=e.return}return m=Gm,Gm=!1,m}function Xa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Jd(e,n,s)}r=r.next}while(r!==i)}}function Wc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Qd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function w_(t){var e=t.alternate;e!==null&&(t.alternate=null,w_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Mi],delete e[lo],delete e[Bd],delete e[oM],delete e[lM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function b_(t){return t.tag===5||t.tag===3||t.tag===4}function Vm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||b_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ef(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=lc));else if(i!==4&&(t=t.child,t!==null))for(ef(t,e,n),t=t.sibling;t!==null;)ef(t,e,n),t=t.sibling}function tf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(tf(t,e,n),t=t.sibling;t!==null;)tf(t,e,n),t=t.sibling}var Qt=null,li=!1;function nr(t,e,n){for(n=n.child;n!==null;)T_(t,e,n),n=n.sibling}function T_(t,e,n){if(Ti&&typeof Ti.onCommitFiberUnmount=="function")try{Ti.onCommitFiberUnmount(Fc,n)}catch{}switch(n.tag){case 5:dn||Os(n,e);case 6:var i=Qt,r=li;Qt=null,nr(t,e,n),Qt=i,li=r,Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(li?(t=Qt,n=n.stateNode,t.nodeType===8?Su(t.parentNode,n):t.nodeType===1&&Su(t,n),io(t)):Su(Qt,n.stateNode));break;case 4:i=Qt,r=li,Qt=n.stateNode.containerInfo,li=!0,nr(t,e,n),Qt=i,li=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Jd(n,e,a),r=r.next}while(r!==i)}nr(t,e,n);break;case 1:if(!dn&&(Os(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Lt(n,e,o)}nr(t,e,n);break;case 21:nr(t,e,n);break;case 22:n.mode&1?(dn=(i=dn)||n.memoizedState!==null,nr(t,e,n),dn=i):nr(t,e,n);break;default:nr(t,e,n)}}function Wm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new wM),e.forEach(function(i){var r=IM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ni(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Qt=o.stateNode,li=!1;break e;case 3:Qt=o.stateNode.containerInfo,li=!0;break e;case 4:Qt=o.stateNode.containerInfo,li=!0;break e}o=o.return}if(Qt===null)throw Error(he(160));T_(s,a,r),Qt=null,li=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Lt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)A_(e,t),e=e.sibling}function A_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ni(e,t),gi(t),i&4){try{Xa(3,t,t.return),Wc(3,t)}catch(_){Lt(t,t.return,_)}try{Xa(5,t,t.return)}catch(_){Lt(t,t.return,_)}}break;case 1:ni(e,t),gi(t),i&512&&n!==null&&Os(n,n.return);break;case 5:if(ni(e,t),gi(t),i&512&&n!==null&&Os(n,n.return),t.flags&32){var r=t.stateNode;try{Qa(r,"")}catch(_){Lt(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Y0(r,s),bd(o,a);var c=bd(o,s);for(a=0;a<l.length;a+=2){var d=l[a],u=l[a+1];d==="style"?ex(r,u):d==="dangerouslySetInnerHTML"?J0(r,u):d==="children"?Qa(r,u):_h(r,d,u,c)}switch(o){case"input":Sd(r,s);break;case"textarea":q0(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Gs(r,!!s.multiple,h,!1):f!==!!s.multiple&&(s.defaultValue!=null?Gs(r,!!s.multiple,s.defaultValue,!0):Gs(r,!!s.multiple,s.multiple?[]:"",!1))}r[lo]=s}catch(_){Lt(t,t.return,_)}}break;case 6:if(ni(e,t),gi(t),i&4){if(t.stateNode===null)throw Error(he(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){Lt(t,t.return,_)}}break;case 3:if(ni(e,t),gi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{io(e.containerInfo)}catch(_){Lt(t,t.return,_)}break;case 4:ni(e,t),gi(t);break;case 13:ni(e,t),gi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Zh=Ft())),i&4&&Wm(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(dn=(c=dn)||d,ni(e,t),dn=c):ni(e,t),gi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(Ae=t,d=t.child;d!==null;){for(u=Ae=d;Ae!==null;){switch(f=Ae,h=f.child,f.tag){case 0:case 11:case 14:case 15:Xa(4,f,f.return);break;case 1:Os(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(_){Lt(i,n,_)}}break;case 5:Os(f,f.return);break;case 22:if(f.memoizedState!==null){Xm(u);continue}}h!==null?(h.return=f,Ae=h):Xm(u)}d=d.sibling}e:for(d=null,u=t;;){if(u.tag===5){if(d===null){d=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Q0("display",a))}catch(_){Lt(t,t.return,_)}}}else if(u.tag===6){if(d===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(_){Lt(t,t.return,_)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;d===u&&(d=null),u=u.return}d===u&&(d=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ni(e,t),gi(t),i&4&&Wm(t);break;case 21:break;default:ni(e,t),gi(t)}}function gi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(b_(n)){var i=n;break e}n=n.return}throw Error(he(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Qa(r,""),i.flags&=-33);var s=Vm(t);tf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Vm(t);ef(t,o,a);break;default:throw Error(he(161))}}catch(l){Lt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function TM(t,e,n){Ae=t,R_(t)}function R_(t,e,n){for(var i=(t.mode&1)!==0;Ae!==null;){var r=Ae,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Jo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||dn;o=Jo;var c=dn;if(Jo=a,(dn=l)&&!c)for(Ae=r;Ae!==null;)a=Ae,l=a.child,a.tag===22&&a.memoizedState!==null?Km(r):l!==null?(l.return=a,Ae=l):Km(r);for(;s!==null;)Ae=s,R_(s),s=s.sibling;Ae=r,Jo=o,dn=c}jm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ae=s):jm(t)}}function jm(t){for(;Ae!==null;){var e=Ae;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||Wc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:oi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Cm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Cm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var u=d.dehydrated;u!==null&&io(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(he(163))}dn||e.flags&512&&Qd(e)}catch(f){Lt(e,e.return,f)}}if(e===t){Ae=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Xm(t){for(;Ae!==null;){var e=Ae;if(e===t){Ae=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Km(t){for(;Ae!==null;){var e=Ae;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Wc(4,e)}catch(l){Lt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Lt(e,r,l)}}var s=e.return;try{Qd(e)}catch(l){Lt(e,s,l)}break;case 5:var a=e.return;try{Qd(e)}catch(l){Lt(e,a,l)}}}catch(l){Lt(e,e.return,l)}if(e===t){Ae=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ae=o;break}Ae=e.return}}var AM=Math.ceil,vc=er.ReactCurrentDispatcher,Yh=er.ReactCurrentOwner,Zn=er.ReactCurrentBatchConfig,ot=0,Jt=null,Gt=null,nn=0,In=0,Bs=Pr(0),Kt=0,mo=null,ts=0,jc=0,qh=0,Ka=null,wn=null,Zh=0,ra=1/0,ki=null,Sc=!1,nf=null,Sr=null,Qo=!1,pr=null,yc=0,$a=0,rf=null,Bl=-1,zl=0;function xn(){return ot&6?Ft():Bl!==-1?Bl:Bl=Ft()}function yr(t){return t.mode&1?ot&2&&nn!==0?nn&-nn:uM.transition!==null?(zl===0&&(zl=fx()),zl):(t=ht,t!==0||(t=window.event,t=t===void 0?16:vx(t.type)),t):1}function hi(t,e,n,i){if(50<$a)throw $a=0,rf=null,Error(he(185));Co(t,n,i),(!(ot&2)||t!==Jt)&&(t===Jt&&(!(ot&2)&&(jc|=n),Kt===4&&ur(t,nn)),Cn(t,i),n===1&&ot===0&&!(e.mode&1)&&(ra=Ft()+500,Hc&&Nr()))}function Cn(t,e){var n=t.callbackNode;uy(t,e);var i=rc(t,t===Jt?nn:0);if(i===0)n!==null&&nm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&nm(n),e===1)t.tag===0?cM($m.bind(null,t)):Ox($m.bind(null,t)),sM(function(){!(ot&6)&&Nr()}),n=null;else{switch(hx(i)){case 1:n=Eh;break;case 4:n=ux;break;case 16:n=ic;break;case 536870912:n=dx;break;default:n=ic}n=F_(n,C_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function C_(t,e){if(Bl=-1,zl=0,ot&6)throw Error(he(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=rc(t,t===Jt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Mc(t,i);else{e=i;var r=ot;ot|=2;var s=N_();(Jt!==t||nn!==e)&&(ki=null,ra=Ft()+500,$r(t,e));do try{PM();break}catch(o){P_(t,o)}while(!0);Fh(),vc.current=s,ot=r,Gt!==null?e=0:(Jt=null,nn=0,e=Kt)}if(e!==0){if(e===2&&(r=Pd(t),r!==0&&(i=r,e=sf(t,r))),e===1)throw n=mo,$r(t,0),ur(t,i),Cn(t,Ft()),n;if(e===6)ur(t,i);else{if(r=t.current.alternate,!(i&30)&&!RM(r)&&(e=Mc(t,i),e===2&&(s=Pd(t),s!==0&&(i=s,e=sf(t,s))),e===1))throw n=mo,$r(t,0),ur(t,i),Cn(t,Ft()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(he(345));case 2:Gr(t,wn,ki);break;case 3:if(ur(t,i),(i&130023424)===i&&(e=Zh+500-Ft(),10<e)){if(rc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){xn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Od(Gr.bind(null,t,wn,ki),e);break}Gr(t,wn,ki);break;case 4:if(ur(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-fi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ft()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*AM(i/1960))-i,10<i){t.timeoutHandle=Od(Gr.bind(null,t,wn,ki),i);break}Gr(t,wn,ki);break;case 5:Gr(t,wn,ki);break;default:throw Error(he(329))}}}return Cn(t,Ft()),t.callbackNode===n?C_.bind(null,t):null}function sf(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&($r(t,e).flags|=256),t=Mc(t,e),t!==2&&(e=wn,wn=n,e!==null&&af(e)),t}function af(t){wn===null?wn=t:wn.push.apply(wn,t)}function RM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!pi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ur(t,e){for(e&=~qh,e&=~jc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-fi(e),i=1<<n;t[n]=-1,e&=~i}}function $m(t){if(ot&6)throw Error(he(327));Ks();var e=rc(t,0);if(!(e&1))return Cn(t,Ft()),null;var n=Mc(t,e);if(t.tag!==0&&n===2){var i=Pd(t);i!==0&&(e=i,n=sf(t,i))}if(n===1)throw n=mo,$r(t,0),ur(t,e),Cn(t,Ft()),n;if(n===6)throw Error(he(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Gr(t,wn,ki),Cn(t,Ft()),null}function Jh(t,e){var n=ot;ot|=1;try{return t(e)}finally{ot=n,ot===0&&(ra=Ft()+500,Hc&&Nr())}}function ns(t){pr!==null&&pr.tag===0&&!(ot&6)&&Ks();var e=ot;ot|=1;var n=Zn.transition,i=ht;try{if(Zn.transition=null,ht=1,t)return t()}finally{ht=i,Zn.transition=n,ot=e,!(ot&6)&&Nr()}}function Qh(){In=Bs.current,bt(Bs)}function $r(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,rM(n)),Gt!==null)for(n=Gt.return;n!==null;){var i=n;switch(Lh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&cc();break;case 3:na(),bt(An),bt(fn),Gh();break;case 5:Hh(i);break;case 4:na();break;case 13:bt(Rt);break;case 19:bt(Rt);break;case 10:kh(i.type._context);break;case 22:case 23:Qh()}n=n.return}if(Jt=t,Gt=t=Mr(t.current,null),nn=In=e,Kt=0,mo=null,qh=jc=ts=0,wn=Ka=null,jr!==null){for(e=0;e<jr.length;e++)if(n=jr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}jr=null}return t}function P_(t,e){do{var n=Gt;try{if(Fh(),Fl.current=_c,xc){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}xc=!1}if(es=0,Zt=Xt=Pt=null,ja=!1,fo=0,Yh.current=null,n===null||n.return===null){Kt=1,mo=e,Gt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=nn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,u=d.tag;if(!(d.mode&1)&&(u===0||u===11||u===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var h=Um(a);if(h!==null){h.flags&=-257,Fm(h,a,o,s,e),h.mode&1&&Im(s,c,e),e=h,l=c;var m=e.updateQueue;if(m===null){var _=new Set;_.add(l),e.updateQueue=_}else m.add(l);break e}else{if(!(e&1)){Im(s,c,e),ep();break e}l=Error(he(426))}}else if(At&&o.mode&1){var g=Um(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Fm(g,a,o,s,e),Ih(ia(l,o));break e}}s=l=ia(l,o),Kt!==4&&(Kt=2),Ka===null?Ka=[s]:Ka.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=h_(s,l,e);Rm(s,p);break e;case 1:o=l;var x=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Sr===null||!Sr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=p_(s,o,e);Rm(s,M);break e}}s=s.return}while(s!==null)}L_(n)}catch(b){e=b,Gt===n&&n!==null&&(Gt=n=n.return);continue}break}while(!0)}function N_(){var t=vc.current;return vc.current=_c,t===null?_c:t}function ep(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),Jt===null||!(ts&268435455)&&!(jc&268435455)||ur(Jt,nn)}function Mc(t,e){var n=ot;ot|=2;var i=N_();(Jt!==t||nn!==e)&&(ki=null,$r(t,e));do try{CM();break}catch(r){P_(t,r)}while(!0);if(Fh(),ot=n,vc.current=i,Gt!==null)throw Error(he(261));return Jt=null,nn=0,Kt}function CM(){for(;Gt!==null;)D_(Gt)}function PM(){for(;Gt!==null&&!ty();)D_(Gt)}function D_(t){var e=U_(t.alternate,t,In);t.memoizedProps=t.pendingProps,e===null?L_(t):Gt=e,Yh.current=null}function L_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=EM(n,e),n!==null){n.flags&=32767,Gt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Gt=null;return}}else if(n=MM(n,e,In),n!==null){Gt=n;return}if(e=e.sibling,e!==null){Gt=e;return}Gt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Gr(t,e,n){var i=ht,r=Zn.transition;try{Zn.transition=null,ht=1,NM(t,e,n,i)}finally{Zn.transition=r,ht=i}return null}function NM(t,e,n,i){do Ks();while(pr!==null);if(ot&6)throw Error(he(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(he(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(dy(t,s),t===Jt&&(Gt=Jt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Qo||(Qo=!0,F_(ic,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Zn.transition,Zn.transition=null;var a=ht;ht=1;var o=ot;ot|=4,Yh.current=null,bM(t,n),A_(n,t),Zy(Fd),sc=!!Ud,Fd=Ud=null,t.current=n,TM(n),ny(),ot=o,ht=a,Zn.transition=s}else t.current=n;if(Qo&&(Qo=!1,pr=t,yc=r),s=t.pendingLanes,s===0&&(Sr=null),sy(n.stateNode),Cn(t,Ft()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Sc)throw Sc=!1,t=nf,nf=null,t;return yc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===rf?$a++:($a=0,rf=t):$a=0,Nr(),null}function Ks(){if(pr!==null){var t=hx(yc),e=Zn.transition,n=ht;try{if(Zn.transition=null,ht=16>t?16:t,pr===null)var i=!1;else{if(t=pr,pr=null,yc=0,ot&6)throw Error(he(331));var r=ot;for(ot|=4,Ae=t.current;Ae!==null;){var s=Ae,a=s.child;if(Ae.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ae=c;Ae!==null;){var d=Ae;switch(d.tag){case 0:case 11:case 15:Xa(8,d,s)}var u=d.child;if(u!==null)u.return=d,Ae=u;else for(;Ae!==null;){d=Ae;var f=d.sibling,h=d.return;if(w_(d),d===c){Ae=null;break}if(f!==null){f.return=h,Ae=f;break}Ae=h}}}var m=s.alternate;if(m!==null){var _=m.child;if(_!==null){m.child=null;do{var g=_.sibling;_.sibling=null,_=g}while(_!==null)}}Ae=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ae=a;else e:for(;Ae!==null;){if(s=Ae,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Ae=p;break e}Ae=s.return}}var x=t.current;for(Ae=x;Ae!==null;){a=Ae;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Ae=S;else e:for(a=x;Ae!==null;){if(o=Ae,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Wc(9,o)}}catch(b){Lt(o,o.return,b)}if(o===a){Ae=null;break e}var M=o.sibling;if(M!==null){M.return=o.return,Ae=M;break e}Ae=o.return}}if(ot=r,Nr(),Ti&&typeof Ti.onPostCommitFiberRoot=="function")try{Ti.onPostCommitFiberRoot(Fc,t)}catch{}i=!0}return i}finally{ht=n,Zn.transition=e}}return!1}function Ym(t,e,n){e=ia(n,e),e=h_(t,e,1),t=vr(t,e,1),e=xn(),t!==null&&(Co(t,1,e),Cn(t,e))}function Lt(t,e,n){if(t.tag===3)Ym(t,t,n);else for(;e!==null;){if(e.tag===3){Ym(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Sr===null||!Sr.has(i))){t=ia(n,t),t=p_(e,t,1),e=vr(e,t,1),t=xn(),e!==null&&(Co(e,1,t),Cn(e,t));break}}e=e.return}}function DM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=xn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(nn&n)===n&&(Kt===4||Kt===3&&(nn&130023424)===nn&&500>Ft()-Zh?$r(t,0):qh|=n),Cn(t,e)}function I_(t,e){e===0&&(t.mode&1?(e=Vo,Vo<<=1,!(Vo&130023424)&&(Vo=4194304)):e=1);var n=xn();t=Zi(t,e),t!==null&&(Co(t,e,n),Cn(t,n))}function LM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),I_(t,n)}function IM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(he(314))}i!==null&&i.delete(e),I_(t,n)}var U_;U_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||An.current)bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return bn=!1,yM(t,e,n);bn=!!(t.flags&131072)}else bn=!1,At&&e.flags&1048576&&Bx(e,fc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ol(t,e),t=e.pendingProps;var r=Qs(e,fn.current);Xs(e,n),r=Wh(null,e,i,t,r,n);var s=jh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Rn(i)?(s=!0,uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Bh(e),r.updater=Vc,e.stateNode=r,r._reactInternals=e,jd(e,i,t,n),e=$d(null,e,i,!0,s,n)):(e.tag=0,At&&s&&Dh(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Ol(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=FM(i),t=oi(i,t),r){case 0:e=Kd(null,e,i,t,n);break e;case 1:e=Bm(null,e,i,t,n);break e;case 11:e=km(null,e,i,t,n);break e;case 14:e=Om(null,e,i,oi(i.type,t),n);break e}throw Error(he(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),Kd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),Bm(t,e,i,r,n);case 3:e:{if(__(e),t===null)throw Error(he(387));i=e.pendingProps,s=e.memoizedState,r=s.element,jx(t,e),mc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ia(Error(he(423)),e),e=zm(t,e,i,n,r);break e}else if(i!==r){r=ia(Error(he(424)),e),e=zm(t,e,i,n,r);break e}else for(On=_r(e.stateNode.containerInfo.firstChild),Bn=e,At=!0,ci=null,n=Vx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ea(),i===r){e=Ji(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return Xx(e),t===null&&Gd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,kd(i,r)?a=null:s!==null&&kd(i,s)&&(e.flags|=32),x_(t,e),gn(t,e,a,n),e.child;case 6:return t===null&&Gd(e),null;case 13:return v_(t,e,n);case 4:return zh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ta(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),km(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,vt(hc,i._currentValue),i._currentValue=a,s!==null)if(pi(s.value,a)){if(s.children===r.children&&!An.current){e=Ji(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ji(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Vd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(he(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Vd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Xs(e,n),r=Jn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=oi(i,e.pendingProps),r=oi(i.type,r),Om(t,e,i,r,n);case 15:return m_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:oi(i,r),Ol(t,e),e.tag=1,Rn(i)?(t=!0,uc(e)):t=!1,Xs(e,n),f_(e,i,r),jd(e,i,r,n),$d(null,e,i,!0,t,n);case 19:return S_(t,e,n);case 22:return g_(t,e,n)}throw Error(he(156,e.tag))};function F_(t,e){return cx(t,e)}function UM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,i){return new UM(t,e,n,i)}function tp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function FM(t){if(typeof t=="function")return tp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sh)return 11;if(t===yh)return 14}return 2}function Mr(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Hl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")tp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Cs:return Yr(n.children,r,s,e);case vh:a=8,r|=8;break;case md:return t=qn(12,n,e,r|2),t.elementType=md,t.lanes=s,t;case gd:return t=qn(13,n,e,r),t.elementType=gd,t.lanes=s,t;case xd:return t=qn(19,n,e,r),t.elementType=xd,t.lanes=s,t;case X0:return Xc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case W0:a=10;break e;case j0:a=9;break e;case Sh:a=11;break e;case yh:a=14;break e;case or:a=16,i=null;break e}throw Error(he(130,t==null?t:typeof t,""))}return e=qn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Yr(t,e,n,i){return t=qn(7,t,i,e),t.lanes=n,t}function Xc(t,e,n,i){return t=qn(22,t,i,e),t.elementType=X0,t.lanes=n,t.stateNode={isHidden:!1},t}function Ru(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function Cu(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function kM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=cu(0),this.expirationTimes=cu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function np(t,e,n,i,r,s,a,o,l){return t=new kM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=qn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Bh(s),t}function OM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function k_(t){if(!t)return br;t=t._reactInternals;e:{if(cs(t)!==t||t.tag!==1)throw Error(he(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Rn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(he(171))}if(t.tag===1){var n=t.type;if(Rn(n))return kx(t,n,e)}return e}function O_(t,e,n,i,r,s,a,o,l){return t=np(n,i,!0,t,r,s,a,o,l),t.context=k_(null),n=t.current,i=xn(),r=yr(n),s=ji(i,r),s.callback=e??null,vr(n,s,r),t.current.lanes=r,Co(t,r,i),Cn(t,i),t}function Kc(t,e,n,i){var r=e.current,s=xn(),a=yr(r);return n=k_(n),e.context===null?e.context=n:e.pendingContext=n,e=ji(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=vr(r,e,a),t!==null&&(hi(t,r,a,s),Ul(t,r,a)),a}function Ec(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function ip(t,e){qm(t,e),(t=t.alternate)&&qm(t,e)}function BM(){return null}var B_=typeof reportError=="function"?reportError:function(t){console.error(t)};function rp(t){this._internalRoot=t}$c.prototype.render=rp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(he(409));Kc(t,e,null,null)};$c.prototype.unmount=rp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ns(function(){Kc(null,t,null,null)}),e[qi]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var e=gx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<cr.length&&e!==0&&e<cr[n].priority;n++);cr.splice(n,0,t),n===0&&_x(t)}};function sp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Yc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Zm(){}function zM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ec(a);s.call(c)}}var a=O_(e,i,t,0,null,!1,!1,"",Zm);return t._reactRootContainer=a,t[qi]=a.current,ao(t.nodeType===8?t.parentNode:t),ns(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Ec(l);o.call(c)}}var l=np(t,0,!1,null,null,!1,!1,"",Zm);return t._reactRootContainer=l,t[qi]=l.current,ao(t.nodeType===8?t.parentNode:t),ns(function(){Kc(e,l,n,i)}),l}function qc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ec(a);o.call(l)}}Kc(e,a,t,r)}else a=zM(n,e,t,r,i);return Ec(a)}px=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ia(e.pendingLanes);n!==0&&(wh(e,n|1),Cn(e,Ft()),!(ot&6)&&(ra=Ft()+500,Nr()))}break;case 13:ns(function(){var i=Zi(t,1);if(i!==null){var r=xn();hi(i,t,1,r)}}),ip(t,1)}};bh=function(t){if(t.tag===13){var e=Zi(t,134217728);if(e!==null){var n=xn();hi(e,t,134217728,n)}ip(t,134217728)}};mx=function(t){if(t.tag===13){var e=yr(t),n=Zi(t,e);if(n!==null){var i=xn();hi(n,t,e,i)}ip(t,e)}};gx=function(){return ht};xx=function(t,e){var n=ht;try{return ht=t,e()}finally{ht=n}};Ad=function(t,e,n){switch(e){case"input":if(Sd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=zc(i);if(!r)throw Error(he(90));$0(i),Sd(i,r)}}}break;case"textarea":q0(t,n);break;case"select":e=n.value,e!=null&&Gs(t,!!n.multiple,e,!1)}};ix=Jh;rx=ns;var HM={usingClientEntryPoint:!1,Events:[No,Ls,zc,tx,nx,Jh]},wa={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},GM={bundleType:wa.bundleType,version:wa.version,rendererPackageName:wa.rendererPackageName,rendererConfig:wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:er.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ox(t),t===null?null:t.stateNode},findFiberByHostInstance:wa.findFiberByHostInstance||BM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Fc=el.inject(GM),Ti=el}catch{}}Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=HM;Vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sp(e))throw Error(he(200));return OM(t,e,null,n)};Vn.createRoot=function(t,e){if(!sp(t))throw Error(he(299));var n=!1,i="",r=B_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=np(t,1,!1,null,null,n,!1,i,r),t[qi]=e.current,ao(t.nodeType===8?t.parentNode:t),new rp(e)};Vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(he(188)):(t=Object.keys(t).join(","),Error(he(268,t)));return t=ox(e),t=t===null?null:t.stateNode,t};Vn.flushSync=function(t){return ns(t)};Vn.hydrate=function(t,e,n){if(!Yc(e))throw Error(he(200));return qc(null,t,e,!0,n)};Vn.hydrateRoot=function(t,e,n){if(!sp(t))throw Error(he(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=B_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=O_(e,null,t,1,n??null,r,!1,s,a),t[qi]=e.current,ao(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new $c(e)};Vn.render=function(t,e,n){if(!Yc(e))throw Error(he(200));return qc(null,t,e,!1,n)};Vn.unmountComponentAtNode=function(t){if(!Yc(t))throw Error(he(40));return t._reactRootContainer?(ns(function(){qc(null,null,t,!1,function(){t._reactRootContainer=null,t[qi]=null})}),!0):!1};Vn.unstable_batchedUpdates=Jh;Vn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Yc(n))throw Error(he(200));if(t==null||t._reactInternals===void 0)throw Error(he(38));return qc(t,e,n,!1,i)};Vn.version="18.3.1-next-f1338f8080-20240426";function z_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(z_)}catch(t){console.error(t)}}z_(),z0.exports=Vn;var VM=z0.exports,H_,Jm=VM;H_=Jm.createRoot,Jm.hydrateRoot;const WM={start:{name:"Startstück",size:"2×2",blk:[0,0,2,2],exit:[2,0,0],drop:0,len:0,path:[{line:[[1,1],[2,.5]]}]},end:{name:"Zielstück",size:"2×2",blk:[0,0,2,2],exit:null,drop:0,len:1,path:[{line:[[0,.5],[1,1]]}]},s2:{name:"Kurze Bahn",size:"2×2",inv:"s2",w:1.2,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,path:[{line:[[0,.5],[2,.5]]}]},s4:{name:"Mittlere Bahn",size:"4×2",inv:"s4",w:1.5,blk:[0,0,4,2],exit:[4,0,0],drop:0,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},s8:{name:"Lange Bahn",size:"8×2",inv:"s8",w:1.3,blk:[0,0,8,2],exit:[8,0,0],drop:0,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},c2r:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,0,2,2],exit:[1,2,1],drop:0,len:2.2,path:[{arc:{c:[0,1],r:.5,a0:270,a1:360}},{line:[[.5,1],[.5,2]]}]},c2l:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,-1,2,2],exit:[1,-1,3],drop:0,len:2.2,path:[{line:[[0,.5],[1,.5]]},{arc:{c:[1,0],r:.5,a0:90,a1:0}},{line:[[1.5,0],[1.5,-1]]}]},c4r:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,0,4,4],exit:[3,4,1],drop:0,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},c4l:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,-3,4,4],exit:[3,-3,3],drop:0,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},w6:{name:"Kehre",size:"6×6",inv:"w6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:0,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]},x2:{name:"Kreuzung",size:"2×2",inv:"x2",w:1.6,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,cross:1,path:[{line:[[0,.5],[2,.5]]}]},r2:{name:"Kurze Rutsche",size:"2×2",inv:"r2",w:1.8,blk:[0,0,2,2],exit:[2,0,0],drop:1,len:2,path:[{line:[[0,.5],[2,.5]]}]},r4:{name:"Mittlere Rutsche",size:"4×2",inv:"r4",w:2.4,blk:[0,0,4,2],exit:[4,0,0],drop:1,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},r8:{name:"Lange Rutsche",size:"8×2",inv:"r8",w:2.2,blk:[0,0,8,2],exit:[8,0,0],drop:1,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},cr4r:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,0,4,4],exit:[3,4,1],drop:1,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},cr4l:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,-3,4,4],exit:[3,-3,3],drop:1,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},wr6:{name:"Wenderutsche",size:"6×6",inv:"wr6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:1,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]}},jM={s2:"#F5C400",s4:"#F5C400",s8:"#F5C400",c2r:"#E30613",c2l:"#E30613",c4r:"#E30613",c4l:"#E30613",w6:"#0061A8",x2:"#F5C400",r2:"#008D36",r4:"#008D36",r8:"#008D36",cr4r:"#0061A8",cr4l:"#0061A8",wr6:"#008D36",start:"#90A4AE",end:"#90A4AE"},XM={klein:{label:"Klein",emoji:"🐭",level:3,target:16,grid:14},mittel:{label:"Mittel",emoji:"🦊",level:5,target:30,grid:22},gross:{label:"Groß",emoji:"🐲",level:7,target:48,grid:30}},KM={gemischt:"Gemischt",kurvenreich:"Kurvenreich",rasant:"Rasant"},$M={mini45:{short:"Mini",parts:45,plates:1,label:"Baukasten mini (45 Teile)",desc:"45 Teile: 21 Bahnelemente, 21 Bausteine, 1 Grundplatte, 2 Kugeln",inv:{s2:2,s4:2,s8:0,c2:6,c4:2,w6:0,x2:0,r2:3,r4:2,r8:0,cr4:0,wr6:0,tunnel:2,terminal:2,bricks:21,kugeln:2}},basis123:{short:"Basis",parts:123,plates:2,label:"Baukasten basis (123 Teile)",desc:"123 Teile: 50 Bahnelemente, 67 Bausteine, 2 Grundplatten, 4 Kugeln",inv:{s2:8,s4:2,s8:3,c2:6,c4:7,w6:5,x2:1,r2:3,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:67,kugeln:4}},maxi213:{brickStock:{1:20,2:44,3:16,4:20,6:8,8:8,tiles:2},short:"Maxi",parts:213,plates:1,label:"Baukasten maxi (213 Teile)",desc:"213 Teile: 90 Bahnelemente, 118 Bausteine, 1 Grundplatte, 4 Kugeln",inv:{s2:12,s4:8,s8:4,c2:12,c4:8,w6:5,x2:1,r2:4,r4:8,r8:0,cr4:8,wr6:8,tunnel:8,terminal:4,bricks:118,kugeln:4}},mega585:{brickStock:{1:84,2:146,3:52,4:43,6:23,8:25,tiles:4},short:"Mega",parts:585,plates:2,label:"Baukasten mega (585 Teile)",desc:"585 Teile: 162 Bahnelemente, 377 Bausteine, 18 Sonderbauteile, 2 Grundplatten, 26 Kugeln",inv:{s2:19,s4:14,s8:12,c2:26,c4:13,w6:6,x2:1,r2:17,r4:14,r8:0,cr4:18,wr6:2,tunnel:16,terminal:4,bricks:377,kugeln:26}},bahnelemente55:{short:"Bahnelemente 55",parts:55,plates:0,label:"55-teiliges Bahnelemente Set",desc:"55 Teile: 51 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:8,s4:2,s8:4,c2:6,c4:8,w6:5,x2:1,r2:2,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:0,kugeln:4}},bahnelemente128:{short:"Bahnelemente 128",parts:128,plates:0,label:"128-teiliges Bahnelemente Set",desc:"128 Teile: 124 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:12,s4:8,s8:8,c2:16,c4:12,w6:8,x2:2,r2:10,r4:12,r8:0,cr4:16,wr6:8,tunnel:8,terminal:4,bricks:0,kugeln:4}},"xxl-sammlung":{short:"Sammlung XXL",parts:0,plates:0,label:"Sammlung XXL (4× mega + 2× Bahnelemente 128)",desc:"Empfehlung für die Riesigen Bahnen: 4× Baukasten mega und 2× Bahnelemente-Set 128 = 792 Bahnelemente, rund 3200 Bausteine für die hohen Stütztürme, 24 Start-/Zielstücke, 80 Tunneldächer, 112 Kugeln. Kein offizielles Set, sondern die Sammlung, für die die Riesigen Bahnen gerechnet sind. Für die Grundfläche (bis 56 x 6 Noppen) braucht ihr mehrere große Grundplatten (24 x 24 Noppen) nebeneinander – Grundplatten sind in keinem Set enthalten.",official:!1,inv:{s2:100,s4:72,s8:64,c2:136,c4:76,w6:40,x2:8,r2:88,r4:80,r8:0,cr4:104,wr6:24,tunnel:80,terminal:24,bricks:3200,kugeln:112}}},YM=[{inv:"s2",name:"Kurze Bahn",size:"2×2",color:"#F5C400"},{inv:"s4",name:"Mittlere Bahn",size:"4×2",color:"#F5C400"},{inv:"s8",name:"Lange Bahn",size:"8×2",color:"#F5C400"},{inv:"c2",name:"Kurve",size:"2×2",color:"#E30613"},{inv:"c4",name:"Große Kurve",size:"4×4",color:"#E30613"},{inv:"w6",name:"Kehre (180°)",size:"6×6",color:"#0061A8"},{inv:"x2",name:"Kreuzung",size:"2×2",color:"#F5C400"},{inv:"r2",name:"Kurze Rutsche",size:"2×2",color:"#008D36"},{inv:"r4",name:"Mittlere Rutsche",size:"4×2",color:"#008D36"},{inv:"r8",name:"Lange Rutsche",size:"8×2",color:"#008D36"},{inv:"cr4",name:"Kurvenrutsche",size:"4×4",color:"#0061A8"},{inv:"wr6",name:"Wenderutsche (180°)",size:"6×6",color:"#008D36"},{inv:"tunnel",name:"Tunneldach",size:"3×2",color:"#607D8B"},{inv:"terminal",name:"Start-/Zielstück",size:"2×2",color:"#90A4AE"},{inv:"bricks",name:"Bausteine (für Stütztürme)",size:"-",color:"#F4F4F0"},{inv:"kugeln",name:"Kugeln",size:"-",color:"#CFD8DC"}],vn={pieces:WM,colors:jM,sizes:XM,styles:KM,presets:$M,partRows:YM},Zc=[1,2,3,4,6,8];function G_(t){const e={1:0,2:0,3:0,4:0,6:0,8:0,tiles:0};for(const[n,i]of Object.entries(t||{})){const r=vn.presets[n];if(!(!i||!(r!=null&&r.inv.bricks))){if(!r.brickStock)return null;for(const s of Object.keys(e))e[s]+=r.brickStock[s]*i}}return Zc.some(n=>e[n])?e:null}function qM(t){const e=new Map;for(const r of t.pieces)if(r.def.shape!=="network")for(let s=r.bx;s<r.bx+r.bw;s++)for(let a=r.by;a<r.by+r.bh;a++){const o=s+","+a;e.set(o,Math.min(e.get(o)??1/0,r.level-r.drop))}if(!t.network){const r=[];for(const s of t.pieces){const a=s.level-s.drop;if(!a)continue;const o=[];for(let u=s.bx;u<=s.bx+s.bw-2;u++)for(let f=s.by;f<=s.by+s.bh-2;f++)[[u,f],[u+1,f],[u,f+1],[u+1,f+1]].every(h=>e.get(h.join())===a)&&o.push([u,f]);if(!o.length)return null;const l=([u,f],[h,m])=>(u+1-h)**2+(f+1-m)**2,c=u=>o.sort((f,h)=>l(f,u)-l(h,u))[0],d=c(s.entry);if(r.push({cell:d,h:a,width:2}),s.exitPt&&s.len>=4){const u=c(s.exitPt);(Math.abs(u[0]-d[0])>=2||Math.abs(u[1]-d[1])>=2)&&r.push({cell:u,h:a,width:2})}}return r}const n=new Set,i=[];for(const r of t.towers){const[s,a]=r.cell;let o=r.h;for(let l=s;l<s+2;l++)for(let c=a;c<a+2;c++){const d=l+","+c;if(n.has(d)||l<0||c<0||l>=t.bbox[2]||c>=t.bbox[3])return null;n.add(d),o=Math.min(o,e.get(d)??o)}o>0&&i.push({...r,h:o})}return i}function ZM(t,e,n=0,i=1/0){const r=[];for(const{cell:[d,u],h:f}of t)for(let h=0;h<f;h++)r.push({x:d,y:u,z:h});const s=(d,u,f)=>d+","+u+","+f,a=r.map(d=>s(d.x,d.y,d.z)),o=new Map(a.map((d,u)=>[d,u]));if(o.size!==r.length)return null;const l=[];for(const[d,u]of r.entries())for(const f of[!1,!0]){const h=[d];for(let m=1;m<=3;m++){const _=o.get(s(u.x+(f?0:2*m),u.y+(f?2*m:0),u.z));if(_===void 0)break;h.push(_),l.push({...u,vertical:f,ids:[...h],n:h.length*2})}}let c;for(let d=0;d<6;d++){let m=function({x:_,y:g,z:p},x,S,M=0){u[x]--,f.push({x:_+(S?0:M),y:g+(S?M:0),z:p,w:S?2:x,h:S?x:2,n:x})};const u={...e},f=[],h=new Set;for(const _ of l){const g=!_.vertical&&Math.floor(_.x/20)!==Math.floor((_.x+_.n-1)/20);_.score=_.n*4+(g?3:0)+((_.z+d)%2===Number(_.vertical)?2:0)+(_.z+Math.floor((_.vertical?_.y:_.x)/2)+d)%2+(d%3===0?-_.z:d%3===1?_.z:0)*.05}l.sort((_,g)=>g.score-_.score);for(const _ of l)if(!_.ids.some(g=>h.has(g))){if(u[_.n]&&f.length+r.length-h.size-_.ids.length+1>=n)m(_,_.n,_.vertical);else if(_.n===6&&u[3]>=2&&f.length+r.length-h.size-1>=n)m(_,3,_.vertical),m(_,3,_.vertical,3);else if(_.n===4&&u[3]&&u[1]&&(d<2||!u[4])){const g=_.z%2?1:3;m(_,g,_.vertical),m(_,4-g,_.vertical,g)}else continue;for(const g of _.ids)h.add(g)}for(const[_,g]of r.entries())if(!h.has(_)){if(u[2])m(g,2,!1);else if(u[1]>=2)m(g,1,!!(g.z%2)),m(g,1,!!(g.z%2),1);else break;h.add(_)}h.size!==r.length||f.length<n||f.length>i||(!c||f.length<c.length)&&(c=f)}return(c==null?void 0:c.sort((d,u)=>d.z-u.z||d.y-u.y||d.x-u.x))??null}function ap(t,e,n,i){const r=qM(t);if(!r)return!1;const s=ZM(r,e,n,i);if(!(s!=null&&s.length))return!1;const a=Object.fromEntries(Zc.map(o=>[o,0]));for(const o of s)a[o.n]++;return t.supports={stock:e,used:a,blocks:s},t.towers=r,t.bricks=s.length,!0}const of={1:"#a34415",2:"#2259aa",3:"#007269",4:"#7341b3",6:"#a52561",8:"#334155"},Gl=t=>t===1?"1×2":"2×"+t,wc=t=>t<26?String.fromCharCode(65+t):wc(Math.floor(t/26)-1)+wc(t%26),Qm=t=>wc(t.x)+(t.y+1),eg=t=>t.w===t.h?"–":t.w>t.h?"waagerecht":"senkrecht";function JM({supports:{stock:t,used:e}}){return y.jsxs("div",{className:"mt-4",children:[y.jsx("h3",{className:"font-bold",children:"Steinformate der Unterkonstruktion"}),y.jsxs("table",{className:"w-full text-center text-sm mt-2",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{className:"text-left",children:"Format"}),y.jsx("th",{children:"Benötigt"}),y.jsx("th",{children:"Aus Sets"}),y.jsx("th",{children:"Übrig"})]})}),y.jsx("tbody",{children:Zc.map(n=>y.jsxs("tr",{className:"border-t",children:[y.jsx("th",{className:"py-1 text-left",style:{color:of[n]},children:Gl(n)}),y.jsx("td",{children:e[n]}),y.jsx("td",{children:t[n]}),y.jsx("td",{children:t[n]-e[n]})]},n))})]}),y.jsxs("p",{className:"text-xs mt-2 text-slate-600",children:[t.tiles," glatte Decksteine bleiben unverbaut. Die Formate stammen aus den Setlisten. Manuelle Änderungen der Gesamtzahl begrenzen die Menge, ergänzen aber keine Formate."]})]})}function QM({plan:t}){var u;const[e,n]=me.useState(0),{blocks:i}=t.supports,r=i.at(-1).z+1,s=Math.min(e,r-1),a=i.filter(f=>f.z===s),[o,l,c,d]=t.bbox;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5 space-y-3",children:[y.jsxs("h3",{className:"font-bold",children:["Unterkonstruktion · ",i.length," Steine"]}),y.jsx("p",{className:"text-sm",children:"Beginne auf der Grundplatte mit Lage 1. Die Zahlen im Raster sind die Steinnummern dieser Lage. Die Position bezeichnet die linke obere Noppe."}),y.jsx("div",{className:"flex flex-wrap gap-2",children:Array.from({length:r},(f,h)=>y.jsxs("button",{"aria-pressed":h===s,onClick:()=>n(h),className:"rounded-full text-sm font-bold px-3 py-2 "+(h===s?"bg-slate-800 text-white":"bg-slate-100"),children:["Lage ",h+1]},h))}),y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm font-bold",children:[y.jsxs("span",{children:[a.length," Steine"]}),Zc.map(f=>{const h=a.filter(m=>m.n===f).length;return h?y.jsxs("span",{style:{color:of[f]},children:[h," × ",Gl(f)]},f):null})]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("svg",{className:"w-full",style:{minWidth:c*17},viewBox:[-2,-1.7,c+2.2,d+2].join(" "),role:"img","aria-label":"Stützen in Lage "+(s+1),children:[y.jsx("defs",{children:y.jsx("pattern",{id:"studGrid",width:"1",height:"1",patternUnits:"userSpaceOnUse",children:y.jsx("rect",{width:"1",height:"1",fill:"#f1f5f9",stroke:"#cbd5e1",strokeWidth:".04"})})}),y.jsx("rect",{width:c,height:d,fill:"url(#studGrid)"}),y.jsxs("g",{fontSize:".6",textAnchor:"middle",fill:"#334155",children:[Array.from({length:c},(f,h)=>y.jsx("text",{x:h+.5,y:-.4,children:wc(h+o)},h)),Array.from({length:d},(f,h)=>y.jsx("text",{x:-1,y:h+.72,children:h+l+1},h))]}),Array.from({length:(((u=t.network)==null?void 0:u.plates)||1)-1},(f,h)=>y.jsx("rect",{x:20*(h+1)-.06,width:".12",height:d,fill:"#64748b"},h)),y.jsx("g",{transform:"translate("+-o+" "+-l+")",children:a.map((f,h)=>y.jsxs("g",{children:[y.jsxs("title",{children:[Qm(f)," · ",Gl(f.n)," · ",eg(f)]}),y.jsx("rect",{x:f.x+.04,y:f.y+.04,width:f.w-.08,height:f.h-.08,rx:".16",fill:of[f.n]}),y.jsx("text",{x:f.x+f.w/2,y:f.y+f.h/2,fill:"white",textAnchor:"middle",dominantBaseline:"central",fontWeight:"bold",fontSize:f.w===1?".58":".75",children:h+1})]},h))})]})}),y.jsxs("details",{children:[y.jsxs("summary",{className:"text-sm font-bold cursor-pointer",children:["Positionen für Lage ",s+1]}),y.jsx("div",{className:"grid gap-1 md:grid-cols-3 text-xs mt-3",children:a.map((f,h)=>y.jsxs("div",{className:"rounded bg-slate-50 p-2",children:[y.jsxs("b",{children:[h+1,". ",Qm(f)]})," · ",Gl(f.n)," ",eg(f)]},h))})]})]})}const op=vn.presets,bc=Object.keys(op),V_=[...new Set(Object.values(op).flatMap(t=>Object.keys(t.inv)))];function lf(t,e={}){const n={...e};for(const i of V_){const r=bc.reduce((s,a)=>s+(t[a]||0)*(op[a].inv[i]||0),0);n[i]=Math.max(0,r+(e[i]||0))}return n}function W_(t,e,n={}){const i=lf(t),r=lf(t,n),s={...n};for(const[a,o]of Object.entries(e)){if(r[a]===o)continue;const l=o-(i[a]||0);l===0?delete s[a]:s[a]=l}return s}function tg(t){const e=(t==null?void 0:t.presetId)??(t!=null&&t.inv?"custom":"maxi213"),n=(t==null?void 0:t.counts)??(bc.includes(e)?{[e]:1}:{});return{counts:n,extras:(t==null?void 0:t.extras)??W_(n,(t==null?void 0:t.inv)||{})}}const ng=V_,ig=[[1,0],[0,1],[-1,0],[0,-1]],Un=([t,e],n,i)=>[t+ig[n][0]*i,e+ig[n][1]*i],sa=t=>(t+2)%4;function cf(t,e,n,i,r,s){var N;const a=e.blk[2],o=((N=e.exit)==null?void 0:N[2])||0,l=(i+o)%4,c=o?Un(Un(n,i,a-1),l,a-1):Un(n,i,a),d=o?Un(Un(n,i,a/2),l,a/2-1):Un(n,i,a/2),u=o||i%2===0?a:2,f=o||i%2?a:2,{inlet:h,outlet:m}=s,_=h?c:n,g=h?n:c,p=h?sa(l):i,x=h?sa(i):l,S=x===(p+1)%4,M=p*90+(S?-90:90),b=o?[{arc:{c:Un(_,x,a-1),r:a-1,a0:M,a1:p*90}}]:[{line:[_,g]}],[w,v]=Un(_,(p+3)%4,1);return{k:h&&o?t.slice(0,-1)+(S?"r":"l"):t,dir:p,next:x,entry:_,exitPt:g,path:b,ox:w,oy:v,bx:d[0]-u/2,by:d[1]-f/2,bw:u,bh:f,level:r+(h?e.drop:0),drop:e.drop,len:e.len,inlet:h,outlet:m,label:h?"Einlauf "+h:"Auslauf "+m}}function eE({formats:t,part:e,inputs:n,outputs:i,edges:r,hub:s,cap:a,need:o,limits:l,defs:c,rng:d,style:u,grid:f,plates:h}){const m=B=>({error:B}),_=t?Object.values(t).reduce((B,k)=>B+k,0):a("bricks"),g=n.length+i.length;if(a("terminal")<g)return m("Mehrstöckig braucht "+g+" Start- und Zielstücke. Bitte Bestand und Höchstmenge prüfen.");if(!h)return m("Mehrstöckig braucht mindestens eine große Grundplatte (20 × 28 Noppen).");const p=Math.min(h,f<20?1:f<30?2:3),x=p*20,S=28;if(s.bw+8>x||s.bh+8>S)return m("Für das Druckteil fehlen freie Ränder. Bitte eine größere Bahn wählen.");const M=p===3?2:1,b=x/2-Math.floor(s.bw/2),w=S/2-Math.floor(s.bh/2);Object.assign(s,{ox:b,oy:w,bx:b,by:w,base:M,level:s.level+M});const v=nE(s);if(v.length<1)return m("Keine tragende 2×2-Fläche an der Unterseite erkannt. Bitte den einfachen Aufbau verwenden.");const E=[...i.map((B,k)=>({p:B,outlet:k+1})),...n.map((B,k)=>({p:B,inlet:k+1}))],N=u==="rasant",C=u==="kurvenreich",P=["s2","s4","s8","c2l","c2r","c4l","c4r","x2"],R=["r2","r4","r8","cr4l","cr4r"];let I,G=-1;for(let B=0;B<48||!I&&B<110;B++){let ee=function(ce,Le){Le>0&&(F.push({cell:ce,h:Le,width:2}),H+=Le)},re=function(ce,Le){const{bx:tt,by:Qe,bw:Ot,bh:lt,level:St,drop:yt,entry:Ut,exitPt:Tt,dir:Ge,next:D}=ce,je=ce.def=c[ce.k],We=je.inv||"terminal";if(tt<0||Qe<0||tt+Ot>x||Qe+lt>S||St<yt||(k[We]||0)>=a(We))return;const nt=[],xe=new Set;for(let L=tt;L<tt+Ot;L++)for(let T=Qe;T<Qe+lt;T++){if(!Le&&L>=b&&L<b+s.bw&&T>=w&&T<w+s.bh)return;const K=T*x+L,se=z[K];if(se){const U=Ge%2?T-Qe:L-tt;if(ce.k!=="s8"||U<2||U>=6||St-se.level<3||se.crossing||se.dir%2===Ge%2||se.next!==se.dir||se.k==="end"||se.k==="start")return;xe.add(se)}nt.push([K,se])}const pt=F.length,Ie=H,Fe=(L,T)=>ee(L.map(K=>K-1),T);if(Fe(Un(Ut,Ge,1),St),(je.blk[2]>=8||Ge!==D&&je.blk[2]>=4)&&Fe(Un(Tt,sa(D),1),St-yt),H>_){H=Ie,F.length=pt;return}ce.crossing=xe.size;for(const[L]of nt)z[L]=ce;return k[We]=(k[We]||0)+1,()=>{for(const[L,T]of nt)z[L]=T;--k[We]===0&&delete k[We],F.length=pt,H=Ie}};const k={[e.id]:1},z=new Array(x*S),F=[];let H=0,W=!0;for(const ce of v)ee(ce,M);const ne=E.map(ce=>({...ce,path:[],pos:[b+ce.p.xy[0],w+ce.p.xy[1]],dir:ce.p.dir,z:ce.p.level+M}));for(const ce of ne){for(const Le of d()<.5?["s4","s2"]:["s2","s4"]){const tt=cf(Le,c[Le],ce.pos,ce.dir,ce.z,ce);if(re(tt,!0)){ce.path.push(tt),ce.pos=ce.inlet?tt.entry:tt.exitPt;break}}if(!ce.path.length){W=!1;break}}if(!W)continue;const X=Math.max(4,p*5-Math.floor(B/10));for(const ce of ne){let lt=function(St,yt,Ut,Tt){if(--Ot<0)return!1;const Ge=Tt===Le?[ce.inlet?"start":"end"]:Qe.has(Tt)?R:P,D=[];for(const je of Ge){const We=c[je],nt=We.inv||"terminal";if((k[nt]||0)>=a(nt))continue;const xe=cf(je,We,St,yt,Ut,ce),pt=je.startsWith("c"),Ie=(pt?C?.21:N?-.12:.12:0)+(je==="s8"&&ce.inlet?.24:0)+(je==="x2"?.06:0)+(We.blk[2]===4&&pt?-.17:0);D.push({q:xe,s:d()+Ie+((k[nt]||0)<o(nt)?3:0)})}D.sort((je,We)=>We.s-je.s);for(const{q:je}of D){const We=re(je,!1);if(We){if(ce.path.push(je),Tt===Le||lt(ce.inlet?je.entry:je.exitPt,ce.inlet?sa(je.dir):je.next,Ut+(ce.inlet?je.drop:-je.drop),Tt+1))return!0;if(ce.path.pop(),We(),Ot<0)break}}return!1};const Le=Math.max(4,X-(ce.inlet?3:0)),tt=ce.inlet?Math.min(Le-2,p+(N?2:0)):ce.z;if(tt>Le-1){W=!1;break}const Qe=new Set;for(let St=0;St<tt;St++)Qe.add(ce.inlet?Le-1-Math.round(St*(Le-2)/(tt-.7)):1+Math.floor((St+.4)*(Le-1)/tt));let Ot=180;if(!lt(ce.pos,ce.dir,ce.z,1)){W=!1;break}}if(!W)continue;const oe=[...ne.filter(ce=>ce.outlet).flatMap(ce=>ce.path),s,...ne.filter(ce=>ce.inlet).flatMap(ce=>ce.path.reverse())],ie=oe.reduce((ce,Le)=>ce+(Le.crossing||0),0),le=(k.c2||0)+(k.c4||0)+(k.cr4||0),fe=oe.filter(ce=>ce.def.tun),Re=Math.min(a("tunnel"),fe.length,Math.max(o("tunnel"),Math.floor(oe.length/6))),rt={...k,bricks:H,tunnel:Re,kugeln:1};if(Object.keys(l).filter(ce=>!t||ce!=="bricks").some(ce=>(rt[ce]||0)<o(ce)||(rt[ce]||0)>a(ce)))continue;const be=oe.length+Math.min(ie,6)*3+le*(C?.3:.06)+H/200;if(be<=G)continue;for(let ce=0;ce<Re;ce++)fe[Math.floor(ce*fe.length/Re)].tunnel=!0;const He={ok:!0,network:{feet:v.length,inputs:n.length,outputs:i.length,edges:r,plates:p},pieces:oe,used:k,towers:F,bricks:H,startLevel:Math.max(...oe.map(ce=>ce.level)),bbox:[0,0,x,S],name:e.name+" · Mehrstöckig",tun:Re,stats:{turns:le,slides:oe.filter(ce=>ce!==s&&ce.drop).length,crossings:ie,trackUsed:oe.length-g}};o("bricks")||tE(He),!(t&&!ap(He,t,o("bricks"),a("bricks")))&&(G=be,I=He)}return I||m("Kein mehrstöckiger Plan passt. Prüfe Stützen, Pflichtmengen und Grundplatten oder wähle eine andere Größe.")}function tE(t){var n;const e=t.pieces;for(let i=0;i<e.length;i++){const r=e[i];if(!r.outlet||r.k!=="s8"||r.level===0)continue;let s=i+1;for(;["s2","s4","s8"].includes((n=e[s])==null?void 0:n.k);)s++;const a=e[s];if((a==null?void 0:a.k)!=="r4"||s-i<3)continue;const o=e.slice(i,s+1),l=h=>Un(h.entry,h.dir,1).map(m=>m-1),c=o.flatMap(h=>h.k==="s8"?[l(h),Un(h.exitPt,sa(h.dir),1).map(m=>m-1)]:[l(h)]);t.towers=t.towers.filter(h=>!c.some(([m,_])=>h.cell[0]===m&&h.cell[1]===_));let d=r.entry,u=r.level;const f=[a,...o.slice(1,-1),r];for(const[h,m]of f.entries()){const _=cf(m.k,m.def,d,r.dir,u,r);_.def=m.def,_.tunnel=m.tunnel,u&&(t.towers.push({cell:l(_),h:u,width:2}),_.k==="s8"&&t.towers.push({cell:Un(_.exitPt,sa(_.dir),1).map(g=>g-1),h:u,width:2})),e[i+h]=_,d=_.exitPt,u-=_.drop}i=s}t.bricks=t.towers.reduce((i,r)=>i+r.h,0)}function nE(t){const{mesh:e,offset:n}=t.def,{bw:i,bh:r}=t,s=new Set;for(let l=0;l<e.length;l+=3){if(e[l+2]>1)continue;const c=Math.floor(e[l]/16+n[0]),d=Math.floor(e[l+1]/16+n[1]);c>=0&&c<i&&d>=0&&d<r&&s.add(d*i+c)}const a=[];for(let l=1;l<=r-3;l++)for(let c=1;c<=i-3;c++)[0,1,i,i+1].every(d=>s.has(l*i+c+d))&&a.push([c,l]);const o=[];for(;o.length<4&&a.length;){const l=([d,u])=>Math.min(...(o.length?o:[[i/2-1,r/2-1]]).map(([f,h])=>(d-f)**2+(u-h)**2));a.sort((d,u)=>l(u)-l(d));const c=a.shift();o.every(([d,u])=>Math.abs(d-c[0])>=2||Math.abs(u-c[1])>=2)&&o.push(c)}return o.map(([l,c])=>[t.bx+l,t.by+c])}const rg=[[1,0],[0,1],[-1,0],[0,-1]],Kr=([t,e],n,i)=>[t+rg[n][0]*i,e+rg[n][1]*i];function j_(t){const{w:e,h:n}=t.graph;return{inv:t.id,name:t.name,color:"#9333ea",size:e+"×"+n,shape:"network",blk:[0,0,e,n],drop:t.drop,len:0,mesh:t.mesh,offset:[(e-t.dims[0]/16)/2,(n-t.dims[1]/16)/2]}}function Pu(t,e,n,i,r,s){var g;const a=e.blk[2],o=((g=e.exit)==null?void 0:g[2])||0,l=Kr(n,i,a/2),c=(i+o)%4,d=Kr(l,c,a/2),[u,f]=Kr(n,(i+3)%4,1),h=i%2?2:a,m=i%2?a:2,_=o?[{arc:{c:Kr(n,c,1),r:1,a0:i*90+(o===1?-90:90),a1:i*90}}]:[{line:[n,d]}];return{k:t,def:e,dir:i,ox:u,oy:f,level:r,bx:l[0]-h/2,by:l[1]-m/2,bw:h,bh:m,len:e.len,drop:e.drop,label:s,entry:n,exitPt:d,path:_,next:c}}function sg(t,e,n,i,r,s,a,o){const l=P=>({error:P}),c=P=>{var R;return Math.min(e[P]??0,((R=n[P])==null?void 0:R.max)??1/0)},d=P=>{var R;return((R=n[P])==null?void 0:R.min)??0},{w:u,h:f,ports:h,routes:m}=t.graph,_=h.filter(P=>P.role==="in"),g=h.filter(P=>P.role==="out");if(!t.mesh||t.pending)return l("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");for(const[P,R]of Object.entries(n))if(![R.min??0,R.max??0].every(I=>Number.isSafeInteger(I)&&I>=0)||d(P)>c(P))return l("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");if(c(t.id)<1||c("terminal")<g.length||c("kugeln")<1)return l("Für dieses Teil werden "+g.length+" Ziele und eine Kugel benötigt.");const p=Math.max(i,u+8),x=Math.max(i,f+8),S=Math.floor((p-u)/2),M=Math.floor((x-f)/2),b=j_(t),w=Math.max(..._.map(P=>P.level))+1,v={k:t.id,def:b,dir:0,ox:S,oy:M,bx:S,by:M,bw:u,bh:f,level:w-1,drop:t.drop,len:0,path:[],label:"Druckteil"},E=P=>[S+P.xy[0],M+P.xy[1]],N=m.filter(P=>h[P.from].role==="in"&&h[P.to].role==="out").map(P=>({...P,inlet:_.findIndex(R=>R.id===P.from)+1,outlet:g.findIndex(R=>R.id===P.to)+1})),C=G_(a==null?void 0:a.counts);if(a!=null&&a.multi)return eE({formats:C,part:t,inputs:_,outputs:g,edges:N,hub:v,cap:c,need:d,limits:n,defs:r,rng:s,style:o,grid:i,plates:a.plates});for(let P=0;P<160;P++){let k=function(ne,X=!1){const{bx:oe,by:ie,bw:le,bh:fe}=ne,Re=ne.def.inv||"terminal";if((G[Re]||0)>=c(Re)||oe<0||ie<0||oe+le>p||ie+fe>x)return!1;const rt=[];for(let be=oe;be<oe+le;be++)for(let He=ie;He<ie+fe;He++){const ce=be+","+He;if(B.has(ce)||!X&&be>=S&&be<S+u&&He>=M&&He<M+f)return!1;rt.push(ce)}return rt.forEach(be=>B.add(be)),G[Re]=(G[Re]||0)+1,R.push(ne),!0},z=function(ne,X,oe){const ie=ne.map(le=>({k:le,score:s()+((G[r[le].inv]||0)<d(r[le].inv)?2:0)})).sort((le,fe)=>fe.score-le.score);for(const{k:le}of ie){const fe=X(le,r[le]);if(k(fe,oe))return fe}};const R=[],I=[],G={[t.id]:1},B=new Set;let F=!0;for(const[ne,X]of g.entries()){let oe=E(X),ie=X.dir,le=X.level;const fe=Math.max(1,le)+(P>100?0:Math.floor(s()*(i<20?2:4)));for(let Re=0;Re<fe;Re++){const rt=le?["r2","r4","r8"]:["s2","s4","s8"];Re>0&&!le&&rt.push("c2l","c2r");const be=z(rt,(He,ce)=>Pu(He,ce,oe,ie,le,"Auslauf "+(ne+1)),Re===0);if(!be){F=!1;break}be.outlet=ne+1,le&&I.push({cell:Kr(oe,ie,1).map(He=>He-1),h:le,width:2}),oe=be.exitPt,ie=be.next,le-=be.drop}if(!F||le||!k(Pu("end",r.end,oe,ie,0,"Ziel "+(ne+1)))){F=!1;break}R.at(-1).outlet=ne+1}if(!F)continue;R.push(v);for(const[ne,X]of _.entries()){const oe=E(X),ie=z(["r2","r4","r8"],(le,fe)=>Pu(le,fe,Kr(oe,X.dir,fe.len),(X.dir+2)%4,X.level+1,"Einlauf "+(ne+1)),!0);if(!ie){F=!1;break}ie.inlet=ne+1;for(const le of ie.len===2?[1]:[1,ie.len-1]){const fe=Kr(oe,X.dir,le);(X.level||le===ie.len-1)&&I.push({cell:fe.map(Re=>Re-1),h:X.level+(le===ie.len-1?1:0),width:2})}}if(!F)continue;let H=0;for(const ne of R)ne.def.tun&&H<d("tunnel")&&(ne.tunnel=!0,H++);const W=I.reduce((ne,X)=>ne+X.h,0),ee={...G,bricks:W,kugeln:1,tunnel:H};if(Object.keys(n).filter(ne=>!C||ne!=="bricks").some(ne=>(ee[ne]||0)<d(ne)||(ee[ne]||0)>c(ne)))continue;const re={ok:!0,network:{inputs:_.length,outputs:g.length,edges:N},pieces:R,used:G,towers:I,bricks:W,startLevel:w,bbox:[0,0,p,x],name:t.name+" · "+g.length+" Ziele",tun:H,stats:{turns:G.c2||0,slides:R.filter(ne=>ne!==v&&ne.drop).length,crossings:0,trackUsed:R.length-g.length}};if(!C||ap(re,C,d("bricks"),c("bricks")))return re}return l("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.")}const iE={straight:"Gerade",c2l:"Links 2×2",c2r:"Rechts 2×2",c4l:"Links 4×4",c4r:"Rechts 4×4",w6:"Kehre 6×6"};function X_({id:t,name:e,shape:n,length:i,drop:r,extra:s,mesh:a,channel:o}){if(o)return{...o,inv:t,name:e,color:"#9333ea",shape:n,mesh:a,size:o.blk.slice(2).join("×"),w:1.6,tun:!1,drop:r,extra:s};if(!/^print_[a-z0-9_-]+$/i.test(t)||!e.trim()||!Object.hasOwn(iE,n))throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");const l=(d,u,f)=>Number.isInteger(d)&&d>=u&&d<=f;if(!l(i,2,24)||!l(r,0,3)||!l(s,0,6))throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");const c=n==="straight"?{blk:[0,0,i,2],exit:[i,0,0],len:i,path:[{line:[[0,.5],[i,.5]]}]}:vn.pieces[n];return{...c,inv:t,name:e.trim(),color:"#9333ea",shape:n,mesh:a,size:c.blk.slice(2).join("×")+(r?" ↓"+r:""),w:1.6,tun:!1,drop:r,extra:s}}function rE(t,{parts:e=[],limits:n={}},i){var d,u;const r=e.map(X_),s={...vn.pieces};for(const f of r){if(s[f.inv])throw Error("Doppelte Druckteil-Kennung.");s[f.inv]=f}for(const f of Object.keys(s))s[f]=aE(f,s[f]);const a={},o={};let l=0,c=0;for(const{inv:f,name:h}of[...vn.partRows,...r]){const m=t[f]??0,{min:_=0,max:g=m}=n[f]||{};if(![m,_,g].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error(h+" braucht ganze Stückzahlen ab null.");if(a[f]=Math.min(m,g),_>a[f])throw Error(h+" benötigt mindestens "+_+". Verfügbar und erlaubt sind "+a[f]+".");_&&(o[f]=_);const p=((d=Object.values(s).find(x=>x.inv===f))==null?void 0:d.drop)||0;l+=_*p,c+=a[f]*p}if(a.terminal<2||o.terminal>2)throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");if(!a.kugeln||o.kugeln>1)throw Error("Die Planung verwendet genau eine Kugel.");if(l>i)throw Error("Die Pflichtteile brauchen "+l+" Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");if(o.tunnel>Object.values(s).filter(f=>f.tun).reduce((f,h)=>f+a[h.inv],0))throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");return{defs:s,custom:r,inv:a,min:o,availableDrop:c,requiredDrop:l,brickCap:((u=n.bricks)==null?void 0:u.max)===void 0&&!o.bricks?1/0:a.bricks}}function sE(t,{min:e,brickCap:n}){const i={...t.used,tunnel:t.tun,bricks:t.bricks,kugeln:1};return t.bricks<=n&&Object.entries(e).every(([r,s])=>(i[r]||0)>=s)}function aE(t,e){var s;const n=e.blk[2],i=(s=e.exit)==null?void 0:s[2],r={...e,centered:!0};if(e.offset){const a=structuredClone(e.path);a[0].line[0]=[0,1];const[o,l]=e.exit;return a.at(-1).line[1]=[o+[0,-1,0,1][i],l+[1,0,-1,0][i]],{...r,path:a}}if(i===1||i===3){const a=i===3;return{...r,blk:[0,a?2-n:0,n,n],exit:a?[n-2,2-n,3]:[n,n,1],path:[{arc:{c:[0,a?2-n:n],r:n-1,a0:a?90:-90,a1:0}}]}}return i===2?{...r,path:[{line:[[0,1],[3,1]]},{arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]}:{...r,path:[{line:[[t==="start"?1:0,1],[t==="end"?1:n,1]]}]}}const go=[[1,0],[0,1],[-1,0],[0,-1]],xo=[[0,1],[-1,0],[0,-1],[1,0]],en=(t,e,n)=>[n[0]+t[0]*go[e][0]+t[1]*xo[e][0],n[1]+t[0]*go[e][1]+t[1]*xo[e][1]],ag=(t,e)=>{const n=Math.PI/180;return[t.c[0]+Math.cos(e*n)*t.r,t.c[1]+Math.sin(e*n)*t.r]},lp=(t,e)=>(t+e+4)%4,oE=(t,e)=>Math.abs(t[0]-e[0])+Math.abs(t[1]-e[1]);function K_(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function $_(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}const uf=(t,e)=>e[Math.floor(t()*e.length)],lE=(t,e)=>{for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1)),r=t[n];t[n]=t[i],t[i]=r}},qr=vn.pieces,Tc=vn.colors,df=vn.sizes,cE=vn.styles,tn=vn.presets,ff=vn.partRows,hf=["s2","s4","s8","c2r","c2l","c4r","c4l","w6","x2","r2","r4","r8","cr4r","cr4l","wr6"],pf=t=>t.drop?"slide":t.exit&&t.exit[2]?"turn":"straight",uE=["Turbo","Blitz","Raketen","Achter","Schlangen","Kometen","Donner","Piraten","Drachen","Wirbel","Galaxie","Flink"],dE=["loop","schuss","schlange","sturzflug","kurve","sprint","tornado","sprung","wirbel","flitzer","rutsche","achterbahn"];function Vr(t,e,n,i,r,s,a,o){const l=go[i],c=xo[i],d=t.blk[0],u=t.blk[1],f=t.blk[2],h=t.blk[3];if(r-t.drop<0)return null;const m=[];for(let p=0;p<f;p++)for(let x=0;x<h;x++){const S=[e+(d+p)*l[0]+(u+x)*c[0],n+(d+p)*l[1]+(u+x)*c[1]],M=S[0]+l[0]+c[0],b=S[1]+l[1]+c[1];if(Math.min(S[0],M)<0||Math.max(S[0],M)>a||Math.min(S[1],b)<0||Math.max(S[1],b)>o)return null;m.push(Math.min(S[0],M)+","+Math.min(S[1],b))}const _=Array.from({length:1+t.drop+(t.extra||0)},(p,x)=>r-t.drop+x);let g=0;for(const p of m){const x=s.get(p);if(!x)continue;let S=!1,M=!1;for(const b of x){for(const w of _){const v=Math.abs(b-w);if(v<2){M=!0;break}v>=2&&(S=!0)}if(M)break}if(M)return null;S&&(g=1)}return{cells:m,levels:_,crossing:g}}const fE=(t,e,n,i,r)=>t===0?i-e:t===1?r-n:t===2?e:n;function hE(t,e,n,i,r,s,a){const o=(a==null?void 0:a.defs)||vn.pieces,l=a?hf.concat(a.custom.map(B=>B.inv)):hf,c=(a==null?void 0:a.min)||{},d=e.grid,u=e.grid,f=new Map,h={},m=[];let _=0,g=0,p=0,x=r,S=0,M=0,b="start",w="start",v=0;const E=Math.max(5,Math.min(22,Math.round(s*3.2/r))),N=[];for(let B=0;B<r;B++)N.push(E-2+Math.floor(t()*5));const C=2+Math.floor(t()*5),P=Math.max(8,Math.floor(s*.35)),R=(B,k)=>{const z=o[B];for(const F of k.cells){let H=f.get(F);H||f.set(F,H=new Set);for(const W of k.levels)H.add(W)}if(h[z.inv||"terminal"]=(h[z.inv||"terminal"]||0)+1,m.push({k:B,ox:_,oy:g,dir:p,level:x,drop:z.drop,len:z.len,crossing:k.crossing,def:z}),b=B,w=pf(z),M=Math.max(M,S),S=z.drop?0:S+z.len,z.drop&&v++,x-=z.drop,z.exit){const F=en([z.exit[0],z.exit[1]],p,[_,g]);_=F[0],g=F[1],p=lp(p,z.exit[2])}return!0};let I=!1;for(let B=0;B<30&&!I;B++){_=3+Math.floor(t()*(d-6)),g=3+Math.floor(t()*(u-6)),p=Math.floor(t()*4);const k=Vr(o.start,_,g,p,x,f,d,u);if(!k)continue;const z=en([2,0],p,[_,g]);Vr(o.s2,z[0],z[1],p,x,f,d,u)&&(R("start",k),I=!0)}if(!I)return null;let G=0;for(;;){if(G++,G>240)return null;const B=m.length;if(x===0&&S>=C){if(B<P)return null;const ne=(h.terminal||0)<(i.terminal||0)?Vr(o.end,_,g,p,0,f,d,u):null;if(ne)return R("end",ne),{pieces:m,used:h,occ:f,maxFlat:M,startLevel:r};if(B>=s)return null}if(x===0&&S>=C+8||B>=s+10)return null;const k=[],z=x>0?Math.max(2,N[Math.min(v,r-1)]):2,F=Math.max(.05,Math.min(1,fE(p,_,g,d,u)/10));for(const ne of l){const X=o[ne];if(x===0&&X.drop||(h[X.inv]||0)>=(i[X.inv]||0))continue;if(Vr(X,_,g,p,x,f,d,u)){let ie=X.w;(h[X.inv]||0)<c[X.inv]&&(ie*=50),X.tun&&c.tunnel&&(ie*=2);const le=pf(X);if(b===ne?ie*=.3:o[b]&&o[b].inv===X.inv&&(ie*=.6),w==="straight"&&le==="straight"&&(ie*=.4),w==="turn"&&le==="turn"&&(ie*=.5),n==="kurvenreich"&&le==="turn"&&(ie*=1.7),n==="rasant"&&le==="slide"&&(ie*=1.5),x>0){const fe=S/z;le==="slide"?ie*=.06+fe*fe*7:(ie*=Math.max(.03,1-fe*.9),fe>1.4&&(ie*=.05),S>20&&(ie*=.01))}else ie*=.85;k.push({k:ne,w:Math.max(ie*F,.001)})}}if(!k.length){if(x===0){const ne=(h.terminal||0)<(i.terminal||0)?Vr(o.end,_,g,p,0,f,d,u):null;if(ne)return R("end",ne),{pieces:m,used:h,occ:f,maxFlat:M,startLevel:r}}return null}let H=0;for(const ne of k)H+=ne.w;let W=t()*H,ee=k[0].k;for(const ne of k)if(W-=ne.w,W<=0){ee=ne.k;break}const re=Vr(o[ee],_,g,p,x,f,d,u);if(!re)return null;R(ee,re)}}function Y_(t,e,n,i,r=0){const s=t.pieces,a=t.used,o=t.occ,l=t.maxFlat,c=t.startLevel;let d=0;if(i)for(const R of i)s[R]&&s[R].def.tun&&(s[R].tunnel=!0,d++);else{const R=s.map((G,B)=>B).filter(G=>s[G].def.tun);lE(R,n);const I=Math.min(e.tunnel||0,Math.max(r,1+Math.floor(s.length/10)));for(const G of R){if(d>=I)break;s[G].tunnel=!0,d++}}const u=[];let f=null;for(const R of s)if(R.k!=="end"&&R.level>0&&((!f||oE([R.ox,R.oy],f)>=3)&&(u.push({cell:[R.ox,R.oy],h:R.level}),f=[R.ox,R.oy]),R.len>=8)){const I=en([R.def.blk[0]+R.def.blk[2]-1,R.def.blk[1]],R.dir,[R.ox,R.oy]);u.push({cell:I,h:R.level})}for(const R of u){const I=o.get(R.cell[0]+","+R.cell[1]);R.shifted=I?[...I].some(G=>G<=R.h-2):!1}const h=Math.round(u.reduce((R,I)=>R+I.h,0)*1.15);let m=0;for(const R of s){const I=R.def,G=I.centered?1:.5;if(R.entry=en([0,G],R.dir,[R.ox,R.oy]),R.path=(I.path||[]).map(ne=>ne.line?{line:[en(ne.line[0],R.dir,[R.ox,R.oy]),en(ne.line[1],R.dir,[R.ox,R.oy])]}:{arc:{c:en(ne.arc.c,R.dir,[R.ox,R.oy]),r:ne.arc.r,a0:ne.arc.a0+R.dir*90,a1:ne.arc.a1+R.dir*90}}),R.k==="start")R.exitPt=en([2,G],R.dir,[R.ox,R.oy]);else if(R.k==="end")R.exitPt=null;else{const ne=en([I.exit[0],I.exit[1]],R.dir,[R.ox,R.oy]),X=lp(R.dir,I.exit[2]);R.exitPt=en([0,G],X,ne)}R.chan=[];for(const ne of R.path)R.chan.push(ne.line?ne.line[0]:ag(ne.arc,ne.arc.a0));const B=R.path[R.path.length-1];B&&R.chan.push(B.line?B.line[1]:ag(B.arc,B.arc.a1)),R.chan.length||(R.chan=[R.entry]),R.t0=m,m+=R.len;const k=I.blk[0],z=I.blk[1],F=I.blk[2],H=I.blk[3],W=[[k,z],[k+F,z],[k,z+H],[k+F,z+H]].map(ne=>en(ne,R.dir,[R.ox,R.oy])),ee=W.map(ne=>ne[0]),re=W.map(ne=>ne[1]);R.bx=Math.min(...ee),R.by=Math.min(...re),R.bw=Math.max(...ee)-R.bx,R.bh=Math.max(...re)-R.by}let _=1e9,g=1e9,p=-1e9,x=-1e9;for(const R of s)_=Math.min(_,R.bx),g=Math.min(g,R.by),p=Math.max(p,R.bx+R.bw),x=Math.max(x,R.by+R.bh);const S=[[0,c]];let M=c;for(const R of s){if(R.k==="end")break;S.push([R.t0+R.len,M]),M-=R.drop,S.push([R.t0+R.len,M])}const b=s.filter(R=>R.k!=="start"&&R.k!=="end").length,w=s.filter(R=>pf(R.def)==="turn").length,v=s.filter(R=>R.drop).length,E=s.reduce((R,I)=>R+I.crossing,0),N=Math.max(1,Math.min(5,Math.round((2+E*.6+d*.3+w*.05+v*.12+(c-2)*.25)*2)/2)),C=Math.max(1,Math.min(5,Math.round(1+b/14+E*.4))),P=uf(n,uE)+"-"+uf(n,dE);return{ok:!0,pieces:s,towers:u,bricks:h,tun:d,profile:S,travel:m,bbox:[_,g,p-_,x-g],startLevel:c,maxFlat:l,used:a,stats:{trackUsed:b,turns:w,slides:v,crossings:E,fun:N,diff:C},name:P}}function pE(t,e,n,i,r={}){var S;const s=K_($_(i)),a=df[t],o=((S=r.parts)==null?void 0:S.filter(M=>M.shape==="network"))||[],l=o.find(M=>{var b,w;return((w=(b=r.limits)==null?void 0:b[M.id])==null?void 0:w.min)>0});if(r.multi&&!l)return{error:"Setze bei einem Druckteil mit Verzweigungen das Minimum auf 1."};if(!l&&o.length&&s()<.4){const M=uf(s,o),b=sg(M,n,r.limits||{},a.grid,qr,s,r,e);if(b.ok)return b}if(l)return sg(l,n,r.limits,a.grid,qr,s,r,e);r.parts&&(r={...r,parts:r.parts.filter(M=>M.shape!=="network")});let c;try{c=rE(n,r,a.level)}catch(M){return{error:M.message}}const d=G_(r.counts),{inv:u,min:f,custom:h,availableDrop:m,requiredDrop:_}=c,g=[...new Set([...hf.map(M=>qr[M].inv),...h.map(M=>M.inv)])].reduce((M,b)=>M+u[b],0),p=Math.min(a.level,m),x=Math.min(a.target,Math.max(8,g-2));if((u.terminal||0)<2||p<1||g<6)return{error:"Mit diesem Bestand kann ich keine Bahn planen: Es fehlen Start-/Zielstücke oder Rutschen. Passe unten im Tab 'Mein Bestand' an."};for(let M=0;M<250;M++){const b=h.some(v=>v.drop>1)?p-M%(p-Math.max(1,_)+1):p,w=hE(s,a,e,u,b,x+Math.floor(s()*7)-3,c);if(w){const v=Y_(w,u,s,void 0,f.tunnel);if(d&&!ap(v,d,f.bricks||0,u.bricks))continue;if(sE(v,c))return v}}return{error:"kein Erfolg"}}function mE(t,e,n,i,r){for(const s of[i,i+"-b",i+"-c",i+"-d",i+"-e"]){const a=pE(t,e,n,s,r);if(a.ok||a.error!=="kein Erfolg")return a}return{error:"In 1.250 Versuchen wurde keine vollständige Bahn mit diesen Vorgaben gefunden. Ändere die Größe, die Mengen oder den Bahncode."}}function og({counts:t,extras:e,change:n,inline:i=!1}){const r=me.useRef(null);me.useEffect(()=>{if(i)return;const u=f=>{var h;(h=r.current)!=null&&h.contains(f.target)||(r.current.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[i]);const s=bc.filter(u=>t[u]),a=ng.some(u=>e[u]),o=s.map(u=>(t[u]>1?t[u]+"× ":"")+tn[u].short),l=s.reduce((u,f)=>u+t[f]*tn[f].plates,0);function c(u,f){const h={...t};f?h[u]=f:delete h[u],n(h,e)}const d=y.jsxs("fieldset",{className:"space-y-1 text-sm",children:[y.jsx("legend",{className:"sr-only",children:"Meine Sets"}),bc.map(u=>{const f=tn[u],h=t[u]||0;return y.jsxs("div",{className:"flex items-center gap-1 p-2 rounded-lg "+(h?"bg-sky-50":"hover:bg-slate-50"),children:[y.jsxs("label",{className:"flex items-center gap-2 flex-1 cursor-pointer",children:[y.jsx("input",{type:"checkbox",className:"w-4 h-4 shrink-0",checked:!!h,onChange:()=>c(u,h?0:1)}),y.jsxs("span",{children:[y.jsx("b",{children:f.short}),y.jsx("span",{className:"block text-xs text-slate-600",children:f.official===!1?"Vorlage mit 3.200 Bausteinen":f.parts+" Teile · "+f.plates+" Grundplatte"+(f.plates===1?"":"n")})]})]}),y.jsx("button",{"aria-label":f.short+" entfernen",className:"rounded-full bg-white border w-8 h-8 disabled:opacity-40",disabled:!h,onClick:()=>c(u,h-1),children:"−"}),y.jsx("b",{className:"min-w-6 text-center",children:h}),y.jsx("button",{"aria-label":f.short+" hinzufügen",className:"rounded-full bg-white border w-8 h-8",onClick:()=>c(u,h+1),children:"+"})]},u)}),s.length>0&&y.jsxs("p",{className:"pt-2 font-semibold",children:[o.join(" + "),!s.includes("xxl-sammlung")&&" · "+l+" Grundplatte"+(l===1?"":"n")]}),a&&y.jsxs("div",{className:"text-xs text-slate-600 pt-1",children:["Manuelle Abweichungen werden mitgerechnet."," ",y.jsx("button",{className:"underline text-sky-800",onClick:()=>n(t,Object.fromEntries(Object.entries(e).filter(([u])=>!ng.includes(u)))),children:"Manuelle Korrekturen zurücksetzen"})]})]});return i?d:y.jsxs("details",{className:"relative",ref:r,onKeyDown:u=>{u.key==="Escape"&&(r.current.open=!1,r.current.querySelector("summary").focus())},children:[y.jsx("summary",{className:"cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px] break-words",children:o.length?o.join(" + ")+(a?" · angepasst":""):a?"Eigener Bestand":"Sets auswählen"}),y.jsxs("div",{className:"fixed inset-x-3 bottom-3 sm:absolute sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:w-80 mt-2 z-50 bg-white shadow-xl border rounded-2xl p-3 max-h-[75vh] overflow-auto",children:[d,y.jsx("button",{className:"w-full mt-3 rounded-full bg-slate-800 text-white py-2 text-sm font-bold",onClick:()=>{r.current.open=!1},children:"Fertig"})]})]})}function gE({settings:t,seed:e,setSeed:n,onBusy:i}){const[r,s]=me.useState(null),a=me.useRef(null);function o(){var c;(c=a.current)==null||c.terminate(),a.current=null,i(!1)}me.useEffect(()=>(s(c=>(c==null?void 0:c.settings)===t&&c.current===e?c:null),o),[t,e]);function l(){const c={settings:t,current:e,original:e};s({...c,busy:!0,rows:[]}),i(!0);function d(u){o(),s({...c,message:u,rows:[]})}try{const u=a.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-Ch-XVmwL.js",import.meta.url),{type:"module"});u.onerror=()=>{a.current===u&&d("Die Simulation konnte nicht gestartet werden.")},u.onmessage=({data:f})=>{if(a.current===u&&(f.type==="progress"&&s({...c,busy:!0,...f.progress}),f.type==="error"&&d(f.message),f.type==="selection")){o();const{winner:h,rows:m}=f.result,_=h??e,g=h?h===e?"Die bisherige Bahn bleibt die beste Wahl.":"Bahn "+h+" wurde übernommen.":"Keine Variante hat von jedem Start aus ein Ziel erreicht. Die bisherige Bahn bleibt erhalten.";s({...c,rows:m,current:_,winner:h,message:g}),n(_)}},u.postMessage({type:"optimize",input:{...t,seed:e}})}catch(u){d(u.message)}}return y.jsxs("section",{className:"bg-white shadow rounded-2xl p-4 space-y-3 text-sm",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 items-center",children:[y.jsxs("div",{className:"flex-1 min-w-[220px]",children:[y.jsx("h2",{className:"font-bold text-base",children:"Mit Physik optimieren"}),y.jsx("p",{className:"text-slate-600",children:"Vergleicht diese Bahn mit bis zu zwei Varianten und übernimmt die beste automatisch. Fünf Geschwindigkeiten je Start. Große Druckteile können mehrere Minuten dauern."})]}),r!=null&&r.busy?y.jsx("button",{className:"bg-slate-100 font-bold rounded-full px-4 py-2",onClick:()=>{o(),s(null)},children:"Suche abbrechen"}):y.jsx("button",{className:"bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-full px-4 py-2",onClick:l,children:"Beste Bahn suchen"})]}),(r==null?void 0:r.busy)&&y.jsxs("div",{role:"status",children:[r.total?y.jsxs(y.Fragment,{children:[y.jsxs("b",{children:["Bahn ",r.code," · ",r.done," von ",r.total," Läufen"]}),y.jsx("progress",{className:"block w-full",value:r.done,max:r.total})]}):"Erzeuge Varianten …",y.jsx("p",{className:"text-xs",children:"Ein Tabwechsel oder geänderte Vorgaben beenden die Suche."})]}),(r==null?void 0:r.message)&&y.jsxs("div",{role:"status",className:"flex flex-wrap items-center gap-3",children:[y.jsx("b",{children:r.message}),r.current!==r.original&&y.jsxs("button",{className:"text-sky-800 underline",onClick:()=>n(r.original),children:["Zurück zu ",r.original]})]}),!!(r!=null&&r.rows.length)&&y.jsxs(y.Fragment,{children:[y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-center whitespace-nowrap",children:[y.jsx("thead",{children:y.jsx("tr",{children:["Bahncode","Im Ziel","Offen","Fehler","Treffer je Start","Erreichte Ziele"].map(c=>y.jsx("th",{className:"p-2",children:c},c))})}),y.jsx("tbody",{children:r.rows.map(c=>y.jsxs("tr",{className:c.code===r.winner?"bg-sky-100 font-bold":"border-t",children:[y.jsxs("td",{className:"p-2",children:[c.code,c.code===r.original?" (Ausgangsbahn)":""]}),y.jsxs("td",{children:[c.passed,"/",c.total," · ",Math.round(100*c.passed/c.total)," %"]}),y.jsx("td",{children:c.open}),y.jsx("td",{children:c.failed}),y.jsxs("td",{children:[c.hits.join(" · "),c.hits.includes(0)?" (ausgeschieden)":""]}),y.jsx("td",{children:c.goals})]},c.code))})]})}),y.jsx("p",{className:"text-xs text-slate-600",children:"Jeder Start braucht mindestens einen Treffer. Es zählen zuerst die meisten Treffer, dann der schwächste Start, weniger Fehler und mehr erreichte Ziele. Nach 20 Sekunden bleibt ein Lauf offen. Die Simulation ist eine Näherung."})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cp="188",$s={ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xE=0,lg=1,_E=2,Vl=1,q_=2,Fa=3,is=0,Pn=1,Ei=2,Ys=0,Ya=1,cg=2,ug=3,dg=4,vE=5,Ts=100,SE=101,yE=102,ME=103,EE=104,wE=200,bE=201,TE=202,AE=203,Z_=204,J_=205,RE=206,CE=207,PE=208,NE=209,DE=210,LE=211,IE=212,UE=213,FE=214,mf=0,gf=1,xf=2,_o=3,_f=4,vf=5,Sf=6,yf=7,Q_=0,kE=1,OE=2,Xi=0,ev=1,tv=2,nv=3,iv=4,rv=5,sv=6,av=7,ov=300,Tr=301,rs=302,Wl=303,jl=304,Mf=1e3,Vi=1001,Ef=1002,It=1003,Nu=1004,fg=1005,Tn=1006,BE=1007,aa=1008,kn=1009,lv=1010,cv=1011,vo=1012,up=1013,Ci=1014,Yn=1015,Pi=1016,dp=1017,fp=1018,oa=1020,uv=35902,dv=35899,fv=1021,hv=1022,wi=1023,Qi=1026,zi=1027,hp=1028,pp=1029,ss=1030,mp=1031,gp=1033,Xl=33776,Kl=33777,$l=33778,Yl=33779,wf=35840,bf=35841,Tf=35842,Af=35843,Rf=36196,Cf=37492,Pf=37496,Nf=37488,Df=37489,Ac=37490,Lf=37491,If=37808,Uf=37809,Ff=37810,kf=37811,Of=37812,Bf=37813,zf=37814,Hf=37815,Gf=37816,Vf=37817,Wf=37818,jf=37819,Xf=37820,Kf=37821,$f=36492,Yf=36494,qf=36495,Zf=36283,Jf=36284,Rc=36285,Qf=36286,zE=3200,eh=0,HE=1,dr="",En="srgb",Cc="srgb-linear",Pc="linear",ft="srgb",Du=7680,GE=519,VE=512,WE=513,jE=514,pv=515,XE=516,KE=517,mv=518,gv=519,$E=35044,hg="300 es",di=2e3,So=2001;function YE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Nc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function qE(){const t=Nc("canvas");return t.style.display="block",t}const pg={};function mg(...t){const e="THREE."+t.shift();console.log(e,...t)}function xv(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ze(...t){t=xv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ut(...t){t=xv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Wi(...t){const e=t.join(" ");e in pg||(pg[e]=!0,ze(...t))}function ZE(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const JE={[mf]:mf,[xf]:Sf,[_f]:_f,[_o]:vf,[gf]:gf,[Sf]:xf,[yf]:yf,[vf]:_o};class Dr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ql=Math.PI/180,th=180/Math.PI;function Lo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function QE(t,e){return(t%e+e)%e}function Lu(t,e,n){return(1-n)*t+n*e}function nh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function xp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function e1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=xp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function t1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=xp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const n1={DEG2RAD:ql},Cp=class Cp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cp.prototype.isVector2=!0;let ke=Cp;class Ar{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],f=s[a+0],h=s[a+1],m=s[a+2],_=s[a+3];if(u!==_||l!==f||c!==h||d!==m){let g=l*f+c*h+d*m+u*_;g<0&&(f=-f,h=-h,m=-m,_=-_,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),S=Math.sin(x);p=Math.sin(p*x)/S,o=Math.sin(o*x)/S,l=l*p+f*o,c=c*p+h*o,d=d*p+m*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+h*o,d=d*p+m*o,u=u*p+_*o;const x=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=x,c*=x,d*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[n]=o*m+d*u+l*h-c*f,e[n+1]=l*m+d*f+c*u-o*h,e[n+2]=c*m+d*h+o*f-l*u,e[n+3]=d*m-o*u-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),u=o(s/2),f=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"YXZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"ZXY":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"ZYX":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"YZX":this._x=f*d*u+c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u-f*h*m;break;case"XZY":this._x=f*d*u-c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u+f*h*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],u=n[10],f=i+o+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(d-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pp=class Pp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(gg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(gg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*d,this.y=i+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Iu.copy(this).projectOnVector(e),this.sub(Iu)}reflect(e){return this.sub(Iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pp.prototype.isVector3=!0;let j=Pp;const Iu=new j,gg=new Ar,Np=class Np{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],f=i[2],h=i[5],m=i[8],_=r[0],g=r[3],p=r[6],x=r[1],S=r[4],M=r[7],b=r[2],w=r[5],v=r[8];return s[0]=a*_+o*x+l*b,s[3]=a*g+o*S+l*w,s[6]=a*p+o*M+l*v,s[1]=c*_+d*x+u*b,s[4]=c*g+d*S+u*w,s[7]=c*p+d*M+u*v,s[2]=f*_+h*x+m*b,s[5]=f*g+h*S+m*w,s[8]=f*p+h*M+m*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*s,h=c*s-a*l,m=n*u+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(r*c-d*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(d*n-r*l)*_,e[5]=(r*s-o*n)*_,e[6]=h*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(e,n)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-e)),this}translate(e,n){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Np.prototype.isMatrix3=!0;let Ve=Np;const Uu=new Ve,xg=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_g=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){const t={enabled:!0,workingColorSpace:Cc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?Pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Cc]:{primaries:e,whitePoint:i,transfer:Pc,toXYZ:xg,fromXYZ:_g,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:xg,fromXYZ:_g,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),t}const it=i1();function Ki(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fs;class r1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=Nc("canvas")),fs.width=e.width,fs.height=e.height;const r=fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Nc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ki(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ki(n[i]/255)*255):n[i]=Ki(n[i]);return{data:n,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s1=0;class _p{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Fu(r[a].image)):s.push(Fu(r[a]))}else s=Fu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Fu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?r1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}let a1=0;const ku=new j;class _n extends Dr{constructor(e=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=Vi,r=Vi,s=Tn,a=aa,o=wi,l=kn,c=_n.DEFAULT_ANISOTROPY,d=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Lo(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){ze(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ov)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mf:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Ef:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mf:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Ef:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ov;_n.DEFAULT_ANISOTROPY=1;const Dp=class Dp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Ze(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,M=(h+1)/2,b=(p+1)/2,w=(d+f)/4,v=(u+_)/4,E=(m+g)/4;return S>M&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=v/i):M>b?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=v/s,r=E/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-_)/x,this.z=(f-d)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dp.prototype.isVector4=!0;let wt=Dp;class o1 extends Dr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new wt(0,0,e,n),this.scissorTest=!1,this.viewport=new wt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new _p(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ri extends o1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class _v extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ic=class Ic{constructor(e,n,i,r,s,a,o,l,c,d,u,f,h,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,u,f,h,m,_,g)}set(e,n,i,r,s,a,o,l,c,d,u,f,h,m,_,g){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ic().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*d,h=a*u,m=o*d,_=o*u;n[0]=l*d,n[4]=-l*u,n[8]=c,n[1]=h+m*c,n[5]=f-_*c,n[9]=-o*l,n[2]=_-f*c,n[6]=m+h*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*d,h=l*u,m=c*d,_=c*u;n[0]=f+_*o,n[4]=m*o-h,n[8]=a*c,n[1]=a*u,n[5]=a*d,n[9]=-o,n[2]=h*o-m,n[6]=_+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*d,h=l*u,m=c*d,_=c*u;n[0]=f-_*o,n[4]=-a*u,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*d,n[9]=_-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*d,h=a*u,m=o*d,_=o*u;n[0]=l*d,n[4]=m*c-h,n[8]=f*c+_,n[1]=l*u,n[5]=_*c+f,n[9]=h*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,m=o*l,_=o*c;n[0]=l*d,n[4]=_-f*u,n[8]=m*u+h,n[1]=u,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=h*u+m,n[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,h=a*c,m=o*l,_=o*c;n[0]=l*d,n[4]=-u,n[8]=c*d,n[1]=f*u+_,n[5]=a*d,n[9]=h*u-m,n[2]=m*u-h,n[6]=o*d,n[10]=_*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c1,e,u1)}lookAt(e,n,i){const r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ir.crossVectors(i,Dn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ir.crossVectors(i,Dn)),ir.normalize(),tl.crossVectors(Dn,ir),r[0]=ir.x,r[4]=tl.x,r[8]=Dn.x,r[1]=ir.y,r[5]=tl.y,r[9]=Dn.y,r[2]=ir.z,r[6]=tl.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],f=i[9],h=i[13],m=i[2],_=i[6],g=i[10],p=i[14],x=i[3],S=i[7],M=i[11],b=i[15],w=r[0],v=r[4],E=r[8],N=r[12],C=r[1],P=r[5],R=r[9],I=r[13],G=r[2],B=r[6],k=r[10],z=r[14],F=r[3],H=r[7],W=r[11],ee=r[15];return s[0]=a*w+o*C+l*G+c*F,s[4]=a*v+o*P+l*B+c*H,s[8]=a*E+o*R+l*k+c*W,s[12]=a*N+o*I+l*z+c*ee,s[1]=d*w+u*C+f*G+h*F,s[5]=d*v+u*P+f*B+h*H,s[9]=d*E+u*R+f*k+h*W,s[13]=d*N+u*I+f*z+h*ee,s[2]=m*w+_*C+g*G+p*F,s[6]=m*v+_*P+g*B+p*H,s[10]=m*E+_*R+g*k+p*W,s[14]=m*N+_*I+g*z+p*ee,s[3]=x*w+S*C+M*G+b*F,s[7]=x*v+S*P+M*B+b*H,s[11]=x*E+S*R+M*k+b*W,s[15]=x*N+S*I+M*z+b*ee,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],h=e[14],m=e[3],_=e[7],g=e[11],p=e[15],x=l*h-c*f,S=o*h-c*u,M=o*f-l*u,b=a*h-c*d,w=a*f-l*d,v=a*u-o*d;return n*(_*x-g*S+p*M)-i*(m*x-g*b+p*w)+r*(m*S-_*b+p*v)-s*(m*M-_*w+g*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],h=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=n*o-i*a,S=n*l-r*a,M=n*c-s*a,b=i*l-r*o,w=i*c-s*o,v=r*c-s*l,E=d*_-u*m,N=d*g-f*m,C=d*p-h*m,P=u*g-f*_,R=u*p-h*_,I=f*p-h*g,G=x*I-S*R+M*P+b*C-w*N+v*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/G;return e[0]=(o*I-l*R+c*P)*B,e[1]=(r*R-i*I-s*P)*B,e[2]=(_*v-g*w+p*b)*B,e[3]=(f*w-u*v-h*b)*B,e[4]=(l*C-a*I-c*N)*B,e[5]=(n*I-r*C+s*N)*B,e[6]=(g*M-m*v-p*S)*B,e[7]=(d*v-f*M+h*S)*B,e[8]=(a*R-o*C+c*E)*B,e[9]=(i*C-n*R-s*E)*B,e[10]=(m*w-_*M+p*x)*B,e[11]=(u*M-d*w-h*x)*B,e[12]=(o*N-a*P-l*E)*B,e[13]=(n*P-i*N+r*E)*B,e[14]=(_*S-m*b-g*x)*B,e[15]=(d*b-u*S+f*x)*B,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,u=o+o,f=s*c,h=s*d,m=s*u,_=a*d,g=a*u,p=o*u,x=l*c,S=l*d,M=l*u,b=i.x,w=i.y,v=i.z;return r[0]=(1-(_+p))*b,r[1]=(h+M)*b,r[2]=(m-S)*b,r[3]=0,r[4]=(h-M)*w,r[5]=(1-(f+p))*w,r[6]=(g+x)*w,r[7]=0,r[8]=(m+S)*v,r[9]=(g-x)*v,r[10]=(1-(f+_))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=hs.set(r[0],r[1],r[2]).length();const o=hs.set(r[4],r[5],r[6]).length(),l=hs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ii.copy(this);const c=1/a,d=1/o,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=d,ii.elements[5]*=d,ii.elements[6]*=d,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,n.setFromRotationMatrix(ii),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=di,l=!1){const c=this.elements,d=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),h=(i+r)/(i-r);let m,_;if(l)m=s/(a-s),_=a*s/(a-s);else if(o===di)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===So)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=di,l=!1){const c=this.elements,d=2/(n-e),u=2/(i-r),f=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,_;if(l)m=1/(a-s),_=a/(a-s);else if(o===di)m=-2/(a-s),_=-(a+s)/(a-s);else if(o===So)m=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ic.prototype.isMatrix4=!0;let mt=Ic;const hs=new j,ii=new mt,c1=new j(0,0,0),u1=new j(1,1,1),ir=new j,tl=new j,Dn=new j,vg=new mt,Sg=new Ar;class Rr{constructor(e=0,n=0,i=0,r=Rr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],f=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return vg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rr.DEFAULT_ORDER="XYZ";class vv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d1=0;const yg=new j,ps=new Ar,Ni=new mt,nl=new j,ba=new j,f1=new j,h1=new Ar,Mg=new j(1,0,0),Eg=new j(0,1,0),wg=new j(0,0,1),bg={type:"added"},p1={type:"removed"},ms={type:"childadded",child:null},Ou={type:"childremoved",child:null};let Bu=!0,zu=!0;class Hn extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new j,n=new Rr,i=new Ar,r=new j(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ve}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Bu,this.matrixWorldAutoUpdate=zu,this.matrixWorldNeedsUpdate=!1,this.layers=new vv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Mg,e)}rotateY(e){return this.rotateOnAxis(Eg,e)}rotateZ(e){return this.rotateOnAxis(wg,e)}translateOnAxis(e,n){return yg.copy(e).applyQuaternion(this.quaternion),this.position.add(yg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Mg,e)}translateY(e){return this.translateOnAxis(Eg,e)}translateZ(e){return this.translateOnAxis(wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?nl.copy(e):nl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ba,nl,this.up):Ni.lookAt(nl,ba,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Ni),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bg),ms.child=e,this.dispatchEvent(ms),ms.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(p1),Ou.child=e,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bg),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zu=e}}Hn.DEFAULT_UP=new j(0,1,0);class bi extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m1={type:"move"};class Hu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=n.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Sv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Gu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ye{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=it.workingColorSpace){if(e=QE(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Gu(a,s,e+1/3),this.g=Gu(a,s,e),this.b=Gu(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,n=En){function i(s){s!==void 0&&parseFloat(s)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=En){const i=Sv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return it.workingToColorSpace(un.copy(this),e),Math.round(Ze(un.r*255,0,255))*65536+Math.round(Ze(un.g*255,0,255))*256+Math.round(Ze(un.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=En){it.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==En?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+n,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ri),e.getHSL(Fr),ri.s===0&&(ri.h=Fr.h),Fr.s===0&&(Fr.h=ri.h);const i=Lu(ri.h,Fr.h,n),r=Lu(ri.s,Fr.s,n),s=Lu(ri.l,Fr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Ye;Ye.NAMES=Sv;class vp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=n,this.far=i}clone(){return new vp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yv extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rr,this.environmentIntensity=1,this.environmentRotation=new Rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const si=new j,Di=new j,Vu=new j,Li=new j,gs=new j,xs=new j,Tg=new j,Wu=new j,ju=new j,Xu=new j,Ku=new wt,$u=new wt,Yu=new wt;class fr{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),si.subVectors(e,n),r.cross(si);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){si.subVectors(r,n),Di.subVectors(i,n),Vu.subVectors(e,n);const a=si.dot(si),o=si.dot(Di),l=si.dot(Vu),c=Di.dot(Di),d=Di.dot(Vu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,h=(c*l-o*d)*f,m=(a*d-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ku.setScalar(0),$u.setScalar(0),Yu.setScalar(0),Ku.fromBufferAttribute(e,n),$u.fromBufferAttribute(e,i),Yu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ku,s.x),a.addScaledVector($u,s.y),a.addScaledVector(Yu,s.z),a}static isFrontFacing(e,n,i,r){return si.subVectors(i,n),Di.subVectors(e,n),si.cross(Di).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),si.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;gs.subVectors(r,i),xs.subVectors(s,i),Wu.subVectors(e,i);const l=gs.dot(Wu),c=xs.dot(Wu);if(l<=0&&c<=0)return n.copy(i);ju.subVectors(e,r);const d=gs.dot(ju),u=xs.dot(ju);if(d>=0&&u<=d)return n.copy(r);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),n.copy(i).addScaledVector(gs,a);Xu.subVectors(e,s);const h=gs.dot(Xu),m=xs.dot(Xu);if(m>=0&&h<=m)return n.copy(s);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(xs,o);const g=d*m-h*u;if(g<=0&&u-d>=0&&h-m>=0)return Tg.subVectors(s,r),o=(u-d)/(u-d+(h-m)),n.copy(r).addScaledVector(Tg,o);const p=1/(g+_+f);return a=_*p,o=f*p,n.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class us{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(s,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),il.copy(i.boundingBox)),il.applyMatrix4(e.matrixWorld),this.union(il)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),rl.subVectors(this.max,Ta),_s.subVectors(e.a,Ta),vs.subVectors(e.b,Ta),Ss.subVectors(e.c,Ta),!qu(g1,_s,vs,Ss,rl)))return!1;rr.subVectors(vs,_s),sr.subVectors(Ss,vs),kr.subVectors(_s,Ss);let n=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-kr.z,kr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,kr.z,0,-kr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-kr.y,kr.x,0];return qu(n,_s,vs,Ss,rl)?(sl.crossVectors(rr,sr),n=[sl.x,sl.y,sl.z],qu(n,_s,vs,Ss,rl)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ii=[new j,new j,new j,new j,new j,new j,new j,new j],ai=new j,il=new us,_s=new j,vs=new j,Ss=new j,rr=new j,sr=new j,kr=new j,Ta=new j,rl=new j,sl=new j,Or=new j,g1=[1,0,0,0,1,0,0,0,1];function qu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Or.fromArray(t,s);const o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=n.dot(Or),d=i.dot(Or);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const zt=new j,al=new ke;let x1=0;class Nn extends Dr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=$E,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?xp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)al.fromBufferAttribute(this,n),al.applyMatrix3(e),this.setXY(n,al.x,al.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)zt.fromBufferAttribute(this,n),zt.applyMatrix3(e),this.setXYZ(n,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)zt.fromBufferAttribute(this,n),zt.applyMatrix4(e),this.setXYZ(n,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)zt.fromBufferAttribute(this,n),zt.applyNormalMatrix(e),this.setXYZ(n,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)zt.fromBufferAttribute(this,n),zt.transformDirection(e),this.setXYZ(n,zt.x,zt.y,zt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):e1(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):t1(e,this.array)}}class Mv extends Nn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Ev extends Nn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class kt extends Nn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const _1=new us,Aa=new j,Zu=new j;class Io{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):_1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);const n=Aa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(Zu)),this.expandByPoint(Aa.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let v1=0;const jn=new mt,Ju=new Hn,ys=new j,Ln=new us,Ra=new us,xi=new j,ol=new j,ll=new j;class hn extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(YE(e)?Ev:Mv)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return Ju.lookAt(e),Ju.updateMatrix(),this.applyMatrix4(Ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(ol.addVectors(this.boundingBox.min,Ln.min),ll.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ol),this.boundingBox.expandByPoint(ll)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Io);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(ol.addVectors(Ln.min,Ra.min),ll.addVectors(Ln.max,Ra.max),Ln.expandByPoint(ol),Ln.expandByPoint(ll)):(Ln.expandByPoint(Ra.min),Ln.expandByPoint(Ra.max))}Ln.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)xi.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(e,c),xi.add(ys)),r=Math.max(r,i.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new j,l[N]=new j;const d=new j,u=new j,f=new j,h=new ke,m=new ke,_=new ke,g=new j,p=new j;function x(N,C,P){c[N]=c[C]=c[P]=1,d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,P),h.fromBufferAttribute(s,N),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,P),u.sub(d),f.sub(d),m.sub(h),_.sub(h);const R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(R),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(R),o[N].add(g),o[C].add(g),o[P].add(g),l[N].add(p),l[C].add(p),l[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,C=S.length;N<C;++N){const P=S[N],R=P.start,I=P.count;for(let G=R,B=Math.min(e.count,R+I);G<B;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const M=new j,b=new j,w=new j,v=new j;function E(N){w.fromBufferAttribute(r,N),v.copy(w);const C=o[N];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),b.crossVectors(v,C);const R=b.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,R)}for(let N=0,C=i.count;N<C;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Nn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,d=new j,u=new j;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=n.count;f<h;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)xi.fromBufferAttribute(e,n),xi.normalize(),e.setXYZ(n,xi.x,xi.y,xi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let h=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?h=l[_]*o.data.stride+o.offset:h=l[_]*d;for(let p=0;p<d;p++)f[m++]=c[h++]}return new Nn(f,d,u)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new hn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],h=e(f,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const h=c[u];d.push(h.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qu=new j,S1=new j,y1=new Ve;class Bi{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Qu.subVectors(i,n).cross(S1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Qu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||y1.getNormalMatrix(e),r=this.coplanarPoint(Qu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let M1=0;class Uo extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=Ya,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Z_,this.blendDst=J_,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=GE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Du,this.stencilZFail=Du,this.stencilZPass=Du,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){ze(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ze(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ui=new j,ed=new j,cl=new j,ul=new j;class wv{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ui.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,n),Ui.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ed.copy(e).add(n).multiplyScalar(.5),cl.copy(n).sub(e).normalize(),ul.copy(this.origin).sub(ed);const s=e.distanceTo(n)*.5,a=-this.direction.dot(cl),o=ul.dot(this.direction),l=-ul.dot(cl),c=ul.lengthSq(),d=Math.abs(1-a*a);let u,f,h,m;if(d>0)if(u=a*l-o,f=a*o-l,m=s*d,u>=0)if(f>=-m)if(f<=m){const _=1/d;u*=_,f*=_,h=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ed).addScaledVector(cl,f),h}intersectSphere(e,n){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);const i=Ui.dot(this.direction),r=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=n.x-a.x,_=n.y-a.y,g=n.z-a.z,p=i.x-a.x,x=i.y-a.y,S=i.z-a.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(d);let v,E,N,C,P,R,I,G,B,k,z,F;if(M>=b&&M>=w?(N=l,R=u,B=m,F=p,l>=0?(v=c,E=d,C=f,P=h,I=_,G=g,k=x,z=S):(v=d,E=c,C=h,P=f,I=g,G=_,k=S,z=x)):b>=w?(N=c,R=f,B=_,F=x,c>=0?(v=d,E=l,C=h,P=u,I=g,G=m,k=S,z=p):(v=l,E=d,C=u,P=h,I=m,G=g,k=p,z=S)):(N=d,R=h,B=g,F=S,d>=0?(v=l,E=c,C=u,P=f,I=m,G=_,k=p,z=x):(v=c,E=l,C=f,P=u,I=_,G=m,k=x,z=p)),N===0)return null;const H=v/N,W=E/N,ee=1/N,re=C-H*R,ne=P-W*R,X=I-H*B,oe=G-W*B,ie=k-H*F,le=z-W*F,fe=ie*oe-le*X,Re=re*le-ne*ie,rt=X*ne-oe*re;if(r){if(fe<0||Re<0||rt<0)return null}else if((fe<0||Re<0||rt<0)&&(fe>0||Re>0||rt>0))return null;const be=fe+Re+rt;if(be===0)return null;const He=ee*(fe*R+Re*B+rt*F);return(be>0?He<0:He>0)?null:this.at(He/be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class E1 extends Uo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=Q_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ag=new mt,Br=new wv,dl=new Io,Rg=new j,fl=new j,hl=new j,pl=new j,Cg=new j,Pg=new j,Ng=new j,ml=new ke,gl=new ke,xl=new ke,td=new wt,_l=new wt,Dg=new j,vl=new j;class xt extends Hn{constructor(e=new hn,n=new E1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){_l.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(td.fromBufferAttribute(a[c],n),o?_l.addScaledVector(td,u):_l.addScaledVector(td.sub(i),u))}i.add(_l)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(dl.containsPoint(Br.origin)===!1&&(Br.intersectSphere(dl,Rg)===null||Br.origin.distanceToSquared(Rg)>(e.far-e.near)**2))&&(Ag.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Ag),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),S=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,b=S;M<b;M+=3){const w=o.getX(M),v=o.getX(M+1),E=o.getX(M+2);r=Sl(this,p,e,i,c,d,u,w,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(o.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);r=Sl(this,a,e,i,c,d,u,x,S,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let M=x,b=S;M<b;M+=3){const w=M,v=M+1,E=M+2;r=Sl(this,p,e,i,c,d,u,w,v,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=m,p=_;g<p;g+=3){const x=g,S=g+1,M=g+2;r=Sl(this,a,e,i,c,d,u,x,S,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function w1(t,e,n,i,r,s,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===is,o),l===null)return null;vl.copy(o),vl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(vl);return c<n.near||c>n.far?null:{distance:c,point:vl.clone(),object:t}}function Sl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,fl),t.getVertexAttribute("position",l,hl),t.getVertexAttribute("position",c,pl);const d=w1(t,e,n,i,fl,hl,pl,Dg);if(d){const u=new j;fr.getBarycoord(Dg,fl,hl,pl,u),r&&(t.getVertexAttribute("uv",o,ml),t.getVertexAttribute("uv",l,gl),t.getVertexAttribute("uv",c,xl),d.uv=new ke().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),s&&(t.getVertexAttribute("uv1",o,ml),t.getVertexAttribute("uv1",l,gl),t.getVertexAttribute("uv1",c,xl),d.uv1=new ke().addScaledVector(ml,u.x).addScaledVector(gl,u.y).addScaledVector(xl,u.z)),a&&(t.getVertexAttribute("normal",o,Cg),t.getVertexAttribute("normal",l,Pg),t.getVertexAttribute("normal",c,Ng),d.normal=new j().addScaledVector(Cg,u.x).addScaledVector(Pg,u.y).addScaledVector(Ng,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new j,materialIndex:0};fr.getNormal(fl,hl,pl,f.normal),d.face=f,d.barycoord=u}return d}class bv extends _n{constructor(e=null,n=1,i=1,r,s,a,o,l,c=It,d=It,u,f){super(null,a,o,l,c,d,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lg extends Nn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new mt,Ig=new mt,yl=[],Ug=new us,b1=new mt,Ca=new xt,Pa=new Io;class Tv extends xt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Lg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,b1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ms),Ug.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Ug)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Io),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ms),Pa.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),Ig.multiplyMatrices(i,Ms),Ca.matrixWorld=Ig,Ca.raycast(e,yl);for(let a=0,o=yl.length;a<o;a++){const l=yl[a];l.instanceId=s,l.object=this,n.push(l)}yl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Lg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new bv(new Float32Array(r*this.count),r,this.count,hp,Yn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const zr=new Io,T1=new ke(.5,.5),Ml=new j;class yo{constructor(e=new Bi,n=new Bi,i=new Bi,r=new Bi,s=new Bi,a=new Bi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=di,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],f=s[6],h=s[7],m=s[8],_=s[9],g=s[10],p=s[11],x=s[12],S=s[13],M=s[14],b=s[15];if(r[0].setComponents(c-a,h-d,p-m,b-x).normalize(),r[1].setComponents(c+a,h+d,p+m,b+x).normalize(),r[2].setComponents(c+o,h+u,p+_,b+S).normalize(),r[3].setComponents(c-o,h-u,p-_,b-S).normalize(),i)r[4].setComponents(l,f,g,M).normalize(),r[5].setComponents(c-l,h-f,p-g,b-M).normalize();else if(r[4].setComponents(c-l,h-f,p-g,b-M).normalize(),n===di)r[5].setComponents(c+l,h+f,p+g,b+M).normalize();else if(n===So)r[5].setComponents(l,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);const n=T1.distanceTo(e.center);return zr.radius=.7071067811865476+n,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ml.x=r.normal.x>0?e.max.x:e.min.x,Ml.y=r.normal.y>0?e.max.y:e.min.y,Ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fg=new mt;class Sp{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new yo),i[r].setFromProjectionMatrix(Fg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new yo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Sp().copy(this)}}class Av extends _n{constructor(e=[],n=Tr,i,r,s,a,o,l,c,d){super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends _n{constructor(e,n,i=Ci,r,s,a,o=It,l=It,c,d=Qi,u=1){if(d!==Qi&&d!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:u};super(f,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Rv extends la{constructor(e,n=Ci,i=Tr,r,s,a=It,o=It,l,c=Qi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cv extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Gn extends hn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,h=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(u,2));function m(_,g,p,x,S,M,b,w,v,E,N){const C=M/v,P=b/E,R=M/2,I=b/2,G=w/2,B=v+1,k=E+1;let z=0,F=0;const H=new j;for(let W=0;W<k;W++){const ee=W*P-I;for(let re=0;re<B;re++){const ne=re*C-R;H[_]=ne*x,H[g]=ee*S,H[p]=G,c.push(H.x,H.y,H.z),H[_]=0,H[g]=0,H[p]=w>0?1:-1,d.push(H.x,H.y,H.z),u.push(re/v),u.push(1-W/E),z+=1}}for(let W=0;W<E;W++)for(let ee=0;ee<v;ee++){const re=f+ee+B*W,ne=f+ee+B*(W+1),X=f+(ee+1)+B*(W+1),oe=f+(ee+1)+B*W;l.push(re,ne,oe),l.push(ne,X,oe),F+=6}o.addGroup(h,F,N),h+=F,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zs extends hn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],f=[],h=[];let m=0;const _=[],g=i/2;let p=0;x(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(h,2));function x(){const M=new j,b=new j;let w=0;const v=(n-e)/i;for(let E=0;E<=s;E++){const N=[],C=E/s,P=C*(n-e)+e;for(let R=0;R<=r;R++){const I=R/r,G=I*l+o,B=Math.sin(G),k=Math.cos(G);b.x=P*B,b.y=-C*i+g,b.z=P*k,u.push(b.x,b.y,b.z),M.set(B,v,k).normalize(),f.push(M.x,M.y,M.z),h.push(I,1-C),N.push(m++)}_.push(N)}for(let E=0;E<r;E++)for(let N=0;N<s;N++){const C=_[N][E],P=_[N+1][E],R=_[N+1][E+1],I=_[N][E+1];(e>0||N!==0)&&(d.push(C,P,I),w+=3),(n>0||N!==s-1)&&(d.push(P,R,I),w+=3)}c.addGroup(p,w,0),p+=w}function S(M){const b=m,w=new ke,v=new j;let E=0;const N=M===!0?e:n,C=M===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*C,0),f.push(0,C,0),h.push(.5,.5),m++;const P=m;for(let R=0;R<=r;R++){const G=R/r*l+o,B=Math.cos(G),k=Math.sin(G);v.x=N*k,v.y=g*C,v.z=N*B,u.push(v.x,v.y,v.z),f.push(0,C,0),w.x=B*.5+.5,w.y=k*.5*C+.5,h.push(w.x,w.y),m++}for(let R=0;R<r;R++){const I=b+R,G=P+R;M===!0?d.push(G,G+1,I):d.push(G+1,G,I),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function A1(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=Pv(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=D1(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let d=o,u=l;for(let f=n;f<r;f+=n){const h=t[f],m=t[f+1];h<o&&(o=h),m<l&&(l=m),h>d&&(d=h),m>u&&(u=m)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return Mo(s,a,n,o,l,c,0),a}function Pv(t,e,n,i,r){let s;if(r===V1(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=kg(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=kg(a/i|0,t[a],t[a+1],s);return s&&ca(s,s.next)&&(wo(s),s=s.next),s}function as(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ca(n,n.next)||Ct(n.prev,n,n.next)===0)){if(wo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Mo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&k1(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?C1(t,i,r,s):R1(t)){e.push(l.i,t.i,c.i),wo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=P1(as(t),e),Mo(t,e,n,i,r,s,2)):a===2&&N1(t,e,n,i,r,s):Mo(as(t),e,n,i,r,s,1);break}}}function R1(t){const e=t.prev,n=t,i=t.next;if(Ct(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,d=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=d&&m.x<=f&&m.y>=u&&m.y<=h&&ka(r,o,s,l,a,c,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function C1(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Ct(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,f=a.y,h=Math.min(o,l,c),m=Math.min(d,u,f),_=Math.max(o,l,c),g=Math.max(d,u,f),p=ih(h,m,e,n,i),x=ih(_,g,e,n,i);let S=t.prevZ,M=t.nextZ;for(;S&&S.z>=p&&M&&M.z<=x;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&ka(o,d,l,u,c,f,S.x,S.y)&&Ct(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=h&&M.x<=_&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ka(o,d,l,u,c,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&ka(o,d,l,u,c,f,S.x,S.y)&&Ct(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=m&&M.y<=g&&M!==r&&M!==a&&ka(o,d,l,u,c,f,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function P1(t,e){let n=t;do{const i=n.prev,r=n.next.next;!ca(i,r)&&Dv(i,n,n.next,r)&&Eo(i,r)&&Eo(r,i)&&(e.push(i.i,n.i,r.i),wo(n),wo(n.next),n=t=r),n=n.next}while(n!==t);return as(n)}function N1(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z1(a,o)){let l=Lv(a,o);a=as(a,a.next),l=as(l,l.next),Mo(a,e,n,i,r,s,0),Mo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function D1(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=Pv(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(B1(c))}r.sort(L1);for(let s=0;s<r.length;s++)n=I1(r[s],n);return n}function L1(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function I1(t,e){const n=U1(t,e);if(!n)return e;const i=Lv(n,t);return as(i,i.next),as(n,n.next)}function U1(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(ca(t,n))return n;do{if(ca(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Nv(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);Eo(n,t)&&(u<d||u===d&&(n.x>a.x||n.x===a.x&&F1(a,n)))&&(a=n,d=u)}n=n.next}while(n!==o);return a}function F1(t,e){return Ct(t.prev,t,e.prev)<0&&Ct(e.next,t,t.next)<0}function k1(t,e,n,i){let r=t;do r.z===0&&(r.z=ih(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,O1(r)}function O1(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function ih(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function B1(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Nv(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ka(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Nv(t,e,n,i,r,s,a,o)}function z1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!H1(t,e)&&(Eo(t,e)&&Eo(e,t)&&G1(t,e)&&(Ct(t.prev,t,e.prev)||Ct(t,e.prev,e))||ca(t,e)&&Ct(t.prev,t,t.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ca(t,e){return t.x===e.x&&t.y===e.y}function Dv(t,e,n,i){const r=wl(Ct(t,e,n)),s=wl(Ct(t,e,i)),a=wl(Ct(n,i,t)),o=wl(Ct(n,i,e));return!!(r!==s&&a!==o||r===0&&El(t,n,e)||s===0&&El(t,i,e)||a===0&&El(n,t,i)||o===0&&El(n,e,i))}function El(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function wl(t){return t>0?1:t<0?-1:0}function H1(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Dv(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Eo(t,e){return Ct(t.prev,t,t.next)<0?Ct(t,e,t.next)>=0&&Ct(t,t.prev,e)>=0:Ct(t,e,t.prev)<0||Ct(t,t.next,e)<0}function G1(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Lv(t,e){const n=rh(t.i,t.x,t.y),i=rh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function kg(t,e,n,i){const r=rh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function wo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function rh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V1(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class W1{static triangulate(e,n,i=2){return A1(e,n,i)}}class yp{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return yp.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Og(e),Bg(i,e);let a=e.length;n.forEach(Og);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Bg(i,n[l]);const o=W1.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Og(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Bg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Jc extends hn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,u=e/o,f=n/l,h=[],m=[],_=[],g=[];for(let p=0;p<d;p++){const x=p*f-a;for(let S=0;S<c;S++){const M=S*u-s;m.push(M,-x,0),_.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const S=x+c*p,M=x+c*(p+1),b=x+1+c*(p+1),w=x+1+c*p;h.push(S,M,w),h.push(M,b,w)}this.setIndex(h),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qc extends hn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new j,f=new j,h=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const x=[],S=p/i,M=a+S*o,b=e*Math.cos(M),w=Math.sqrt(e*e-b*b);let v=0;p===0&&a===0?v=.5/n:p===i&&l===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const N=E/n,C=r+N*s;u.x=-w*Math.cos(C),u.y=b,u.z=w*Math.sin(C),m.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),g.push(N+v,1-S),x.push(c++)}d.push(x)}for(let p=0;p<i;p++)for(let x=0;x<n;x++){const S=d[p][x+1],M=d[p][x],b=d[p+1][x],w=d[p+1][x+1];(p!==0||a>0)&&h.push(S,M,w),(p!==i-1||l<Math.PI)&&h.push(M,b,w)}this.setIndex(h),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mp extends hn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],d=[],u=[],f=new j,h=new j,m=new j;for(let _=0;_<=i;_++){const g=a+_/i*o;for(let p=0;p<=r;p++){const x=p/r*s;h.x=(e+n*Math.cos(g))*Math.cos(x),h.y=(e+n*Math.cos(g))*Math.sin(x),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(h,f).normalize(),d.push(m.x,m.y,m.z),u.push(p/r),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){const p=(r+1)*_+g-1,x=(r+1)*(_-1)+g-1,S=(r+1)*(_-1)+g,M=(r+1)*_+g;l.push(p,x,M),l.push(x,S,M)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ua(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(zg(r))r.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(zg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=ua(t[n]);for(const r in i)e[r]=i[r]}return e}function zg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function j1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Iv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const X1={clone:ua,merge:mn};var K1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class os extends Uo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K1,this.fragmentShader=$1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=j1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Y1 extends os{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class $i extends Uo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class q1 extends Uo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Z1 extends Uo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hg={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Gg(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Gg(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Gg(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class J1{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){const h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Q1=new J1;class Ep{constructor(e){this.manager=e!==void 0?e:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ep.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class ew extends Error{constructor(e,n){super(e),this.response=n}}class tw extends Ep{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Hg.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:n,onProgress:i,onError:r});return}Fi[e]=[],Fi[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Fi[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,m=h!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:S,value:M})=>{if(S)p.close();else{_+=M.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:h});for(let w=0,v=d.length;w<v;w++){const E=d[w];E.onProgress&&E.onProgress(b)}p.enqueue(M),x()}},S=>{p.error(S)})}}});return new Response(g)}else throw new ew(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(m=>h.decode(m))}}}).then(c=>{Hg.add(`file:${e}`,c);const d=Fi[e];delete Fi[e];for(let u=0,f=d.length;u<f;u++){const h=d[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{const d=Fi[e];if(d===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let u=0,f=d.length;u<f;u++){const h=d[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Uv extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Fv extends Uv{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const nd=new mt,Vg=new j,Wg=new j;class nw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Vg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vg),Wg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Wg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===So||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const bl=new j,Tl=new Ar,_i=new j;class kv extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,Tl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Tl,_i.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(bl,Tl,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Tl,_i.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ar=new j,jg=new ke,Xg=new ke;class $n extends kv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=th*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return th*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,n){return this.getViewBounds(e,jg,Xg),n.subVectors(Xg,jg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ql*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ov extends kv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class iw extends nw{constructor(){super(new Ov(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends Uv{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new iw}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Es=-90,ws=1;class wp extends Hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(Es,ws,e,n);r.layers=this.layers,this.add(r);const s=new $n(Es,ws,e,n);s.layers=this.layers,this.add(s);const a=new $n(Es,ws,e,n);a.layers=this.layers,this.add(a);const o=new $n(Es,ws,e,n);o.layers=this.layers,this.add(o);const l=new $n(Es,ws,e,n);l.layers=this.layers,this.add(l);const c=new $n(Es,ws,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===So)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(u,f,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class rw extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class sw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ze("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class Kg{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class aw extends Dr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function $g(t,e,n,i){const r=ow(i);switch(n){case fv:return t*e;case hp:return t*e/r.components*r.byteLength;case pp:return t*e/r.components*r.byteLength;case ss:return t*e*2/r.components*r.byteLength;case mp:return t*e*2/r.components*r.byteLength;case hv:return t*e*3/r.components*r.byteLength;case wi:return t*e*4/r.components*r.byteLength;case gp:return t*e*4/r.components*r.byteLength;case Xl:case Kl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $l:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bf:case Af:return Math.max(t,16)*Math.max(e,8)/4;case wf:case Tf:return Math.max(t,8)*Math.max(e,8)/2;case Rf:case Cf:case Nf:case Df:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Pf:case Ac:case Lf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case If:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Uf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ff:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case kf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Of:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case zf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Hf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Gf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Vf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Wf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case jf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Kf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case $f:case Yf:case qf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Zf:case Jf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Rc:case Qf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function ow(t){switch(t){case kn:case lv:return{byteLength:1,components:1};case vo:case cv:case Pi:return{byteLength:2,components:1};case dp:case fp:return{byteLength:2,components:4};case Ci:case up:case Yn:return{byteLength:4,components:1};case uv:case dv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cp}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bv(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function lw(t){const e=new WeakMap;function n(l,c){const d=l.array,u=l.usage,f=d.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=t.HALF_FLOAT;else if(d instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=t.SHORT;else if(d instanceof Uint32Array)m=t.UNSIGNED_INT;else if(d instanceof Int32Array)m=t.INT;else if(d instanceof Int8Array)m=t.BYTE;else if(d instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,d){const u=c.array,f=c.updateRanges;if(t.bindBuffer(d,l),f.length===0)t.bufferSubData(d,0,u);else{f.sort(r);let h=0;for(let m=1;m<f.length;m++){const _=f[h],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++h,f[h]=g)}f.length=h+1;for(let m=0,_=f.length;m<_;m++){const g=f[m];t.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:s,remove:a,update:o}}var cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uw=`#ifdef USE_ALPHAHASH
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
#endif`,dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xw=`#ifdef USE_BATCHING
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
#endif`,_w=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mw=`#ifdef USE_IRIDESCENCE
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
#endif`,Ew=`#ifdef USE_BUMPMAP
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
#endif`,ww=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Aw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dw=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Lw=`vec3 transformedNormal = objectNormal;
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
#endif`,Iw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ow="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gw=`#ifdef USE_ENVMAP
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
#endif`,Vw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ww=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$w=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,eb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,ab=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,ob=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ub=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_b=`#if defined( USE_POINTS_UV )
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
#endif`,vb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wb=`#ifdef USE_MORPHTARGETS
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
#endif`,bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nb=`#ifdef USE_NORMALMAP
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
#endif`,Db=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ib=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Xb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Kb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,$b=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,qb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nT=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iT=`#ifdef USE_TRANSMISSION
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
#endif`,rT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,sT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,oT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cT=`uniform sampler2D t2D;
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
}`,uT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pT=`#include <common>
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
}`,mT=`#if DEPTH_PACKING == 3200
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
}`,gT=`#define DISTANCE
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
}`,xT=`#define DISTANCE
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
void main() {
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
}`,_T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`uniform float scale;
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
}`,yT=`uniform vec3 diffuse;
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
}`,MT=`#include <common>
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
}`,ET=`uniform vec3 diffuse;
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
}`,wT=`#define LAMBERT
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
}`,bT=`#define LAMBERT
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
}`,TT=`#define MATCAP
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
}`,AT=`#define MATCAP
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
}`,RT=`#define NORMAL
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
}`,CT=`#define NORMAL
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
}`,PT=`#define PHONG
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
}`,NT=`#define PHONG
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
}`,DT=`#define STANDARD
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
}`,LT=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,IT=`#define TOON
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
}`,UT=`#define TOON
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
}`,FT=`uniform float size;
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
}`,kT=`uniform vec3 diffuse;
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
}`,OT=`#include <common>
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
}`,BT=`uniform vec3 color;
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
}`,zT=`uniform float rotation;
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
}`,HT=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:cw,alphahash_pars_fragment:uw,alphamap_fragment:dw,alphamap_pars_fragment:fw,alphatest_fragment:hw,alphatest_pars_fragment:pw,aomap_fragment:mw,aomap_pars_fragment:gw,batching_pars_vertex:xw,batching_vertex:_w,begin_vertex:vw,beginnormal_vertex:Sw,bsdfs:yw,iridescence_fragment:Mw,bumpmap_pars_fragment:Ew,clipping_planes_fragment:ww,clipping_planes_pars_fragment:bw,clipping_planes_pars_vertex:Tw,clipping_planes_vertex:Aw,color_fragment:Rw,color_pars_fragment:Cw,color_pars_vertex:Pw,color_vertex:Nw,common:Dw,defaultnormal_vertex:Lw,displacementmap_pars_vertex:Iw,displacementmap_vertex:Uw,emissivemap_fragment:Fw,emissivemap_pars_fragment:kw,colorspace_fragment:Ow,colorspace_pars_fragment:Bw,envmap_fragment:zw,envmap_common_pars_fragment:Hw,envmap_pars_fragment:Gw,envmap_pars_vertex:Vw,envmap_physical_pars_fragment:eb,envmap_vertex:Ww,fog_vertex:jw,fog_pars_vertex:Xw,fog_fragment:Kw,fog_pars_fragment:$w,gradientmap_pars_fragment:Yw,lightmap_pars_fragment:qw,lights_lambert_fragment:Zw,lights_lambert_pars_fragment:Jw,lights_pars_begin:Qw,lights_toon_fragment:tb,lights_toon_pars_fragment:nb,lights_phong_fragment:ib,lights_phong_pars_fragment:rb,lights_physical_fragment:sb,lights_physical_pars_fragment:ab,lights_fragment_begin:ob,lights_fragment_maps:lb,lights_fragment_end:cb,lightprobes_pars_fragment:ub,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:fb,logdepthbuf_pars_vertex:hb,logdepthbuf_vertex:pb,map_fragment:mb,map_pars_fragment:gb,map_particle_fragment:xb,map_particle_pars_fragment:_b,metalnessmap_fragment:vb,metalnessmap_pars_fragment:Sb,morphinstance_vertex:yb,morphcolor_vertex:Mb,morphnormal_vertex:Eb,morphtarget_pars_vertex:wb,morphtarget_vertex:bb,normal_fragment_begin:Tb,normal_fragment_maps:Ab,normal_pars_fragment:Rb,normal_pars_vertex:Cb,normal_vertex:Pb,normalmap_pars_fragment:Nb,clearcoat_normal_fragment_begin:Db,clearcoat_normal_fragment_maps:Lb,clearcoat_pars_fragment:Ib,iridescence_pars_fragment:Ub,opaque_fragment:Fb,packing:kb,premultiplied_alpha_fragment:Ob,project_vertex:Bb,dithering_fragment:zb,dithering_pars_fragment:Hb,roughnessmap_fragment:Gb,roughnessmap_pars_fragment:Vb,shadowmap_pars_fragment:Wb,shadowmap_pars_vertex:jb,shadowmap_vertex:Xb,shadowmask_pars_fragment:Kb,skinbase_vertex:$b,skinning_pars_vertex:Yb,skinning_vertex:qb,skinnormal_vertex:Zb,specularmap_fragment:Jb,specularmap_pars_fragment:Qb,tonemapping_fragment:eT,tonemapping_pars_fragment:tT,transmission_fragment:nT,transmission_pars_fragment:iT,uv_pars_fragment:rT,uv_pars_vertex:sT,uv_vertex:aT,worldpos_vertex:oT,background_vert:lT,background_frag:cT,backgroundCube_vert:uT,backgroundCube_frag:dT,cube_vert:fT,cube_frag:hT,depth_vert:pT,depth_frag:mT,distance_vert:gT,distance_frag:xT,equirect_vert:_T,equirect_frag:vT,linedashed_vert:ST,linedashed_frag:yT,meshbasic_vert:MT,meshbasic_frag:ET,meshlambert_vert:wT,meshlambert_frag:bT,meshmatcap_vert:TT,meshmatcap_frag:AT,meshnormal_vert:RT,meshnormal_frag:CT,meshphong_vert:PT,meshphong_frag:NT,meshphysical_vert:DT,meshphysical_frag:LT,meshtoon_vert:IT,meshtoon_frag:UT,points_vert:FT,points_frag:kT,shadow_vert:OT,shadow_frag:BT,sprite_vert:zT,sprite_frag:HT};class bp extends Ri{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Av(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new os({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Ys});s.uniforms.tEquirect.value=n;const a=new xt(r,s),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Tn),new wp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class zv{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new wp(1,10,null),this._boxMesh=new xt(new Gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Tr||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Dc(t,e,n){return new bp(t,{minFilter:aa,generateMipmaps:e,type:Pi,colorSpace:Cc,depthBuffer:n})}function pa(t,e,n){return new os({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:Pn,blending:Ys,depthTest:!1,depthWrite:!1})}function Yg(t){return pa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function qg(t){return pa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const GT=256,Zg=256,VT=512;class WT{constructor(e){this._cubeMapGenerator=new zv(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(nh(6/s),16),GT),o=Math.min(2*a,Zg),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Dc(a,!1,!1),i.texture.minFilter=Tn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jT());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Tr||e.mapping===rs?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(nh(r),Zg),VT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function jT(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Ee={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},yi={basic:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:mn([Ee.points,Ee.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:mn([Ee.common,Ee.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:mn([Ee.sprite,Ee.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:mn([Ee.lights,Ee.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};yi.physical={uniforms:mn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Al={r:0,b:0,g:0},XT=new mt,Hv=new Ve;Hv.set(-1,0,0,0,1,0,0,0,1);function KT(t,e,n,i,r,s){const a=new Ye(0);let o=r===!0?0:1,l,c,d=null,u=0,f=null,h=new WeakMap,m=null;function _(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){const v=w.mapping;(v===Tr||v===rs||v===Wl||v===jl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(b):w=e.get(w)}return w}function g(b){const w=b.background;let v=h.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},h.set(b,v));const E=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==E){const N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new WT(t)),v.renderTarget=m.fromTexture(w,E,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function p(b){let w=!1;const v=_(b);v===null?S(a,o):v&&v.isColor&&(S(v,1),w=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(b,w){const v=_(w);v&&v.isCubeTexture?(c===void 0&&(c=new xt(new Gn(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:ua(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(XT.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hv),c.material.toneMapped=it.getTransfer(v.colorSpace)!==ft,(d!==v||u!==v.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new xt(new Jc(2,2),new os({name:"BackgroundMaterial",uniforms:ua(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=it.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,w){b.getRGB(Al,Iv(t)),n.buffers.color.setClear(Al.r,Al.g,Al.b,w,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:p,addToRenderList:x,dispose:M}}function $T(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(P,R,I,G,B){let k=!1;const z=u(P,G,I,R);s!==z&&(s=z,c(s.object)),k=h(P,G,I,B),k&&m(P,G,I,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,M(P,R,I,G),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function d(P){return t.deleteVertexArray(P)}function u(P,R,I,G){const B=G.wireframe===!0;let k=i[R.id];k===void 0&&(k={},i[R.id]=k);const z=P.isInstancedMesh===!0?P.id:0;let F=k[z];F===void 0&&(F={},k[z]=F);let H=F[I.id];H===void 0&&(H={},F[I.id]=H);let W=H[B];return W===void 0&&(W=f(l()),H[B]=W),W}function f(P){const R=[],I=[],G=[];for(let B=0;B<n;B++)R[B]=0,I[B]=0,G[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:G,object:P,attributes:{},index:null}}function h(P,R,I,G){const B=s.attributes,k=R.attributes;let z=0;const F=I.getAttributes();for(const H in F)if(F[H].location>=0){const ee=B[H];let re=k[H];if(re===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(re=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(re=P.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;z++}return s.attributesNum!==z||s.index!==G}function m(P,R,I,G){const B={},k=R.attributes;let z=0;const F=I.getAttributes();for(const H in F)if(F[H].location>=0){let ee=k[H];ee===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));const re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),B[H]=re,z++}s.attributes=B,s.attributesNum=z,s.index=G}function _(){const P=s.newAttributes;for(let R=0,I=P.length;R<I;R++)P[R]=0}function g(P){p(P,0)}function p(P,R){const I=s.newAttributes,G=s.enabledAttributes,B=s.attributeDivisors;I[P]=1,G[P]===0&&(t.enableVertexAttribArray(P),G[P]=1),B[P]!==R&&(t.vertexAttribDivisor(P,R),B[P]=R)}function x(){const P=s.newAttributes,R=s.enabledAttributes;for(let I=0,G=R.length;I<G;I++)R[I]!==P[I]&&(t.disableVertexAttribArray(I),R[I]=0)}function S(P,R,I,G,B,k,z){z===!0?t.vertexAttribIPointer(P,R,I,B,k):t.vertexAttribPointer(P,R,I,G,B,k)}function M(P,R,I,G){_();const B=G.attributes,k=I.getAttributes(),z=R.defaultAttributeValues;for(const F in k){const H=k[F];if(H.location>=0){let W=B[F];if(W===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),W!==void 0){const ee=W.normalized,re=W.itemSize,ne=e.get(W);if(ne===void 0)continue;const X=ne.buffer,oe=ne.type,ie=ne.bytesPerElement,le=oe===t.INT||oe===t.UNSIGNED_INT||W.gpuType===up;if(W.isInterleavedBufferAttribute){const fe=W.data,Re=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,rt=W.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let be=0;be<H.locationSize;be++)p(H.location+be,fe.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let be=0;be<H.locationSize;be++)g(H.location+be);t.bindBuffer(t.ARRAY_BUFFER,X);for(let be=0;be<H.locationSize;be++)S(H.location+be,re/H.locationSize,oe,ee,Re*ie,(rt+re/H.locationSize*be)*ie,le)}else{if(W.isInstancedBufferAttribute){for(let fe=0;fe<H.locationSize;fe++)p(H.location+fe,W.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<H.locationSize;fe++)g(H.location+fe);t.bindBuffer(t.ARRAY_BUFFER,X);for(let fe=0;fe<H.locationSize;fe++)S(H.location+fe,re/H.locationSize,oe,ee,re*ie,re/H.locationSize*fe*ie,le)}}else if(z!==void 0){const ee=z[F];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(H.location,ee);break;case 3:t.vertexAttrib3fv(H.location,ee);break;case 4:t.vertexAttrib4fv(H.location,ee);break;default:t.vertexAttrib1fv(H.location,ee)}}}}x()}function b(){N();for(const P in i){const R=i[P];for(const I in R){const G=R[I];for(const B in G){const k=G[B];for(const z in k)d(k[z].object),delete k[z];delete G[B]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const R=i[P.id];for(const I in R){const G=R[I];for(const B in G){const k=G[B];for(const z in k)d(k[z].object),delete k[z];delete G[B]}}delete i[P.id]}function v(P){for(const R in i){const I=i[R];for(const G in I){const B=I[G];if(B[P.id]===void 0)continue;const k=B[P.id];for(const z in k)d(k[z].object),delete k[z];delete B[P.id]}}}function E(P){for(const R in i){const I=i[R],G=P.isInstancedMesh===!0?P.id:0,B=I[G];if(B!==void 0){for(const k in B){const z=B[k];for(const F in z)d(z[F].object),delete z[F];delete B[k]}delete I[G],Object.keys(I).length===0&&delete i[R]}}}function N(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function YT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let h=0;h<d;h++)f+=c[h];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function qT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==wi&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==Yn&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(ze("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:w}}function ZT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Bi,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||i!==0||r;return r=f,i=u.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=d(u,f,0)},this.setState=function(u,f,h){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?d(null):c();else{const x=s?0:i,S=x*4;let M=p.clippingState||null;l.value=M,M=d(m,f,S,h);for(let b=0;b!==S;++b)M[b]=n[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,h,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=h+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,M=h;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Jg=256,JT=3,QT=20,Gv=256,Vv=16,e2=3,t2=new j,n2=new Ye;class Lc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zv(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=t2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(n2));const g=new wp(i,r,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Jg,nh(e))}_fromTexture(e,n){e.mapping===Tr||e.mapping===rs?this._setSize(e.image.length===0?Jg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Dc(e,!1,!1),i=Math.log2(e)-JT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i2(),this._integrationMaterial=r2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Vv);for(let a=0;a<=i;a++){const o=Lc.lodToRoughness(a,i);if(a>i-e2)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Gv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=s2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function i2(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r2(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s2(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${QT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function a2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Wl||h===jl)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new bp(m.height);return _.fromEquirectangularTexture(t,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Wl||h===jl,_=h===Tr||h===rs;if(m||_){let g=n.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Lc(t)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Lc(t)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,h){return h===Wl?f.mapping=Tr:h===jl&&(f.mapping=rs),f}function l(f){let h=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(f){const h=f.target;h.removeEventListener("dispose",d);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function o2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Wi("WebGLRenderer: "+i+" extension not supported."),r}}}function l2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function d(m){const _=m.attributes;for(const g in _)e.update(_[g],t.ARRAY_BUFFER)}function u(m){const _=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=_!==null?_.count:g.count-1,S=g.count>=65535?Ev:Mv,M=new S(Math.ceil(x/3)*6,1),b=M.array;if(_!==null){const v=_.array;p=_.version;for(let E=0,N=0;E<x;E+=3){const C=v[E+0],P=v[E+1],R=v[E+2];b[N++]=C,b[N++]=P,b[N++]=P,b[N++]=R,b[N++]=R,b[N++]=C}}else{p=g.version;for(let v=0,E=0;v<x;v+=3){const N=v+0,C=v+1,P=v+2;b[E++]=N,b[E++]=C,b[E++]=C,b[E++]=P,b[E++]=P,b[E++]=N}}M.version=p;const w=s.get(m);w&&e.remove(w),s.set(m,M)}function f(m){const _=s.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&u(m)}else u(m);return s.get(m)}function h(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:f,dispose:h}}function c2(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){t.drawElements(i,f,s,u*a),n.update(f,i,1)}function c(u,f,h){h!==0&&(t.drawElementsInstanced(i,f,s,u*a,h),n.update(f,i,h))}function d(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,h);let _=0;for(let g=0;g<h;g++)_+=f[g];n.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function u2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function d2(t,e,n){const i=new WeakMap,r=new wt;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let N=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*b*4*u),v=new _v(w,M,b,u);v.type=Yn,v.needsUpdate=!0;const E=S*4;for(let C=0;C<u;C++){const P=g[C],R=p[C],I=x[C],G=M*b*4*C;for(let B=0;B<P.count;B++){const k=B*E;h===!0&&(r.fromBufferAttribute(P,B),w[G+k+0]=r.x,w[G+k+1]=r.y,w[G+k+2]=r.z,w[G+k+3]=0),m===!0&&(r.fromBufferAttribute(R,B),w[G+k+4]=r.x,w[G+k+5]=r.y,w[G+k+6]=r.z,w[G+k+7]=0),_===!0&&(r.fromBufferAttribute(I,B),w[G+k+8]=r.x,w[G+k+9]=r.y,w[G+k+10]=r.z,w[G+k+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:v,size:new ke(M,b)},i.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];const m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function f2(t,e,n,i,r){let s=new WeakMap;function a(c){const d=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return f}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const h2={[ev]:"LINEAR_TONE_MAPPING",[tv]:"REINHARD_TONE_MAPPING",[nv]:"CINEON_TONE_MAPPING",[iv]:"ACES_FILMIC_TONE_MAPPING",[sv]:"AGX_TONE_MAPPING",[av]:"NEUTRAL_TONE_MAPPING",[rv]:"CUSTOM_TONE_MAPPING"};function p2(t,e,n,i,r,s){const a=new Ri(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new hn;d.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new kt([0,2,0,0,2,0],2));const u=new Y1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new xt(d,u),h=new Ov(-1,1,1,-1,0,1);let m=null,_=null,g=!1,p,x=null,S=[],M=!1,b=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let E=0;E<S.length;E++){const N=S[E];N.setSize&&N.setSize(w,v)}},this.setEffects=function(w){S=w,M=S.length>0&&S[0].isRenderPass===!0;const v=a.width,E=a.height;S.length>0&&o===null&&(o=new Ri(v,E,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),l=new Ri(v,E,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));const N=r===!0&&S.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new la(v,E),s===!0&&(c.format=zi,c.type=oa)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<S.length;C++){const P=S[C];P.setSize&&P.setSize(v,E),N&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===Xi&&S.length===0)return!1;if(x=v,v!==null){const E=v.width,N=v.height;(a.width!==E||a.height!==N)&&this.setSize(E,N)}return M===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,g=!0;const v=performance.now(),E=(v-b)/1e3;b=v;let N=a,C=o;for(let P=0;P<S.length;P++){const R=S[P];R.enabled!==!1&&(R.render(w,C,N,E),R.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(m!==w.outputColorSpace||_!==w.toneMapping){m=w.outputColorSpace,_=w.toneMapping,u.defines={},it.getTransfer(m)===ft&&(u.defines.SRGB_TRANSFER="");const P=h2[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(x),w.render(f,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Wv=new _n,jv=new la(1,1),Xv=new Rv(1),Kv=new _v,$v=new l1,Yv=new Av,Qg=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),i0=new Float32Array(4);function ma(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Qg[r];if(s===void 0&&(s=new Float32Array(r),Qg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function eu(t,e){let n=e0[e];n===void 0&&(n=new Int32Array(e),e0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function m2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function x2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function _2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function v2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;i0.set(i),t.uniformMatrix2fv(this.addr,!1,i0),Yt(n,i)}}function S2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;n0.set(i),t.uniformMatrix3fv(this.addr,!1,n0),Yt(n,i)}}function y2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;t0.set(i),t.uniformMatrix4fv(this.addr,!1,t0),Yt(n,i)}}function M2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function E2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function w2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function b2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function T2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function A2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function R2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function C2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function tu(t){return t.version===0&&(t.compareFunction=gv,t.needsUpdate=!0),t}function P2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=tu(jv):s=Wv,n.setTexture2D(e||s,r)}function N2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||$v,r)}function D2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=tu(Xv):s=Yv,n.setTextureCube(e||s,r)}function L2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Kv,r)}function I2(t){switch(t){case 5126:return m2;case 35664:return g2;case 35665:return x2;case 35666:return _2;case 35674:return v2;case 35675:return S2;case 35676:return y2;case 5124:case 35670:return M2;case 35667:case 35671:return E2;case 35668:case 35672:return w2;case 35669:case 35673:return b2;case 5125:return T2;case 36294:return A2;case 36295:return R2;case 36296:return C2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return L2}}function U2(t,e){t.uniform1fv(this.addr,e)}function F2(t,e){const n=ma(e,this.size,2);t.uniform2fv(this.addr,n)}function k2(t,e){const n=ma(e,this.size,3);t.uniform3fv(this.addr,n)}function O2(t,e){const n=ma(e,this.size,4);t.uniform4fv(this.addr,n)}function B2(t,e){const n=ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function z2(t,e){const n=ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function H2(t,e){const n=ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function G2(t,e){t.uniform1iv(this.addr,e)}function V2(t,e){t.uniform2iv(this.addr,e)}function W2(t,e){t.uniform3iv(this.addr,e)}function j2(t,e){t.uniform4iv(this.addr,e)}function X2(t,e){t.uniform1uiv(this.addr,e)}function K2(t,e){t.uniform2uiv(this.addr,e)}function $2(t,e){t.uniform3uiv(this.addr,e)}function Y2(t,e){t.uniform4uiv(this.addr,e)}function q2(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=tu(jv):a=Wv;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Z2(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||$v,s[a])}function J2(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=tu(Xv):a=Yv;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function Q2(t,e,n){const i=this.cache,r=e.length,s=eu(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Kv,s[a])}function eA(t){switch(t){case 5126:return U2;case 35664:return F2;case 35665:return k2;case 35666:return O2;case 35674:return B2;case 35675:return z2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return W2;case 35669:case 35673:return j2;case 5125:return X2;case 36294:return K2;case 36295:return $2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return q2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}class tA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=I2(n.type)}}class nA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=eA(n.type)}}class iA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const id=/(\w+)(\])?(\[|\.)?/g;function r0(t,e){t.seq.push(e),t.map[e.id]=e}function rA(t,e,n){const i=t.name,r=i.length;for(id.lastIndex=0;;){const s=id.exec(i),a=id.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){r0(n,c===void 0?new tA(o,t,e):new nA(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new iA(o),r0(n,u)),n=u}}}class Zl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);rA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function s0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const sA=37297;let aA=0;function oA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const a0=new Ve;function lA(t){it._getMatrix(a0,it.workingColorSpace,t);const e=`mat3( ${a0.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case Pc:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function o0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+oA(t.getShaderSource(e),o)}else return s}function cA(t,e){const n=lA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const uA={[ev]:"Linear",[tv]:"Reinhard",[nv]:"Cineon",[iv]:"ACESFilmic",[sv]:"AgX",[av]:"Neutral",[rv]:"Custom"};function dA(t,e){const n=uA[e];return n===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Rl=new j;function fA(){it.getLuminanceCoefficients(Rl);const t=Rl.x.toFixed(4),e=Rl.y.toFixed(4),n=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function pA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function mA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Oa(t){return t!==""}function l0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function c0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(t){return t.replace(gA,xA)}function xA(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ah(n)}const _A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(t){return t.replace(_A,vA)}function vA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function d0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const SA={[Vl]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function yA(t){return SA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const MA={[rs]:"ENVMAP_MODE_REFRACTION"};function EA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":MA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wA={[Q_]:"ENVMAP_BLENDING_MULTIPLY",[kE]:"ENVMAP_BLENDING_MIX",[OE]:"ENVMAP_BLENDING_ADD"};function bA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":wA[t.combine]||"ENVMAP_BLENDING_NONE"}function TA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=yA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=EA(n),u=bA(n),f=hA(n),h=pA(s),m=r.createProgram();let _,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(_=[d0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[d0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xi?"#define TONE_MAPPING":"",n.toneMapping!==Xi?$e.tonemapping_pars_fragment:"",n.toneMapping!==Xi?dA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,cA("linearToOutputTexel",n.outputColorSpace),fA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oa).join(`
`)),a=ah(a),a=l0(a,n),a=c0(a,n),o=ah(o),o=l0(o,n),o=c0(o,n),a=u0(a),o=u0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===hg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+_+a,S=p+g+o,M=s0(r,r.VERTEX_SHADER,x),b=s0(r,r.FRAGMENT_SHADER,S);r.attachShader(m,M),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(C){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(m)||"",R=r.getShaderInfoLog(M)||"",I=r.getShaderInfoLog(b)||"",G=P.trim(),B=R.trim(),k=I.trim();let z=!0,F=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,M,b);else{const H=o0(r,M,"vertex"),W=o0(r,b,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+H+`
`+W)}else G!==""?ze("WebGLProgram: Program Info Log:",G):(B===""||k==="")&&(F=!1);F&&(C.diagnostics={runnable:z,programLog:G,vertexShader:{log:B,prefix:_},fragmentShader:{log:k,prefix:g}})}r.deleteShader(M),r.deleteShader(b),v=new Zl(r,m),E=mA(r,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(m,sA)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}let AA=0;class RA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new CA(e),n.set(e,i)),i}}class CA{constructor(e){this.id=AA++,this.code=e,this.usedTimes=0}}function PA(t){return t===ss||t===Ac||t===Rc}function NA(t,e,n,i,r,s){const a=new vv,o=new RA,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,E,N,C,P,R){const I=C.fog,G=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||B,k),F=f[v.type];let H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&ze("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));const W=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=W!==void 0?W.length:0;let re=0;G.morphAttributes.position!==void 0&&(re=1),G.morphAttributes.normal!==void 0&&(re=2),G.morphAttributes.color!==void 0&&(re=3);let ne,X,oe,ie;if(F){const Me=yi[F];ne=Me.vertexShader,X=Me.fragmentShader}else{ne=v.vertexShader,X=v.fragmentShader;const Me=o.getVertexShaderStage(v),Ke=o.getFragmentShaderStage(v);o.update(v,Me,Ke),oe=Me.id,ie=Ke.id}const le=t.getRenderTarget(),fe=t.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,rt=P.isBatchedMesh===!0,be=!!v.map,He=!!v.matcap,ce=!!z,Le=ce&&z.isPMREMTexture===!0,tt=!!v.aoMap,Qe=!!v.lightMap,Ot=!!v.bumpMap&&v.wireframe===!1,lt=!!v.normalMap,St=!!v.displacementMap,yt=!!v.emissiveMap,Ut=!!v.metalnessMap,Tt=!!v.roughnessMap,Ge=v.anisotropy>0,D=v.clearcoat>0,je=v.diffuseRoughness>0,We=v.dispersion>0,nt=v.retroreflectivity>0,xe=v.iridescence>0,pt=v.sheen>0,Ie=v.transmission>0,Fe=Ge&&!!v.anisotropyMap,L=D&&!!v.clearcoatMap,T=D&&!!v.clearcoatNormalMap,K=D&&!!v.clearcoatRoughnessMap,se=je&&!!v.diffuseRoughnessMap,U=xe&&!!v.iridescenceMap,q=xe&&!!v.iridescenceThicknessMap,ae=pt&&!!v.sheenColorMap,Z=pt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,pe=!!v.specularColorMap,Te=!!v.specularIntensityMap,O=Ie&&!!v.transmissionMap,te=Ie&&!!v.thicknessMap,ue=!!v.gradientMap,ge=!!v.alphaMap,Se=v.alphaTest>0,ye=!!v.alphaHash,Oe=!!v.extensions;let de=Xi;v.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(de=t.toneMapping);const Xe=Le?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,De={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:X,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:rt,batchingColor:rt&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:le===null?t.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:be,matcap:He,envMap:ce,envMapMode:ce&&z.mapping,envMapPMREM:Le,envMapMaxLod:Le?Xe.length-1:null,envMapSize:Le?Xe[0].width:null,aoMap:tt,lightMap:Qe,bumpMap:Ot,normalMap:lt,displacementMap:St,emissiveMap:yt,normalMapObjectSpace:lt&&v.normalMapType===HE,normalMapTangentSpace:lt&&v.normalMapType===eh,packedNormalMap:lt&&v.normalMapType===eh&&PA(v.normalMap.format),metalnessMap:Ut,roughnessMap:Tt,anisotropy:Ge,anisotropyMap:Fe,clearcoat:D,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:je,diffuseRoughnessMap:se,dispersion:We,retroreflection:nt,iridescence:xe,iridescenceMap:U,iridescenceThicknessMap:q,sheen:pt,sheenColorMap:ae,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:pe,specularIntensityMap:Te,transmission:Ie,transmissionMap:O,thicknessMap:te,gradientMap:ue,opaque:v.transparent===!1&&v.blending===Ya&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:ye,combine:v.combine,mapUv:be&&h(v.map.channel),aoMapUv:tt&&h(v.aoMap.channel),lightMapUv:Qe&&h(v.lightMap.channel),bumpMapUv:Ot&&h(v.bumpMap.channel),normalMapUv:lt&&h(v.normalMap.channel),displacementMapUv:St&&h(v.displacementMap.channel),emissiveMapUv:yt&&h(v.emissiveMap.channel),metalnessMapUv:Ut&&h(v.metalnessMap.channel),roughnessMapUv:Tt&&h(v.roughnessMap.channel),anisotropyMapUv:Fe&&h(v.anisotropyMap.channel),clearcoatMapUv:L&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:U&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:q&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&h(v.sheenRoughnessMap.channel),specularMapUv:Q&&h(v.specularMap.channel),specularColorMapUv:pe&&h(v.specularColorMap.channel),specularIntensityMapUv:Te&&h(v.specularIntensityMap.channel),transmissionMapUv:O&&h(v.transmissionMap.channel),thicknessMapUv:te&&h(v.thicknessMap.channel),alphaMapUv:ge&&h(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(lt||Ge),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(be||ge),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:re,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:de,decodeVideoTexture:be&&v.map.isVideoTexture===!0&&it.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:yt&&v.emissiveMap.isVideoTexture===!0&&it.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ei,flipSided:v.side===Pn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)E.push(N),E.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(E,v),p(E,v)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const E=f[v.type];let N;if(E){const C=yi[E];N=X1.clone(C.uniforms)}else N=v.uniforms;return N}function S(v,E){let N=d.get(E);return N!==void 0?++N.usedTimes:(N=new TA(t,E,v,r),c.push(N),d.set(E,N)),N}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function DA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function LA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function f0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function h0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,_,g,p){let x=t[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},t[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=m,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function l(f,h,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);const S=o(f,h,m,_,g,p);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):n.push(S)}function c(f,h,m,_,g,p){const x=o(f,h,m,_,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function d(f,h){n.length>1&&n.sort(f||LA),i.length>1&&i.sort(h||f0),r.length>1&&r.sort(h||f0)}function u(){for(let f=e,h=t.length;f<h;f++){const m=t[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function IA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new h0,t.set(i,[a])):r>=s.length?(a=new h0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function UA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new j,color:new Ye};break;case"SpotLight":n={position:new j,direction:new j,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let kA=0;function OA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BA(t){const e=new UA,n=FA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new mt,a=new mt;function o(c){let d=0,u=0,f=0,h=0,m=0,_=0,g=0,p=0,x=0,S=0,M=0,b=0,w=0,v=0,E=0,N=0;c.sort(OA);for(let P=0,R=c.length;P<R;P++){const I=c[P],G=I.color,B=I.intensity,k=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ss?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=G.r*B,u+=G.g*B,f+=G.b*B;else if(I.isSunLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,W=n.get(I);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=z;const ee=H.getViewportCount();for(let re=0;re<ee;re++)i.sunShadowMatrix[_+re]=H.getMatrix(re),i.sunShadowCascade[_+re]=H._cascadeData[re];_+=ee,m++}i.sun[h]=F,h++}else if(I.isDirectionalLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,W=n.get(I);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=I.shadow.matrix,b++}i.directional[g]=F,g++}else if(I.isSpotLight){const F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(G).multiplyScalar(B),F.distance=k,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,i.spot[x]=F;const H=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,H.updateMatrices(I),I.castShadow&&N++),i.spotLightMatrix[x]=H.matrix,I.castShadow){const W=n.get(I);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=z,v++}x++}else if(I.isRectAreaLight){const F=e.get(I);F.color.copy(G).multiplyScalar(B),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=F,S++}else if(I.isPointLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const H=I.shadow,W=n.get(I);W.shadowIntensity=H.intensity,W.shadowBias=H.bias,W.shadowNormalBias=H.normalBias,W.shadowRadius=H.radius,W.shadowMapSize=H.mapSize,W.shadowCameraNear=H.camera.near,W.shadowCameraFar=H.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=F,p++}else if(I.isHemisphereLight){const F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(B),F.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[M]=F,M++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const C=i.hash;(C.sunLength!==h||C.directionalLength!==g||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==b||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==E)&&(i.sun.length=h,i.directional.length=g,i.spot.length=x,i.rectArea.length=S,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,C.sunLength=h,C.directionalLength=g,C.pointLength=p,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=b,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=E,i.version=kA++)}function l(c,d){let u=0,f=0,h=0,m=0,_=0,g=0;const p=d.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const M=c[x];if(M.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),f++}else if(M.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const b=i.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(M.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),h++}else if(M.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function p0(t){const e=new BA(t),n=[],i=[],r=[];function s(u){d.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(n,u)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new p0(t),e.set(r,[o])):s>=a.length?(o=new p0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const HA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GA=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,VA=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],WA=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],m0=new mt,Na=new j,rd=new j;function jA(t,e,n){let i=new yo;const r=new ke,s=new ke,a=new wt,o=new q1,l=new Z1,c={},d=n.maxTextureSize,u={[is]:Pn,[Pn]:is,[Ei]:Ei},f=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:HA,fragmentShader:GA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new xt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let p=this.type;this.render=function(w,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===q_&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vl);const N=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),R=t.state;R.setBlending(Ys),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const I=p!==this.type;I&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(B=>B.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,B=w.length;G<B;G++){const k=w[G],z=k.shadow;if(z===void 0){ze("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const F=z.getFrameExtents();r.multiply(F),s.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/F.x),r.x=s.x*F.x,z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/F.y),r.y=s.y*F.y,z.mapSize.y=s.y));const H=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fa){if(k.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ri(r.x,r.y,{format:ss,type:Pi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new la(r.x,r.y,Yn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=Qi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else k.isPointLight?(z.map=new bp(r.x),z.map.depthTexture=new Rv(r.x,Ci)):(z.map=new Ri(r.x,r.y),z.map.depthTexture=new la(r.x,r.y,Ci)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=Qi,this.type===Vl?(z.map.depthTexture.compareFunction=H?mv:pv,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,E);const ee=z.camera.layers.mask&4294967294?z.camera.layers:E.layers;for(let re=0;re<W;re++){const ne=z.getCamera(re);if(k.isPointLight){const X=z.camera,oe=z.matrix,ie=k.distance||X.far;ie!==X.far&&(X.far=ie,X.updateProjectionMatrix()),Na.setFromMatrixPosition(k.matrixWorld),X.position.copy(Na),rd.copy(X.position),rd.add(VA[re]),X.up.copy(WA[re]),X.lookAt(rd),X.updateMatrixWorld(),oe.makeTranslation(-Na.x,-Na.y,-Na.z),m0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(m0,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,re),t.clear();else{re===0&&(t.setRenderTarget(z.map),t.clear());const X=z.getViewport(re);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),R.viewport(a)}i=z.getFrustum(re),M(v,E,ne,k,ee,this.type)}z.isPointLightShadow!==!0&&this.type===Fa&&x(z,E),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(N,C,P)};function x(w,v){const E=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ri(r.x,r.y,{format:ss,type:Pi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(v,null,E,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(v,null,E,h,_,null)}function S(w,v,E,N){let C=null;const P=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)C=P;else if(C=E.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const R=C.uuid,I=v.uuid;let G=c[R];G===void 0&&(G={},c[R]=G);let B=G[I];B===void 0&&(B=C.clone(),G[I]=B,v.addEventListener("dispose",b)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,N===Fa?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:u[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const R=t.properties.get(C);R.light=E}return C}function M(w,v,E,N,C,P){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Fa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const G=e.update(w),B=w.material;if(Array.isArray(B)){const k=G.groups;for(let z=0,F=k.length;z<F;z++){const H=k[z],W=B[H.materialIndex];if(W&&W.visible){const ee=S(w,W,N,P);w.onBeforeShadow(t,w,v,E,G,ee,H),t.renderBufferDirect(E,null,G,ee,w,H),w.onAfterShadow(t,w,v,E,G,ee,H)}}}else if(B.visible){const k=S(w,B,N,P);w.onBeforeShadow(t,w,v,E,G,k,null),t.renderBufferDirect(E,null,G,k,w,null),w.onAfterShadow(t,w,v,E,G,k,null)}}const I=w.children;for(let G=0,B=I.length;G<B;G++)M(I[G],v,E,N,C,P)}function b(w){w.target.removeEventListener("dispose",b);for(const E in c){const N=c[E],C=w.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function XA(t,e){function n(){let O=!1;const te=new wt;let ue=null;const ge=new wt(0,0,0,0);return{setMask:function(Se){ue!==Se&&!O&&(t.colorMask(Se,Se,Se,Se),ue=Se)},setLocked:function(Se){O=Se},setClear:function(Se,ye,Oe,de,Xe){Xe===!0&&(Se*=de,ye*=de,Oe*=de),te.set(Se,ye,Oe,de),ge.equals(te)===!1&&(t.clearColor(Se,ye,Oe,de),ge.copy(te))},reset:function(){O=!1,ue=null,ge.set(-1,0,0,0)}}}function i(){let O=!1,te=!1,ue=null,ge=null,Se=null;return{setReversed:function(ye){if(te!==ye){const Oe=e.get("EXT_clip_control");ye?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=ye;const de=Se;Se=null,this.setClear(de)}},getReversed:function(){return te},setTest:function(ye){ye?fe(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(ye){ue!==ye&&!O&&(t.depthMask(ye),ue=ye)},setFunc:function(ye){if(te&&(ye=JE[ye]),ge!==ye){switch(ye){case mf:t.depthFunc(t.NEVER);break;case gf:t.depthFunc(t.ALWAYS);break;case xf:t.depthFunc(t.LESS);break;case _o:t.depthFunc(t.LEQUAL);break;case _f:t.depthFunc(t.EQUAL);break;case vf:t.depthFunc(t.GEQUAL);break;case Sf:t.depthFunc(t.GREATER);break;case yf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ge=ye}},setLocked:function(ye){O=ye},setClear:function(ye){Se!==ye&&(Se=ye,te&&(ye=1-ye),t.clearDepth(ye))},reset:function(){O=!1,ue=null,ge=null,Se=null,te=!1}}}function r(){let O=!1,te=null,ue=null,ge=null,Se=null,ye=null,Oe=null,de=null,Xe=null;return{setTest:function(De){O||(De?fe(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(De){te!==De&&!O&&(t.stencilMask(De),te=De)},setFunc:function(De,Me,Ke){(ue!==De||ge!==Me||Se!==Ke)&&(t.stencilFunc(De,Me,Ke),ue=De,ge=Me,Se=Ke)},setOp:function(De,Me,Ke){(ye!==De||Oe!==Me||de!==Ke)&&(t.stencilOp(De,Me,Ke),ye=De,Oe=Me,de=Ke)},setLocked:function(De){O=De},setClear:function(De){Xe!==De&&(t.clearStencil(De),Xe=De)},reset:function(){O=!1,te=null,ue=null,ge=null,Se=null,ye=null,Oe=null,de=null,Xe=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let d={},u={},f={},h=new WeakMap,m=[],_=null,g=!1,p=null,x=null,S=null,M=null,b=null,w=null,v=null,E=new Ye(0,0,0),N=0,C=!1,P=null,R=null,I=null,G=null,B=null;const k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,F=0;const H=t.getParameter(t.VERSION);H.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=F>=1):H.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=F>=2);let W=null,ee={};const re=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),X=new wt().fromArray(re),oe=new wt().fromArray(ne);function ie(O,te,ue,ge){const Se=new Uint8Array(4),ye=t.createTexture();t.bindTexture(O,ye),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<ue;Oe++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,ge,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(te+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return ye}const le={};le[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),le[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),le[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(t.DEPTH_TEST),a.setFunc(_o),lt(!1),St(lg),fe(t.CULL_FACE),Qe(Ys);function fe(O){d[O]!==!0&&(t.enable(O),d[O]=!0)}function Re(O){d[O]!==!1&&(t.disable(O),d[O]=!1)}function rt(O,te){return O===t.FRAMEBUFFER?f[t.DRAW_FRAMEBUFFER]===te&&f[t.READ_FRAMEBUFFER]===te?!1:(t.bindFramebuffer(t.FRAMEBUFFER,te),f[t.DRAW_FRAMEBUFFER]=te,f[t.READ_FRAMEBUFFER]=te,!0):f[O]===te?!1:(t.bindFramebuffer(O,te),f[O]=te,!0)}function be(O){return O===t.FRAMEBUFFER&&(O=t.DRAW_FRAMEBUFFER),f[O]||null}function He(O,te){let ue=m,ge=!1;if(O){ue=h.get(te),ue===void 0&&(ue=[],h.set(te,ue));const Se=O.textures;if(ue.length!==Se.length||ue[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,Oe=Se.length;ye<Oe;ye++)ue[ye]=t.COLOR_ATTACHMENT0+ye;ue.length=Se.length,ge=!0}}else ue[0]!==t.BACK&&(ue[0]=t.BACK,ge=!0);ge&&t.drawBuffers(ue)}function ce(O){return _!==O?(t.useProgram(O),_=O,!0):!1}const Le={[Ts]:t.FUNC_ADD,[SE]:t.FUNC_SUBTRACT,[yE]:t.FUNC_REVERSE_SUBTRACT};Le[ME]=t.MIN,Le[EE]=t.MAX;const tt={[wE]:t.ZERO,[bE]:t.ONE,[TE]:t.SRC_COLOR,[Z_]:t.SRC_ALPHA,[DE]:t.SRC_ALPHA_SATURATE,[PE]:t.DST_COLOR,[RE]:t.DST_ALPHA,[AE]:t.ONE_MINUS_SRC_COLOR,[J_]:t.ONE_MINUS_SRC_ALPHA,[NE]:t.ONE_MINUS_DST_COLOR,[CE]:t.ONE_MINUS_DST_ALPHA,[LE]:t.CONSTANT_COLOR,[IE]:t.ONE_MINUS_CONSTANT_COLOR,[UE]:t.CONSTANT_ALPHA,[FE]:t.ONE_MINUS_CONSTANT_ALPHA};function Qe(O,te,ue,ge,Se,ye,Oe,de,Xe,De){if(O===Ys){g===!0&&(Re(t.BLEND),g=!1);return}if(g===!1&&(fe(t.BLEND),g=!0),O!==vE){if(O!==p||De!==C){if((x!==Ts||b!==Ts)&&(t.blendEquation(t.FUNC_ADD),x=Ts,b=Ts),De)switch(O){case Ya:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cg:t.blendFunc(t.ONE,t.ONE);break;case ug:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case dg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ut("WebGLState: Invalid blending: ",O);break}else switch(O){case Ya:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case cg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ug:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dg:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",O);break}S=null,M=null,w=null,v=null,E.set(0,0,0),N=0,p=O,C=De}return}Se=Se||te,ye=ye||ue,Oe=Oe||ge,(te!==x||Se!==b)&&(t.blendEquationSeparate(Le[te],Le[Se]),x=te,b=Se),(ue!==S||ge!==M||ye!==w||Oe!==v)&&(t.blendFuncSeparate(tt[ue],tt[ge],tt[ye],tt[Oe]),S=ue,M=ge,w=ye,v=Oe),(de.equals(E)===!1||Xe!==N)&&(t.blendColor(de.r,de.g,de.b,Xe),E.copy(de),N=Xe),p=O,C=!1}function Ot(O,te){O.side===Ei?Re(t.CULL_FACE):fe(t.CULL_FACE);let ue=O.side===Pn;te&&(ue=!ue),lt(ue),O.blending===Ya&&O.transparent===!1?Qe(Ys):Qe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),s.setMask(O.colorWrite);const ge=O.stencilWrite;o.setTest(ge),ge&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?fe(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function lt(O){P!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),P=O)}function St(O){O!==xE?(fe(t.CULL_FACE),O!==R&&(O===lg?t.cullFace(t.BACK):O===_E?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),R=O}function yt(O){O!==I&&(z&&t.lineWidth(O),I=O)}function Ut(O,te,ue){O?(fe(t.POLYGON_OFFSET_FILL),(G!==te||B!==ue)&&(G=te,B=ue,a.getReversed()&&(te=-te,ue=-ue),t.polygonOffset(te,ue))):Re(t.POLYGON_OFFSET_FILL)}function Tt(O){O?fe(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Ge(O){O===void 0&&(O=t.TEXTURE0+k-1),W!==O&&(t.activeTexture(O),W=O)}function D(O,te,ue){ue===void 0&&(W===null?ue=t.TEXTURE0+k-1:ue=W);let ge=ee[ue];ge===void 0&&(ge={type:void 0,texture:void 0},ee[ue]=ge),(ge.type!==O||ge.texture!==te)&&(W!==ue&&(t.activeTexture(ue),W=ue),t.bindTexture(O,te||le[O]),ge.type=O,ge.texture=te)}function je(){const O=ee[W];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function We(){try{t.compressedTexImage2D(...arguments)}catch(O){ut("WebGLState:",O)}}function nt(){try{t.compressedTexImage3D(...arguments)}catch(O){ut("WebGLState:",O)}}function xe(){try{t.texSubImage2D(...arguments)}catch(O){ut("WebGLState:",O)}}function pt(){try{t.texSubImage3D(...arguments)}catch(O){ut("WebGLState:",O)}}function Ie(){try{t.compressedTexSubImage2D(...arguments)}catch(O){ut("WebGLState:",O)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(O){ut("WebGLState:",O)}}function L(){try{t.texStorage2D(...arguments)}catch(O){ut("WebGLState:",O)}}function T(){try{t.texStorage3D(...arguments)}catch(O){ut("WebGLState:",O)}}function K(){try{t.texImage2D(...arguments)}catch(O){ut("WebGLState:",O)}}function se(){try{t.texImage3D(...arguments)}catch(O){ut("WebGLState:",O)}}function U(O){return u[O]!==void 0?u[O]:t.getParameter(O)}function q(O,te){u[O]!==te&&(t.pixelStorei(O,te),u[O]=te)}function ae(O){X.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function Z(O){oe.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),oe.copy(O))}function Q(O,te){let ue=c.get(te);ue===void 0&&(ue=new WeakMap,c.set(te,ue));let ge=ue.get(O);ge===void 0&&(ge=t.getUniformBlockIndex(te,O.name),t.uniformBlockBinding(te,ge,ge),ue.set(O,ge))}function pe(O,te,ue){const Se=c.get(te).get(O);l[Se]!==ue&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,ue),l[Se]=ue)}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},u={},W=null,ee={},f={},l={},h=new WeakMap,m=[],_=null,g=!1,p=null,x=null,S=null,M=null,b=null,w=null,v=null,E=new Ye(0,0,0),N=0,C=!1,P=null,R=null,I=null,G=null,B=null,X.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:Re,bindFramebuffer:rt,getBoundFramebuffer:be,drawBuffers:He,useProgram:ce,setBlending:Qe,setMaterial:Ot,setFlipSided:lt,setCullFace:St,setLineWidth:yt,setPolygonOffset:Ut,setScissorTest:Tt,activeTexture:Ge,bindTexture:D,unbindTexture:je,compressedTexImage2D:We,compressedTexImage3D:nt,texImage2D:K,texImage3D:se,pixelStorei:q,getParameter:U,updateUBOMapping:Q,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:T,texSubImage2D:xe,texSubImage3D:pt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Fe,scissor:ae,viewport:Z,reset:Te}}function KA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,d=new WeakMap,u=new Set;let f;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return g?new OffscreenCanvas(L,T):Nc("canvas")}function x(L,T,K){let se=1;const U=Fe(L);if((U.width>K||U.height>K)&&(se=K/Math.max(U.width,U.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const q=Math.floor(se*U.width),ae=Math.floor(se*U.height);f===void 0&&(f=p(q,ae));const Z=T?p(q,ae):f;return Z.width=q,Z.height=ae,Z.getContext("2d").drawImage(L,0,0,q,ae),ze("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+q+"x"+ae+")."),Z}else return"data"in L&&ze("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),L;return L}function S(L){return L.type===Yn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){t.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(L,T,K,se,U,q=!1){if(L!==null){if(t[L]!==void 0)return t[L];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae;se&&(ae=e.get("EXT_texture_norm16"),ae||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===t.RED&&(K===t.FLOAT&&(Z=t.R32F),K===t.HALF_FLOAT&&(Z=t.R16F),K===t.UNSIGNED_BYTE&&(Z=t.R8),K===t.UNSIGNED_SHORT&&ae&&(Z=ae.R16_EXT),K===t.SHORT&&ae&&(Z=ae.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.R8UI),K===t.UNSIGNED_SHORT&&(Z=t.R16UI),K===t.UNSIGNED_INT&&(Z=t.R32UI),K===t.BYTE&&(Z=t.R8I),K===t.SHORT&&(Z=t.R16I),K===t.INT&&(Z=t.R32I)),T===t.RG&&(K===t.FLOAT&&(Z=t.RG32F),K===t.HALF_FLOAT&&(Z=t.RG16F),K===t.UNSIGNED_BYTE&&(Z=t.RG8),K===t.UNSIGNED_SHORT&&ae&&(Z=ae.RG16_EXT),K===t.SHORT&&ae&&(Z=ae.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RG8UI),K===t.UNSIGNED_SHORT&&(Z=t.RG16UI),K===t.UNSIGNED_INT&&(Z=t.RG32UI),K===t.BYTE&&(Z=t.RG8I),K===t.SHORT&&(Z=t.RG16I),K===t.INT&&(Z=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGB8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGB16UI),K===t.UNSIGNED_INT&&(Z=t.RGB32UI),K===t.BYTE&&(Z=t.RGB8I),K===t.SHORT&&(Z=t.RGB16I),K===t.INT&&(Z=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(Z=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(Z=t.RGBA16UI),K===t.UNSIGNED_INT&&(Z=t.RGBA32UI),K===t.BYTE&&(Z=t.RGBA8I),K===t.SHORT&&(Z=t.RGBA16I),K===t.INT&&(Z=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&ae&&(Z=ae.RGB16_EXT),K===t.SHORT&&ae&&(Z=ae.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(Z=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(Z=t.R11F_G11F_B10F)),T===t.RGBA){const Q=q?Pc:it.getTransfer(U);K===t.FLOAT&&(Z=t.RGBA32F),K===t.HALF_FLOAT&&(Z=t.RGBA16F),K===t.UNSIGNED_BYTE&&(Z=Q===ft?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&ae&&(Z=ae.RGBA16_EXT),K===t.SHORT&&ae&&(Z=ae.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return(Z===t.R16F||Z===t.R32F||Z===t.RG16F||Z===t.RG32F||Z===t.RGBA16F||Z===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(L,T){let K;return L?T===null||T===Ci||T===oa?K=t.DEPTH24_STENCIL8:T===Yn?K=t.DEPTH32F_STENCIL8:T===vo&&(K=t.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===oa?K=t.DEPTH_COMPONENT24:T===Yn?K=t.DEPTH_COMPONENT32F:T===vo&&(K=t.DEPTH_COMPONENT16),K}function E(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==It&&L.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function N(L){const T=new WeakRef(L);i.get(L).__ref=T,m.add(T),_.register(L,T,T)}function C(L){const T=i.get(L).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function P(L){I(L.target)}function R(L){G(L.target)}function I(L){L.removeEventListener("dispose",P),C(L),k(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&u.delete(L)}function G(L){L.removeEventListener("dispose",R),C(L),F(L)}function B(){for(const L of m){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):I(T))}m.clear(),u.clear()}function k(L){const T=i.get(L);if(T.__webglInit===void 0)return;const K=L.source,se=h.get(K);if(se){const U=se[T.__cacheKey];U.usedTimes--,U.usedTimes===0&&z(L),Object.keys(se).length===0&&h.delete(K)}i.remove(L)}function z(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const K=L.source,se=h.get(K);delete se[T.__cacheKey],a.memory.textures--}function F(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=L.depthTexture;if(K&&K.renderTarget===L&&I(K),L.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(T.__webglFramebuffer[U]))for(let q=0;q<T.__webglFramebuffer[U].length;q++)t.deleteFramebuffer(T.__webglFramebuffer[U][q]);else t.deleteFramebuffer(T.__webglFramebuffer[U]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[U])}else{if(Array.isArray(T.__webglFramebuffer))for(let U=0;U<T.__webglFramebuffer.length;U++)t.deleteFramebuffer(T.__webglFramebuffer[U]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let U=0;U<T.__webglColorRenderbuffer.length;U++)T.__webglColorRenderbuffer[U]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[U]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=L.textures;for(let U=0,q=se.length;U<q;U++){const ae=i.get(se[U]);ae.__webglTexture&&(t.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(se[U])}i.remove(L)}let H=0;function W(){H=0}function ee(){return H}function re(L){H=L}function ne(){const L=H;return L>=r.maxTextures&&ze("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,L}function X(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function oe(L,T){const K=i.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){const se=L.image;if(se===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(K,L,T);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function ie(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Qe(K,L,T);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function le(L,T){const K=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Qe(K,L,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function fe(L,T){const K=i.get(L);if(L.version>0&&K.__version!==L.version){Ot(K,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const Re={[Mf]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[Ef]:t.MIRRORED_REPEAT},rt={[It]:t.NEAREST,[Nu]:t.NEAREST_MIPMAP_NEAREST,[fg]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[BE]:t.LINEAR_MIPMAP_NEAREST,[aa]:t.LINEAR_MIPMAP_LINEAR},be={[VE]:t.NEVER,[gv]:t.ALWAYS,[WE]:t.LESS,[pv]:t.LEQUAL,[jE]:t.EQUAL,[mv]:t.GEQUAL,[XE]:t.GREATER,[KE]:t.NOTEQUAL};function He(L,T){let K=T.magFilter,se=T.minFilter;if(T.type===Yn&&T.format!==Qi&&T.format!==zi&&e.has("OES_texture_float_linear")===!1&&((K!==It||se!==It&&se!==Nu)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=It,se=se!==It&&se!==Tn&&T.mipmaps.length>0?Nu:It),t.texParameteri(L,t.TEXTURE_WRAP_S,Re[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Re[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Re[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,rt[K]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,rt[se]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==fg&&T.minFilter!==aa||T.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ce(L,T){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),N(T));const se=T.source;let U=h.get(se);U===void 0&&(U={},h.set(se,U));const q=X(T);if(q!==L.__cacheKey){U[q]===void 0&&(U[q]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,K=!0),U[q].usedTimes++;const ae=U[L.__cacheKey];ae!==void 0&&(U[L.__cacheKey].usedTimes--,ae.usedTimes===0&&z(T)),L.__cacheKey=q,L.__webglTexture=U[q].texture}return K}function Le(L,T,K){return Math.floor(Math.floor(L/K)/T)}function tt(L,T,K,se){const q=L.updateRanges;if(q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,se,T.data);else{q.sort((Te,O)=>Te.start-O.start);let ae=0;for(let Te=1;Te<q.length;Te++){const O=q[ae],te=q[Te],ue=O.start+O.count,ge=Le(te.start,T.width,4),Se=Le(O.start,T.width,4);te.start<=ue+1&&ge===Se&&Le(te.start+te.count-1,T.width,4)===ge?O.count=Math.max(O.count,te.start+te.count-O.start):(++ae,q[ae]=te)}q.length=ae+1;const Z=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),pe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Te=0,O=q.length;Te<O;Te++){const te=q[Te],ue=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Se=ue%T.width,ye=Math.floor(ue/T.width),Oe=ge,de=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye),n.texSubImage2D(t.TEXTURE_2D,0,Se,ye,Oe,de,K,se,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Z),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe)}}function Qe(L,T,K){let se=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=t.TEXTURE_3D);const U=ce(L,T),q=T.source;n.bindTexture(se,L.__webglTexture,t.TEXTURE0+K);const ae=i.get(q);if(q.version!==ae.__version||U===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const de=it.getPrimaries(it.workingColorSpace),Xe=T.colorSpace===dr?null:it.getPrimaries(T.colorSpace),De=T.colorSpace===dr||de===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=x(T.image,!1,r.maxTextureSize);Q=Ie(T,Q);const pe=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let O=w(T.internalFormat,pe,Te,T.normalized,T.colorSpace,T.isVideoTexture);He(se,T);let te;const ue=T.mipmaps,ge=T.isVideoTexture!==!0,Se=ae.__version===void 0||U===!0,ye=q.dataReady,Oe=E(T,Q);if(T.isDepthTexture)O=v(T.format===zi,T.type),Se&&(ge?n.texStorage2D(t.TEXTURE_2D,1,O,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,O,Q.width,Q.height,0,pe,Te,null));else if(T.isDataTexture)if(ue.length>0){ge&&Se&&n.texStorage2D(t.TEXTURE_2D,Oe,O,ue[0].width,ue[0].height);for(let de=0,Xe=ue.length;de<Xe;de++)te=ue[de],ge?ye&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,te.width,te.height,pe,Te,te.data):n.texImage2D(t.TEXTURE_2D,de,O,te.width,te.height,0,pe,Te,te.data);T.generateMipmaps=!1}else ge?(Se&&n.texStorage2D(t.TEXTURE_2D,Oe,O,Q.width,Q.height),ye&&tt(T,Q,pe,Te)):n.texImage2D(t.TEXTURE_2D,0,O,Q.width,Q.height,0,pe,Te,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,O,ue[0].width,ue[0].height,Q.depth);for(let de=0,Xe=ue.length;de<Xe;de++)if(te=ue[de],T.format!==wi)if(pe!==null)if(ge){if(ye)if(T.layerUpdates.size>0){const De=$g(te.width,te.height,T.format,T.type);for(const Me of T.layerUpdates){const Ke=te.data.subarray(Me*De/te.data.BYTES_PER_ELEMENT,(Me+1)*De/te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,Me,te.width,te.height,1,pe,Ke)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,Q.depth,pe,te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,de,O,te.width,te.height,Q.depth,0,te.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,Q.depth,pe,Te,te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,de,O,te.width,te.height,Q.depth,0,pe,Te,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Se&&n.texStorage2D(t.TEXTURE_2D,Oe,O,ue[0].width,ue[0].height);for(let de=0,Xe=ue.length;de<Xe;de++)te=ue[de],T.format!==wi?pe!==null?ge?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,de,0,0,te.width,te.height,pe,te.data):n.compressedTexImage2D(t.TEXTURE_2D,de,O,te.width,te.height,0,te.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ye&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,te.width,te.height,pe,Te,te.data):n.texImage2D(t.TEXTURE_2D,de,O,te.width,te.height,0,pe,Te,te.data)}else if(T.isDataArrayTexture)if(ge){if(Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,O,Q.width,Q.height,Q.depth),ye)if(T.layerUpdates.size>0){const de=$g(Q.width,Q.height,T.format,T.type);for(const Xe of T.layerUpdates){const De=Q.data.subarray(Xe*de/Q.data.BYTES_PER_ELEMENT,(Xe+1)*de/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,Q.width,Q.height,1,pe,Te,De)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,Te,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,O,Q.width,Q.height,Q.depth,0,pe,Te,Q.data);else if(T.isData3DTexture)ge?(Se&&n.texStorage3D(t.TEXTURE_3D,Oe,O,Q.width,Q.height,Q.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,Te,Q.data)):n.texImage3D(t.TEXTURE_3D,0,O,Q.width,Q.height,Q.depth,0,pe,Te,Q.data);else if(T.isFramebufferTexture){if(Se)if(ge)n.texStorage2D(t.TEXTURE_2D,Oe,O,Q.width,Q.height);else{let de=Q.width,Xe=Q.height;for(let De=0;De<Oe;De++)n.texImage2D(t.TEXTURE_2D,De,O,de,Xe,0,pe,Te,null),de>>=1,Xe>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const de=t.canvas;if(de.getAttribute("content")!=="drawable"&&de.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==de){de.appendChild(Q),u.add(T),de.onpaint=Ke=>{const Bt=Ke.changedElements;for(const ei of u)Bt.includes(ei.image)&&(ei.needsUpdate=!0)},de.requestPaint();return}let Xe;try{Xe=de.getElementImageDefaultSize(Q)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;de.requestPaint();return}const De=Math.ceil(Xe.width),Me=Math.ceil(Xe.height);if(De===0||Me===0)return;(Se||L.__width!==De||L.__height!==Me)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,De,Me,0,t.RGBA,t.UNSIGNED_BYTE,null),L.__width=De,L.__height=Me),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Q,{width:De,height:Me}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&Se){const de=Fe(ue[0]);n.texStorage2D(t.TEXTURE_2D,Oe,O,de.width,de.height)}for(let de=0,Xe=ue.length;de<Xe;de++)te=ue[de],ge?ye&&n.texSubImage2D(t.TEXTURE_2D,de,0,0,pe,Te,te):n.texImage2D(t.TEXTURE_2D,de,O,pe,Te,te);T.generateMipmaps=!1}else if(ge){if(Se){const de=Fe(Q);n.texStorage2D(t.TEXTURE_2D,Oe,O,de.width,de.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,pe,Te,Q)}else n.texImage2D(t.TEXTURE_2D,0,O,pe,Te,Q);S(T)&&T.mipmapsAutoUpdate===!0&&M(se),ae.__version=q.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ot(L,T,K){if(T.image.length!==6)return;const se=ce(L,T),U=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+K);const q=i.get(U);if(U.version!==q.__version||se===!0){n.activeTexture(t.TEXTURE0+K);const ae=it.getPrimaries(it.workingColorSpace),Z=T.colorSpace===dr?null:it.getPrimaries(T.colorSpace),Q=T.colorSpace===dr||ae===Z?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Te=T.image[0]&&T.image[0].isDataTexture,O=[];for(let Me=0;Me<6;Me++)!pe&&!Te?O[Me]=x(T.image[Me],!0,r.maxCubemapSize):O[Me]=Te?T.image[Me].image:T.image[Me],O[Me]=Ie(T,O[Me]);const te=O[0],ue=s.convert(T.format,T.colorSpace),ge=s.convert(T.type);let Se=w(T.internalFormat,ue,ge,T.normalized,T.colorSpace);const ye=T.isVideoTexture!==!0,Oe=q.__version===void 0||se===!0,de=U.dataReady;let Xe=E(T,te);He(t.TEXTURE_CUBE_MAP,T);let De;if(T.isDepthTexture){if(Se=v(T.format===zi,T.type),Oe)if(ye)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Se,te.width,te.height);else for(let Me=0;Me<6;Me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,te.width,te.height,0,ue,ge,null)}else if(pe){ye&&Oe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,Se,te.width,te.height);for(let Me=0;Me<6;Me++){De=O[Me].mipmaps;for(let Ke=0;Ke<De.length;Ke++){const Bt=De[Ke];T.format!==wi?ue!==null?ye?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,0,0,Bt.width,Bt.height,ue,Bt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,Se,Bt.width,Bt.height,0,Bt.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,0,0,Bt.width,Bt.height,ue,ge,Bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke,Se,Bt.width,Bt.height,0,ue,ge,Bt.data)}}}else{if(De=T.mipmaps,ye&&Oe){De.length>0&&Xe++;const Me=Fe(O[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,Se,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Te){ye?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,O[Me].width,O[Me].height,ue,ge,O[Me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,O[Me].width,O[Me].height,0,ue,ge,O[Me].data);for(let Ke=0;Ke<De.length;Ke++){const ei=De[Ke].image[Me].image;ye?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,0,0,ei.width,ei.height,ue,ge,ei.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,Se,ei.width,ei.height,0,ue,ge,ei.data)}}else{ye?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ue,ge,O[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,ue,ge,O[Me]);for(let Ke=0;Ke<De.length;Ke++){const Bt=De[Ke];ye?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,0,0,ue,ge,Bt.image[Me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ke+1,Se,ue,ge,Bt.image[Me])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),q.__version=U.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function lt(L,T,K,se,U,q){const ae=s.convert(K.format,K.colorSpace),Z=s.convert(K.type),Q=w(K.internalFormat,ae,Z,K.normalized,K.colorSpace),pe=i.get(T),Te=i.get(K);if(Te.__renderTarget=T,!pe.__hasExternalTextures){const O=Math.max(1,T.width>>q),te=Math.max(1,T.height>>q);U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?n.texImage3D(U,q,Q,O,te,T.depth,0,ae,Z,null):n.texImage2D(U,q,Q,O,te,0,ae,Z,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,U,Te.__webglTexture,0,nt(T)):(U===t.TEXTURE_2D||U>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,U,Te.__webglTexture,q),n.bindFramebuffer(t.FRAMEBUFFER,null)}function St(L,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const se=T.depthTexture,U=se&&se.isDepthTexture?se.type:null,q=v(T.stencilBuffer,U),ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt(T),q,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt(T),q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,q,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,L)}else{const se=T.textures;for(let U=0;U<se.length;U++){const q=se[U],ae=s.convert(q.format,q.colorSpace),Z=s.convert(q.type),Q=w(q.internalFormat,ae,Z,q.normalized,q.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,nt(T),Q,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,nt(T),Q,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Q,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function yt(L,T,K){const se=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const U=i.get(T.depthTexture);U.__renderTarget=T;const q=se?T.depthTexture.image[0]:T.depthTexture.image;(!U.__webglTexture||q.width!==T.width||q.height!==T.height)&&(q.width=T.width,q.height=T.height,T.depthTexture.needsUpdate=!0),se?fe(T.depthTexture,0):oe(T.depthTexture,0);const ae=U.__webglTexture,Z=nt(T),Q=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,pe=T.depthTexture.format===zi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qi)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,Q,ae,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,pe,Q,ae,0);else if(T.depthTexture.format===zi)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,Q,ae,0,Z):t.framebufferTexture2D(t.FRAMEBUFFER,pe,Q,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(L){const T=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const U=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",U)};se.addEventListener("dispose",U),T.__depthDisposeCallback=U}T.__boundDepthTexture=se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let se=0;se<6;se++)yt(T.__webglFramebuffer[se],L,se);else L.texture.mipmaps.length>0?yt(T.__webglFramebuffer[0],L,0):yt(T.__webglFramebuffer,L,0);else if(K){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=t.createRenderbuffer(),St(T.__webglDepthbuffer[se],L,!1);else{const U=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,U,t.RENDERBUFFER,q)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),St(T.__webglDepthbuffer,L,!1);else{const U=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,U,t.RENDERBUFFER,q)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Tt(L,T,K){const se=i.get(L);T!==void 0&&lt(se.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Ut(L)}function Ge(L){const T=L.texture,K=i.get(L),se=i.get(T);L.addEventListener("dispose",R),N(L);const U=L.textures,q=L.isWebGLCubeRenderTarget===!0,ae=U.length>1;if(ae||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=T.version,a.memory.textures++),q){K.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){K.__webglFramebuffer[Z]=[];for(let Q=0;Q<T.mipmaps.length;Q++)K.__webglFramebuffer[Z][Q]=t.createFramebuffer()}else K.__webglFramebuffer[Z]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)K.__webglFramebuffer[Z]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(ae)for(let Z=0,Q=U.length;Z<Q;Z++){const pe=i.get(U[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&xe(L)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Z=0;Z<U.length;Z++){const Q=U[Z];K.__webglColorRenderbuffer[Z]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[Z]);const pe=s.convert(Q.format,Q.colorSpace),Te=s.convert(Q.type),O=w(Q.internalFormat,pe,Te,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),te=nt(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,te,O,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Z,t.RENDERBUFFER,K.__webglColorRenderbuffer[Z])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),St(K.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),He(t.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)lt(K.__webglFramebuffer[Z][Q],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else lt(K.__webglFramebuffer[Z],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(ae){for(let Z=0,Q=U.length;Z<Q;Z++){const pe=U[Z],Te=i.get(pe);let O=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(O=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(O,Te.__webglTexture),He(O,pe),lt(K.__webglFramebuffer,L,pe,t.COLOR_ATTACHMENT0+Z,O,0),S(pe)&&M(O)}n.unbindTexture()}else{let Z=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Z=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Z,se.__webglTexture),He(Z,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)lt(K.__webglFramebuffer[Q],L,T,t.COLOR_ATTACHMENT0,Z,Q);else lt(K.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,Z,0);S(T)?M(Z):T.mipmaps.length>0&&t.texParameteri(Z,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&Ut(L)}function D(L){const T=L.textures;for(let K=0,se=T.length;K<se;K++){const U=T[K];if(S(U)&&U.mipmapsAutoUpdate===!0){const q=b(L),ae=i.get(U).__webglTexture;n.bindTexture(q,ae),M(q),n.unbindTexture()}}}const je=[];function We(L){if(L.samples>0){if(xe(L)===!1){const T=L.textures,K=L.width,se=L.height;let U=t.COLOR_BUFFER_BIT;const q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=i.get(L),Z=T.length>1;if(Z)for(let pe=0;pe<T.length;pe++)n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(U|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(U|=t.STENCIL_BUFFER_BIT)),Z){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ae.__webglColorRenderbuffer[pe]);const Te=i.get(T[pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te,0)}t.blitFramebuffer(0,0,K,se,0,0,K,se,U,t.NEAREST),l===!0&&(je.length=0,je.push(t.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&je.push(q),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<T.length;pe++){n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.RENDERBUFFER,ae.__webglColorRenderbuffer[pe]);const Te=i.get(T[pe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pe,t.TEXTURE_2D,Te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function nt(L){return Math.min(r.maxSamples,L.samples)}function xe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(L){const T=a.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function Ie(L,T){const K=L.colorSpace,se=L.format,U=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Cc&&K!==dr&&(it.getTransfer(K)===ft?(se!==wi||U!==kn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",K)),T}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=W,this.getTextureUnits=ee,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=ie,this.setTexture3D=le,this.setTextureCube=fe,this.rebindTextures=Tt,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=xe,this.dispose=B}function $A(t,e){function n(i,r=dr){let s;const a=it.getTransfer(r);if(i===kn)return t.UNSIGNED_BYTE;if(i===dp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===fp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===uv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===dv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===lv)return t.BYTE;if(i===cv)return t.SHORT;if(i===vo)return t.UNSIGNED_SHORT;if(i===up)return t.INT;if(i===Ci)return t.UNSIGNED_INT;if(i===Yn)return t.FLOAT;if(i===Pi)return t.HALF_FLOAT;if(i===fv)return t.ALPHA;if(i===hv)return t.RGB;if(i===wi)return t.RGBA;if(i===Qi)return t.DEPTH_COMPONENT;if(i===zi)return t.DEPTH_STENCIL;if(i===hp)return t.RED;if(i===pp)return t.RED_INTEGER;if(i===ss)return t.RG;if(i===mp)return t.RG_INTEGER;if(i===gp)return t.RGBA_INTEGER;if(i===Xl||i===Kl||i===$l||i===Yl)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$l)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$l)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wf||i===bf||i===Tf||i===Af)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Af)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rf||i===Cf||i===Pf||i===Nf||i===Df||i===Ac||i===Lf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rf||i===Cf)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nf)return s.COMPRESSED_R11_EAC;if(i===Df)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ac)return s.COMPRESSED_RG11_EAC;if(i===Lf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===If||i===Uf||i===Ff||i===kf||i===Of||i===Bf||i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===jf||i===Xf||i===Kf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===If)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ff)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===kf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Of)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kf)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$f||i===Yf||i===qf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$f)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zf||i===Jf||i===Rc||i===Qf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Jf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const YA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qA=`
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

}`;class ZA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Cv(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new os({vertexShader:YA,fragmentShader:qA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new xt(new Jc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JA extends Dr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",g=new ZA,p={},x=n.getContextAttributes();let S=null,M=null;const b=[],w=[],v=new ke;let E=null,N=null;const C=new $n;C.viewport=new wt;const P=new $n;P.viewport=new wt;const R=[C,P],I=new rw;let G=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=b[X];return oe===void 0&&(oe=new Hu,b[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=b[X];return oe===void 0&&(oe=new Hu,b[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=b[X];return oe===void 0&&(oe=new Hu,b[X]=oe),oe.getHandSpace()};function k(X){const oe=w.indexOf(X.inputSource);if(oe===-1)return;const ie=b[oe];ie!==void 0&&(ie.update(X.inputSource,X.frame,c||a),ie.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",F);for(let X=0;X<b.length;X++){const oe=w[X];oe!==null&&(w[X]=null,b[X].disconnect(oe))}G=null,B=null,g.reset();for(const X in p)delete p[X];if(e.setRenderTarget(S),h=null,f=null,u=null,r=null,M=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),N!==null){const X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",z),r.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,le=null,fe=null;x.depth&&(fe=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=x.stencil?zi:Qi,le=x.stencil?oa:Ci);const Re={colorFormat:n.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ri(f.textureWidth,f.textureHeight,{format:wi,type:kn,depthTexture:new la(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new Ri(h.framebufferWidth,h.framebufferHeight,{format:wi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(X){for(let oe=0;oe<X.removed.length;oe++){const ie=X.removed[oe],le=w.indexOf(ie);le>=0&&(w[le]=null,b[le].disconnect(ie))}for(let oe=0;oe<X.added.length;oe++){const ie=X.added[oe];let le=w.indexOf(ie);if(le===-1){for(let Re=0;Re<b.length;Re++)if(Re>=w.length){w.push(ie),le=Re;break}else if(w[Re]===null){w[Re]=ie,le=Re;break}if(le===-1)break}const fe=b[le];fe&&fe.connect(ie)}}function H(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let oe=X.near,ie=X.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),I.near=P.near=C.near=oe,I.far=P.far=C.far=ie,(G!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,B=I.far),I.layers.mask=X.layers.mask|6,C.layers.mask=I.layers.mask&-5,P.layers.mask=I.layers.mask&-3;const le=X.parent,fe=I.cameras;H(I,le);for(let Re=0;Re<fe.length;Re++)H(fe[Re],le);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),W(X,I,le)};function W(X,oe,ie){ie===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=th*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let ee=null;function re(X,oe){if(d=oe.getViewerPose(c||a),m=oe,d!==null){const ie=d.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let le=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,le=!0);for(let be=0;be<ie.length;be++){const He=ie[be];let ce=null;if(h!==null)ce=h.getViewport(He);else{const tt=u.getViewSubImage(f,He);ce=tt.viewport,be===0&&(e.setRenderTargetTextures(M,tt.colorTexture,tt.depthStencilTexture),e.setRenderTarget(M))}let Le=R[be];Le===void 0&&(Le=new $n,Le.layers.enable(be),Le.viewport=new wt,R[be]=Le),Le.matrix.fromArray(He.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(He.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ce.x,ce.y,ce.width,ce.height),be===0&&(I.matrix.copy(Le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),le===!0&&I.cameras.push(Le)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const be=u.getDepthInformation(ie[0]);be&&be.isValid&&be.texture&&g.init(be,r.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let be=0;be<ie.length;be++){const He=ie[be].camera;if(He){let ce=p[He];ce||(ce=new Cv,p[He]=ce);const Le=u.getCameraImage(He);ce.sourceTexture=Le}}}}for(let ie=0;ie<b.length;ie++){const le=w[ie],fe=b[ie];le!==null&&fe!==void 0&&fe.update(le,oe,c||a)}ee&&ee(X,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}const ne=new Bv;ne.setAnimationLoop(re),this.setAnimationLoop=function(X){ee=X},this.dispose=function(){}}}const QA=new mt,qv=new Ve;qv.set(-1,0,0,0,1,0,0,0,1);function eR(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Iv(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,S,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),S=x.envMap,M=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(QA.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qv),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tR(t,e,n,i){let r={},s={};function a(x,S){const M=S.program;i.uniformBlockBinding(x,M,r[x.id])}function o(x,S){let M=r[x.id];M===void 0&&(m(x),M=l(x),r[x.id]=M,x.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(x,b);const w=e.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function l(x){const S=t.createBuffer(),M=x.__size,b=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(x){const S=r[x.id],M=x.uniforms,b=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,v=M.length;w<v;w++){const E=M[w];if(Array.isArray(E))for(let N=0,C=E.length;N<C;N++)d(E[N],w,N,b);else d(E,w,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(x,S,M,b){if(f(x,S,M,b)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let N=0;N<v.length;N++){const C=v[N],P=_(C,!0);u(C,x.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,x.__data)}}function u(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function f(x,S,M,b){const w=x.value,v=S+"_"+M;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);const E=b[v];let N=!1;for(let C=0;C<w.length;C++)h(w[C],E,C)===!0&&(N=!0);return N}return h(w,b,v)}function h(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{const b=S[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){const S=x.uniforms;let M=0;const b=16;for(let v=0,E=S.length;v<E;v++){const N=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,P=N.length;C<P;C++){const R=N[C],I=Array.isArray(R.value)?R.value:[R.value],G=Array.isArray(S[v])||Array.isArray(R.value);let B=M;for(let z=0,F=I.length;z<F;z++){const H=I[z],W=_(H,G),ee=M%b,re=ee%W.boundary,ne=ee+re;M+=re,ne!==0&&b-ne<W.storage&&(M+=b-ne),z===0&&(B=M),M+=W.storage}const k=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new k((M-B)/Float32Array.BYTES_PER_ELEMENT),R.__offset=B}}const w=M%b;return w>0&&(M+=b-w),x.__size=M,x.__cache={},this}function _(x,S){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){const S=x.target;S.removeEventListener("dispose",g),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:p}}const nR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function iR(){return vi===null&&(vi=new bv(nR,16,16,ss,Pi),vi.name="DFG_LUT",vi.minFilter=Tn,vi.magFilter=Tn,vi.wrapS=Vi,vi.wrapT=Vi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class Zv{constructor(e={}){const{canvas:n=qE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=h,g=new Set([gp,mp,pp]),p=new Set([kn,Ci,vo,oa,dp,fp]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,w=null;const v=[],E=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,R=null,I=null,G=null,B=null;this._outputColorSpace=En;let k=0,z=0,F=null,H=-1,W=null;const ee=new wt,re=new wt;let ne=null;const X=new Ye(0);let oe=0,ie=n.width,le=n.height,fe=1,Re=null,rt=null;const be=new wt(0,0,ie,le),He=new wt(0,0,ie,le);let ce=!1;const Le=new yo,tt=new Sp;let Qe=!1,Ot=!1;const lt=new mt,St=new j,yt=new wt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Ge(){return F===null?fe:1}let D=i;function je(A,V){return n.getContext(A,V)}let We,nt,xe,pt,Ie,Fe,L,T,K,se,U,q,ae,Z,Q,pe,Te,O,te,ue,ge,Se,ye;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${cp}`),n.addEventListener("webglcontextlost",Xe,!1),n.addEventListener("webglcontextrestored",De,!1),n.addEventListener("webglcontextcreationerror",Me,!1),D===null){const V="webgl2";if(D=je(V,A),D===null)throw je(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(A){throw n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),ut("WebGLRenderer: "+A.message),A}function Oe(){We=new o2(D),We.init(),ge=new $A(D,We),nt=new qT(D,We,e,ge),xe=new XA(D,We),nt.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),I=D.createFramebuffer(),G=D.createFramebuffer(),B=D.createFramebuffer(),pt=new u2(D),Ie=new DA,Fe=new KA(D,We,xe,Ie,nt,ge,pt),L=new a2(C),T=new lw(D),Se=new $T(D,T),K=new l2(D,T,pt,Se),se=new f2(D,K,T,Se,pt),O=new d2(D,nt,Fe),Q=new ZT(Ie),U=new NA(C,L,We,nt,Se,Q),q=new eR(C,Ie),ae=new IA,Z=new zA(We),Te=new KT(C,L,xe,se,m,l),pe=new jA(C,se,nt),ye=new tR(D,pt,nt,xe),te=new YT(D,We,pt),ue=new c2(D,We,pt),pt.programs=U.programs,C.capabilities=nt,C.extensions=We,C.properties=Ie,C.renderLists=ae,C.shadowMap=pe,C.state=xe,C.info=pt}_!==kn&&(N=new p2(_,n.width,n.height,o,r,s));const de=new JA(C,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=We.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=We.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A===void 0||A===fe||(fe=A,this.setSize(ie,le,!1))},this.getSize=function(A){return A.set(ie,le)},this.setSize=function(A,V,J=!0){if(de.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,le=V,n.width=Math.floor(A*fe),n.height=Math.floor(V*fe),J===!0&&(n.style.width=A+"px",n.style.height=V+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ie*fe,le*fe).floor()},this.setDrawingBufferSize=function(A,V,J){ie=A,le=V,fe=J,n.width=Math.floor(A*J),n.height=Math.floor(V*J),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_===kn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ee)},this.getViewport=function(A){return A.copy(be)},this.setViewport=function(A,V,J,$){A.isVector4?be.set(A.x,A.y,A.z,A.w):be.set(A,V,J,$),xe.viewport(ee.copy(be).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,V,J,$){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,V,J,$),xe.scissor(re.copy(He).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){xe.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Re=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,J=!0){let $=0;if(A){let Y=!1;if(F!==null){const _e=F.texture.format;Y=g.has(_e)}if(Y){const _e=F.texture.type,Ce=p.has(_e),ve=Te.getClearColor(),we=Te.getClearAlpha(),Ue=ve.r,Be=ve.g,et=ve.b;Ce?(x[0]=Ue,x[1]=Be,x[2]=et,x[3]=we,D.clearBufferuiv(D.COLOR,0,x)):(S[0]=Ue,S[1]=Be,S[2]=et,S[3]=we,D.clearBufferiv(D.COLOR,0,S))}else $|=D.COLOR_BUFFER_BIT}V&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),R=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",De,!1),n.removeEventListener("webglcontextcreationerror",Me,!1),N!==null&&N.dispose(),Te.dispose(),ae.dispose(),Z.dispose(),Fe.dispose(),Ie.dispose(),L.dispose(),se.dispose(),K.dispose(),Se.dispose(),ye.dispose(),U.dispose(),de.dispose(),de.removeEventListener("sessionstart",Ip),de.removeEventListener("sessionend",Up),Lr.stop()};function Xe(A){A.preventDefault(),mg("WebGLRenderer: Context Lost."),P=!0}function De(){mg("WebGLRenderer: Context Restored."),P=!1;const A=pt.autoReset,V=pe.enabled,J=pe.autoUpdate,$=pe.needsUpdate,Y=pe.type;Oe(),pt.autoReset=A,pe.enabled=V,pe.autoUpdate=J,pe.needsUpdate=$,pe.type=Y}function Me(A){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){const V=A.target;V.removeEventListener("dispose",Ke),Bt(V)}function Bt(A){ei(A),Ie.remove(A)}function ei(A){const V=Ie.get(A).programs;V!==void 0&&(V.forEach(function(J){U.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&U.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,J,$,Y,_e){V===null&&(V=Ut);const Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=hS(A,V,J,$,Y);xe.setMaterial($,Ce);let we=J.index,Ue=1;if($.wireframe===!0){if(we=K.getWireframeAttribute(J),we===void 0)return;Ue=2}const Be=J.drawRange,et=J.attributes.position;let Ne=Be.start*Ue,qe=(Be.start+Be.count)*Ue;_e!==null&&(Ne=Math.max(Ne,_e.start*Ue),qe=Math.min(qe,(_e.start+_e.count)*Ue)),we!==null?(Ne=Math.max(Ne,0),qe=Math.min(qe,we.count)):et!=null&&(Ne=Math.max(Ne,0),qe=Math.min(qe,et.count));const Dt=qe-Ne;if(Dt<0||Dt===1/0)return;Se.setup(Y,$,ve,J,we);let _t,gt=te;if(we!==null&&(_t=T.get(we),gt=ue,gt.setIndex(_t)),Y.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*Ge()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(Y.isLine){let sn=$.linewidth;sn===void 0&&(sn=1),xe.setLineWidth(sn*Ge()),Y.isLineSegments?gt.setMode(D.LINES):Y.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else Y.isPoints?gt.setMode(D.POINTS):Y.isSprite&&gt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(We.get("WEBGL_multi_draw"))gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const sn=Y._multiDrawStarts,Pe=Y._multiDrawCounts,pn=Y._multiDrawCount,ct=we?T.get(we).bytesPerElement:1,Ir=Ie.get($).currentProgram.getUniforms();for(let an=0;an<pn;an++)Ir.setValue(D,"_gl_DrawID",an),gt.render(sn[an]/ct,Pe[an])}else if(Y.isInstancedMesh)gt.renderInstances(Ne,Dt,Y.count);else if(J.isInstancedBufferGeometry){const sn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Pe=Math.min(J.instanceCount,sn);gt.renderInstances(Ne,Dt,Pe)}else gt.render(Ne,Dt)};function Lp(A,V,J,$){R!==null&&A.isNodeMaterial&&R.setObject($,A),Qe===!0&&Q.setState(A,J,!1),A.transparent===!0&&A.side===Ei&&A.forceSinglePass===!1?(A.side=Pn,A.needsUpdate=!0,ga(A,V,$),A.side=is,A.needsUpdate=!0,ga(A,V,$),A.side=Ei):ga(A,V,$)}this.compile=function(A,V,J=null){J===null&&(J=A),R!==null&&R.renderStart(A,V,J),w=Z.get(J),w.init(V),E.push(w),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),A!==J&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),R!==null&&R.updateLights(w.state.lightsArray),Ot=this.localClippingEnabled,Qe=Q.init(this.clippingPlanes,Ot),Qe===!0&&Q.setGlobalState(this.clippingPlanes,V),R!==null&&pe.render(w.state.shadowsArray,J,V);const $=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const _e=Y.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){const ve=_e[Ce];Lp(ve,J,V,Y),$.add(ve)}else Lp(_e,J,V,Y),$.add(_e)}),w=E.pop(),R!==null&&R.renderEnd(),$},this.compileAsync=function(A,V,J=null){const $=this.compile(A,V,J);return new Promise(Y=>{function _e(){if($.forEach(function(Ce){const we=Ie.get(Ce).currentProgram;(we===void 0||we.isReady())&&$.delete(Ce)}),$.size===0){Y(A);return}setTimeout(_e,10)}We.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let nu=null;function dS(A){nu&&nu(A)}function Ip(){Lr.stop()}function Up(){Lr.start()}const Lr=new Bv;Lr.setAnimationLoop(dS),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(A){nu=A,de.setAnimationLoop(A),A===null?Lr.stop():Lr.start()},de.addEventListener("sessionstart",Ip),de.addEventListener("sessionend",Up),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(A,V);const J=de.enabled===!0&&de.isPresenting===!0,$=N!==null&&(F===null||J)&&N.begin(C,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(V),V=de.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,V,F),w=Z.get(A,E.length),w.init(V),w.state.textureUnits=Fe.getTextureUnits(),E.push(w),lt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?tt.setFromArrayCamera(V):Le.setFromProjectionMatrix(lt,di,V.reversedDepth),Ot=this.localClippingEnabled,Qe=Q.init(this.clippingPlanes,Ot),b=ae.get(A,v.length),b.init(),v.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&iu(Ce,V,-1/0,C.sortObjects)}iu(A,V,0,C.sortObjects),b.finish(),R!==null&&R.updateLights(w.state.lightsArray),C.sortObjects===!0&&b.sort(Re,rt),Tt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Tt&&Te.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&Q.beginShadows();const Y=w.state.shadowsArray;if(pe.render(Y,A,V),Qe===!0&&Q.endShadows(),($&&N.hasRenderPass())===!1){const Ce=b.opaque,ve=b.transmissive;if(w.setupLights(),V.isArrayCamera){const we=V.cameras;if(ve.length>0)for(let Ue=0,Be=we.length;Ue<Be;Ue++){const et=we[Ue];kp(Ce,ve,A,et)}Tt&&Te.render(A);for(let Ue=0,Be=we.length;Ue<Be;Ue++){const et=we[Ue];Fp(b,A,et,et.viewport)}}else ve.length>0&&kp(Ce,ve,A,V),Tt&&Te.render(A),Fp(b,A,V)}F!==null&&z===0&&(Fe.updateMultisampleRenderTarget(F),Fe.updateRenderTargetMipmap(F)),$&&N.end(C),A.isScene===!0&&A.onAfterRender(C,A,V),Se.resetDefaultState(),H=-1,W=null,E.pop(),E.length>0?(w=E[E.length-1],Fe.setTextureUnits(w.state.textureUnits),Qe===!0&&Q.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,R!==null&&R.renderEnd()};function iu(A,V,J,$){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ce=V.isArrayCamera?tt:Le;if(!A.frustumCulled||A.intersectsFrustum(Ce)){$&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);const ve=se.update(A),we=A.material;we.visible&&b.push(A,ve,we,J,yt.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=V.isArrayCamera?tt:Le;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const ve=se.update(A),we=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),yt.copy(ve.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(we)){const Ue=ve.groups;for(let Be=0,et=Ue.length;Be<et;Be++){const Ne=Ue[Be],qe=we[Ne.materialIndex];qe&&qe.visible&&b.push(A,ve,qe,J,yt.z,Ne,V)}}else we.visible&&b.push(A,ve,we,J,yt.z,null,V)}}}const _e=A.children;for(let Ce=0,ve=_e.length;Ce<ve;Ce++)iu(_e[Ce],V,J,$)}function Fp(A,V,J,$){const{opaque:Y,transmissive:_e,transparent:Ce}=A;w.setupLightsView(J),Qe===!0&&Q.setGlobalState(C.clippingPlanes,J),$&&xe.viewport(ee.copy($)),Y.length>0&&Fo(Y,V,J),_e.length>0&&Fo(_e,V,J),Ce.length>0&&Fo(Ce,V,J),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function kp(A,V,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){const Ne=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Ri(1,1,{generateMipmaps:!0,type:Ne?Pi:kn,minFilter:aa,samples:Math.max(4,nt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const _e=w.state.transmissionRenderTarget[$.id],Ce=$.viewport||ee;_e.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const ve=C.getRenderTarget(),we=C.getActiveCubeFace(),Ue=C.getActiveMipmapLevel();C.setRenderTarget(_e),C.getClearColor(X),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&Te.render(J);const Be=C.toneMapping;C.toneMapping=Xi;const et=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Qe===!0&&Q.setGlobalState(C.clippingPlanes,$),Fo(A,J,$),Fe.updateMultisampleRenderTarget(_e),Fe.updateRenderTargetMipmap(_e),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let qe=0,Dt=V.length;qe<Dt;qe++){const _t=V[qe],{object:gt,geometry:sn,material:Pe,group:pn}=_t;if(Pe.side===Ei&&gt.layers.test($.layers)){const ct=Pe.side;Pe.side=Pn,Pe.needsUpdate=!0,Op(gt,J,$,sn,Pe,pn),Pe.side=ct,Pe.needsUpdate=!0,Ne=!0}}Ne===!0&&(Fe.updateMultisampleRenderTarget(_e),Fe.updateRenderTargetMipmap(_e))}C.setRenderTarget(ve,we,Ue),C.setClearColor(X,oe),et!==void 0&&($.viewport=et),C.toneMapping=Be}function Fo(A,V,J){const $=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,_e=A.length;Y<_e;Y++){const Ce=A[Y],{object:ve,geometry:we,group:Ue}=Ce;let Be=Ce.material;Be.allowOverride===!0&&$!==null&&(Be=$),ve.layers.test(J.layers)&&Op(ve,V,J,we,Be,Ue)}}function Op(A,V,J,$,Y,_e){R!==null&&Y.isNodeMaterial&&R.setObject(A,Y),A.onBeforeRender(C,V,J,$,Y,_e),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(C,V,J,$,A,_e),Y.transparent===!0&&Y.side===Ei&&Y.forceSinglePass===!1?(Y.side=Pn,Y.needsUpdate=!0,C.renderBufferDirect(J,V,$,Y,A,_e),Y.side=is,Y.needsUpdate=!0,C.renderBufferDirect(J,V,$,Y,A,_e),Y.side=Ei):C.renderBufferDirect(J,V,$,Y,A,_e),A.onAfterRender(C,V,J,$,Y,_e)}function Bp(A){let V=0;for(const J of A)J.texture!==null&&V++;return V}function ga(A,V,J){V.isScene!==!0&&(V=Ut);const $=Ie.get(A),Y=w.state.lights,_e=w.state.shadowsArray,Ce=Y.state.version,ve=U.getParameters(A,Y.state,_e,V,J,w.state.lightProbeGridArray),we=U.getProgramCacheKey(ve);let Ue=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;const Be=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=L.get(A.envMap||$.environment,Be),$.envMapRotation=$.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Ke),Ue=new Map,$.programs=Ue,$.programVariants=new Map);let et=Ue.get(we);if(et!==void 0){if($.currentProgram===et&&$.lightsStateVersion===Ce)return Hp(A,ve),et}else ve.uniforms=U.getUniforms(A),R!==null&&A.isNodeMaterial&&R.build(A,J,ve),A.onBeforeCompile(ve,C),et=U.acquireProgram(ve,we),Ue.set(we,et),$.uniforms=ve.uniforms;const Ne=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=Q.uniform),Hp(A,ve),$.needsLights=mS(A),$.lightsStateVersion=Ce,$.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Bp(w.state.lightProbeGridArray),$.currentProgram=et,$.uniformsList=null,et}function fS(A,V,J,$,Y){const _e=Ie.get(A),Ce=_e.currentProgram.id+","+$+","+Y;let ve=_e.programVariants.get(Ce);return ve===void 0?(ve=ga(A,V,J),_e.programVariants.set(Ce,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=$,_e.toneMapping=Y),ve}function zp(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Zl.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Hp(A,V){const J=Ie.get(A);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function hS(A,V,J,$,Y){V.isScene!==!0&&(V=Ut),Fe.resetTextureUnits();const _e=V.fog,Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,ve=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:it.workingColorSpace,we=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Ue=L.get($.envMap||Ce,we),Be=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,et=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ne=!!J.morphAttributes.position,qe=!!J.morphAttributes.normal,Dt=!!J.morphAttributes.color;let _t=Xi;$.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(_t=C.toneMapping);const gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,sn=gt!==void 0?gt.length:0,Pe=Ie.get($),pn=w.state.lights;if(Qe===!0&&(Ot===!0||A!==W)){const Mt=A===W&&$.id===H;Q.setState($,A,Mt)}let ct=!1,Ir=!1;$.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==pn.state.version||Y.isBatchedMesh&&Pe.batching===!1||!Y.isBatchedMesh&&Pe.batching===!0||Y.isBatchedMesh&&Pe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pe.instancing===!1||!Y.isInstancedMesh&&Pe.instancing===!0||Y.isSkinnedMesh&&Pe.skinning===!1||!Y.isSkinnedMesh&&Pe.skinning===!0||Y.isInstancedMesh&&Pe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pe.instancingMorph===!1&&Y.morphTexture!==null||Pe.envMap!==Ue||$.fog===!0&&Pe.fog!==_e||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==Q.numPlanes||Pe.numIntersection!==Q.numIntersection)||Pe.vertexAlphas!==Be||Pe.vertexTangents!==et||Pe.morphTargets!==Ne||Pe.morphNormals!==qe||Pe.morphColors!==Dt||Pe.morphTargetsCount!==sn||Pe.numLightProbeGrids!==Bp(w.state.lightProbeGridArray)?ct=!0:(Pe.outputColorSpace!==ve||Pe.toneMapping!==_t)&&(Ir=!0):(ct=!0,Pe.__version=$.version);let an=Pe.currentProgram;(ct===!0||Ir===!0)&&(an=Ir===!0?fS($,V,Y,ve,_t):ga($,V,Y),R&&$.isNodeMaterial&&R.onUpdateProgram($,an,Pe));let ko=!1,tr=!1,Ur=!1;const st=an.getUniforms(),qt=Pe.uniforms;if(xe.useProgram(an.program)&&(ko=!0,tr=!0,Ur=!0),$.id!==H&&(H=$.id,tr=!0),ko||W!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),st.setValue(D,"projectionMatrix",A.projectionMatrix),st.setValue(D,"viewMatrix",A.matrixWorldInverse);const Vt=st.map.cameraPosition;Vt!==void 0&&Vt.setValue(D,St.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&st.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&st.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,tr=!0,Ur=!0)}if(Pe.needsLights&&(pn.state.sunShadowMap.length>0&&st.setValue(D,"sunShadowMap",pn.state.sunShadowMap,Fe),pn.state.directionalShadowMap.length>0&&st.setValue(D,"directionalShadowMap",pn.state.directionalShadowMap,Fe),pn.state.spotShadowMap.length>0&&st.setValue(D,"spotShadowMap",pn.state.spotShadowMap,Fe),pn.state.pointShadowMap.length>0&&st.setValue(D,"pointShadowMap",pn.state.pointShadowMap,Fe)),Y.isSkinnedMesh){st.setOptional(D,Y,"bindMatrix"),st.setOptional(D,Y,"bindMatrixInverse");const Mt=Y.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),st.setValue(D,"boneTexture",Mt.boneTexture,Fe))}Y.isBatchedMesh&&(st.setOptional(D,Y,"batchingTexture"),st.setValue(D,"batchingTexture",Y._matricesTexture,Fe),st.setOptional(D,Y,"batchingIdTexture"),st.setValue(D,"batchingIdTexture",Y._indirectTexture,Fe),st.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&st.setValue(D,"batchingColorTexture",Y._colorsTexture,Fe));const ti=J.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&O.update(Y,J,an),(tr||Pe.receiveShadow!==Y.receiveShadow)&&(Pe.receiveShadow=Y.receiveShadow,st.setValue(D,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(qt.envMapIntensity.value=V.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=iR()),tr){if(st.setValue(D,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&pS(qt,Ur),_e&&$.fog===!0&&q.refreshFogUniforms(qt,_e),q.refreshMaterialUniforms(qt,$,fe,le,w.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const Mt=M;let Vt=0;for(const mi of w.state.lightProbeGridArray)mi.texture!==null&&(Mt.textures[Vt]=mi.texture,Mt.min[Vt]=mi.boundingBox.min,Mt.max[Vt]=mi.boundingBox.max,Mt.resolution[Vt]=mi.resolution,Mt.intensity[Vt]=mi.intensity,Vt++);for(const mi in Mt)Mt[mi].length=Vt;qt.probesSH.value=Mt.textures,qt.probesMin.value=Mt.min,qt.probesMax.value=Mt.max,qt.probesResolution.value=Mt.resolution,qt.probesIntensity.value=Mt.intensity}Zl.upload(D,zp(Pe),qt,Fe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zl.upload(D,zp(Pe),qt,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&st.setValue(D,"center",Y.center),st.setValue(D,"modelViewMatrix",Y.modelViewMatrix),st.setValue(D,"normalMatrix",Y.normalMatrix),st.setValue(D,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){const Mt=$.uniformsGroups;for(let Vt=0,mi=Mt.length;Vt<mi;Vt++){const Vp=Mt[Vt];ye.update(Vp,an),ye.bind(Vp,an)}}return an}function pS(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function mS(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,V,J){const $=Ie.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ie.get(A.texture).__webglTexture=V,Ie.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const J=Ie.get(A);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,J=0){F=A,k=V,z=J;let $=null,Y=!1,_e=!1;if(A){const ve=Ie.get(A);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),ee.copy(A.viewport),re.copy(A.scissor),ne=A.scissorTest,xe.viewport(ee),xe.scissor(re),xe.setScissorTest(ne),H=-1;return}else if(ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(A);else if(ve.__hasExternalTextures)Fe.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Be=A.depthTexture;if(ve.__boundDepthTexture!==Be){if(Be!==null&&Ie.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);const Ue=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[V])?$=Ue[V][J]:$=Ue[V],Y=!0):A.samples>0&&Fe.useMultisampledRTT(A)===!1?$=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?$=Ue[J]:$=Ue,ee.copy(A.viewport),re.copy(A.scissor),ne=A.scissorTest}else ee.copy(be).multiplyScalar(fe).round(),re.copy(He).multiplyScalar(fe).round(),ne=ce;if(J!==0&&($=I),xe.bindFramebuffer(D.FRAMEBUFFER,$)&&xe.drawBuffers(A,$),xe.viewport(ee),xe.scissor(re),xe.setScissorTest(ne),Y){const ve=Ie.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+V,ve.__webglTexture,J)}else if(_e){const ve=V;for(let we=0;we<A.textures.length;we++){const Ue=Ie.get(A.textures[we]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+we,Ue.__webglTexture,J,ve)}}else if(A!==null&&J!==0){const ve=Ie.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,J)}H=-1};function Gp(A){const V=Ie.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=nt.textureFormatReadable(A.format),V.__typeReadable=nt.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,J,$,Y,_e,Ce,ve=0){if(!(A&&A.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we){const Ue=xe.getBoundFramebuffer(D.READ_FRAMEBUFFER);xe.bindFramebuffer(D.READ_FRAMEBUFFER,we);try{const Be=A.textures[ve],et=Be.format,Ne=Be.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const qe=Gp(Be);if(qe.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-$&&J>=0&&J<=A.height-Y&&D.readPixels(V,J,$,Y,ge.convert(et),ge.convert(Ne),_e)}finally{xe.bindFramebuffer(D.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,V,J,$,Y,_e,Ce,ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce]),Array.isArray(we)&&(we=we[0]),we)if(V>=0&&V<=A.width-$&&J>=0&&J<=A.height-Y){const Ue=xe.getBoundFramebuffer(D.READ_FRAMEBUFFER);xe.bindFramebuffer(D.READ_FRAMEBUFFER,we);const Be=A.textures[ve],et=Be.format,Ne=Be.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);const qe=Gp(Be);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(V,J,$,Y,ge.convert(et),ge.convert(Ne),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(D.READ_FRAMEBUFFER,Ue);const _t=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ZE(D,_t,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Dt),D.deleteSync(_t),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,J=0){const $=Math.pow(2,-J),Y=Math.floor(A.image.width*$),_e=Math.floor(A.image.height*$),Ce=V!==null?V.x:0,ve=V!==null?V.y:0;Fe.setTexture2D(A,0),xe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,J,0,0,Ce,ve,Y,_e),xe.unbindTexture()},this.copyTextureToTexture=function(A,V,J=null,$=null,Y=0,_e=0){let Ce,ve,we,Ue,Be,et,Ne,qe,Dt;const _t=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(J!==null)Ce=J.max.x-J.min.x,ve=J.max.y-J.min.y,we=J.isBox3?J.max.z-J.min.z:1,Ue=J.min.x,Be=J.min.y,et=J.isBox3?J.min.z:0;else{const st=Math.pow(2,-Y);Ce=Math.floor(A.width*st),ve=Math.floor(A.height*st),A.isDataArrayTexture?we=_t.depth:A.isData3DTexture?we=Math.floor(_t.depth*st):we=1,Ue=0,Be=0,et=0}$!==null?(Ne=$.x,qe=$.y,Dt=$.z):(Ne=0,qe=0,Dt=0);const gt=ge.convert(V.format),sn=ge.convert(V.type);let Pe;V.isData3DTexture?(Fe.setTexture3D(V,0),Pe=D.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Fe.setTexture2DArray(V,0),Pe=D.TEXTURE_2D_ARRAY):(Fe.setTexture2D(V,0),Pe=D.TEXTURE_2D),xe.activeTexture(D.TEXTURE0),xe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),xe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),xe.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);const pn=xe.getParameter(D.UNPACK_ROW_LENGTH),ct=xe.getParameter(D.UNPACK_IMAGE_HEIGHT),Ir=xe.getParameter(D.UNPACK_SKIP_PIXELS),an=xe.getParameter(D.UNPACK_SKIP_ROWS),ko=xe.getParameter(D.UNPACK_SKIP_IMAGES);xe.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),xe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),xe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ue),xe.pixelStorei(D.UNPACK_SKIP_ROWS,Be),xe.pixelStorei(D.UNPACK_SKIP_IMAGES,et);const tr=A.isDataArrayTexture||A.isData3DTexture,Ur=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const st=Ie.get(A),qt=Ie.get(V),ti=Ie.get(st.__renderTarget),Mt=Ie.get(qt.__renderTarget);xe.bindFramebuffer(D.READ_FRAMEBUFFER,ti.__webglFramebuffer),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Vt=0;Vt<we;Vt++)tr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,Y,et+Vt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(V).__webglTexture,_e,Dt+Vt)),D.blitFramebuffer(Ue,Be,Ue+Ce,Be+ve,Ne,qe,Ne+Ce,qe+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ie.has(A)){const st=Ie.get(A),qt=Ie.get(V);xe.bindFramebuffer(D.READ_FRAMEBUFFER,G),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let ti=0;ti<we;ti++)tr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,st.__webglTexture,Y,et+ti):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,st.__webglTexture,Y),Ur?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,_e,Dt+ti):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,_e),Y!==0?D.blitFramebuffer(Ue,Be,Ue+Ce,Be+ve,Ne,qe,Ne+Ce,qe+ve,D.COLOR_BUFFER_BIT,D.NEAREST):Ur?D.copyTexSubImage3D(Pe,_e,Ne,qe,Dt+ti,Ue,Be,Ce,ve):D.copyTexSubImage2D(Pe,_e,Ne,qe,Ue,Be,Ce,ve);xe.bindFramebuffer(D.READ_FRAMEBUFFER,null),xe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ur?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Pe,_e,Ne,qe,Dt,Ce,ve,we,gt,sn,_t.data):V.isCompressedArrayTexture?D.compressedTexSubImage3D(Pe,_e,Ne,qe,Dt,_t.width,_t.height,we,gt,_t.data):D.texSubImage3D(Pe,_e,Ne,qe,Dt,Ce,ve,we,gt,sn,_t):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,Ne,qe,Ce,ve,gt,sn,_t.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,Ne,qe,_t.width,_t.height,gt,_t.data):D.texSubImage2D(D.TEXTURE_2D,_e,Ne,qe,Ce,ve,gt,sn,_t);xe.pixelStorei(D.UNPACK_ROW_LENGTH,pn),xe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct),xe.pixelStorei(D.UNPACK_SKIP_PIXELS,Ir),xe.pixelStorei(D.UNPACK_SKIP_ROWS,an),xe.pixelStorei(D.UNPACK_SKIP_IMAGES,ko),_e===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&D.generateMipmap(Pe),xe.unbindTexture()},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&Fe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Fe.setTextureCube(A,0):A.isData3DTexture?Fe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Fe.setTexture2DArray(A,0):Fe.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){k=0,z=0,F=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}const g0={type:"change"},Tp={type:"start"},Jv={type:"end"},Cl=new wv,x0=new Bi,rR=Math.cos(70*n1.DEG2RAD),Wt=new j,Mn=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sd=1e-6;class sR extends aw{constructor(e,n=null){super(e,n),this.state=dt.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Ar,this._lastTargetPosition=new j,this._quat=new Ar().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kg,this._sphericalDelta=new Kg,this._scale=1,this._panOffset=new j,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new j,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=oR.bind(this),this._onPointerDown=aR.bind(this),this._onPointerUp=lR.bind(this),this._onContextMenu=mR.bind(this),this._onMouseWheel=dR.bind(this),this._onKeyDown=fR.bind(this),this._onTouchStart=hR.bind(this),this._onTouchMove=pR.bind(this),this._onMouseDown=cR.bind(this),this._onMouseMove=uR.bind(this),this._interceptControlDown=gR.bind(this),this._interceptControlUp=xR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(g0),this.update(),this.state=dt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Wt.copy(n).sub(this.target),Wt.applyQuaternion(this._quat),this._spherical.setFromVector3(Wt),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),r<-Math.PI?r+=Mn:r>Math.PI&&(r-=Mn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Wt.setFromSpherical(this._spherical),Wt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Wt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Wt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Wt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Cl.origin.copy(this.object.position),Cl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cl.direction))<rR?this.object.lookAt(this.target):(x0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cl.intersectPlane(x0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>sd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sd||this._lastTargetPosition.distanceToSquared(this.target)>sd?(this.dispatchEvent(g0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Wt.setFromMatrixColumn(n,0),Wt.multiplyScalar(-e),this._panOffset.add(Wt)}_panUp(e,n){this.screenSpacePanning===!0?Wt.setFromMatrixColumn(n,1):(Wt.setFromMatrixColumn(n,0),Wt.crossVectors(this.object.up,Wt)),Wt.multiplyScalar(e),this._panOffset.add(Wt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Wt.copy(r).sub(this.target);let s=Wt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ke,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function aR(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function oR(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function lR(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jv),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function cR(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=dt.DOLLY;break;case $s.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=dt.ROTATE}break;case $s.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Tp)}function uR(t){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function dR(t){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(t.preventDefault(),this.dispatchEvent(Tp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Jv))}function fR(t){this.enabled!==!1&&this._handleKeyDown(t)}function hR(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case zs.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(t),this.state=dt.TOUCH_ROTATE;break;case zs.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(t),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=dt.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Tp)}function pR(t){switch(this._trackPointer(t),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=dt.NONE}}function mR(t){this.enabled!==!1&&t.preventDefault()}function gR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const at=16,ui=19.2,oh=24.5,Fn=6,qa=13,lh=[[1,0],[0,1],[-1,0],[0,-1]],_R=1/240,_0="physics-1";function vR(t){const{w:e,h:n,ports:i}=t.graph,r=i.filter(s=>s.role!=="off").map(s=>({dir:s.dir,role:s.role,x:s.xy[0]*at+(t.dims[0]-e*at)/2,y:s.xy[1]*at+(t.dims[1]-n*at)/2,z:s.z}));return{mesh:t.mesh,dims:t.dims,sockets:r}}function Qv(){const t=[[-16,-Fn],[16,-Fn],[16,ui-Fn]];for(let e=0;e<=32;e++){const n=e*Math.PI/32;t.push([qa*Math.cos(n),qa*(1-Math.sin(n))])}return t.push([-16,ui-Fn]),t}function eS({model:t,inlet:e,trace:n,playing:i,rate:r,reset:s,onFinish:a,failed:o}){const l=me.useRef(null),c=me.useRef({});return me.useEffect(()=>{const d=l.current,u=new yv,f=new $n(38,1,.1,1e4),h=new Zv({antialias:!0});h.setPixelRatio(Math.min(2,devicePixelRatio)),h.setClearColor(15857145),d.appendChild(h.domElement);const m=new sR(f,h.domElement);f.up.set(0,0,1),m.screenSpacePanning=!1,m.enablePan=!!t.groups;const[_,g,p]=t.dims,x=Math.hypot(_,g,p),S=new j(_/2,g/2,p/2);m.target.copy(S),f.position.copy(S).add(new j(.55,-1.05,1.14).multiplyScalar(x)),m.update();const M=new sh(16775146,2.1);M.position.set(-2,-4,8),u.add(M,new Fv(16777215,11322605,1.9));const b=new hn;b.setAttribute("position",new Nn(t.mesh,3)),b.computeVertexNormals();const w=(t.groups||[{color:7557578}]).map(({color:B,start:k,count:z},F)=>(t.groups&&b.addGroup(k,z,F),new $i({color:B,side:Ei,roughness:.65}))),v=new xt(b,t.groups?w:w[0]);u.add(v);let E;t.supports&&(E=new Tv(new Gn(1,1,1),new $i({color:14870768}),t.supports.length),t.supports.forEach((B,k)=>E.setMatrixAt(k,new mt().makeScale(B.w-.5,B.h-.5,B.d-.5).setPosition(B.x,B.y,B.z))),u.add(E));const N=new xt(new Qc(oh/2,36,24),new $i({color:16756224,emissive:7942912,roughness:.3}));u.add(N);const C=[];let P=0,R=0;for(const B of t.sockets){const k=document.createElement("span"),z=B.role==="in";k.textContent=z?(t.groups?"S":"E")+ ++P:(t.groups?"Z":"A")+ ++R,k.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1",k.style.background=z?"#065f46":"#1d4ed8",d.appendChild(k);const[F,H]=lh[B.dir];C.push([k,new j(B.x+F*14,B.y+H*14,B.z+10)])}function I(){h.render(u,f);for(const[B,k]of C){const z=k.clone().project(f);B.style.left=(z.x+1)*50+"%",B.style.top=(1-z.y)*50+"%",B.style.transform="translate(-50%,-50%)"}}m.addEventListener("change",I);const G=new ResizeObserver(()=>{!d.clientWidth||!d.clientHeight||(h.setSize(d.clientWidth,d.clientHeight),f.aspect=d.clientWidth/d.clientHeight,f.updateProjectionMatrix(),I())});return G.observe(d),c.current={ball:N,draw:I,materials:w,frame:0},()=>{G.disconnect(),m.dispose(),h.dispose(),b.dispose(),w.forEach(B=>B.dispose()),N.material.dispose(),N.geometry.dispose(),E&&(E.dispose(),E.geometry.dispose(),E.material.dispose()),d.replaceChildren()}},[t]),me.useEffect(()=>{const d=c.current;d.frame=0,d.materials.forEach((f,h)=>f.emissive.setHex(h===o?12131356:0));const u=t.sockets.filter(f=>f.role==="in")[e];n!=null&&n.length?d.ball.position.fromArray(n):d.ball.position.set(u.x,u.y,u.z+oh/2),d.draw()},[n,t,s,e,o]),me.useEffect(()=>{if(!i||!(n!=null&&n.length))return;const d=c.current;let u=performance.now(),f;function h(m){d.frame+=Math.min(.08,(m-u)/1e3)*r/_R,u=m;const _=Math.min(Math.floor(d.frame),n.length/3-1);d.ball.position.fromArray(n,_*3),d.draw(),_*3+3<n.length?f=requestAnimationFrame(h):a()}return f=requestAnimationFrame(h),()=>cancelAnimationFrame(f)},[i,r,n,s,t,a]),y.jsx("div",{ref:l,className:"relative overflow-hidden rounded-xl w-full",style:{height:"clamp(280px,44vh,540px)"}})}const v0=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(t=>{const e=vn.pieces[t];return[t,e?e.name+" "+e.size+(t.endsWith("l")?" links":t.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"]}));function tS(t,e=t==="tunnel",n){const i=n||vn.pieces[t==="tunnel"?"s4":t],r=i.blk[2]*at,s=i.drop*ui,a=t.startsWith("c"),o=t.endsWith("l"),l=t==="w6"||t==="wr6",c=a||l?r:32,d=[],u=[],f=(m,_,g,p,x)=>u.push({x:m,y:_,z:g,dir:p,role:x}),h=(m,_,g,p)=>d.push(...m,..._,...g,...m,...g,...p);if(t==="x2"){const m=(_,g)=>{const p=Math.min(Math.abs(_-16),Math.abs(g-16),qa);return[_,g,Fn+qa-Math.sqrt(qa**2-p**2)]};for(let _=0;_<32;_++)for(let g=0;g<32;g++)h(m(_,g),m(_+1,g),m(_+1,g+1),m(_,g+1));f(0,16,Fn,2,"in"),f(32,16,Fn,0,"out"),f(16,0,Fn,3,"out"),f(16,32,Fn,1,"out")}else{let S=function(M,b,w,v){let E=M.map(x(b));for(let N=1;N<=v;N++){const C=M.map(x(b+(w-b)*N/v));for(let P=0;P<E.length;P++){const R=(P+1)%E.length;h(E[P],E[R],C[R],C[P])}E=C}};const m=a?Math.PI/2:l?Math.PI:0,_=l?r/2-16:r-16,g=l?r/2:0,p=m?g*2+_*m:r,x=M=>{const b=M*p,w=Math.min(m,Math.max(0,(b-g)/_)),v=m?Math.min(b,g)+_*Math.sin(w)-Math.max(0,b-g-_*m):b,E=16+_*(1-Math.cos(w)),N=o?-1:1,C=Fn+s*(1-M*M*(3-2*M));return([P,R])=>[v-P*Math.sin(w),(o?c-E:E)+N*P*Math.cos(w),C+R]};if(S(Qv(),0,1,Math.ceil(p/1.5)),e){const M=[[-16,32],[16,32],[16,13]];for(let b=0;b<=24;b++)M.push([14*Math.cos(b*Math.PI/24),13+14*Math.sin(b*Math.PI/24)]);M.push([-16,13]),S(M,.5-24/p,.5+24/p,32)}f(...x(0)([0,0]),2,"in"),f(...x(1)([0,0]),l?2:a?o?3:1:0,"out")}return{mesh:new Float32Array(d),dims:[r,c,e?38+s:ui+s],sockets:u}}const bs=[.2,.35,.5,.65,.8];function SR(t){var p,x;const[e,n,i,r]=t.bbox,s=[],a=[],o=[],l=[],c=[];let d=0,u=0,f;for(const[S,M]of t.pieces.entries()){const b=M.def,w=b.shape==="network",v=w?(M.base||0)*ui:(M.level-M.drop)*ui,[E,N]=lh[M.dir],C=(F,H,W)=>({x:(F[0]-e)*at,y:(F[1]-n)*at,z:W,dir:H,index:S});if(w)f=S;else{const F=C(M.entry,M.dir,M.level*ui+Fn);if(c[S]=F,M.k==="start"||M.inlet&&!t.network.plates){const H=M.k==="start"?14:0;o.push({...F,x:F.x+E*H,y:F.y+N*H,role:"in",dir:(M.dir+2)%4})}M.k==="end"&&l.push({...F,x:F.x+E*16,y:F.y+N*16,role:"out"})}let P,R,I,G=M.dir;if(b.offset){if(!((p=b.mesh)!=null&&p.length))throw Error("Druckmodell fehlt. Bitte erneut importieren.");P=b.mesh,G=(G-(b.forward||0)+4)%4,R=(M.ox-e+E*b.offset[0]-N*b.offset[1])*at,I=(M.oy-n+N*b.offset[0]+E*b.offset[1])*at}else{const F=b.shape||M.k,H=tS(F,!!M.tunnel,b);P=H.mesh,R=(M.entry[0]-e)*at+N*H.sockets[0].y,I=(M.entry[1]-n)*at-E*H.sockets[0].y}const[B,k]=lh[G],z=new Float32Array(P.length);for(let F=0;F<P.length;F+=3)z[F]=R+B*P[F]-k*P[F+1],z[F+1]=I+k*P[F]+B*P[F+1],z[F+2]=v+P[F+2],u=Math.max(u,z[F+2]);s.push({start:d/3,count:z.length/3,color:b.color||vn.colors[M.k]||"#64748b",name:b.name}),a.push(z),d+=z.length}const h=new Float32Array(d);let m=0;for(const S of a)h.set(S,m),m+=S.length;const _=o.map((S,M)=>l.flatMap((b,w)=>{if(!t.network)return[{goal:w,gates:c.slice(1)}];if(!t.network.edges.some(R=>R.inlet===M+1&&R.outlet===w+1))return[];const v=c.filter((R,I)=>t.pieces[I].inlet===M+1),E=t.pieces[v.at(-1).index],[N,C]=E.exitPt,P={x:(N-e)*at,y:(C-n)*at,z:(E.level-E.drop)*ui+Fn,dir:E.next,index:f};return[{goal:w,gates:[...v.slice(1),P,...c.filter((R,I)=>t.pieces[I].outlet===w+1)]}]})),g=(x=t.supports)==null?void 0:x.blocks.map(S=>({x:(S.x-e+S.w/2)*at,y:(S.y-n+S.h/2)*at,z:(S.z+.5)*ui,w:S.w*at,h:S.h*at,d:ui}));return{mesh:h,supports:g,dims:[i*at,r*at,u],groups:s,sockets:[...o,...l],routes:_}}const yR={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",blocked:"Start blockiert",offroute:"Übergang verpasst"},As="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200",MR=As+" !bg-sky-700 text-white hover:!bg-sky-800",ad=t=>t.toFixed(2).replace(".",",")+" m/s",S0=t=>t.status==="exit"?"Ziel "+(t.outlet+1):yR[t.status];function ER({plan:t,seed:e}){const[n,i]=me.useState(null);return me.useEffect(()=>{try{i({plan:t,model:SR(t)})}catch(r){i({plan:t,error:r.message})}},[t]),(n==null?void 0:n.plan)!==t?y.jsx("p",{children:"Baue das Physikmodell …"}):n.error?y.jsx("p",{role:"alert",children:n.error}):y.jsx(wR,{model:n.model,name:t.name,seed:e})}function wR({model:t,name:e,seed:n}){const i=me.useRef(),[r,s]=me.useState(""),[a,o]=me.useState(0),[l,c]=me.useState(!1),[d,u]=me.useState(0),[f,h]=me.useState(.35),[m,_]=me.useState([]),[g,p]=me.useState(0),[x,S]=me.useState(!1),[M,b]=me.useState(1),[w,v]=me.useState(0),E=t.routes.map((k,z)=>z),N=m[g],C=m.filter(k=>k.status==="exit").length;me.useEffect(()=>()=>{var k;return(k=i.current)==null?void 0:k.terminate()},[]);function P(){var k;(k=i.current)==null||k.terminate(),i.current=null,c(!1)}function R(k){p(k),v(z=>z+1),S(!0)}function I(k){const z=k?E.flatMap(W=>bs.map(ee=>({inlet:W,speed:ee}))):[{inlet:d,speed:f}];s(""),_([]),p(0),S(!1),o(z.length),c(!0);const F=i.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-Ch-XVmwL.js",import.meta.url),{type:"module"});function H(W){P(),s(W)}F.onerror=()=>H("Die Simulation konnte nicht ausgeführt werden."),F.onmessage=({data:W})=>{if(i.current===F){if(W.type==="error")return H(W.message);W.type==="shot"&&(_(ee=>[...ee,W.result]),k||R(0)),z.length?F.postMessage({type:"shot",...z.shift()}):P()}},F.postMessage({type:"init",model:t})}const G=m.filter(k=>k.status==="timeout").length,B=(N==null?void 0:N.last)??t.sockets[(N==null?void 0:N.inlet)??d].index;return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["Bahnprüfung · ",e," ",y.jsxs("small",{className:"text-slate-500",children:["#",n]})]}),y.jsxs("div",{className:"flex flex-wrap gap-3 items-center text-sm",children:[y.jsxs("label",{children:["Start ",y.jsx("select",{className:"rounded border p-2",value:d,disabled:l,onChange:k=>u(+k.target.value),children:E.map(k=>y.jsxs("option",{value:k,children:["S",k+1]},k))})]}),y.jsxs("label",{children:["Tempo ",y.jsx("select",{className:"rounded border p-2",value:f,disabled:l,onChange:k=>h(+k.target.value),children:bs.map(k=>y.jsx("option",{value:k,children:ad(k)},k))})]}),y.jsx("button",{className:As,disabled:l,onClick:()=>I(!1),children:"Einzellauf"}),l?y.jsx("button",{className:As,onClick:P,children:"Abbrechen"}):y.jsxs("button",{className:MR,onClick:()=>I(!0),children:["Alle Starts prüfen · ",E.length*bs.length," Läufe"]})]}),y.jsx("p",{className:"text-sm text-slate-600",children:"Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht."}),r&&y.jsx("p",{role:"alert",children:r}),a>0&&y.jsxs("div",{className:"rounded-xl p-3 "+(C===a?"bg-emerald-50":l?"bg-sky-50":"bg-amber-50"),"aria-live":"polite",children:[y.jsxs("b",{children:[l?"Prüfung läuft":m.length<a?"Unvollständig":C===a?"Alle Läufe im Ziel":G+C===m.length?"Ausgang offen":"Prüfung mit Ausfällen"," · ",m.length," von ",a," berechnet"]}),l&&y.jsx("progress",{className:"block w-full my-2",value:m.length,max:a}),m.length>0&&y.jsxs("div",{children:[C," von ",m.length," im Ziel (",Math.round(100*C/m.length)," %) · ",G," offen · ",m.length-G-C," fehlgeschlagen · Erreichte Ziele ",new Set(m.filter(k=>k.status==="exit").map(k=>k.outlet)).size," von ",t.sockets.length-E.length]})]}),y.jsx(eS,{model:t,inlet:(N==null?void 0:N.inlet)??d,trace:N==null?void 0:N.trace,playing:x,rate:M,reset:w,failed:N&&N.status!=="exit"?B:null,onFinish:()=>S(!1)}),N&&y.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[y.jsxs("b",{children:["S",N.inlet+1," · ",ad(N.speed)," · ",S0(N)," · ",N.duration.toFixed(2)," s"]}),N.status!=="exit"&&y.jsxs("span",{className:"text-red-700",children:["Zuletzt erreicht · Teil ",B+1," (",t.groups[B].name,")"]}),!!N.trace.length&&y.jsxs(y.Fragment,{children:[y.jsx("button",{className:As,onClick:()=>R(g),children:"Von vorn"}),y.jsx("button",{className:As,onClick:()=>S(!x),children:x?"Pause":"Abspielen"}),y.jsx("button",{className:As,onClick:()=>b(M===1?.25:1),children:M===1?"Zeitlupe":"Normaltempo"})]})]}),m.length>0&&y.jsxs("div",{className:"overflow-auto",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Lauf zur Wiedergabe auswählen"}),y.jsxs("table",{className:"text-sm w-full",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Start"}),(a===1?[m[0].speed]:bs).map(k=>y.jsx("th",{children:ad(k)},k))]})}),y.jsx("tbody",{children:(a===1?[m[0].inlet]:E).map(k=>y.jsxs("tr",{children:[y.jsxs("th",{children:["S",k+1]}),(a===1?[0]:bs.map((z,F)=>k*bs.length+F)).map(z=>{const F=m[z];return y.jsx("td",{className:"text-center p-1",children:F?y.jsx("button",{onClick:()=>R(z),className:"w-full rounded-lg p-2 "+(F.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(g===z?" ring-2 ring-slate-700":""),children:S0(F)}):"–"},z)})]},k))})]})]}),y.jsxs("p",{className:"text-xs text-slate-500",children:["Modelltest mit einer 24,5-mm-Kugel. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. ",t.supports?"Die Stützsteine sind feste Hindernisse. Die Standfestigkeit bleibt ungeprüft.":"Stütztürme sind nicht simuliert."," Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen."]})]})}function bR(t,e,n,i){const r=e*8,s=n*8,a=Array.from({length:r*s},()=>[]),o=(e*16-i[0])/2,l=(n*16-i[1])/2;let c=25e6;for(let d=0;d<t.length;d+=9){const u=t[d]+o,f=t[d+1]+l,h=t[d+2],m=t[d+3]-t[d],_=t[d+4]-t[d+1],g=t[d+6]-t[d],p=t[d+7]-t[d+1],x=m*p-_*g;if(Math.abs(x)<1e-8)continue;const S=Math.max(0,Math.ceil((u+Math.min(0,m,g)-1)/2)),M=Math.min(r-1,(u+Math.max(0,m,g)-1)/2),b=Math.max(0,Math.ceil((f+Math.min(0,_,p)-1)/2)),w=Math.min(s-1,(f+Math.max(0,_,p)-1)/2);if(c-=Math.max(0,Math.floor(w)-b+1)*Math.max(0,Math.floor(M)-S+1),c<0)throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");for(let v=b;v<=w;v++)for(let E=S;E<=M;E++){const N=E*2+1-u,C=v*2+1-f,P=(N*p-C*g)/x,R=(C*m-N*_)/x;P>=-1e-6&&R>=-1e-6&&P+R<=1.000001&&a[v*r+E].push(h+P*(t[d+5]-h)+R*(t[d+8]-h))}}for(const d of a){d.sort((f,h)=>f-h);let u=0;for(const f of d)(!u||f-d[u-1]>.01)&&(d[u++]=f);if(d.length=u,u>100)throw Error("Zu viele Schichten im Modell.")}return(d,u)=>d>=0&&u>=0&&d<e*16&&u<n*16?a[Math.floor(u/2)*r+Math.floor(d/2)]:[]}const Hs=[[1,0],[0,1],[-1,0],[0,-1]],bo=([t,e],n,i)=>[t+Hs[n][0]*i,e+Hs[n][1]*i],ch=19.2,Zr=11.5;function TR(t,e,n){const i=[];for(let r=0;r<4;r++){const s=r%2?e:n,a=r%2?n:e;for(let o=1;o<s;o++)for(let l=0;l<a/2;l++){const c=[[e-l,o],[o,n-l],[l,o],[o,l]][r],d=(f,h=0)=>t(...bo(bo(c.map(m=>16*m),r,-f),(r+1)%4,h)),u=d(3);for(let f=u.length-1;f>=0;f--){const h=u[f],m=Math.max(0,Math.round((h-6)/ch));if(u[f+1]-h<2*Zr||Math.abs(h-6-m*ch)>7||![3,7].every(g=>{const p=d(g).find(x=>Math.abs(x-h)<4);return p!==void 0&&[-12,12].every(x=>d(g,x).some(S=>S>p+1.6&&S<p+20))}))continue;let _=!0;for(let g=-1;g>=-16*l;g-=2)for(const p of[-11,0,11])d(g,p).some(x=>x>h-4&&x<h+21)&&(_=!1);_&&!i.some(g=>g.dir===r&&g.level===m&&g.xy[r%2?0:1]===o)&&i.push({xy:c,dir:r,level:m,z:h})}}}return i}function AR(t,e,n){const i=e*8,r=n*8,s=[];for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){const l=Zr**2-4*(a*a+o*o);l>0&&s.push([2*a,2*o,Math.sqrt(l)])}return Array.from({length:i*r},(a,o)=>{const l=o%i*2+1,c=Math.floor(o/i)*2+1,d=t(l,c);if(!d.length)return[];const u=[];for(const[m,_,g]of s){const p=t(l+m,c+_);for(let x=0;x<p.length;x++)u.push([p[x]-g,p[x]+g])}u.sort((m,_)=>m[0]-_[0]);const f=[];let h=-1/0;for(const[m,_]of u)m>h+.3&&h>=Zr&&d.some(g=>g<=h-Zr+.1&&g>=h-34)&&f.push({x:l,y:c,i:o,top:h,ceiling:m}),h=Math.max(h,_);return f.push({x:l,y:c,i:o,top:h,ceiling:1/0}),f})}function RR(t,e,n,i){function r(l){const[c,d]=bo(l.xy.map(f=>f*16),l.dir,-3),u=[];for(const f of[-1,1])for(const h of[-1,1]){const m=t[Math.floor((d+h)/2)*e+Math.floor((c+f)/2)];for(const _ of m||[])Math.abs(_.top-l.z-Zr)<5&&u.push(_)}return u}const s=r(n),a=new Map(s.map(l=>[l,null])),o=new Map(s.map(l=>[l,l.top]));for(let l=0;l<s.length;l++){const c=s[l];for(const d of[1,-1,e,-e,e+1,e-1,1-e,-1-e])for(const u of t[c.i+d]||[])a.has(u)||Math.abs(c.x-u.x)>2||u.top>c.top+1.15||u.top>o.get(c)+3.5||u.top>n.z+Zr+3.2||c.top>u.ceiling+1||c.top-u.top>2*Zr||(o.set(u,Math.min(o.get(c),u.top)),a.set(u,c),s.push(u))}return i.flatMap(l=>{let c=r(l).find(u=>a.has(u));if(!c)return[];const d=[];for(;c;)d.push([c.x/16,c.y/16,Math.round(c.top*10)/10]),c=a.get(c);return[{from:n.id,to:l.id,path:d.reverse()}]})}function CR(t,e){const[n,i]=e.map(u=>Math.round(u/16));if(n<2||i<2||n>24||i>24||Math.abs(n*16-e[0])>2||Math.abs(i*16-e[1])>2)return null;const r=bR(t,n,i,e),s=TR(r,n,i).map((u,f)=>({...u,id:f}));if(s.length<2||s.length>32)return{w:n,h:i,ports:[],routes:[]};const a=AR(r,n,i),o=s.flatMap(u=>RR(a,n*8,u,s.filter(f=>f!==u&&f.level<=u.level))),l=new Set(o.flatMap(u=>[u.from,u.to]));if(!l.size)return{w:n,h:i,ports:[],routes:[]};const c=s.filter(u=>l.has(u.id)),d=new Map(c.map((u,f)=>[u.id,f]));return{w:n,h:i,ports:c.map((u,f)=>({...u,id:f})),routes:o.map(u=>({...u,from:d.get(u.from),to:d.get(u.to)}))}}function Ap(t,e=CR(t.mesh,t.dims)){const n={...t,analysis:2,shape:"network",pending:!0,graph:e};if(!e)return n;const{ports:i,routes:r}=e,s=r.filter(c=>i[c.from].level>i[c.to].level),a=i.filter(c=>r.some(d=>d.from===c.id)).sort((c,d)=>(c.dir+2)%4-(d.dir+2)%4)[0],o=s.length?s:r.filter(c=>c.from===(a==null?void 0:a.id)),l=i.map(c=>({...c,role:o.some(d=>d.from===c.id)?"in":o.some(d=>d.to===c.id)?"out":"off"}));return nS(n,l,!1)}function nS(t,e,n=!0){const i=e.filter(E=>E.role==="in"),r=e.filter(E=>E.role==="out"),s=t.graph.routes.filter(E=>{var N,C;return((N=e[E.from])==null?void 0:N.role)==="in"&&((C=e[E.to])==null?void 0:C.role)==="out"}),a=!i.length||!r.length||i.some(E=>!s.some(N=>N.from===E.id))||r.some(E=>!s.some(N=>N.to===E.id)),o=a?0:Math.max(...i.map(E=>E.level))-Math.min(...r.map(E=>E.level)),l={...t.graph,ports:e},c={...t,channel:void 0,manual:n,graph:l,drop:o,pending:a,shape:"network",length:l.w,extra:0};if(a||i.length!==1||r.length!==1||r[0].level!==0)return c;const[d]=i,[u]=r,f=E=>E.xy[E.dir%2]===[l.w,l.h,0,0][E.dir];if(!f(d)||!f(u))return c;const h=(d.dir+2)%4,m=([E,N])=>{const C=E-d.xy[0],P=N-d.xy[1];return[C*Hs[h][0]+P*Hs[h][1],1-C*Hs[h][1]+P*Hs[h][0]]},_=[[0,0],[l.w,l.h]].map(m),g=[0,1].map(E=>Math.min(..._.map(N=>N[E])));g.push(...h%2?[l.h,l.w]:[l.w,l.h]);const p=(u.dir-h+4)%4,x=m(u.xy),S=[...bo(x,(p+3)%4,1),p],M=[[0,.5],...s[0].path.filter((E,N)=>N%3===1).map(E=>m(E)),bo(x,(p+3)%4,.5)],b=M.slice(1).map((E,N)=>({line:[M[N],E]})),w=b.reduce((E,{line:[N,C]})=>E+Math.hypot(C[0]-N[0],C[1]-N[1]),0),v=p===0&&x[1]===1&&g[3]===2?"straight":"channel";return{...c,shape:v,length:g[2],extra:Math.max(0,Math.ceil((t.dims[2]-4)/ch)-1-o),channel:{blk:g,exit:S,path:b,len:w,forward:h,offset:m([(l.w-t.dims[0]/16)/2,(l.h-t.dims[1]/16)/2])}}}class PR extends Ep{constructor(e){super(e)}load(e,n,i,r){const s=this,a=new tw(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){function n(c){const d=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=d.getUint32(80,!0);if(80+32/8+f*u===d.byteLength)return!0;const m=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(m,d,_))return!1;return!0}function i(c,d,u){for(let f=0,h=c.length;f<h;f++)if(c[f]!==d.getUint8(u+f))return!1;return!0}function r(c){const d=new DataView(c),u=d.getUint32(80,!0);let f,h,m,_=!1,g,p,x,S,M;for(let P=0;P<=70;P++)d.getUint32(P,!1)==1129270351&&d.getUint8(P+4)==82&&d.getUint8(P+5)==61&&(_=!0,g=new Float32Array(u*3*3),p=d.getUint8(P+6)/255,x=d.getUint8(P+7)/255,S=d.getUint8(P+8)/255,M=d.getUint8(P+9)/255);const b=84,w=12*4+2,v=new hn,E=new Float32Array(u*3*3),N=new Float32Array(u*3*3),C=new Ye;for(let P=0;P<u;P++){const R=b+P*w,I=d.getFloat32(R,!0),G=d.getFloat32(R+4,!0),B=d.getFloat32(R+8,!0);if(_){const k=d.getUint16(R+48,!0);k&32768?(f=p,h=x,m=S):(f=(k&31)/31,h=(k>>5&31)/31,m=(k>>10&31)/31)}for(let k=1;k<=3;k++){const z=R+k*12,F=P*3*3+(k-1)*3;E[F]=d.getFloat32(z,!0),E[F+1]=d.getFloat32(z+4,!0),E[F+2]=d.getFloat32(z+8,!0),N[F]=I,N[F+1]=G,N[F+2]=B,_&&(C.setRGB(f,h,m,En),g[F]=C.r,g[F+1]=C.g,g[F+2]=C.b)}}return v.setAttribute("position",new Nn(E,3)),v.setAttribute("normal",new Nn(N,3)),_&&(v.setAttribute("color",new Nn(g,3)),v.hasColors=!0,v.alpha=M),v}function s(c){const d=new hn,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,h=/solid\s(.+)/;let m=0;const _=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),p=new RegExp("normal"+_+_+_,"g"),x=[],S=[],M=[],b=new j;let w,v=0,E=0,N=0;for(;(w=u.exec(c))!==null;){E=N;const C=w[0],P=(w=h.exec(C))!==null?w[1]:"";for(M.push(P);(w=f.exec(C))!==null;){let G=0,B=0;const k=w[0];for(;(w=p.exec(k))!==null;)b.x=parseFloat(w[1]),b.y=parseFloat(w[2]),b.z=parseFloat(w[3]),B++;for(;(w=g.exec(k))!==null;)x.push(parseFloat(w[1]),parseFloat(w[2]),parseFloat(w[3])),S.push(b.x,b.y,b.z),G++,N++;B!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),G!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const R=E,I=N-E;d.userData.groupNames=M,d.addGroup(R,I,v),v++}return d.setAttribute("position",new kt(x,3)),d.setAttribute("normal",new kt(S,3)),d}function a(c){return typeof c!="string"?new TextDecoder().decode(c):c}function o(c){if(typeof c=="string"){const d=new Uint8Array(c.length);for(let u=0;u<c.length;u++)d[u]=c.charCodeAt(u)&255;return d.buffer||d}else return c}const l=o(e);return n(l)?r(l):s(a(e))}}async function NR(t){const e=new DataView(t),n=f=>e.getUint16(f,!0),i=f=>e.getUint32(f,!0),r=new TextDecoder;let s=t.byteLength-22;for(;s>=0&&s>=t.byteLength-65557&&i(s)!==101010256;)s--;if(s<0||i(s)!==101010256)throw Error("Kein lesbares 3MF-Archiv.");let a=i(s+16),o=[],l=0;for(let f=0;f<n(s+10);f++){if(i(a)!==33639248)throw Error("Archivverzeichnis nicht lesbar.");let h=r.decode(new Uint8Array(t,a+46,n(a+28))),m=i(a+42),_=n(a+10),g=i(a+20);if(a+=46+n(a+28)+n(a+30)+n(a+32),!/\.model$/i.test(h))continue;const p=m+30+n(m+26)+n(m+28);let x=new Blob([t.slice(p,p+g)]).stream();if(_===8)x=x.pipeThrough(new DecompressionStream("deflate-raw"));else if(_!==0)throw Error("Kompression nicht unterstützt.");let S=x.getReader(),M=[];for(;;){let{value:w,done:v}=await S.read();if(v)break;if(l+=w.length,l>6e7)throw await S.cancel(),Error("3MF größer als 60 MB entpackt.");M.push(w)}let b=await new Blob(M).text();if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(b))throw Error("3MF muss Millimeter verwenden.");for(let w of b.matchAll(/\btransform=["']([^"']+)/g))if(w[1].trim().split(/\s+/).map(Number).slice(0,9).join()!=="1,0,0,0,1,0,0,0,1")throw Error("Bitte ohne Drehung oder Skalierung als STL exportieren.");for(let w of b.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))o.push(w[1])}if(o.length!==1)throw Error("Bitte ein einzelnes Netz als STL oder 3MF wählen.");const c=[],d=[];function u(f,h){let m=f.match(new RegExp("\\b"+h+`\\s*=\\s*["']([^"']+)`));return m?Number(m[1]):NaN}for(let f of o[0].matchAll(/<vertex\s[^>]*>/g))for(let h of["x","y","z"])c.push(u(f[0],h));for(let f of o[0].matchAll(/<triangle\s[^>]*>/g)){if(d.length>=54e5)throw Error("Mehr als 600.000 Dreiecke.");for(let h of["v1","v2","v3"]){let m=3*u(f[0],h);d.push(c[m],c[m+1],c[m+2])}}return d}const iS=2e7,rS="Die Datei darf höchstens 20 MB groß sein.";async function DR(t){var o,l,c;let e;try{e=new URL(t.trim())}catch{}if((e==null?void 0:e.protocol)!=="https:"||e.username||e.password)throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");const n=await fetch(e,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(3e4)});if(!n.ok||!n.body||(o=n.headers.get("content-type"))!=null&&o.includes("text/html"))throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");const i=n.body.getReader(),r=[];let s=0;for(;;){const{value:d,done:u}=await i.read();if(u)break;if(s+=d.byteLength,s>iS)throw await i.cancel(),Error(rS);r.push(d)}const a=((c=(l=n.headers.get("content-disposition"))==null?void 0:l.match(/filename="?([^";]+)/i))==null?void 0:c[1])||decodeURIComponent(e.pathname.split("/").pop())||"Druckteil";return new File(r,a)}async function LR(t){if(t.size>iS)throw Error(rS);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,Math.min(1,e.byteLength))[0]===80&&new Uint8Array(e)[1]===75;let i;if(n)i=new Float32Array(await NR(e));else{if(e.byteLength<84)throw Error("Keine vollständige STL- oder 3MF-Datei.");i=new PR().parse(e).attributes.position.array}if(!i.length||i.length%9||i.length>54e5||!i.every(Number.isFinite))throw Error("Ungültiges oder zu großes Dreiecksnetz.");const r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];i.forEach((l,c)=>{r[c%3]=Math.min(r[c%3],l),s[c%3]=Math.max(s[c%3],l)});const a=s.map((l,c)=>l-r[c]);if(a.some(l=>l<=0))throw Error("Das Modell hat kein Volumen.");i.forEach((l,c)=>{i[c]=l-r[c%3]});const o={id:"print_"+crypto.randomUUID(),name:t.name.replace(/\.(stl|3mf)$/i,"").trim()||"Druckteil",dims:a,mesh:i,pending:!0,shape:null,drop:null,length:null,extra:null};return Ap(o)}function IR(t,e){return t.analysis===2?{...t,mesh:e}:!t.pending&&t.shape==="straight"?{...t,mesh:e}:Ap({...t,mesh:e})}function To(t,e){return new Promise((n,i)=>{const r=indexedDB.open("marbles-prints",1);r.onupgradeneeded=()=>r.result.createObjectStore("meshes"),r.onerror=()=>i(r.error),r.onsuccess=()=>{const s=r.result,a=s.transaction("meshes",e===void 0?"readonly":"readwrite"),o=a.objectStore("meshes"),l=e===void 0?o.get(t):e===null?o.delete(t):o.put(e,t);a.oncomplete=()=>{s.close(),n(l.result)},a.onabort=()=>{s.close(),i(a.error)}}})}const uh={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"},od="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40",UR="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40",Ba=t=>t.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),FR=()=>new Worker(new URL("/marvelous-marbles/assets/physics.worker-Ch-XVmwL.js",import.meta.url),{type:"module"});function kR({runs:t,entries:e,exits:n}){if(!t.length)return null;const i=t.filter(s=>s.status==="exit"),r=Object.keys(uh).filter(s=>s!=="exit");return y.jsxs("div",{className:"space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm",children:[y.jsxs("strong",{className:"text-green-800",children:[i.length," von ",t.length," am Auslauf"]}),r.map(s=>y.jsxs("span",{children:[uh[s]," ",t.filter(a=>a.status===s).length]},s))]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-sm text-center",children:[y.jsx("thead",{className:"bg-slate-100",children:y.jsxs("tr",{children:[y.jsx("th",{className:"p-2",children:"Start"}),y.jsx("th",{children:"Läufe"}),n.map((s,a)=>y.jsxs("th",{className:"p-2",children:["A",a+1]},a)),y.jsx("th",{children:"Ø Austritt"}),y.jsx("th",{children:"Ø Laufzeit*"})]})}),y.jsx("tbody",{children:e.map((s,a)=>{const o=i.filter(c=>c.inlet===a),l=(c,d)=>o.length?Ba(o.reduce((u,f)=>u+f[c],0)/o.length)+d:"–";return y.jsxs("tr",{className:"border-b",children:[y.jsxs("th",{className:"p-2 text-green-800",children:["E",a+1]}),y.jsx("td",{children:t.filter(c=>c.inlet===a).length}),n.map((c,d)=>y.jsx("td",{className:"text-blue-800",children:o.filter(u=>u.outlet===d).length},d)),y.jsx("td",{children:l("final"," m/s")}),y.jsx("td",{children:l("duration"," s")})]},a)})})]})}),y.jsx("p",{className:"text-xs text-slate-500",children:"* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein."})]})}function OR({model:t,cacheKey:e,active:n,automatic:i,done:r,halt:s}){const[a,o]=me.useState(0),[l,c]=me.useState(.45),[d,u]=me.useState(.25),[f,h]=me.useState(!1),[m,_]=me.useState(0),[g,p]=me.useState(null),[x,S]=me.useState(!1),[M,b]=me.useState([]),[w,v]=me.useState(!1),[E,N]=me.useState(!1),[C,P]=me.useState(""),R=me.useRef(null),I=me.useRef(!1),G=t.sockets.filter(ee=>ee.role==="in"),B=t.sockets.filter(ee=>ee.role==="out"),k=G.length*100,z=me.useCallback(()=>{I.current=!0,h(!1)},[]);me.useEffect(()=>{let ee=!0,re,ne=[];function X(ie){ee&&(P(ie),v(!1),S(!1),N(!1),s(),re==null||re.terminate())}async function oe(){try{ne=await To(e)||[]}catch{ne=[]}if(ee){if(b([...ne]),ne.length===k&&!n){r();return}re=FR(),R.current=re,re.onerror=()=>X("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite."),re.onmessage=({data:ie})=>{ee&&(ie.type==="ready"&&(N(!0),i&&ne.length<k?(re.postMessage({type:"batch",index:ne.length}),v(!0)):i&&r()),ie.type==="error"&&X(ie.message||"Berechnung fehlgeschlagen."),ie.type==="shot"&&(p(ie.result),S(!1),I.current=!1,h(ie.result.trace.length>0)),ie.type==="trial"&&ie.index===ne.length+1&&(ne.push(ie.result),b([...ne]),ne.length%5===0&&To(e,[...ne]).catch(()=>{ee&&P("Ergebnisse konnten nur für diese Sitzung gespeichert werden.")}),ne.length===k&&(v(!1),r())))},re.postMessage({type:"init",model:t})}}return oe().catch(ie=>X(ie.message)),()=>{ee=!1,re==null||re.terminate()}},[e,t]);function F(){h(!1),S(!0),p(null),R.current.postMessage({type:"shot",inlet:a,speed:l})}function H(){R.current.postMessage({type:w?"pause":"batch",index:M.length}),v(!w),w&&s()}function W(){h(!1),I.current=!1,_(ee=>ee+1)}return n?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]",children:[y.jsxs("div",{children:[y.jsx(eS,{model:t,inlet:a,trace:g==null?void 0:g.trace,playing:f,rate:d,reset:m,onFinish:z}),y.jsxs("p",{className:"text-xs mt-2 text-slate-500",children:["Ziehen zum Drehen · Scrollen zum Zoomen · ",y.jsx("b",{className:"text-green-800",children:"E Eingang"})," · ",y.jsx("b",{className:"text-blue-800",children:"A Ausgang"})]})]}),y.jsxs("div",{className:"space-y-4 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Einzelkugel · Ø 24,5 mm"}),y.jsxs("label",{className:"block",children:["Einlauf",y.jsx("select",{className:"w-full p-2 mt-1 border rounded-xl",value:a,disabled:x,onChange:ee=>{W(),p(null),o(+ee.target.value)},children:G.map((ee,re)=>y.jsxs("option",{value:re,children:["E",re+1]},re))})]}),y.jsxs("label",{className:"block",children:["Starttempo · ",y.jsxs("b",{children:[Ba(l)," m/s"]}),y.jsx("input",{className:"block w-full mt-2",type:"range",min:"0",max:"1.5",step:".05",value:l,disabled:x,onChange:ee=>{W(),c(+ee.target.value),p(null)}})]}),y.jsxs("div",{className:"flex gap-2 flex-wrap",children:[y.jsx("button",{className:UR,disabled:!E||x,onClick:F,children:x?"Berechne …":E?"Kugel starten":"Modell laden …"}),y.jsx("button",{className:od,disabled:!(g!=null&&g.trace.length),onClick:()=>{I.current&&W(),h(!f)},children:f?"Pause":I.current?"Wiederholen":"Weiter"}),y.jsx("button",{className:od,disabled:!g,onClick:W,children:"Zurücksetzen"})]}),y.jsxs("label",{className:"block",children:["Wiedergabe",y.jsx("select",{className:"ml-2 border p-1 rounded",value:d,onChange:ee=>u(+ee.target.value),children:[.1,.25,.5,1].map(ee=>y.jsxs("option",{value:ee,children:[ee.toLocaleString("de-DE"),"×"]},ee))})]}),g&&y.jsxs("div",{className:"bg-amber-50 rounded-xl p-3 space-y-1",children:[y.jsxs("b",{children:[uh[g.status]," ",g.outlet>=0?"A"+(g.outlet+1):""]}),y.jsxs("p",{children:["Laufzeit ",Ba(g.duration)," s"]}),y.jsxs("p",{children:["Spitze ",Ba(g.peak)," m/s"]}),g.outlet>=0&&y.jsxs("p",{children:["Austritt ",Ba(g.final)," m/s"]})]})]})]}),C&&y.jsx("p",{role:"alert",className:"text-red-700",children:C}),y.jsxs("div",{className:"border-t pt-4 space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("h3",{className:"font-bold",children:["Testreihe · ",M.length," / ",k]}),M.length<k?y.jsx("button",{className:od,disabled:!E,onClick:H,children:w?"Pausieren":M.length?"Test fortsetzen":"Testreihe starten"}):y.jsx("b",{className:"text-green-800",children:"Abgeschlossen"})]}),y.jsx("progress",{className:"w-full accent-violet-600",value:M.length,max:k}),y.jsx("p",{className:"text-xs text-slate-600",children:"100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät."}),y.jsx(kR,{runs:M,entries:G,exits:B})]})]}):w?y.jsxs("div",{className:"rounded-xl bg-violet-50 p-3 text-sm",children:["Druckteiltest im Hintergrund · ",M.length," / ",k," · ",y.jsx("button",{className:"underline",onClick:H,children:"Pausieren"})]}):null}function BR({parts:t,active:e,selected:n,select:i}){var x;const r=me.useMemo(()=>t.filter(S=>S.mesh&&!S.pending&&S.graph),[t]),[s,a]=me.useState([]),[o,l]=me.useState(!1),c=S=>_0+"-"+S.id+"-"+S.graph.ports.map(M=>M.role).join(""),d=r.find(S=>!s.includes(c(S))),u=e&&n?n:(d==null?void 0:d.id)||((x=r[0])==null?void 0:x.id)||"r4",f=r.find(S=>S.id===u),h=f||v0[u]?u:"r4",m=me.useMemo(()=>f?vR(f):tS(h),[f,h]),_=f?c(f):_0+"-"+h,g=!!f&&!o&&!s.includes(_);me.useEffect(()=>{e&&!n&&i(h)},[e,n,h,i]);const p=y.jsx(OR,{model:m,active:e,automatic:g,cacheKey:_,halt:()=>l(!0),done:()=>a(S=>S.includes(_)?S:[...S,_])},_);return e?y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("div",{className:"flex gap-3 items-center justify-between flex-wrap",children:[y.jsx("h2",{className:"text-xl font-bold",children:"Physik · Bauteiltest"}),y.jsxs("select",{"aria-label":"Bauteil testen",value:h,onChange:S=>i(S.target.value),className:"border rounded-xl px-3 py-2 max-w-full",children:[r.length>0&&y.jsx("optgroup",{label:"Druckteile",children:r.map(S=>y.jsx("option",{value:S.id,children:S.name},S.id))}),y.jsx("optgroup",{label:"Standardteile",children:Object.entries(v0).map(([S,M])=>y.jsx("option",{value:S,children:M},S))})]})]}),y.jsxs("p",{className:"text-sm text-slate-600",children:[f?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."," Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil."]}),p,t.length>r.length&&y.jsx("p",{className:"text-xs",children:"Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt."})]}):g?p:null}function zR({parts:t,save:e,remove:n,test:i,update:r,simulate:s}){const[a,o]=me.useState(""),[l,c]=me.useState(!1),[d,u]=me.useState("");async function f(h){if(l)return;c(!0);const m=[];for(const _ of h)try{const g=await LR(_||await DR(a));await To(g.id,g.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.")}),e(g),_||o("")}catch(g){m.push((_?_.name+" – ":"")+(g instanceof TypeError||g.name==="TimeoutError"?"Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen.":g.message))}u(m.join(`
`)),c(!1)}return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-3 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Eigene Druckteile"}),y.jsxs("form",{className:"flex flex-wrap gap-2",onSubmit:h=>{h.preventDefault(),f([null])},children:[y.jsx("input",{type:"url","aria-label":"Direkter Dateilink",placeholder:"https://…/teil.3mf",className:"border rounded-xl px-3 py-2 flex-1 min-w-0",value:a,required:!0,disabled:l,onChange:h=>o(h.target.value)}),y.jsx("button",{disabled:l||!a.trim(),className:"rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2",children:"Link importieren"}),y.jsxs("label",{className:"cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring",children:["Dateien auswählen",y.jsx("input",{type:"file",accept:".stl,.3mf",multiple:!0,disabled:l,className:"sr-only",onChange:h=>{const m=Array.from(h.target.files);h.target.value="",m.length&&f(m)}})]})]}),y.jsx("p",{className:"text-xs text-slate-500",children:"STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert"}),l&&y.jsx("p",{role:"status",children:"Teile werden eingelesen …"}),d&&y.jsx("p",{role:"alert",className:"text-red-700 whitespace-pre-line",children:d}),y.jsx("ul",{className:"divide-y","aria-live":"polite",children:t.map(h=>{var m;return y.jsxs("li",{className:"flex flex-wrap items-center gap-3 py-3",children:[y.jsx("strong",{className:"flex-1 break-all",children:h.name}),h.restoreFailed?y.jsx("span",{children:"Datei fehlt · Bitte neu importieren"}):h.dims&&!h.mesh?y.jsx("span",{children:"Analyse läuft …"}):h.pending?y.jsx("span",{className:"text-amber-800",children:"Anschlüsse unklar"}):y.jsx("button",{className:"rounded-full bg-violet-700 text-white px-3 py-2 font-bold",onClick:()=>i(h.id),children:"Einbauen"}),h.graph&&h.mesh&&!h.pending&&y.jsx("button",{className:"rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold",onClick:()=>s(h.id),children:"Physik testen"}),y.jsx("button",{disabled:l,className:"text-slate-600 underline",onClick:()=>{n(h.id),To(h.id,null).catch(()=>{})},children:"Entfernen"}),h.mesh&&((m=h.graph)==null?void 0:m.ports.length)>0&&y.jsxs("details",{className:"basis-full text-xs",children:[y.jsx("summary",{className:"cursor-pointer text-violet-800",children:"Anschlüsse prüfen"}),y.jsx("p",{className:"my-2",children:"Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich."}),h.graph.ports.map(_=>y.jsxs("label",{className:"flex justify-between py-1",children:[["Rechts","Unten","Links","Oben"][_.dir]," · ",_.xy.join(" / ")," · Ebene ",_.level,y.jsxs("select",{className:"border rounded p-1",value:_.role||"off",onChange:g=>r(nS(h,h.graph.ports.map(p=>p.id===_.id?{...p,role:g.target.value}:p))),children:[y.jsx("option",{value:"off",children:"Unbenutzt"}),y.jsx("option",{value:"in",children:"Einlauf"}),y.jsx("option",{value:"out",children:"Auslauf"})]})]},_.id)),y.jsx("button",{className:"text-violet-800 underline",onClick:()=>r(Ap(h)),children:"Automatisch erkennen"})]})]},h.id)})}),t.some(h=>h.pending)&&y.jsx("p",{className:"text-xs text-slate-600",children:"Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen."})]})}function HR({rows:t,inv:e,limits:n,onStock:i,onLimits:r,plan:s}){function a(o,l,c){var f;const d=o.inv,u={stock:"Bestand",min:"Minimum",max:"Maximum"}[l];return y.jsx("input",{type:"number",min:"0","aria-label":u+" "+o.name,className:"w-full border rounded-lg p-1 text-center text-sm",placeholder:String(c),value:l==="stock"?e[d]??0:((f=n[d])==null?void 0:f[l])??"",onChange:h=>{const m=h.target.value===""?void 0:Number(h.target.value);l==="stock"?i({...e,[d]:m??0}):r({...n,[d]:{...n[d],[l]:m}})}})}return y.jsxs(y.Fragment,{children:[y.jsx("h3",{className:"font-bold",children:"Welche Teile sollen in die Bahn?"}),y.jsxs("p",{className:"text-sm text-slate-600 my-2",children:["Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus. Leere Felder lassen den ganzen Bestand zu. ",s.supports?"Die Stützsteine sind nach Format in der Stückliste aufgeschlüsselt.":"Die Stützen sind geschätzt.","Die Regeln gelten für neu berechnete Bahnen."]}),y.jsx("button",{className:"text-sm text-sky-700 mb-3",onClick:()=>r({}),children:"Alle Mengenvorgaben löschen"}),y.jsxs("div",{className:"grid gap-x-2 gap-y-3 items-center text-xs",style:{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"},children:[y.jsx("b",{children:"Bauteil"}),y.jsx("b",{children:"Bestand"}),y.jsx("b",{children:"Min."}),y.jsx("b",{children:"Max."}),y.jsx("b",{children:"Plan"}),t.map(o=>{var d,u;const l=o.inv,c=l==="bricks"?s.bricks:l==="kugeln"?1:l==="tunnel"?s.tun:((d=s.used)==null?void 0:d[l])||0;return y.jsxs(DS.Fragment,{children:[y.jsxs("div",{className:"break-words",children:[y.jsx("span",{style:{color:o.color},children:"● "}),o.name," ",!l.startsWith("print_")&&o.size,((u=n[l])==null?void 0:u.min)>0&&y.jsx("strong",{className:"block text-violet-700",children:"Pflicht"})]}),a(o,"stock",0),a(o,"min",0),a(o,"max",l==="bricks"?"≈":e[l]||0),y.jsx("strong",{className:"text-center",children:s.ok?c:"–"})]},l)})]}),s.error&&y.jsx("p",{role:"alert",className:"mt-4 text-red-700",children:s.error})]})}const y0=200,M0=100,GR=["start","end"],VR=Object.keys(qr),WR={o:0,ost:0,e:0,east:0,0:0,s:1,süd:1,sued:1,south:1,1:1,w:2,west:2,2:2,n:3,nord:3,north:3,3:3},sS=t=>{const e=ff.find(n=>n.inv===t);return e?e.name:t},dh=t=>typeof t=="number"&&Number.isFinite(t),aS=(t,e)=>!!t&&!!e&&Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6,ld=t=>String(t).split(/[\s,]+/).filter(Boolean);function jR(t){const e=[],n=[],i={id:"",name:"",desc:"",set:"",start:null,sequence:[],tunnels:[]};let r=null;const s=(c,d)=>{for(const u of ld(c)){const f=u.match(/^([A-Za-z0-9]+)(?:\*(\d+))?$/);if(!f){e.push(`Zeile ${d}: „${u}“ ist kein gültiges Teilstück (Beispiel: s8 oder c4r*2).`);continue}const h=f[2]?Number(f[2]):1;if(h<1||h>99){e.push(`Zeile ${d}: „${u}“ – die Anzahl nach * muss zwischen 1 und 99 liegen.`);continue}for(let m=0;m<h;m++)i.sequence.push(f[1])}},a=(c,d)=>{for(const u of ld(c)){const f=Number(u);if(!Number.isInteger(f)||f<1){e.push(`Zeile ${d}: „${u}“ ist kein Tunnel-Index (gezählt ab Teil 1).`);continue}i.tunnels.push(f-1)}},o=(c,d)=>{const u=ld(c);if(u.length!==4){e.push(`Zeile ${d}: „start:“ braucht vier Werte (Spalte Reihe Richtung Start-Ebene), z. B. „start: 0 0 ost 7“.`);return}const f=Number(u[0]),h=Number(u[1]),m=Number(u[3]),_=WR[u[2].toLowerCase()];if(!Number.isInteger(f)||!Number.isInteger(h)){e.push(`Zeile ${d}: Spalte und Reihe müssen ganze Zahlen sein.`);return}if(_==null){e.push(`Zeile ${d}: Richtung „${u[2]}“ ist unbekannt (o/ost, s/süd, w/west, n/nord oder 0–3).`);return}if(!Number.isInteger(m)||m<0){e.push(`Zeile ${d}: Die Start-Ebene muss eine ganze Zahl ab 0 sein.`);return}i.start=[f,h,_,m]};String(t||"").split(/\r?\n/).forEach((c,d)=>{const u=d+1,f=c.replace(/#.*$/,"").trim();if(!f)return;const h=f.match(/^([^\s:]+)\s*:\s*(.*)$/);if(h){const m=h[1].toLowerCase(),_=h[2].trim();r=null,m==="id"?i.id=_:m==="name"?i.name=_:m==="desc"||m==="beschreibung"?i.desc=_:m==="set"?i.set=_:m==="start"?(o(_,u),r="start"):m==="teile"||m==="strecke"||m==="sequenz"?(r="teile",s(_,u)):m==="tunnel"||m==="tunnels"?(r="tunnel",a(_,u)):e.push(`Zeile ${u}: unbekannter Schlüssel „${h[1]}“ (erlaubt: id, name, beschreibung, set, start, teile, tunnel).`);return}r==="teile"?s(f,u):r==="tunnel"?a(f,u):r==="start"?o(f,u):e.push(`Zeile ${u}: „${f}“ steht ohne Schlüssel da – erwartet wird z. B. „teile: …“.`)}),i.id||e.push("Es fehlt die Kennung („id: …“)."),i.name||e.push("Es fehlt der Anzeigename („name: …“)."),i.set||e.push(`Es fehlt das Set („set: …“, bekannt: ${Object.keys(tn).join(", ")}).`),i.start||e.push("Es fehlt die Startposition („start: Spalte Reihe Richtung Ebene“)."),i.sequence.length||e.push("Es fehlt die Teilefolge („teile: start … end“)."),i.desc||n.push("Ohne Beschreibung („beschreibung: …“) bleibt die Modellkarte leer.");const l=oS(i);return{ok:!e.length&&l.ok,model:i,trace:l,errors:[...e,...l.errors],warnings:[...n,...l.warnings]}}function oS(t){const e=[],n=[],i={ok:!1,errors:e,warnings:n,pieces:[],used:{},maxFlat:0,maxFlatRun:0,crossings:0,travel:0,drops:0},r=Array.isArray(t&&t.sequence)?t.sequence:[],s=t&&tn[t.set];s||e.push(`Das Set „${t&&t.set}“ ist unbekannt.`);const a=s?s.inv:{},o=t&&t.start,l=Array.isArray(o)&&o.length===4&&o.every(dh)&&Number.isInteger(o[3])&&o[3]>=0;if(l||e.push("Die Startposition fehlt oder ist unvollständig (Spalte, Reihe, Richtung, Start-Ebene)."),!r.length)return e.push("Die Teilefolge ist leer."),i;const c=[...new Set(r.filter(P=>!qr[P]))];for(const P of c)e.push(`Unbekanntes Teil „${P}“ (bekannt: ${VR.join(", ")}).`);if(c.length||(r[0]!=="start"&&e.push(`Die Folge muss mit dem Startstück beginnen, Teil 1 ist aber „${r[0]}“.`),r[r.length-1]!=="end"&&e.push(`Die Folge muss mit dem Zielstück enden, das letzte Teil ist aber „${r[r.length-1]}“.`),r.forEach((P,R)=>{GR.includes(P)&&!(P==="start"&&R===0||P==="end"&&R===r.length-1)&&e.push(`Teil ${R+1}: „${P}“ darf nur als erstes (start) bzw. letztes (end) Teil stehen.`)}),e.length||!l))return i;const d=new Map,u={},f=[];let h=o[0]+M0,m=o[1]+M0,_=o[2],g=o[3];const p=g;let x=0,S=0,M=0,b=0,w=0,v=null;for(let P=0;P<r.length;P++){const R=r[P],I=qr[R],G=Vr(I,h,m,_,g,d,y0,y0);if(!G){const B=g-I.drop<0?`sie rutscht unter Ebene 0 (Ebene ${g}, Rutsche senkt um 1)`:"sie kollidiert mit einem anderen Teil oder verlässt das Raster";return e.push(`Teil ${P+1} (${I.name}, „${R}“): passt nicht – ${B}. Vorherige Teile: ${r.slice(0,P).join(" ")}`),{...i,pieces:f,used:u}}P>0&&!aS(en([0,.5],_,[h,m]),v)&&e.push(`Teil ${P+1} (${I.name}): Der Laufkanal schließt nicht an Teil ${P} an – dort endet der Kanal nicht am Einstieg dieses Teils.`),P<r.length-1&&!I.exit&&e.push(`Teil ${P+1} (${I.name}): hat keinen Ausgang, die Folge kann nicht weitergehen.`);for(const B of G.cells){let k=d.get(B);k||d.set(B,k=new Set);for(const z of G.levels)k.add(z)}if(u[I.inv||"terminal"]=(u[I.inv||"terminal"]||0)+1,f.push({k:R,ox:h,oy:m,dir:_,level:g,drop:I.drop,len:I.len,crossing:G.crossing,def:I,cells:G.cells.map(B=>B.split(",").map(Number))}),b+=G.crossing,S=Math.max(S,x),x=I.drop?0:x+I.len,I.drop&&M++,w+=I.len,g-=I.drop,I.exit){const B=en([I.exit[0],I.exit[1]],_,[h,m]),k=lp(_,I.exit[2]);v=en([0,.5],k,B),h=B[0],m=B[1],_=k}else v=null}g!==0&&e.push(g>0?`Die Bahn endet auf Ebene ${g} statt auf 0: Bei Start-Ebene ${p} fehlen ${g} Rutsche(n).`:`Die Bahn rutscht unter Ebene 0 (Ende auf Ebene ${g}).`),p===0&&n.push("Start-Ebene 0: Ohne Gefälle rollt die Kugel nicht von selbst."),p>20&&n.push(`Höchster Turm: ${p} Bausteine (rund ${Math.round(p*1.9)} cm) – baut ihn an eine Wand und mit breiten Stützen.`);for(const P of Object.keys(u)){const R=u[P],I=a[P]||0;R>I&&e.push(`Bestand: ${R}× ${sS(P)} nötig, im Set „${t.set}“ sind nur ${I}.`)}const E=Math.max(S,x);E>40?n.push(`${Math.round(E)} Noppen ohne Gefälle am Stück (rund ${Math.round(E*1.6)} cm): Die Kugel wird dort sehr langsam, besser eine zusätzliche Rutsche einbauen.`):E>24&&n.push(`${Math.round(E)} Noppen ohne Gefälle am Stück: Die Kugel wird dort sichtbar langsamer.`);const N=Array.isArray(t.tunnels)?t.tunnels:[],C=new Set;for(const P of N){if(!Number.isInteger(P)||P<0||P>=f.length){e.push(`Tunnel-Index ${P+1}: Es gibt nur ${f.length} Teile.`);continue}if(C.has(P)){n.push(`Tunnel-Index ${P+1} ist doppelt angegeben.`);continue}C.add(P);const R=f[P];R.def.tun||e.push(`Tunnel-Index ${P+1} (${R.def.name}): Auf dieses Teil passt kein Tunneldach – nur mittlere/lange Bahnen und Rutschen.`)}return C.size>(a.tunnel||0)&&e.push(`Bestand: ${C.size} Tunneldächer eingeplant, im Set „${t.set}“ sind nur ${a.tunnel||0}.`),C.size>0&&C.size<2&&f.length>20&&n.push("Nur ein Tunneldach auf dieser langen Bahn – es gäbe mehr Spannung."),{ok:!e.length,errors:e,warnings:n,pieces:f,used:u,startLevel:p,maxFlat:S,maxFlatRun:E,crossings:b,travel:w,drops:M,occupancy:d}}function XR(t,e){const n=[],i=[],r=u=>({ok:!n.length,errors:n,warnings:i,...u});if(!t||!t.ok)return n.push(t&&t.error||"Der Plan ist unvollständig."),r({});const s=t.pieces||[];if(!s.length)return n.push("Der Plan enthält keine Teile."),r({});s[0].k!=="start"&&n.push(`Der Plan beginnt mit „${s[0].k}“ statt mit dem Startstück.`),s[s.length-1].k!=="end"&&n.push(`Der Plan endet mit „${s[s.length-1].k}“ statt mit dem Zielstück.`);let a=t.startLevel;for(let u=0;u<s.length;u++){const f=s[u],h=qr[f.k];if(!h){n.push(`Teil ${u+1}: unbekanntes Teil „${f.k}“.`);continue}f.level!==a&&n.push(`Teil ${u+1} (${h.name}): liegt auf Ebene ${f.level}, erwartet war ${a}.`),f.drop!==h.drop&&n.push(`Teil ${u+1} (${h.name}): Gefälle ${f.drop} passt nicht zum Katalog (${h.drop}).`),(!dh(f.ox)||!dh(f.oy))&&n.push(`Teil ${u+1} (${h.name}): Position fehlt.`),a-=f.drop;const m=s[u+1];m&&(f.exitPt?aS(f.exitPt,m.entry)||n.push(`Teil ${u+1} → ${u+2}: Der Laufkanal hat eine Lücke (Ausgang trifft den Einstieg nicht).`):n.push(`Teil ${u+1} (${h.name}): Ausgang fehlt, obwohl Teil ${u+2} folgt.`),Math.abs(f.level-m.level)>1&&n.push(`Teil ${u+1} → ${u+2}: Ebenensprung von ${f.level} auf ${m.level}.`))}a!==0&&n.push(`Der Plan endet auf Ebene ${a} statt auf 0.`);const o=t.profile||[];(!o.length||o[o.length-1][1]!==0)&&n.push("Das Höhenprofil endet nicht auf Ebene 0.");for(let u=1;u<o.length;u++)if(o[u][1]>o[u-1][1]){n.push("Das Höhenprofil steigt an – die Kugel müsste bergauf.");break}const l=t.bbox||[0,0,0,0];l[2]>0&&l[3]>0||n.push("Die Bounding-Box der Bahn ist leer.");for(const u of s)if(u.bx<l[0]-1e-6||u.by<l[1]-1e-6||u.bx+u.bw>l[0]+l[2]+1e-6||u.by+u.bh>l[1]+l[3]+1e-6){n.push(`Teil „${u.k}“ liegt außerhalb der Bounding-Box.`);break}const c=t.stats||{};if(c.trackUsed!==s.length-2&&n.push(`Statistik: ${c.trackUsed} Bahnelemente gezählt, ${s.length-2} im Plan.`),c.crossings!==s.filter(u=>u.crossing).length&&n.push("Statistik: Die Zahl der Über-/Unterführungen passt nicht zum Plan."),t.travel>0||n.push("Die Kugel hätte keine Strecke zu rollen."),!Array.isArray(t.towers))n.push("Die Stütztürme fehlen im Plan.");else for(const u of t.towers)u.h>0||n.push("Ein Stützturm hat die Höhe 0."),Array.isArray(u.cell)||n.push("Ein Stützturm hat keine Position.");const d=e||(t.set&&tn[t.set]?tn[t.set].inv:null);if(d){for(const u of Object.keys(t.used||{}))(t.used[u]||0)>(d[u]||0)&&n.push(`Bestand: ${t.used[u]}× ${sS(u)} im Plan, nur ${d[u]||0} im Set.`);(t.tun||0)>(d.tunnel||0)&&n.push(`Bestand: ${t.tun} Tunneldächer, nur ${d.tunnel||0} im Set.`)}return t.maxFlat>40?i.push(`Lange Flachstrecke (${Math.round(t.maxFlat)} Noppen) – die Kugel wird dort sehr langsam.`):t.maxFlat>24&&i.push(`Flachstrecke von ${Math.round(t.maxFlat)} Noppen – die Kugel wird dort langsamer.`),r({})}const KR=[`
# Wolkenkratzer: 211 Teile, 32 Etagen
id: wolkenkratzer
name: Wolkenkratzer
beschreibung: Die höchste Bahn der Sammlung: 32 Etagen, 211 Teile und 180 Über-/Unterführungen. Die Kugel karrt Etage für Etage um die eigene Achse nach unten – ein Bauwerk für die ganze Sammlung XXL.
set: xxl-sammlung
start: 0 0 ost 32
tunnel: 2 36 59 84 111 135 159 168 176 183 192 200
teile: start s4 s2 s2 s4 s2 s4 r2 s2 s4 s2 s2 s2 s2
  s2 wr6 s4 s2 s2 s2 s2 s2 s2 s2 r2 s2 s2 s4
  s2 s4 s2 wr6 s2 s2 s2 s4 s2 s2 s4 r4 s2 s2
  s2 s2 s2 s2 s2 wr6 s2 s4 s2 s4 s2 s2 s4 r2
  s2 s4 s4 s2 s2 wr6 s2 s4 s2 s2 s2 s2 s4 r4
  s2 s2 s2 s2 s2 s2 s2 wr6 s4 s4 s2 s4 s2 s4
  r4 s2 s2 s2 s2 s4 wr6 s2 s2 s2 s2 s2 s2 s2
  s2 s4 r4 s2 s4 s2 s4 wr6 s2 s2 s2 s2 s4 s2
  s4 r4 s2 s2 s2 s4 s2 s2 wr6 s2 s4 s4 s2 s2
  s2 s2 r2 s2 s4 s2 s2 s2 s4 wr6 s2 s2 s2 s2
  s2 s2 s2 s4 r2 s2 s2 s2 s2 s2 s2 s2 s4 wr6
  s4 s4 s4 s4 s4 r2 s4 s4 s4 s4 wr6 s4 s4 s4
  s4 s4 r4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4
  s4 s4 wr6 s4 s4 s4 s4 s4 r2 s4 s4 s4 s4 wr6
  s4 s4 s4 s4 s4 r4 s8 s8 wr6 s8 s8 r2 s8 r2
  end
`,`
# Etagen-Karussell: 212 Teile, 30 Etagen
id: etagen-karussell
name: Etagen-Karussell
beschreibung: 30 Etagen und 212 Teile: breite Reihen, kurze Rutschen, 58 cm hoch. Das Karussell dreht sich Etage für Etage nach unten, mit 179 Über- und Unterführungen.
set: xxl-sammlung
start: 0 0 ost 30
tunnel: 7 22 33 45 69 94 117 147 154 159 165 171 177 182 188 193
teile: start s2 s2 s2 s2 s2 s4 s2 s4 r4 s2 s2 s2 s2
  s4 s2 s4 wr6 s2 s2 s2 s4 s2 s2 s2 s4 r4 s2
  s2 s2 s4 s4 s4 wr6 s2 s2 s2 s2 s2 s4 s4 s4
  r4 s2 s4 s4 s4 wr6 s2 s4 s2 s2 s2 s2 s4 s2
  r2 s2 s2 s2 s2 s2 s2 s2 s2 s2 wr6 s2 s4 s2
  s2 s2 s2 s4 s2 r4 s2 s2 s2 s2 s2 s2 s2 s2
  wr6 s2 s4 s2 s2 s4 s2 s2 s2 r4 s2 s2 s4 s2
  s4 s2 wr6 s2 s2 s2 s4 s2 s2 s2 s2 s2 r2 s2
  s2 s2 s4 s2 s4 s2 wr6 s2 s2 s2 s2 s2 s2 s4
  s4 r2 s2 s2 s2 s2 s4 s2 s2 s2 wr6 s2 s2 s2
  s2 s2 s2 s2 s4 s2 r4 s2 s4 s4 s4 s4 wr6 s4
  s4 s4 s4 s4 r4 s4 s4 s4 s4 wr6 s4 s4 s4 s4
  s4 r2 s4 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4
  s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4 s4 s4
  s4 wr6 s4 s8 s8 r2 s8 s8 wr6 s8 s8 r4 s8 r2
  s8 end
`,`
# Tunnel-Turm: 206 Teile, 28 Etagen
id: tunnel-turm
name: Tunnel-Turm
beschreibung: 206 Teile, 28 Etagen, über 30 Tunneldächer: Auf dieser Bahn verschwindet die Kugel fast in jeder Etage einmal im Dunkeln. Der kürzeste der drei Riesen, aber der tunnelreichste.
set: xxl-sammlung
start: 0 0 ost 28
tunnel: 3 12 21 23 30 37 39 43 52 57 70 75 79 86 90 101 107 113 128 134 143 150 156 161 166 168 170 173 175 178 180 183
teile: start s2 s4 s2 s4 s2 s2 s2 s2 r2 s2 s4 s2 s2
  s4 s2 s2 wr6 s2 s2 s4 s4 s4 s2 s4 r2 s2 s2
  s2 s4 s2 s2 s2 wr6 s4 s2 s4 s4 s4 s2 r4 s2
  s4 s2 s2 s2 s4 wr6 s2 s2 s2 s4 s2 s4 s2 s2
  r4 s2 s2 s2 s2 s4 s2 s2 wr6 s2 s2 s2 s2 s4
  s4 s2 s2 r2 s4 s2 s4 s2 s4 s2 wr6 s4 s2 s2
  s2 s4 s2 s2 s4 r4 s4 s2 s2 s2 s2 s2 wr6 s2
  s2 s2 s4 s2 s2 s2 s4 r2 s4 s2 s4 s2 s2 s2
  s4 wr6 s2 s2 s4 s2 s2 s2 s2 s2 s2 r2 s2 s2
  s2 s4 s2 s4 s2 wr6 s2 s4 s2 s2 s2 s2 s4 s2
  r2 s2 s4 s2 s2 s2 s2 s4 wr6 s4 s4 s2 s2 s2
  s2 s4 r4 s2 s2 s2 s4 s4 s2 wr6 s2 s4 s4 s4
  s4 s4 r2 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r2
  s4 s4 s4 s4 s4 wr6 s4 s4 s4 s4 s4 r4 s4 s4
  s4 s4 wr6 s8 s8 r2 s8 s8 r4 end
`],$R=[{id:"erste-runde",name:"Erste Runde",desc:"Kleine Treppen-Bahn für den Anfang: zwei Rutschen, vier Kurven, ganz ohne Kreuzungen.",set:"mini45",start:[0,0,0,2],sequence:["start","s2","c2r","r2","c2l","s2","c2r","r2","c2l","end"],tunnels:[]},{id:"schlangenweg",name:"Schlangenweg",desc:"Schlängelt sich über drei Ebenen, mit großer Kehre und weiten Kurven.",set:"basis123",start:[0,0,0,3],sequence:["start","s4","c4r","r4","c4l","s2","w6","r4","c4l","s2","r2","c2r","s2","end"],tunnels:[3,7]},{id:"wilde-achterbahn",name:"Wilde Achterbahn",desc:"Vier Ebenen, Wenderutsche und mehrere Über-/Unterführungen – hier kreuzt sich die Bahn selbst!",set:"maxi213",start:[0,0,0,4],sequence:["start","s8","cr4r","s4","wr6","r4","c4r","s2","cr4l","s2","end"],tunnels:[1]},{id:"tunnel-strecke",name:"Tunnel-Strecke",desc:"Lange Geraden, drei Tunnel und ein Kreuzungs-Teil: Zum Schluss fährt die Kugel unter der Start-Geraden hindurch!",set:"maxi213",start:[0,0,0,3],sequence:["start","s8","x2","r4","c4r","s4","r2","c2r","s4","r4","c2r","s2","s8","c2l","s2","end"],tunnels:[1,5,9]},{id:"mega-wirbel",name:"Mega-Wirbel",desc:"Fünf Ebenen spiralförmig ineinander: Die Bahn windet sich um sich selbst nach unten.",set:"mega585",start:[0,0,0,5],sequence:["start","s8","c4r","r4","c4r","r4","c4r","r4","c4r","r2","c2r","r2","c2l","s2","end"],tunnels:[1]}];function YR(){return KR.map((t,e)=>{const n=jR(t),i={...n.model,parsed:n};return n.ok||(i.id=i.id||"bahn-"+(e+1),i.name=i.name||"Bahn "+(e+1),i.desc=i.desc||"Diese Bahn konnte nicht gelesen werden.",i.set=tn[i.set]?i.set:"mega585"),i})}const qR=[...$R,...YR()];function ZR(t){if(t.parsed&&!t.parsed.ok)return{error:"Bahn-Notation: "+t.parsed.errors.join(" ")};const e=tn[t.set];if(!e)return{error:"Modell „"+t.name+"“: Das Set „"+t.set+"“ ist unbekannt."};const n=e.inv,i=oS(t);if(!i.ok)return{error:"Modell „"+t.name+"“: "+i.errors.join(" ")};const r=K_($_(t.id)),s=Y_({pieces:i.pieces,used:i.used,occ:i.occupancy,maxFlat:i.maxFlat,startLevel:i.startLevel},n,r,t.tunnels);s.name=t.name;const a=s.bbox[0],o=s.bbox[1],l=d=>[d[0]-a,d[1]-o];for(const d of s.pieces)d.ox-=a,d.oy-=o,d.entry=l(d.entry),d.exitPt&&(d.exitPt=l(d.exitPt)),d.chan=d.chan.map(l),d.path=d.path.map(u=>u.line?{line:[l(u.line[0]),l(u.line[1])]}:{arc:{c:l(u.arc.c),r:u.arc.r,a0:u.arc.a0,a1:u.arc.a1}}),d.cells=d.cells.map(l),d.bx-=a,d.by-=o;for(const d of s.towers)d.cell=l(d.cell);s.bbox=[0,0,s.bbox[2],s.bbox[3]];const c=XR(s,n);return c.ok?(s.checks={ok:c.ok,errors:c.errors,warnings:c.warnings},s.isModel=!0,s.modelId=t.id,s.modelDesc=t.desc,s.set=t.set,s):{error:"Modell „"+t.name+"“ ist nicht baubar: "+c.errors.join(" ")}}const Ht=ui/at,Er=Fn/at,Jl=Ht,E0=.24,w0=.17,Ql=oh/(2*at),b0=.9,Za=Ht-.04,Ao=new j(0,0,1),lS=(t,e,n)=>Math.max(e,Math.min(n,t));function JR(t){const e=[],n=[0];let i=0;const r=(o,l)=>{if(e.length){const c=e[e.length-1],d=Math.hypot(o-c[0],l-c[1]);if(d<1e-6)return;i+=d}e.push([o,l]),n.push(i)};for(const o of t.path||[])if(o.line){const l=o.line[0],c=o.line[1],d=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(1,Math.ceil(d/.4));for(let f=e.length?1:0;f<=u;f++)r(l[0]+(c[0]-l[0])*f/u,l[1]+(c[1]-l[1])*f/u)}else if(o.arc){const{c:l,r:c,a0:d,a1:u}=o.arc,f=Math.abs(u-d),h=Math.max(4,Math.ceil(f/5)),m=Math.PI/180;for(let _=e.length?1:0;_<=h;_++){const g=(d+(u-d)*_/h)*m;r(l[0]+Math.cos(g)*c,l[1]+Math.sin(g)*c)}}const s=t.level*Ht+Er,a=e.map((o,l)=>{const c=i>0?n[l]/i:0;return{p:new j(o[0],o[1],s-t.drop*c*Ht),t:null}});for(let o=0;o<a.length;o++){const l=a[Math.max(0,o-1)],c=a[Math.min(a.length-1,o+1)];a[o].t=c.p.clone().sub(l.p).normalize()}return{pts:a,total:i}}function QR(){return Qv().map(([t,e])=>[t/at,e/at])}function eC(t,e){const n=[],i=[],r=t.length,s=e.length;for(let l=0;l<r;l++){const c=t[l],d=new j().crossVectors(Ao,c.t).normalize();for(let u=0;u<s;u++){const f=c.p.clone().addScaledVector(d,e[u][0]).addScaledVector(Ao,e[u][1]);n.push(f.x,f.y,f.z)}}for(let l=0;l<r-1;l++)for(let c=0;c<s;c++){const d=l*s+c,u=l*s+(c+1)%s,f=(l+1)*s+(c+1)%s,h=(l+1)*s+c;i.push(d,u,f,d,f,h)}const a=e.map(l=>new ke(l[0],l[1])),o=yp.triangulateShape(a,[]);for(const l of o)i.push(l[0],l[2],l[1]),i.push((r-1)*s+l[0],(r-1)*s+l[1],(r-1)*s+l[2]);return{positions:n,indices:i}}function cS(t,e,n){const{positions:i,indices:r}=eC(t,e);if(n!=null)for(let a=0;a<i.length;a+=e.length*3)i[a+2]=n,i[a+5]=n;const s=new hn;return s.setAttribute("position",new kt(i,3)),s.setIndex(r),s.computeVertexNormals(),s}function T0(t,e,n){const r=lS(n/(e||1),0,1)*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=t[s],l=t[s+1];return{p:o.p.clone().lerp(l.p,a),t:o.t.clone().lerp(l.t,a).normalize()}}function tC(){const t=new Zs(E0,E0,w0,14);return t.translate(0,0,w0/2),t.rotateX(Math.PI/2),t}const uS=tC();function Rp(t,e,n,i,r){const s=new xt(uS,r);s.position.set(e,n,i),s.castShadow=!0,t.add(s)}function nC(t,e,n,i){const r=new bi,s=Math.min(1.05,n/3),a=n/2-s,o=n/2+s,l=10,c=[];for(let p=0;p<=l;p++){const x=T0(e,n,a+(o-a)*(p/l));c.push({p:x.p.clone().addScaledVector(Ao,.1),t:x.t})}const d=Jl-Er-.06,u=d+1.18,f=14/at,h=14/at,m=[[-1,u],[1,u],[1,d],[f,d]];for(let p=0;p<=8;p++){const x=p/8*Math.PI;m.push([Math.cos(x)*f,d+Math.sin(x)*h])}m.push([-1,d]);const _=cS(c,m),g=new xt(_,i);g.castShadow=!0,g.receiveShadow=!0,r.add(g);for(const p of[.18,.5,.82]){const x=T0(e,n,a+(o-a)*p),S=new j().crossVectors(Ao,x.t).normalize();for(const M of[-.5,.5])Rp(r,x.p.x+S.x*M,x.p.y+S.y*M,x.p.z+.1+u,i)}return r}function iC(t,e,n){const i=en([3,3],e.dir,[e.ox,e.oy]),r=(e.level-e.drop)*Ht,s=new xt(new Gn(1.8,1.8,Jl),n);s.position.set(i[0],i[1],r+Jl/2),s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const a of[-.45,.45])for(const o of[-.45,.45])Rp(t,i[0]+a,i[1]+o,r+Jl,n)}function rC(t,e){const n=new bi,i=(t.k==="start"?t.level:0)*Ht+Er,r=t.bx+t.bw/2,s=t.by+t.bh/2,a=new xt(new Gn(t.bw,t.bh,Er),e);if(a.position.set(r,s,i-Er/2),a.castShadow=!0,a.receiveShadow=!0,n.add(a),t.k==="start"){const o=new xt(new Mp(.88,.13,10,24),e);o.rotation.x=Math.PI/2,o.position.set(r,s,i+.42),o.castShadow=!0,n.add(o);const l=new xt(new Zs(.5,.44,.16,20),e);l.position.set(r,s,i+.26),n.add(l)}else{const o=new xt(new Zs(.88,.88,.55,24,1,!0),e);o.position.set(r,s,i+.28+.275),o.castShadow=!0,n.add(o);const l=new xt(new Zs(.88,.88,.1,24),e);l.position.set(r,s,i+.33),l.receiveShadow=!0,n.add(l)}return n}function sC(t,e){const n=new bi,i=t.width||1,r=t.cell[0]+i/2,s=t.cell[1]+i/2;for(let o=0;o<t.h;o++){const l=new xt(new Gn(b0*i,b0*i,Za),e);l.position.set(r,s,o*Ht+Za/2),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const a=t.h*Ht-(Ht-Za);for(const o of[-.22,.22])for(const l of[-.22,.22])Rp(n,r+o*i,s+l*i,a,e);return n}function aC(t){var _,g,p,x;const e=new bi,n=new $i({color:"#008D36",roughness:.85}),i=(_=t.network)!=null&&_.plates?0:.6,[r,s,a,o]=t.bbox,l=a+2*i,c=o+2*i,d=new xt(new Gn(l,c,.35),n);if(d.position.set(r+a/2,s+o/2,-.175),d.receiveShadow=!0,e.add(d),(g=t.network)!=null&&g.plates)for(let S=1;S<t.network.plates;S++){const M=new xt(new Gn(.07,o,.02),new $i({color:"#064e3b"}));M.position.set(20*S,o/2,0),e.add(M)}const u=new Set;if(t.supports||(p=t.network)!=null&&p.plates)for(const S of t.towers)for(let M=0;M<S.width;M++)for(let b=0;b<S.width;b++)u.add(S.cell[0]+M+","+(S.cell[1]+b));for(const S of t.pieces){if(S.level-S.drop>0)continue;if((x=t.network)!=null&&x.plates){for(let N=S.bx;N<S.bx+S.bw;N++)for(let C=S.by;C<S.by+S.bh;C++)u.add(N+","+C);continue}const b=S.def.blk[0],w=S.def.blk[1],v=S.def.blk[2],E=S.def.blk[3];for(let N=0;N<v;N++)for(let C=0;C<E;C++){const P=en([b+N,w+C],S.dir,[S.ox,S.oy]);u.add(P[0]+","+P[1])}}const f=[];for(let S=Math.floor(r-i);S<r+a+i;S++)for(let M=Math.floor(s-i);M<s+o+i;M++)u.has(S+","+M)||f.push([S+.5,M+.5]);const h=new Tv(uS,n,f.length),m=new mt;return f.forEach((S,M)=>{m.makeTranslation(S[0],S[1],0),h.setMatrixAt(M,m)}),h.castShadow=!0,h.receiveShadow=!0,e.add(h),e}function oC(t,e){const n=e||{},i=new bi,r=[],s=[],a=[];if(i.add(aC(t)),n.showTowers!==!1){const o=new $i({color:"#F4F4F0",roughness:.7});if(t.supports)for(const l of t.supports.blocks){const c=new xt(new Gn(l.w-.04,l.h-.04,Za),o);c.position.set(l.x+l.w/2,l.y+l.h/2,l.z*Ht+Za/2),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}else for(const l of t.towers)i.add(sC(l,o))}if(t.pieces.forEach((o,l)=>{const c=o.k==="start"||o.k==="end"?Tc.start:o.def.color||Tc[o.k],d=new $i({color:c,roughness:.45,metalness:.02}),u=new bi;if(u.userData={index:l,mat:d},o.k==="start"||o.k==="end")u.add(rC(o,d));else if(o.def.shape==="network"){const f=new hn;f.setAttribute("position",new Nn(o.def.mesh,3)),f.computeVertexNormals();const h=new xt(f,d);h.scale.set(1/at,1/at,1/at),h.position.set(o.bx+o.def.offset[0],o.by+o.def.offset[1],(o.base||0)*Ht),u.add(h)}else{const{pts:f,total:h}=JR(o);let m;o.def.mesh?(m=new hn,m.setAttribute("position",new Nn(o.def.mesh.slice(),3)),o.def.offset&&(m.scale(1/at,1/at,1/at),m.rotateZ(-o.def.forward*Math.PI/2),m.translate(o.def.offset[0],o.def.offset[1],-o.drop*Ht)),o.def.offset||m.scale(1,1,Ht),m.rotateZ(o.dir*Math.PI/2),m.translate(o.ox,o.oy,o.level*Ht),m.computeVertexNormals()):m=cS(f,QR(),t.supports&&o.drop?(o.level-o.drop)*Ht:null);const _=new xt(m,d);if(_.castShadow=!0,_.receiveShadow=!0,u.add(_),!o.def.mesh&&(o.k==="w6"||o.k==="wr6"||o.def.shape==="w6")&&iC(u,o,d),o.def.cross)for(const p of[[1,0],[1,2]]){const x=en(p,o.dir,[o.ox,o.oy]),S=o.level*Ht+Er,M=new xt(new Gn(1.55,.3,.05),d);M.position.set(x[0],x[1],S+.02),M.rotation.z=Math.atan2(xo[o.dir][1],xo[o.dir][0]),u.add(M)}if(o.tunnel){const p=new $i({color:"#607D8B",roughness:.55});u.add(nC(o,f,h,p))}const g=Math.max(1,Math.floor(f.length/24));for(let p=0;p<f.length;p+=g){const x=f[p].p.clone().addScaledVector(Ao,Ql),S=s[s.length-1];(!S||S.x!==x.x||S.y!==x.y||S.z!==x.z)&&(s.push(x),a.push(l))}}if(o.k==="start"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,o.level*Ht+Er+Ql);s.push(f,f.clone().add(new j(.9*go[o.dir][0],.9*go[o.dir][1],0))),a.push(l,l)}if(o.k==="end"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,Er+Ql);s.push(f),a.push(l)}i.add(u),r.push(u)}),t.network){const o=t.network.edges[n.routeIndex]||t.network.edges[0],l=t.pieces.findIndex(h=>h.def.shape==="network"),c=t.pieces[l],d=[],u=[],f=h=>a.forEach((m,_)=>{h(t.pieces[m])&&(d.push(s[_]),u.push(m))});f(h=>h.inlet===o.inlet);for(const[h,m,_]of o.path)d.push(new j(h+c.bx,m+c.by,_/at+(c.base||0)*Ht)),u.push(l);return f(h=>h.outlet===o.outlet),{root:i,pieceGroups:r,marblePts:d,marbleIdx:u}}return{root:i,pieceGroups:r,marblePts:s,marbleIdx:a}}function lC(t){const e=[0];for(let i=1;i<t.length;i++)e.push(e[i-1]+t[i].distanceTo(t[i-1]));return{total:e[e.length-1]||1,cum:e,posAt(i){const r=lS(i,0,this.total);let s=1;for(;s<e.length-1&&e[s]<r;)s++;const a=e[s]-e[s-1]||1,o=(r-e[s-1])/a;return new j().lerpVectors(t[s-1],t[s],o)}}}const cd=(t,e,n)=>Math.max(e,Math.min(n,t));function ud({plan:t,routeIndex:e=0,az:n=0,el:i=28,zoom:r=1,marble:s=!0,showTowers:a=!0,upto:o,hl:l,mini:c=!1}){const d=me.useRef(null),u=me.useRef({}).current;me.useEffect(()=>{const h=d.current;if(!h)return;const m=new Zv({antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.shadowMap.enabled=!0,m.shadowMap.type=q_,m.outputColorSpace=En,h.appendChild(m.domElement);const _=new yv;_.background=new Ye("#F2F7FA"),_.fog=new vp("#F2F7FA",90,220);const g=new $n(42,1,.1,500),p=new Fv("#dfeaf5","#cbb9a4",1.05);_.add(p);const x=new sh("#fff4e0",1.5);x.position.set(18,26,12),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.near=1,x.shadow.camera.far=140;const S=34;x.shadow.camera.left=-S,x.shadow.camera.right=S,x.shadow.camera.top=S,x.shadow.camera.bottom=-S,x.shadow.bias=-4e-4,_.add(x);const M=new sh("#cfe3ff",.45);M.position.set(-14,18,-10),_.add(M);const b=new xt(new Qc(Ql,24,18),new $i({color:"#33424E",roughness:.25,metalness:.15}));b.castShadow=!0,b.visible=!1,_.add(b),Object.assign(u,{renderer:m,scene:_,camera:g,marbleMesh:b,group:null,track:null,dist:0,speed:5.5,center:null,baseDist:40});const w=()=>{const P=h.clientWidth,R=h.clientHeight||400;P&&(m.setSize(P,R),g.aspect=P/R,g.updateProjectionMatrix())},v=new ResizeObserver(w);v.observe(h),w();let E=0;const N=new sw,C=()=>{E=requestAnimationFrame(C);const P=Math.min(N.getDelta(),.05);u.track&&b.visible&&(u.dist=(u.dist+u.speed*P)%Math.max(u.builtDist||u.track.total,.001),b.position.copy(u.track.posAt(u.dist))),m.render(_,g)};return C(),()=>{cancelAnimationFrame(E),v.disconnect(),u.group&&A0(u.group),m.dispose(),h.removeChild(m.domElement),u.group=null,u.center=null}},[u]),me.useEffect(()=>{if(!t||!t.ok||!u.scene)return;u.group&&(u.scene.remove(u.group),A0(u.group));const h=oC(t,{showTowers:a,routeIndex:e});h.root.rotation.x=-Math.PI/2,u.scene.add(h.root),u.group=h.root,u.pieceGroups=h.pieceGroups;const m=h.marblePts.map(S=>new j(S.x,S.y,S.z).applyAxisAngle(new j(1,0,0),-Math.PI/2));u.track=lC(m),u.marbleIdx=h.marbleIdx,u.dist=0,u.builtDist=u.track.total;const[_,g,p,x]=t.bbox;u.center=new j(_+p/2,t.startLevel*Ht/2,g+x/2).applyAxisAngle(new j(1,0,0),-Math.PI/2),u.baseDist=Math.max(p,x,t.startLevel*Ht)*1.55+6},[t,a,u,e]);const f=h=>{if(!u.track||!u.marbleIdx)return 1/0;if(h==null)return u.track.total;let m=0;for(let _=0;_<u.marbleIdx.length;_++)u.marbleIdx[_]<=h&&(m=u.track.cum[_]);return m};return me.useEffect(()=>{if(!u.center||!u.camera)return;const h=u.center,m=u.baseDist*cd(r,.35,3),_=(n%(2*Math.PI)+2*Math.PI)%(2*Math.PI),g=cd(i,3,88)*Math.PI/180,p=new j(Math.sin(_)*Math.cos(g),Math.sin(g),Math.cos(_)*Math.cos(g));u.camera.position.copy(h).addScaledVector(p,m),u.camera.up.set(0,1,0),u.camera.lookAt(h)},[n,i,r,t,u]),me.useEffect(()=>{const h=o??1/0;if(u.pieceGroups)for(const m of u.pieceGroups){const _=m.userData.index<=h,g=m.userData.mat;g.transparent=!_||l!=null,g.opacity=_?l!=null&&m.userData.index!==l?.35:1:.1,g.depthWrite=_,l!=null&&m.userData.index===l?(g.emissive=new Ye("#FF9800"),g.emissiveIntensity=.45):(g.emissive=new Ye("#000000"),g.emissiveIntensity=0),g.needsUpdate=!0}u.track&&t&&(u.builtDist=o==null?u.track.total:f(cd(h,0,t.pieces.length-1)),u.dist=0)},[o,l,t,u]),me.useEffect(()=>{u.marbleMesh&&(u.marbleMesh.visible=!!s&&t&&t.ok&&(o==null||o>=1))},[s,t,o,u]),y.jsx("div",{ref:d,className:"w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FA]",style:c?{height:170}:{height:"min(72vh, 620px)",minHeight:320}})}function A0(t){t.traverse(e=>{e.geometry&&e.geometry.dispose&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose&&i.dispose())})}const cC=t=>{let e="",n=t+1;for(;n>0;)n--,e=String.fromCharCode(65+n%26)+e,n=Math.floor(n/26);return e},R0=t=>"Spalte "+cC(t[0])+", Reihe "+(t[1]+1),uC=["nach Osten →","nach Süden ↓","nach Westen ←","nach Norden ↑"],dd={anleitung:{label:"🏗️ Anleitung",az:.61,el:28,hint:"Schräge Ansicht wie in der Bauanleitung"},draufsicht:{label:"🗺️ Draufsicht",az:0,el:88,hint:"Von oben, wie ein Bauplan"},vogel:{label:"🦅 Vogelperspektive",az:2.2,el:55,hint:"Steil von oben schräg"},seite:{label:"👀 Seitansicht",az:Math.PI/2,el:8,hint:"Fast auf Augenhöhe"}};function dC({plan:t}){const e=t.profile,n=Math.max(2,t.startLevel),i=o=>8+o/Math.max(1,t.travel)*284,r=o=>82-o/n*70,s=e.map(o=>i(o[0])+","+r(o[1])).join(" "),a="8,84 "+s+" "+i(t.travel)+",84";return y.jsxs("svg",{viewBox:"0 0 300 92",className:"w-full h-auto",children:[y.jsx("rect",{x:0,y:0,width:300,height:92,fill:"transparent"}),y.jsx("polygon",{points:a,fill:"#66BB6A33"}),y.jsx("polyline",{points:s,fill:"none",stroke:"#43A047",strokeWidth:2.2,strokeLinejoin:"round"}),e.filter((o,l)=>l>0&&o[1]<e[l-1][1]).map((o,l)=>y.jsx("circle",{cx:i(o[0]),cy:r(o[1]),r:2.4,fill:"#2E7D32"},l)),[0,...Array(n).keys()].filter((o,l,c)=>c.indexOf(o)===l).map(o=>y.jsx("text",{x:3,y:r(o)+3,fontSize:8,fill:"#78909C",children:o},o)),y.jsxs("text",{x:8,y:10,fontSize:9,fill:"#455A64",fontWeight:"bold",children:["Höhenprofil: Start auf Ebene ",t.startLevel]}),y.jsx("text",{x:292,y:90,fontSize:9,fill:"#455A64",textAnchor:"end",children:"Ziel: Ebene 0"})]})}const fd=({v:t,label:e})=>y.jsxs("span",{className:"whitespace-nowrap",children:[y.jsx("span",{className:"text-amber-500",children:"★".repeat(Math.round(t))}),y.jsx("span",{className:"text-slate-300",children:"★".repeat(5-Math.round(t))}),e?y.jsx("span",{className:"ml-1 text-xs text-slate-500",children:e}):null]}),jt=({children:t,tone:e})=>y.jsx("span",{className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold "+(e||"bg-slate-100 text-slate-700"),children:t});function fC(){try{const t=localStorage.getItem("hubelino-gen-v1");if(t)return JSON.parse(t)}catch{}return null}function hC(t){try{localStorage.setItem("hubelino-gen-v1",JSON.stringify(t,(e,n)=>e==="mesh"||e==="restoreFailed"?void 0:n))}catch{}}const hd=()=>Math.random().toString(36).slice(2,8);function pC(){var pt,Ie,Fe,L,T,K,se;const t=me.useMemo(fC,[]),[e,n]=me.useState((t==null?void 0:t.size)||"gross"),[i,r]=me.useState((t==null?void 0:t.style)||"gemischt"),[{counts:s,extras:a},o]=me.useState(()=>tg(t)),l=me.useMemo(()=>lf(s,a),[s,a]);function c(U,q){o({counts:U,extras:q}),le(null)}const d={counts:s,extras:a,change:c},[u,f]=me.useState((t==null?void 0:t.parts)||[]),h=me.useMemo(()=>u.filter(U=>!U.pending&&(!U.dims||U.mesh)),[u]),m=[...ff,...h.map(U=>U.shape==="network"?j_(U):X_(U))];me.useEffect(()=>{let U=!0;const q=u.filter(ae=>!ae.mesh&&ae.dims&&!ae.restoreFailed);if(q.length)return Promise.all(q.map(async ae=>{try{const Z=await To(ae.id);if(Z)return IR(ae,Z)}catch{}return{...ae,restoreFailed:!0}})).then(ae=>{U&&f(Z=>Z.map(Q=>ae.find(pe=>pe.id===Q.id)||Q))}),()=>{U=!1}},[u]);const[_,g]=me.useState((t==null?void 0:t.limits)||{}),[p,x]=me.useState(!!(t!=null&&t.multi)),S=Object.entries(s).reduce((U,[q,ae])=>{var Z;return U+ae*(((Z=tn[q])==null?void 0:Z.plates)||0)},0),[M,b]=me.useState((t==null?void 0:t.seed)||hd()),[w,v]=me.useState(""),[E,N]=me.useState("plan"),[C,P]=me.useState((t==null?void 0:t.marbleOn)!==!1),[R,I]=me.useState((t==null?void 0:t.persp)||((t==null?void 0:t.view)==="2d"?"draufsicht":"anleitung")),[G,B]=me.useState(null),[k,z]=me.useState(null),[F,H]=me.useState(1),[W,ee]=me.useState(null),[re,ne]=me.useState((t==null?void 0:t.history)||[]),[X,oe]=me.useState(""),[ie,le]=me.useState((t==null?void 0:t.modelId)||null),[fe,Re]=me.useState(0),[rt,be]=me.useState(0),He=dd[R]||dd.anleitung,ce=G??He.az,Le=k??He.el,tt=U=>{I(U),B(null),z(null)},Qe=(U,q)=>{I(null),B(((ce+U)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)),z(Math.max(5,Math.min(88,Le+q)))};me.useEffect(()=>{hC({size:e,style:i,multi:p,counts:s,extras:a,inv:l,parts:u,limits:_,seed:M,marbleOn:C,persp:R,zoom:F,history:re,modelId:ie})},[e,i,p,s,a,l,u,_,M,C,R,F,re,ie]),me.useEffect(()=>{if(!X)return;const U=setTimeout(()=>oe(""),3e3);return()=>clearTimeout(U)},[X]);const[Ot,lt]=me.useState(!1),St=me.useMemo(()=>({size:e,style:i,inv:l,parts:h,limits:_,multi:p,plates:S,counts:s}),[e,i,l,h,_,p,S,s]),yt=me.useMemo(()=>{if(u.some(U=>U.dims&&!U.mesh&&!U.restoreFailed))return{error:"Druckteile werden lokal eingelesen …"};if(u.some(U=>{var q;return(U.pending||U.restoreFailed)&&((q=_[U.id])==null?void 0:q.min)>0}))return{error:"Ein Pflichtteil ist noch nicht planbar. Prüfe den Import unter Mein Bestand."};try{return mE(e,i,l,M,{limits:_,parts:h,multi:p,plates:S,counts:s})}catch(U){return{error:"Unerwarteter Fehler: "+U.message}}},[e,i,l,u,_,M,p,S,s]),Ut=me.useMemo(()=>qR.map(U=>{try{return{model:U,plan:ZR(U)}}catch(q){return{model:U,plan:{error:"Unerwarteter Fehler: "+q.message}}}}),[]),Tt=Ut.find(U=>U.model.id===ie)||null,Ge=Tt?Tt.model:null,D=Tt?Tt.plan:yt;me.useEffect(()=>{be(0),Re(0)},[D]);const je=Ge&&tn[Ge.set]?tn[Ge.set].inv:l;me.useEffect(()=>{ee(null)},[D]),me.useEffect(()=>{E==="check"&&(Ge||!D.ok)&&N("plan")},[E,Ge,D]);const We=U=>{!D.ok||Ge||(ne([{name:D.name,seed:M,size:e,style:i,parts:u,limits:_,inv:l,multi:p,counts:s,extras:a,verdict:U,ts:Date.now()},...re].slice(0,30)),oe(U==="ok"?"Toll! Die Bahn ist im Verlauf gespeichert, ihr könnt sie dort wieder öffnen.":"Notiert! Die Bahn ist im Verlauf gespeichert."))},nt=U=>D.ok&&D.used[U]||0,xe=[{id:"plan",label:"🗺️ Bauplan"},...!Ge&&D.ok?[{id:"check",label:"🔬 Bahn prüfen"}]:[],{id:"physics",label:"⚙️ Physik"},{id:"models",label:"📖 Fertige Anleitungen"},{id:"steps",label:"🧱 Schritt für Schritt"},{id:"parts",label:"📋 Stückliste"},{id:"inv",label:"🧰 Mein Bestand"},{id:"hist",label:"📜 Verlauf"}];return y.jsx("div",{className:"min-h-screen bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 text-slate-800",children:y.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-6 space-y-5",children:[y.jsxs("header",{className:"flex flex-wrap items-center gap-3",children:[y.jsx("div",{className:"text-4xl",children:"🎢"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"Marvelous Marbles"}),y.jsx("p",{className:"text-sm text-slate-500",children:"Zufällige Kugelbahn-Baupläne, die genau in euer Set passen. Nie wieder ohne Anleitung bauen!"})]}),y.jsx("button",{onClick:()=>{b(hd()),oe(""),le(null)},className:"rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-5 py-2.5 shadow transition",children:"🎲 Neue Bahn"})]}),Ge?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-3 items-center",children:[y.jsx("div",{className:"text-3xl",children:"📖"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsxs("div",{className:"font-extrabold",children:["Fertige Anleitung: „",Ge.name,"“"]}),y.jsx("div",{className:"text-sm text-slate-500",children:Ge.desc}),y.jsxs("div",{className:"text-xs text-slate-400 mt-0.5",children:["Passend für: ",(pt=tn[Ge.set])==null?void 0:pt.label]})]}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:C,onChange:U=>P(U.target.checked)}),"🟡 Kugel"]}),y.jsx("button",{onClick:()=>N("models"),className:"rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 text-sm",children:"📖 Übersicht"}),y.jsx("button",{onClick:()=>le(null),className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 text-sm",children:"✖ Schließen"})]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-end",children:[y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Größe"}),y.jsx("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:Object.entries(df).map(([U,q])=>y.jsxs("button",{onClick:()=>n(U),className:"px-3.5 py-2 text-sm font-semibold "+(e===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:[q.emoji," ",q.label]},U))})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Stil"}),y.jsx("select",{value:i,onChange:U=>r(U.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white",children:Object.entries(cE).map(([U,q])=>y.jsx("option",{value:U,children:q},U))})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Meine Sets"}),y.jsx(og,{...d})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Code der Bahn"}),y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("input",{value:M,onChange:U=>b(U.target.value||"x"),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono w-28 bg-white"}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:C,onChange:U=>P(U.target.checked)}),"🟡 Kugel"]})]})]}),(p||h.some(U=>U.shape==="network"))&&y.jsxs("div",{className:"w-full flex items-center flex-wrap gap-3 border-t pt-3",children:[y.jsxs("label",{className:"font-bold text-sm flex gap-2 items-center",children:[y.jsx("input",{type:"checkbox",checked:p,onChange:U=>x(U.target.checked)}),"Mehrstöckig"]}),y.jsx("span",{className:"text-xs text-slate-600",children:"Für verzweigte Druckteile mit Minimum 1. Klein, Mittel und Groß nutzen bis zu 1, 2 und 3 große Grundplatten."})]})]}),X?y.jsx("div",{className:"rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2.5",children:X}):null,y.jsx("div",{className:"flex flex-wrap gap-2",children:xe.map(U=>y.jsx("button",{onClick:()=>N(U.id),className:"rounded-full px-4 py-2 text-sm font-bold transition "+(E===U.id?"bg-slate-800 text-white shadow":"bg-white text-slate-600 hover:bg-slate-100"),children:U.label},U.id))}),E==="check"&&D.ok&&!Ge?y.jsx(ER,{plan:D,seed:M}):!Ot&&y.jsx(BR,{active:E==="physics",parts:u,selected:w,select:v}),D.error&&E!=="physics"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-6",children:[y.jsx("div",{className:"text-3xl mb-2",children:"🤔"}),y.jsx("h2",{className:"font-bold text-lg mb-1",children:Ge?"Diese fertige Anleitung ist leider fehlerhaft":"Hier ist der Generator nicht losgefahren"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:D.error}),y.jsx("div",{className:"flex gap-2",children:Ge?y.jsx("button",{onClick:()=>{le(null),N("models")},className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"📖 Zur Übersicht"}):y.jsxs(y.Fragment,{children:[y.jsx("button",{onClick:()=>b(hd()),className:"rounded-full bg-amber-400 hover:bg-amber-300 font-bold px-4 py-2 text-sm",children:"🎲 Neue Bahn"}),y.jsx("button",{onClick:()=>N("inv"),className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"Bestand prüfen"})]})})]}):null,E==="plan"&&D.ok&&!Ge&&y.jsx(gE,{settings:St,seed:M,setSeed:b,onBusy:lt}),E==="plan"&&D.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-3",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["„",D.name,"“"]}),D.network?y.jsxs(jt,{children:["Einläufe ",D.network.inputs," · Ziele ",D.network.outputs]}):y.jsxs(y.Fragment,{children:[y.jsxs(jt,{tone:"bg-emerald-100 text-emerald-700",children:[y.jsx(fd,{v:D.stats.fun})," Spannung"]}),y.jsxs(jt,{tone:"bg-sky-100 text-sky-700",children:["Schwierigkeit: ",y.jsx(fd,{v:D.stats.diff})]})]}),Ge?y.jsxs(jt,{tone:"bg-sky-100 text-sky-700",children:["Set: ",(Ie=tn[Ge.set])==null?void 0:Ie.label]}):y.jsxs(jt,{children:["Code: ",y.jsx("span",{className:"font-mono",children:M})]})]}),y.jsxs("div",{className:"flex flex-wrap gap-2 mb-4 text-xs",children:[((Fe=D.network)==null?void 0:Fe.plates)&&y.jsxs(jt,{children:[D.network.plates," × 20 × 28 Noppen"]}),y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[D.pieces.length," Bauteile"]}),y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",D.startLevel," (",D.startLevel," Bausteine hoch)"]}),y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[D.stats.turns," Kurven & Kehren"]}),y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[D.stats.slides," Rutschen"]}),D.stats.crossings>0?y.jsxs(jt,{tone:"bg-purple-100 text-purple-700",children:[D.stats.crossings,"× Über-/Unterführung!"]}):null,D.tun>0?y.jsxs(jt,{tone:"bg-blue-100 text-blue-700",children:[D.tun," Tunnel"]}):null,y.jsx(jt,{tone:"bg-orange-100 text-orange-800",children:D.supports?D.bricks+" Stützsteine in "+(D.supports.blocks.at(-1).z+1)+" Lagen":D.towers.length+" Stütztürme (ca. "+D.bricks+" Bausteine)"})]}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-4",children:[y.jsx("div",{className:"flex flex-wrap rounded-xl overflow-hidden border border-slate-200",children:Object.entries(dd).map(([U,q])=>y.jsx("button",{onClick:()=>tt(U),title:q.hint,className:"px-3.5 py-2 text-sm font-semibold border-l border-slate-200 first:border-l-0 "+(R===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:q.label},U))}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",title:"Ansicht drehen",children:[y.jsx("button",{onClick:()=>Qe(-Math.PI/12,0),title:"Nach links drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲"}),y.jsx("button",{onClick:()=>Qe(Math.PI/12,0),title:"Nach rechts drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⟳"}),y.jsx("button",{onClick:()=>Qe(0,10),title:"Höher / von oben",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬆︎"}),y.jsx("button",{onClick:()=>Qe(0,-10),title:"Tiefer / auf Augenhöhe",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬇︎"}),y.jsx("button",{onClick:()=>H(U=>Math.max(.4,U*.85)),title:"Näher ran",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➕"}),y.jsx("button",{onClick:()=>H(U=>Math.min(3,U*1.18)),title:"Weiter weg",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➖"})]}),y.jsx("span",{className:"text-xs text-slate-400",children:"Echte 3D-Ansicht (Three.js): Perspektive wählen oder mit den Pfeilen drehen – die Draufsicht ist eine Perspektive davon."})]}),y.jsxs("div",{children:[y.jsx(ud,{plan:D,az:ce,el:Le,zoom:F,routeIndex:fe,marble:C&&(!D.network||W==null||W>=D.pieces.length),showTowers:!0,upto:W}),y.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[y.jsx("span",{className:"text-xs font-semibold text-slate-600 shrink-0",children:"🏗️ Baustand:"}),y.jsx("input",{type:"range",min:0,max:D.pieces.length,value:W??D.pieces.length,onChange:U=>ee(+U.target.value),className:"w-full max-w-md accent-slate-800"}),y.jsxs("span",{className:"text-xs text-slate-500 shrink-0",children:["Schritt ",W??D.pieces.length," von ",D.pieces.length,W!=null&&W<D.pieces.length?" – Rest als Schatten":""]})]})]}),y.jsxs("div",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500",children:[y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#F5C400] align-middle"})," Bahnen & Kreuzung"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#E30613] align-middle"})," Kurven"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#0061A8] align-middle"})," Kehren & Kurvenrutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#008D36] align-middle"})," Rutschen & Wenderutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#607D8B] align-middle"})," Tunneldach"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#90A4AE] align-middle"})," Start/Ziel"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 align-middle"})," Unterkonstruktion aus weißen Steinen"]}),D.network?y.jsx("span",{children:"Violett zeigt dein Druckteil. Die Kugel folgt einem möglichen Weg. Tempo und Ausgang sind nicht vorhergesagt."}):y.jsx("span",{children:"Die Animation zeigt den geplanten Weg. Im Tab „Physik“ kannst du einzelne Teile prüfen."})]})]}),D.network?y.jsxs("div",{className:"rounded-2xl bg-violet-50 p-5 text-sm",children:[y.jsxs("label",{className:"block font-bold mb-2",children:["Kugelweg ansehen",y.jsx("select",{className:"ml-2 border rounded p-1",value:fe,onChange:U=>{Re(Number(U.target.value)),ee(null),P(!0)},children:D.network.edges.map((U,q)=>y.jsxs("option",{value:q,children:["Einlauf ",U.inlet," → Ziel ",U.outlet]},q))})]}),D.network.plates?y.jsxs("p",{children:["Lege ",D.network.plates," große Grundplatten mit den langen Kanten aneinander. Die Fläche misst ",D.bbox[2]," × ",D.bbox[3]," Noppen. Starte an einem der Startstücke. Prüfe die Stützen vor dem Aufbau auf passende Steinform und Stabilität."]}):y.jsxs("p",{children:["Platzbedarf mit Rand: ",D.bbox[2]," × ",D.bbox[3]," Noppen. Starte die Kugel an einer Einlaufrutsche."]}),"Die Analyse findet ",D.network.edges.length," mögliche Verbindungen. Welche die Kugel nimmt, zeigt erst der echte Versuch.",D.network.plates?"Für den einfachen Aufbau „Mehrstöckig“ abwählen.":"Zum Ausschließen unter „Mein Bestand“ das Minimum löschen und Maximum 0 setzen."]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Höhenprofil"}),y.jsx(dC,{plan:D}),y.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Jeder grüne Punkt ist eine Rutsche: Die Kugel fällt dabei um eine Baustein-Höhe."})]}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-3",children:"🔍 Kugel-Check"}),y.jsxs("ul",{className:"space-y-2 text-sm",children:[D.network?y.jsxs("li",{children:["Entwurf mit ",D.network.outputs," Ausläufen. Bitte prüfe die Anschlüsse, die Stützen und den Kugellauf am echten Modell."]}):y.jsxs(y.Fragment,{children:[y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Die Bahn führt stetig abwärts, von Ebene ",D.startLevel," bis Ebene 0. Die Kugel muss nie bergauf."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Alle ",D.stats.trackUsed," Bahnelemente + Start und Ziel ",Ge?"passen komplett in euer Set ("+(((L=tn[Ge.set])==null?void 0:L.label)||"")+")":"stammen aus eurem Bestand, nichts fehlt","."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die belegten Rasterfelder wurden bei der Planung geprüft. Den Kugellauf kannst du bei generierten Bahnen unter „Bahn prüfen“ testen."})]}),D.stats.crossings>0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"🤩"}),y.jsxs("span",{children:["Spannend: Die Kugel fährt ",D.stats.crossings===1?"einmal":D.stats.crossings+"mal"," unter einer anderen Bahnebene hindurch oder darüber hinweg!"]})]}):null,D.maxFlat>24?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Längere flache Strecke (",Math.round(D.maxFlat)," Noppen ohne Gefälle): Die Kugel wird dort sichtbar langsamer. Wenn ihr mehr Schwung wollt, baut an der Stelle eine Extra-Rutsche ein."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die flachen Zwischenstrecken sind kurz genug, damit die Kugel gut in Schwung bleibt."})]}),(T=D.checks)!=null&&T.ok?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Automatisch nachgerechnet: Alle ",D.pieces.length," Teile schließen lückenlos aneinander an, keines kollidiert, und die Kugel kommt genau auf Ebene 0 an."]})]}):null]}),D.supports?y.jsxs("li",{children:[D.bricks," Stützsteine sind nach Format eingeplant. Den lagenweisen Aufbau findest du unter „Schritt für Schritt“."]}):je.bricks>0&&D.bricks>je.bricks?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Für die Stütztürme braucht ihr ca. ",D.bricks," Bausteine, im Set sind ",je.bricks,". Ergänzt einfach mit euren übrigen Duplo-Steinen."]})]}):je.bricks===0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"ℹ️"}),y.jsxs("span",{children:["Für die ",D.towers.length," Stütztürme braucht ihr ca. ",D.bricks," Bausteine: Nutzt dafür eure vorhandenen Klemmbausteine (Duplo)."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Stütztürme: ca. ",D.bricks," von ",je.bricks," Bausteinen werden gebraucht."]})]})]}),Ge?null:y.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",children:[y.jsx("span",{className:"text-sm font-semibold mr-1",children:"Habt ihr sie gebaut? Wie war sie?"}),y.jsx("button",{onClick:()=>We("ok"),className:"rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2",children:"🏆 Läuft super!"}),y.jsx("button",{onClick:()=>We("fix"),className:"rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-4 py-2",children:"🔧 Muss umgebaut werden"})]})]}),y.jsx("div",{className:"bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed",children:D.supports?y.jsx(y.Fragment,{children:"Prüfe beim Aufbau die Verbindung der Platten, die Auflage des Druckteils und die Standfestigkeit hoher Stützen."}):y.jsxs(y.Fragment,{children:[y.jsx("b",{children:"Tipp zum Bauen:"})," Legt zuerst die Grundplatte(n) oder baut frei auf dem Tisch. Die weißen Türme im Plan zeigen, wo Stütztürme stehen (Zahl = Höhe in Bausteinen). Rutscht eine Bahn unter einer anderen hindurch, steht der Turm etwas versetzt daneben. Und: Der Plan ist ein Vorschlag, wenn etwas nicht sofort klappt, darf die Bahn ruhig leicht abweichen, Hauptsache, die Kugel rollt!"]})})]}):null,E==="models"?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"📖 Fertige Bauanleitungen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-2",children:"Feste Modelle zum Nachbauen – ganz ohne Würfeln. Wählt eine Anleitung aus, seht euch das fertige Bauwerk in der 3D-Ansicht an und baut es Schritt für Schritt nach."}),y.jsxs("p",{className:"text-xs text-slate-500 leading-relaxed",children:["Die ",y.jsx("b",{children:"offiziellen Original-Anleitungen von Hubelino"})," (PDFs zu allen Sets) findet ihr auf"," ",y.jsx("a",{href:"https://www.hubelino.de/anleitungen/",target:"_blank",rel:"noreferrer",className:"text-sky-700 underline",children:"hubelino.de/anleitungen"}),". Sie sind urheberrechtlich geschützt und werden deshalb hier verlinkt statt kopiert. Die Modelle unten sind eigene Entwürfe im Hubelino-Stil mit denselben Teile-Farben wie im Generator."]})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:Ut.map(({model:U,plan:q})=>{var ae,Z,Q,pe;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-col",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[y.jsx("span",{className:"font-bold",children:U.name}),q.ok?y.jsx(fd,{v:q.stats.diff,label:"Schwierigkeit"}):null,Ge&&Ge.id===U.id?y.jsx(jt,{tone:"bg-emerald-100 text-emerald-700",children:"geöffnet"}):null]}),y.jsx("p",{className:"text-xs text-slate-500 mb-2",children:U.desc}),q.ok?y.jsxs(y.Fragment,{children:[y.jsx(ud,{plan:q,mini:!0,az:.61,el:32,zoom:1.15,marble:!1,showTowers:!0}),y.jsxs("div",{className:"flex flex-wrap gap-1.5 my-2 text-[11px]",children:[y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:[q.pieces.length," Bauteile"]}),y.jsxs(jt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",q.startLevel]}),q.stats.crossings>0?y.jsxs(jt,{tone:"bg-purple-100 text-purple-700",children:[q.stats.crossings,"× Über-/Unterführung"]}):null,q.tun>0?y.jsxs(jt,{tone:"bg-blue-100 text-blue-700",children:[q.tun," Tunnel"]}):null,(ae=q.checks)!=null&&ae.ok?y.jsx(jt,{tone:"bg-emerald-100 text-emerald-700",children:"✅ geprüft"}):null]}),(Q=(Z=q.checks)==null?void 0:Z.warnings)!=null&&Q.length?y.jsxs("p",{className:"text-[11px] text-amber-600 mb-2",children:["⚠ ",q.checks.warnings[0]]}):null,y.jsxs("div",{className:"text-xs text-slate-400 mb-2",children:["Passt in: ",(pe=tn[U.set])==null?void 0:pe.label]}),y.jsx("button",{onClick:()=>{le(U.id),N("plan")},className:"mt-auto rounded-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-4 py-2",children:"▶ Anleitung ansehen"})]}):y.jsxs("p",{className:"text-sm text-red-500",children:["⚠️ ",q.error]})]},U.id)})})]}):null,E==="steps"&&D.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-2",children:["So baut ihr die „",D.name,"“"]}),y.jsxs("ol",{className:"list-decimal ml-5 text-sm space-y-1 text-slate-600",children:[y.jsx("li",{children:"Sucht euch die Teile aus der Stückliste zusammen (Tab Stückliste)."}),y.jsx("li",{children:(K=D.network)!=null&&K.plates?"Baut zuerst die unteren Ausläufe. Setzt das Druckteil auf seine Stützen und verbindet dann die oberen Einläufe. Lasst unter den Brücken Platz für die unteren Rinnen.":D.network?"Baut die Ausläufe mit Zielen. Setzt das Druckteil dazwischen und stützt die Einlaufrutschen ab.":"Baut zuerst alle Stütztürme. Steckt dann die Bahnelemente der Reihe nach, vom Start zum Ziel."}),y.jsx("li",{children:"Die Positionsangabe zeigt, wo das Teil liegt: Spalte = Buchstabe (von links), Reihe = Zahl (von oben). Klickt eine Schritt-Karte an, dann zeigt die 3D-Ansicht oben das Teil orange hervorgehoben und die bisher gebaute Bahn."}),!D.network&&y.jsx("li",{children:"Zuletzt Tunneldächer aufstecken, Kugel aufs Startstück, los geht's!"})]})]}),D.supports&&y.jsx(QM,{plan:D}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[y.jsxs("h3",{className:"font-bold",children:["3D-Ansicht – Schritt ",Math.min(rt,D.pieces.length-1)+1," von ",D.pieces.length]}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:[y.jsx("button",{onClick:()=>be(U=>Math.max(0,U-1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲ Zurück"}),y.jsx("button",{onClick:()=>be(U=>Math.min(D.pieces.length-1,U+1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"Weiter ⟳"})]})]}),y.jsx(ud,{plan:D,upto:Math.min(rt,D.pieces.length-1),hl:Math.min(rt,D.pieces.length-1),az:.61,el:30,zoom:1,marble:!1,showTowers:!0}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Orange: das Teil aus dem gewählten Schritt. Halbtransparent: Rest der Bahn, der noch fehlt."})]}),!D.supports&&y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Phase 1: Stütztürme (",D.towers.length," Stück, ca. ",D.bricks," Bausteine)"]}),y.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:D.towers.map((U,q)=>y.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm",children:[y.jsxs("span",{className:"font-bold text-amber-700",children:[q+1,"."]}),y.jsxs("span",{children:["Turm aus ",y.jsx("b",{children:U.h})," Bausteinen bei ",y.jsx("b",{children:R0(U.cell)})]}),U.shifted?y.jsx("span",{className:"text-xs text-red-500 font-semibold",children:"⚠ läuft Bahn drunter: versetzen"}):null]},q))}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Tipp: Türme aus 2×2 oder 2×4 Steinen, oben eine flache Auflagefläche. Bei langen Bahnen mittig einen Extra-Stein, wenn etwas wackelt."})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:D.pieces.map((U,q)=>{var Te,O;const ae=q+1,Z=U.k==="start"||U.k==="end"?Tc.start:U.def.color||Tc[U.k],Q=U.k==="start",pe=U.k==="end";return y.jsxs("div",{onClick:()=>be(q),className:"bg-white rounded-2xl shadow p-4 cursor-pointer transition "+(rt===q?"ring-2 ring-orange-400":"hover:shadow-md"),children:[y.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[y.jsx("span",{className:"w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0",children:ae}),y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm shrink-0",style:{background:Z}}),y.jsxs("span",{className:"font-bold text-sm",children:[U.label&&U.label+" · ",Q?"Startstück auf den höchsten Turm":pe?"Zielstück: Kugel fängt hier":"1× "+U.def.name+" ("+U.def.size+")"]})]}),y.jsxs("div",{className:"text-xs text-slate-600 space-y-0.5",children:[y.jsxs("div",{children:["📍 Position",(Te=D.network)!=null&&Te.plates?" (links oben)":"",": ",y.jsx("b",{children:R0((O=D.network)!=null&&O.plates?[U.bx,U.by]:[U.ox,U.oy])})]}),pe?null:y.jsxs("div",{children:["🧭 Ausrichtung: ",y.jsx("b",{children:uC[U.dir]})]}),y.jsxs("div",{children:["📶 Ebene: ",y.jsx("b",{children:U.base?"Druckteil auf Ebene "+U.base:U.drop?U.level+" → "+(U.level-U.drop):""+U.level})]}),U.tunnel?y.jsx("div",{className:"text-blue-700 font-semibold",children:"🚇 Danach das Tunneldach aufstecken!"}):null]})]},q)})})]}):null,E==="parts"&&D.ok?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Stückliste für die „",D.name,"“"]}),Ge?y.jsxs("p",{className:"text-xs text-slate-500 mb-2",children:["Das Modell passt komplett in: ",y.jsx("b",{children:(se=tn[Ge.set])==null?void 0:se.label})]}):null,y.jsxs("table",{className:"w-full text-sm",children:[y.jsx("thead",{children:y.jsxs("tr",{className:"text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100",children:[y.jsx("th",{className:"py-2",children:"Teil"}),y.jsx("th",{className:"py-2",children:"Größe"}),y.jsx("th",{className:"py-2 text-center",children:"gebraucht"}),y.jsx("th",{className:"py-2 text-center",children:Ge?"im Set":"im Bestand"}),y.jsx("th",{className:"py-2"})]})}),y.jsx("tbody",{children:(Ge?ff:m).map(U=>{const q=U.inv==="bricks",ae=U.inv==="kugeln",Z=q?D.bricks:ae?1:U.inv==="tunnel"?D.tun:nt(U.inv),Q=q&&D.supports?Math.min(je.bricks,Object.values(D.supports.stock).reduce((O,te)=>O+te,0)-D.supports.stock.tiles):je[U.inv]||0;if(!(Z>0||!q&&!ae))return null;const Te=q&&Q===0||Q>=Z;return y.jsxs("tr",{className:"border-b border-slate-50",children:[y.jsxs("td",{className:"py-2 flex items-center gap-2",children:[y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm border border-slate-300",style:{background:U.color}}),U.name]}),y.jsx("td",{className:"py-2 text-slate-500",children:U.size}),y.jsx("td",{className:"py-2 text-center font-bold",children:q?"ca. "+Z:Z}),y.jsx("td",{className:"py-2 text-center text-slate-500",children:Q===0?q?"0 (Duplo ergänzen)":"0":Q}),y.jsx("td",{className:"py-2 text-center",children:Te?"✅":"⚠️"})]},U.inv)})})]}),D.supports&&y.jsx(JM,{supports:D.supports}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Legt alle Teile bereit, bevor ihr anfangt: Dann geht das Bauen viel schneller. Die Kugeln sind natürlich nur zum Spielen, nicht zum Verbauen. 😉"})]}):null,E==="inv"?y.jsxs("div",{className:"space-y-4",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Was habt ihr zu Hause?"}),y.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Wählt alle vorhandenen Sets aus. Mit Plus und Minus stellt ihr die Anzahl pro Set ein. Eigene Druckteile werden separat gezählt."}),y.jsx(og,{...d,inline:!0})]}),y.jsx(zR,{simulate:U=>{v(U),N("physics")},parts:u,update:U=>{f(q=>q.map(ae=>ae.id===U.id?U:ae)),le(null)},test:U=>{g(q=>({...q,[U]:{min:1,max:1}})),le(null),N("plan")},save:U=>{f(q=>[...q,U]),v(U.id),c(s,{...a,[U.id]:1}),le(null)},remove:U=>{const q={...a},ae={..._};delete q[U],delete ae[U],f(u.filter(Z=>Z.id!==U)),c(s,q),g(ae),le(null)}}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx(HR,{rows:m,inv:l,limits:_,plan:yt,onStock:U=>{c(s,W_(s,U,a))},onLimits:U=>{g(U),le(null)}}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Hinweis: Die Set-Vorlagen sind die Kugelbahn-Sets von hubelino.de, Stückzahlen aus den Set-Inhaltsangaben des Herstellers. Die kurze, mittlere und lange Bahn entspricht dabei der 4er-, 8er- und 16er-Bahn. Erweiterungen mit Sonderteilen (Trichter, Katapult, Schwinge, Wippe, Weiche, Kugelpumpe) verbaut der Generator nicht. Wenn euer Set anders aussieht (z.B. das neuere pi-System mit anderen Bahnelementen), stellt die Zahlen einfach um. Bei Bausteinen zählt: Jeder Klemmbaustein zählt, auch Duplo von anderen Marken."})]})]}):null,E==="hist"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Eure gebauten Bahnen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:"Nach dem Bauen könnt ihr im Bauplan-Tab bewerten, dann landet die Bahn hier. Der Code benötigt denselben Bestand und dieselben Vorgaben."}),re.length===0?y.jsx("p",{className:"text-sm text-slate-400",children:"Noch nichts gebaut. Los geht's mit „Neue Bahn“! 🎲"}):y.jsx("div",{className:"space-y-2",children:re.map((U,q)=>{var ae;return y.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 px-4 py-3",children:[y.jsx("span",{className:"text-lg",children:U.verdict==="ok"?"🏆":"🔧"}),y.jsxs("div",{className:"flex-1 min-w-[140px]",children:[y.jsxs("div",{className:"font-bold text-sm",children:["„",U.name,"“"]}),y.jsxs("div",{className:"text-xs text-slate-400",children:[((ae=df[U.size])==null?void 0:ae.label)||U.size," · Code ",y.jsx("span",{className:"font-mono",children:U.seed})," · ",new Date(U.ts).toLocaleDateString("de-DE")]})]}),y.jsx("button",{onClick:()=>{U.inv&&(f(U.parts||[]),o(tg(U)),g(U.limits||{})),x(!!U.multi),n(U.size),r(U.style||"gemischt"),b(U.seed),le(null),N("plan")},className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3.5 py-2",children:"Nochmal bauen"})]},q)})})]}):null,y.jsx("footer",{className:"text-center text-xs text-slate-400 pt-2 pb-6",children:"Inoffizielles Fan-Tool für Kugelbahn-Fans. Hubelino ist eine Marke der Hubelino GmbH, dieses Tool steht in keiner Verbindung dazu. Alle Pläne sind Vorschläge: Stütztürme immer so bauen, dass nichts kippen kann."})]})})}H_(document.getElementById("root")).render(y.jsx(pC,{}));
