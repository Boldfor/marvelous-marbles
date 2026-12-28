var LS=Object.defineProperty;var IS=(t,e,n)=>e in t?LS(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Ho=(t,e,n)=>IS(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function US(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var V0={exports:{}},Bc={},W0={exports:{}},it={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var No=Symbol.for("react.element"),kS=Symbol.for("react.portal"),FS=Symbol.for("react.fragment"),OS=Symbol.for("react.strict_mode"),BS=Symbol.for("react.profiler"),zS=Symbol.for("react.provider"),HS=Symbol.for("react.context"),GS=Symbol.for("react.forward_ref"),VS=Symbol.for("react.suspense"),WS=Symbol.for("react.memo"),jS=Symbol.for("react.lazy"),Qp=Symbol.iterator;function XS(t){return t===null||typeof t!="object"?null:(t=Qp&&t[Qp]||t["@@iterator"],typeof t=="function"?t:null)}var j0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},X0=Object.assign,K0={};function da(t,e,n){this.props=t,this.context=e,this.refs=K0,this.updater=n||j0}da.prototype.isReactComponent={};da.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};da.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function $0(){}$0.prototype=da.prototype;function Sh(t,e,n){this.props=t,this.context=e,this.refs=K0,this.updater=n||j0}var yh=Sh.prototype=new $0;yh.constructor=Sh;X0(yh,da.prototype);yh.isPureReactComponent=!0;var em=Array.isArray,Y0=Object.prototype.hasOwnProperty,Mh={current:null},Z0={key:!0,ref:!0,__self:!0,__source:!0};function q0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Y0.call(e,i)&&!Z0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:No,type:t,key:s,ref:a,props:r,_owner:Mh.current}}function KS(t,e){return{$$typeof:No,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Eh(t){return typeof t=="object"&&t!==null&&t.$$typeof===No}function $S(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var tm=/\/+/g;function cu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?$S(""+t.key):e.toString(36)}function Il(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case No:case kS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+cu(a,0):i,em(r)?(n="",t!=null&&(n=t.replace(tm,"$&/")+"/"),Il(r,e,n,"",function(c){return c})):r!=null&&(Eh(r)&&(r=KS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(tm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",em(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+cu(s,o);a+=Il(s,e,n,l,r)}else if(l=XS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+cu(s,o++),a+=Il(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Go(t,e,n){if(t==null)return t;var i=[],r=0;return Il(t,i,"","",function(s){return e.call(n,s,r++)}),i}function YS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Sn={current:null},Ul={transition:null},ZS={ReactCurrentDispatcher:Sn,ReactCurrentBatchConfig:Ul,ReactCurrentOwner:Mh};function J0(){throw Error("act(...) is not supported in production builds of React.")}it.Children={map:Go,forEach:function(t,e,n){Go(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Go(t,function(){e++}),e},toArray:function(t){return Go(t,function(e){return e})||[]},only:function(t){if(!Eh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};it.Component=da;it.Fragment=FS;it.Profiler=BS;it.PureComponent=Sh;it.StrictMode=OS;it.Suspense=VS;it.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ZS;it.act=J0;it.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=X0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Mh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Y0.call(e,l)&&!Z0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:No,type:t.type,key:r,ref:s,props:i,_owner:a}};it.createContext=function(t){return t={$$typeof:HS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:zS,_context:t},t.Consumer=t};it.createElement=q0;it.createFactory=function(t){var e=q0.bind(null,t);return e.type=t,e};it.createRef=function(){return{current:null}};it.forwardRef=function(t){return{$$typeof:GS,render:t}};it.isValidElement=Eh;it.lazy=function(t){return{$$typeof:jS,_payload:{_status:-1,_result:t},_init:YS}};it.memo=function(t,e){return{$$typeof:WS,type:t,compare:e===void 0?null:e}};it.startTransition=function(t){var e=Ul.transition;Ul.transition={};try{t()}finally{Ul.transition=e}};it.unstable_act=J0;it.useCallback=function(t,e){return Sn.current.useCallback(t,e)};it.useContext=function(t){return Sn.current.useContext(t)};it.useDebugValue=function(){};it.useDeferredValue=function(t){return Sn.current.useDeferredValue(t)};it.useEffect=function(t,e){return Sn.current.useEffect(t,e)};it.useId=function(){return Sn.current.useId()};it.useImperativeHandle=function(t,e,n){return Sn.current.useImperativeHandle(t,e,n)};it.useInsertionEffect=function(t,e){return Sn.current.useInsertionEffect(t,e)};it.useLayoutEffect=function(t,e){return Sn.current.useLayoutEffect(t,e)};it.useMemo=function(t,e){return Sn.current.useMemo(t,e)};it.useReducer=function(t,e,n){return Sn.current.useReducer(t,e,n)};it.useRef=function(t){return Sn.current.useRef(t)};it.useState=function(t){return Sn.current.useState(t)};it.useSyncExternalStore=function(t,e,n){return Sn.current.useSyncExternalStore(t,e,n)};it.useTransition=function(){return Sn.current.useTransition()};it.version="18.3.1";W0.exports=it;var ve=W0.exports;const wh=US(ve);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qS=ve,JS=Symbol.for("react.element"),QS=Symbol.for("react.fragment"),ey=Object.prototype.hasOwnProperty,ty=qS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ny={key:!0,ref:!0,__self:!0,__source:!0};function Q0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)ey.call(e,i)&&!ny.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:JS,type:t,key:s,ref:a,props:r,_owner:ty.current}}Bc.Fragment=QS;Bc.jsx=Q0;Bc.jsxs=Q0;V0.exports=Bc;var y=V0.exports,ex={exports:{}},Gn={},tx={exports:{}},nx={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,G){var V=k.length;k.push(G);e:for(;0<V;){var Q=V-1>>>1,oe=k[Q];if(0<r(oe,G))k[Q]=G,k[V]=oe,V=Q;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var G=k[0],V=k.pop();if(V!==G){k[0]=V;e:for(var Q=0,oe=k.length,ne=oe>>>1;Q<ne;){var $=2*(Q+1)-1,le=k[$],re=$+1,pe=k[re];if(0>r(le,V))re<oe&&0>r(pe,le)?(k[Q]=pe,k[re]=V,Q=re):(k[Q]=le,k[$]=V,Q=$);else if(re<oe&&0>r(pe,V))k[Q]=pe,k[re]=V,Q=re;else break e}}return G}function r(k,G){var V=k.sortIndex-G.sortIndex;return V!==0?V:k.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],f=1,u=null,d=3,h=!1,m=!1,v=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(k){for(var G=n(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=k)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=n(c)}}function E(k){if(v=!1,S(k),!m)if(n(l)!==null)m=!0,U(b);else{var G=n(c);G!==null&&H(E,G.startTime-k)}}function b(k,G){m=!1,v&&(v=!1,p(w),w=-1),h=!0;var V=d;try{for(S(G),u=n(l);u!==null&&(!(u.expirationTime>G)||k&&!N());){var Q=u.callback;if(typeof Q=="function"){u.callback=null,d=u.priorityLevel;var oe=Q(u.expirationTime<=G);G=t.unstable_now(),typeof oe=="function"?u.callback=oe:u===n(l)&&i(l),S(G)}else i(l);u=n(l)}if(u!==null)var ne=!0;else{var $=n(c);$!==null&&H(E,$.startTime-G),ne=!1}return ne}finally{u=null,d=V,h=!1}}var M=!1,_=null,w=-1,P=5,A=-1;function N(){return!(t.unstable_now()-A<P)}function R(){if(_!==null){var k=t.unstable_now();A=k;var G=!0;try{G=_(!0,k)}finally{G?D():(M=!1,_=null)}}else M=!1}var D;if(typeof x=="function")D=function(){x(R)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,O=B.port2;B.port1.onmessage=R,D=function(){O.postMessage(null)}}else D=function(){g(R,0)};function U(k){_=k,M||(M=!0,D())}function H(k,G){w=g(function(){k(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,U(b))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(d){case 1:case 2:case 3:var G=3;break;default:G=d}var V=d;d=G;try{return k()}finally{d=V}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,G){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var V=d;d=k;try{return G()}finally{d=V}},t.unstable_scheduleCallback=function(k,G,V){var Q=t.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?Q+V:Q):V=Q,k){case 1:var oe=-1;break;case 2:oe=250;break;case 5:oe=1073741823;break;case 4:oe=1e4;break;default:oe=5e3}return oe=V+oe,k={id:f++,callback:G,priorityLevel:k,startTime:V,expirationTime:oe,sortIndex:-1},V>Q?(k.sortIndex=V,e(c,k),n(l)===null&&k===n(c)&&(v?(p(w),w=-1):v=!0,H(E,V-Q))):(k.sortIndex=oe,e(l,k),m||h||(m=!0,U(b))),k},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(k){var G=d;return function(){var V=d;d=G;try{return k.apply(this,arguments)}finally{d=V}}}})(nx);tx.exports=nx;var iy=tx.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ry=ve,Bn=iy;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ix=new Set,Qa={};function cs(t,e){Qs(t,e),Qs(t+"Capture",e)}function Qs(t,e){for(Qa[t]=e,t=0;t<e.length;t++)ix.add(e[t])}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Md=Object.prototype.hasOwnProperty,sy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,nm={},im={};function ay(t){return Md.call(im,t)?!0:Md.call(nm,t)?!1:sy.test(t)?im[t]=!0:(nm[t]=!0,!1)}function oy(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function ly(t,e,n,i){if(e===null||typeof e>"u"||oy(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function yn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new yn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new yn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new yn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new yn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new yn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new yn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new yn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new yn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new yn(t,5,!1,t.toLowerCase(),null,!1,!1)});var bh=/[\-:]([a-z])/g;function Th(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(bh,Th);rn[e]=new yn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(bh,Th);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(bh,Th);rn[e]=new yn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new yn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Ah(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ly(e,n,r,i)&&(n=null),i||r===null?ay(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Qi=ry.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vo=Symbol.for("react.element"),Cs=Symbol.for("react.portal"),Ps=Symbol.for("react.fragment"),Rh=Symbol.for("react.strict_mode"),Ed=Symbol.for("react.profiler"),rx=Symbol.for("react.provider"),sx=Symbol.for("react.context"),Ch=Symbol.for("react.forward_ref"),wd=Symbol.for("react.suspense"),bd=Symbol.for("react.suspense_list"),Ph=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),ax=Symbol.for("react.offscreen"),rm=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=rm&&t[rm]||t["@@iterator"],typeof t=="function"?t:null)}var Lt=Object.assign,uu;function Da(t){if(uu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);uu=e&&e[1]||""}return`
`+uu+t}var du=!1;function fu(t,e){if(!t||du)return"";du=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{du=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Da(t):""}function cy(t){switch(t.tag){case 5:return Da(t.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return t=fu(t.type,!1),t;case 11:return t=fu(t.type.render,!1),t;case 1:return t=fu(t.type,!0),t;default:return""}}function Td(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ps:return"Fragment";case Cs:return"Portal";case Ed:return"Profiler";case Rh:return"StrictMode";case wd:return"Suspense";case bd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case sx:return(t.displayName||"Context")+".Consumer";case rx:return(t._context.displayName||"Context")+".Provider";case Ch:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Ph:return e=t.displayName||null,e!==null?e:Td(t.type)||"Memo";case or:e=t._payload,t=t._init;try{return Td(t(e))}catch{}}return null}function uy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Td(e);case 8:return e===Rh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function ox(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function dy(t){var e=ox(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Wo(t){t._valueTracker||(t._valueTracker=dy(t))}function lx(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=ox(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function rc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ad(t,e){var n=e.checked;return Lt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function sm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function cx(t,e){e=e.checked,e!=null&&Ah(t,"checked",e,!1)}function Rd(t,e){cx(t,e);var n=br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Cd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Cd(t,e.type,br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function am(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Cd(t,e,n){(e!=="number"||rc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var La=Array.isArray;function Vs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Pd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return Lt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function om(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(La(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:br(n)}}function ux(t,e){var n=br(e.value),i=br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function lm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function dx(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?dx(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var jo,fx=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(jo=jo||document.createElement("div"),jo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=jo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function eo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fy=["Webkit","ms","Moz","O"];Object.keys(za).forEach(function(t){fy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),za[e]=za[t]})});function hx(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||za.hasOwnProperty(t)&&za[t]?(""+e).trim():e+"px"}function px(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=hx(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var hy=Lt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dd(t,e){if(e){if(hy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Ld(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Id=null;function Nh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ud=null,Ws=null,js=null;function cm(t){if(t=Io(t)){if(typeof Ud!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=Wc(e),Ud(t.stateNode,t.type,e))}}function mx(t){Ws?js?js.push(t):js=[t]:Ws=t}function gx(){if(Ws){var t=Ws,e=js;if(js=Ws=null,cm(t),e)for(t=0;t<e.length;t++)cm(e[t])}}function xx(t,e){return t(e)}function vx(){}var hu=!1;function _x(t,e,n){if(hu)return t(e,n);hu=!0;try{return xx(t,e,n)}finally{hu=!1,(Ws!==null||js!==null)&&(vx(),gx())}}function to(t,e){var n=t.stateNode;if(n===null)return null;var i=Wc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var kd=!1;if($i)try{var va={};Object.defineProperty(va,"passive",{get:function(){kd=!0}}),window.addEventListener("test",va,va),window.removeEventListener("test",va,va)}catch{kd=!1}function py(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(f){this.onError(f)}}var Ha=!1,sc=null,ac=!1,Fd=null,my={onError:function(t){Ha=!0,sc=t}};function gy(t,e,n,i,r,s,a,o,l){Ha=!1,sc=null,py.apply(my,arguments)}function xy(t,e,n,i,r,s,a,o,l){if(gy.apply(this,arguments),Ha){if(Ha){var c=sc;Ha=!1,sc=null}else throw Error(xe(198));ac||(ac=!0,Fd=c)}}function us(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Sx(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function um(t){if(us(t)!==t)throw Error(xe(188))}function vy(t){var e=t.alternate;if(!e){if(e=us(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return um(r),t;if(s===i)return um(r),e;s=s.sibling}throw Error(xe(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function yx(t){return t=vy(t),t!==null?Mx(t):null}function Mx(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Mx(t);if(e!==null)return e;t=t.sibling}return null}var Ex=Bn.unstable_scheduleCallback,dm=Bn.unstable_cancelCallback,_y=Bn.unstable_shouldYield,Sy=Bn.unstable_requestPaint,Ot=Bn.unstable_now,yy=Bn.unstable_getCurrentPriorityLevel,Dh=Bn.unstable_ImmediatePriority,wx=Bn.unstable_UserBlockingPriority,oc=Bn.unstable_NormalPriority,My=Bn.unstable_LowPriority,bx=Bn.unstable_IdlePriority,zc=null,bi=null;function Ey(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(zc,t,void 0,(t.current.flags&128)===128)}catch{}}var di=Math.clz32?Math.clz32:Ty,wy=Math.log,by=Math.LN2;function Ty(t){return t>>>=0,t===0?32:31-(wy(t)/by|0)|0}var Xo=64,Ko=4194304;function Ia(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function lc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ia(o):(s&=a,s!==0&&(i=Ia(s)))}else a=n&~r,a!==0?i=Ia(a):s!==0&&(i=Ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-di(e),r=1<<n,i|=t[n],e&=~r;return i}function Ay(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ry(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-di(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=Ay(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Od(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Tx(){var t=Xo;return Xo<<=1,!(Xo&4194240)&&(Xo=64),t}function pu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Do(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-di(e),t[e]=n}function Cy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-di(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Lh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-di(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var _t=0;function Ax(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Rx,Ih,Cx,Px,Nx,Bd=!1,$o=[],gr=null,xr=null,vr=null,no=new Map,io=new Map,cr=[],Py="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function fm(t,e){switch(t){case"focusin":case"focusout":gr=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":vr=null;break;case"pointerover":case"pointerout":no.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":io.delete(e.pointerId)}}function _a(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Io(e),e!==null&&Ih(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Ny(t,e,n,i,r){switch(e){case"focusin":return gr=_a(gr,t,e,n,i,r),!0;case"dragenter":return xr=_a(xr,t,e,n,i,r),!0;case"mouseover":return vr=_a(vr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return no.set(s,_a(no.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,io.set(s,_a(io.get(s)||null,t,e,n,i,r)),!0}return!1}function Dx(t){var e=Xr(t.target);if(e!==null){var n=us(e);if(n!==null){if(e=n.tag,e===13){if(e=Sx(n),e!==null){t.blockedOn=e,Nx(t.priority,function(){Cx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=zd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Id=i,n.target.dispatchEvent(i),Id=null}else return e=Io(n),e!==null&&Ih(e),t.blockedOn=n,!1;e.shift()}return!0}function hm(t,e,n){kl(t)&&n.delete(e)}function Dy(){Bd=!1,gr!==null&&kl(gr)&&(gr=null),xr!==null&&kl(xr)&&(xr=null),vr!==null&&kl(vr)&&(vr=null),no.forEach(hm),io.forEach(hm)}function Sa(t,e){t.blockedOn===e&&(t.blockedOn=null,Bd||(Bd=!0,Bn.unstable_scheduleCallback(Bn.unstable_NormalPriority,Dy)))}function ro(t){function e(r){return Sa(r,t)}if(0<$o.length){Sa($o[0],t);for(var n=1;n<$o.length;n++){var i=$o[n];i.blockedOn===t&&(i.blockedOn=null)}}for(gr!==null&&Sa(gr,t),xr!==null&&Sa(xr,t),vr!==null&&Sa(vr,t),no.forEach(e),io.forEach(e),n=0;n<cr.length;n++)i=cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<cr.length&&(n=cr[0],n.blockedOn===null);)Dx(n),n.blockedOn===null&&cr.shift()}var Xs=Qi.ReactCurrentBatchConfig,cc=!0;function Ly(t,e,n,i){var r=_t,s=Xs.transition;Xs.transition=null;try{_t=1,Uh(t,e,n,i)}finally{_t=r,Xs.transition=s}}function Iy(t,e,n,i){var r=_t,s=Xs.transition;Xs.transition=null;try{_t=4,Uh(t,e,n,i)}finally{_t=r,Xs.transition=s}}function Uh(t,e,n,i){if(cc){var r=zd(t,e,n,i);if(r===null)wu(t,e,i,uc,n),fm(t,i);else if(Ny(r,t,e,n,i))i.stopPropagation();else if(fm(t,i),e&4&&-1<Py.indexOf(t)){for(;r!==null;){var s=Io(r);if(s!==null&&Rx(s),s=zd(t,e,n,i),s===null&&wu(t,e,i,uc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else wu(t,e,i,null,n)}}var uc=null;function zd(t,e,n,i){if(uc=null,t=Nh(i),t=Xr(t),t!==null)if(e=us(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Sx(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return uc=t,null}function Lx(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(yy()){case Dh:return 1;case wx:return 4;case oc:case My:return 16;case bx:return 536870912;default:return 16}default:return 16}}var hr=null,kh=null,Fl=null;function Ix(){if(Fl)return Fl;var t,e=kh,n=e.length,i,r="value"in hr?hr.value:hr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Fl=r.slice(t,1<i?1-i:void 0)}function Ol(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Yo(){return!0}function pm(){return!1}function Vn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Yo:pm,this.isPropagationStopped=pm,this}return Lt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Yo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Yo)},persist:function(){},isPersistent:Yo}),e}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fh=Vn(fa),Lo=Lt({},fa,{view:0,detail:0}),Uy=Vn(Lo),mu,gu,ya,Hc=Lt({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ya&&(ya&&t.type==="mousemove"?(mu=t.screenX-ya.screenX,gu=t.screenY-ya.screenY):gu=mu=0,ya=t),mu)},movementY:function(t){return"movementY"in t?t.movementY:gu}}),mm=Vn(Hc),ky=Lt({},Hc,{dataTransfer:0}),Fy=Vn(ky),Oy=Lt({},Lo,{relatedTarget:0}),xu=Vn(Oy),By=Lt({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),zy=Vn(By),Hy=Lt({},fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Gy=Vn(Hy),Vy=Lt({},fa,{data:0}),gm=Vn(Vy),Wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ky(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Xy[t])?!!e[t]:!1}function Oh(){return Ky}var $y=Lt({},Lo,{key:function(t){if(t.key){var e=Wy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?jy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oh,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Yy=Vn($y),Zy=Lt({},Hc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xm=Vn(Zy),qy=Lt({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oh}),Jy=Vn(qy),Qy=Lt({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),eM=Vn(Qy),tM=Lt({},Hc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),nM=Vn(tM),iM=[9,13,27,32],Bh=$i&&"CompositionEvent"in window,Ga=null;$i&&"documentMode"in document&&(Ga=document.documentMode);var rM=$i&&"TextEvent"in window&&!Ga,Ux=$i&&(!Bh||Ga&&8<Ga&&11>=Ga),vm=" ",_m=!1;function kx(t,e){switch(t){case"keyup":return iM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ns=!1;function sM(t,e){switch(t){case"compositionend":return Fx(e);case"keypress":return e.which!==32?null:(_m=!0,vm);case"textInput":return t=e.data,t===vm&&_m?null:t;default:return null}}function aM(t,e){if(Ns)return t==="compositionend"||!Bh&&kx(t,e)?(t=Ix(),Fl=kh=hr=null,Ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ux&&e.locale!=="ko"?null:e.data;default:return null}}var oM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Sm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oM[t.type]:e==="textarea"}function Ox(t,e,n,i){mx(i),e=dc(e,"onChange"),0<e.length&&(n=new Fh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,so=null;function lM(t){Yx(t,0)}function Gc(t){var e=Is(t);if(lx(e))return t}function cM(t,e){if(t==="change")return e}var Bx=!1;if($i){var vu;if($i){var _u="oninput"in document;if(!_u){var ym=document.createElement("div");ym.setAttribute("oninput","return;"),_u=typeof ym.oninput=="function"}vu=_u}else vu=!1;Bx=vu&&(!document.documentMode||9<document.documentMode)}function Mm(){Va&&(Va.detachEvent("onpropertychange",zx),so=Va=null)}function zx(t){if(t.propertyName==="value"&&Gc(so)){var e=[];Ox(e,so,t,Nh(t)),_x(lM,e)}}function uM(t,e,n){t==="focusin"?(Mm(),Va=e,so=n,Va.attachEvent("onpropertychange",zx)):t==="focusout"&&Mm()}function dM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gc(so)}function fM(t,e){if(t==="click")return Gc(e)}function hM(t,e){if(t==="input"||t==="change")return Gc(e)}function pM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var hi=typeof Object.is=="function"?Object.is:pM;function ao(t,e){if(hi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Md.call(e,r)||!hi(t[r],e[r]))return!1}return!0}function Em(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function wm(t,e){var n=Em(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Em(n)}}function Hx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Hx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Gx(){for(var t=window,e=rc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=rc(t.document)}return e}function zh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function mM(t){var e=Gx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Hx(n.ownerDocument.documentElement,n)){if(i!==null&&zh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=wm(n,s);var a=wm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var gM=$i&&"documentMode"in document&&11>=document.documentMode,Ds=null,Hd=null,Wa=null,Gd=!1;function bm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gd||Ds==null||Ds!==rc(i)||(i=Ds,"selectionStart"in i&&zh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Wa&&ao(Wa,i)||(Wa=i,i=dc(Hd,"onSelect"),0<i.length&&(e=new Fh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ds)))}function Zo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ls={animationend:Zo("Animation","AnimationEnd"),animationiteration:Zo("Animation","AnimationIteration"),animationstart:Zo("Animation","AnimationStart"),transitionend:Zo("Transition","TransitionEnd")},Su={},Vx={};$i&&(Vx=document.createElement("div").style,"AnimationEvent"in window||(delete Ls.animationend.animation,delete Ls.animationiteration.animation,delete Ls.animationstart.animation),"TransitionEvent"in window||delete Ls.transitionend.transition);function Vc(t){if(Su[t])return Su[t];if(!Ls[t])return t;var e=Ls[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Vx)return Su[t]=e[n];return t}var Wx=Vc("animationend"),jx=Vc("animationiteration"),Xx=Vc("animationstart"),Kx=Vc("transitionend"),$x=new Map,Tm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pr(t,e){$x.set(t,e),cs(e,[t])}for(var yu=0;yu<Tm.length;yu++){var Mu=Tm[yu],xM=Mu.toLowerCase(),vM=Mu[0].toUpperCase()+Mu.slice(1);Pr(xM,"on"+vM)}Pr(Wx,"onAnimationEnd");Pr(jx,"onAnimationIteration");Pr(Xx,"onAnimationStart");Pr("dblclick","onDoubleClick");Pr("focusin","onFocus");Pr("focusout","onBlur");Pr(Kx,"onTransitionEnd");Qs("onMouseEnter",["mouseout","mouseover"]);Qs("onMouseLeave",["mouseout","mouseover"]);Qs("onPointerEnter",["pointerout","pointerover"]);Qs("onPointerLeave",["pointerout","pointerover"]);cs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));cs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));cs("onBeforeInput",["compositionend","keypress","textInput","paste"]);cs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));cs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_M=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function Am(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,xy(i,e,void 0,t),t.currentTarget=null}function Yx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Am(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Am(r,o,c),s=l}}}if(ac)throw t=Fd,ac=!1,Fd=null,t}function Tt(t,e){var n=e[Kd];n===void 0&&(n=e[Kd]=new Set);var i=t+"__bubble";n.has(i)||(Zx(e,t,2,!1),n.add(i))}function Eu(t,e,n){var i=0;e&&(i|=4),Zx(n,t,i,e)}var qo="_reactListening"+Math.random().toString(36).slice(2);function oo(t){if(!t[qo]){t[qo]=!0,ix.forEach(function(n){n!=="selectionchange"&&(_M.has(n)||Eu(n,!1,t),Eu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[qo]||(e[qo]=!0,Eu("selectionchange",!1,e))}}function Zx(t,e,n,i){switch(Lx(e)){case 1:var r=Ly;break;case 4:r=Iy;break;default:r=Uh}n=r.bind(null,e,n,t),r=void 0,!kd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function wu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Xr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}_x(function(){var c=s,f=Nh(n),u=[];e:{var d=$x.get(t);if(d!==void 0){var h=Fh,m=t;switch(t){case"keypress":if(Ol(n)===0)break e;case"keydown":case"keyup":h=Yy;break;case"focusin":m="focus",h=xu;break;case"focusout":m="blur",h=xu;break;case"beforeblur":case"afterblur":h=xu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Fy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Jy;break;case Wx:case jx:case Xx:h=zy;break;case Kx:h=eM;break;case"scroll":h=Uy;break;case"wheel":h=nM;break;case"copy":case"cut":case"paste":h=Gy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=xm}var v=(e&4)!==0,g=!v&&t==="scroll",p=v?d!==null?d+"Capture":null:d;v=[];for(var x=c,S;x!==null;){S=x;var E=S.stateNode;if(S.tag===5&&E!==null&&(S=E,p!==null&&(E=to(x,p),E!=null&&v.push(lo(x,E,S)))),g)break;x=x.return}0<v.length&&(d=new h(d,m,null,n,f),u.push({event:d,listeners:v}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==Id&&(m=n.relatedTarget||n.fromElement)&&(Xr(m)||m[Yi]))break e;if((h||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=c,m=m?Xr(m):null,m!==null&&(g=us(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=c),h!==m)){if(v=mm,E="onMouseLeave",p="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(v=xm,E="onPointerLeave",p="onPointerEnter",x="pointer"),g=h==null?d:Is(h),S=m==null?d:Is(m),d=new v(E,x+"leave",h,n,f),d.target=g,d.relatedTarget=S,E=null,Xr(f)===c&&(v=new v(p,x+"enter",m,n,f),v.target=S,v.relatedTarget=g,E=v),g=E,h&&m)t:{for(v=h,p=m,x=0,S=v;S;S=fs(S))x++;for(S=0,E=p;E;E=fs(E))S++;for(;0<x-S;)v=fs(v),x--;for(;0<S-x;)p=fs(p),S--;for(;x--;){if(v===p||p!==null&&v===p.alternate)break t;v=fs(v),p=fs(p)}v=null}else v=null;h!==null&&Rm(u,d,h,v,!1),m!==null&&g!==null&&Rm(u,g,m,v,!0)}}e:{if(d=c?Is(c):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var b=cM;else if(Sm(d))if(Bx)b=hM;else{b=dM;var M=uM}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(b=fM);if(b&&(b=b(t,c))){Ox(u,b,n,f);break e}M&&M(t,d,c),t==="focusout"&&(M=d._wrapperState)&&M.controlled&&d.type==="number"&&Cd(d,"number",d.value)}switch(M=c?Is(c):window,t){case"focusin":(Sm(M)||M.contentEditable==="true")&&(Ds=M,Hd=c,Wa=null);break;case"focusout":Wa=Hd=Ds=null;break;case"mousedown":Gd=!0;break;case"contextmenu":case"mouseup":case"dragend":Gd=!1,bm(u,n,f);break;case"selectionchange":if(gM)break;case"keydown":case"keyup":bm(u,n,f)}var _;if(Bh)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Ns?kx(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(Ux&&n.locale!=="ko"&&(Ns||w!=="onCompositionStart"?w==="onCompositionEnd"&&Ns&&(_=Ix()):(hr=f,kh="value"in hr?hr.value:hr.textContent,Ns=!0)),M=dc(c,w),0<M.length&&(w=new gm(w,t,null,n,f),u.push({event:w,listeners:M}),_?w.data=_:(_=Fx(n),_!==null&&(w.data=_)))),(_=rM?sM(t,n):aM(t,n))&&(c=dc(c,"onBeforeInput"),0<c.length&&(f=new gm("onBeforeInput","beforeinput",null,n,f),u.push({event:f,listeners:c}),f.data=_))}Yx(u,e)})}function lo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function dc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=to(t,n),s!=null&&i.unshift(lo(t,s,r)),s=to(t,e),s!=null&&i.push(lo(t,s,r))),t=t.return}return i}function fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Rm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=to(n,s),l!=null&&a.unshift(lo(n,l,o))):r||(l=to(n,s),l!=null&&a.push(lo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var SM=/\r\n?/g,yM=/\u0000|\uFFFD/g;function Cm(t){return(typeof t=="string"?t:""+t).replace(SM,`
`).replace(yM,"")}function Jo(t,e,n){if(e=Cm(e),Cm(t)!==e&&n)throw Error(xe(425))}function fc(){}var Vd=null,Wd=null;function jd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Xd=typeof setTimeout=="function"?setTimeout:void 0,MM=typeof clearTimeout=="function"?clearTimeout:void 0,Pm=typeof Promise=="function"?Promise:void 0,EM=typeof queueMicrotask=="function"?queueMicrotask:typeof Pm<"u"?function(t){return Pm.resolve(null).then(t).catch(wM)}:Xd;function wM(t){setTimeout(function(){throw t})}function bu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ro(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ro(e)}function _r(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Nm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),yi="__reactFiber$"+ha,co="__reactProps$"+ha,Yi="__reactContainer$"+ha,Kd="__reactEvents$"+ha,bM="__reactListeners$"+ha,TM="__reactHandles$"+ha;function Xr(t){var e=t[yi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yi]||n[yi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Nm(t);t!==null;){if(n=t[yi])return n;t=Nm(t)}return e}t=n,n=t.parentNode}return null}function Io(t){return t=t[yi]||t[Yi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Is(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function Wc(t){return t[co]||null}var $d=[],Us=-1;function Nr(t){return{current:t}}function Rt(t){0>Us||(t.current=$d[Us],$d[Us]=null,Us--)}function wt(t,e){Us++,$d[Us]=t.current,t.current=e}var Tr={},fn=Nr(Tr),An=Nr(!1),Qr=Tr;function ea(t,e){var n=t.type.contextTypes;if(!n)return Tr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Rn(t){return t=t.childContextTypes,t!=null}function hc(){Rt(An),Rt(fn)}function Dm(t,e,n){if(fn.current!==Tr)throw Error(xe(168));wt(fn,e),wt(An,n)}function qx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,uy(t)||"Unknown",r));return Lt({},n,i)}function pc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Tr,Qr=fn.current,wt(fn,t),wt(An,An.current),!0}function Lm(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=qx(t,e,Qr),i.__reactInternalMemoizedMergedChildContext=t,Rt(An),Rt(fn),wt(fn,t)):Rt(An),wt(An,n)}var Fi=null,jc=!1,Tu=!1;function Jx(t){Fi===null?Fi=[t]:Fi.push(t)}function AM(t){jc=!0,Jx(t)}function Dr(){if(!Tu&&Fi!==null){Tu=!0;var t=0,e=_t;try{var n=Fi;for(_t=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Fi=null,jc=!1}catch(r){throw Fi!==null&&(Fi=Fi.slice(t+1)),Ex(Dh,Dr),r}finally{_t=e,Tu=!1}}return null}var ks=[],Fs=0,mc=null,gc=0,jn=[],Xn=0,es=null,zi=1,Hi="";function Gr(t,e){ks[Fs++]=gc,ks[Fs++]=mc,mc=t,gc=e}function Qx(t,e,n){jn[Xn++]=zi,jn[Xn++]=Hi,jn[Xn++]=es,es=t;var i=zi;t=Hi;var r=32-di(i)-1;i&=~(1<<r),n+=1;var s=32-di(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,zi=1<<32-di(e)+r|n<<r|i,Hi=s+t}else zi=1<<s|n<<r|i,Hi=t}function Hh(t){t.return!==null&&(Gr(t,1),Qx(t,1,0))}function Gh(t){for(;t===mc;)mc=ks[--Fs],ks[Fs]=null,gc=ks[--Fs],ks[Fs]=null;for(;t===es;)es=jn[--Xn],jn[Xn]=null,Hi=jn[--Xn],jn[Xn]=null,zi=jn[--Xn],jn[Xn]=null}var On=null,Fn=null,Ct=!1,li=null;function ev(t,e){var n=Yn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Im(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,On=t,Fn=_r(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,On=t,Fn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=es!==null?{id:zi,overflow:Hi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Yn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,On=t,Fn=null,!0):!1;default:return!1}}function Yd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zd(t){if(Ct){var e=Fn;if(e){var n=e;if(!Im(t,e)){if(Yd(t))throw Error(xe(418));e=_r(n.nextSibling);var i=On;e&&Im(t,e)?ev(i,n):(t.flags=t.flags&-4097|2,Ct=!1,On=t)}}else{if(Yd(t))throw Error(xe(418));t.flags=t.flags&-4097|2,Ct=!1,On=t}}}function Um(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;On=t}function Qo(t){if(t!==On)return!1;if(!Ct)return Um(t),Ct=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!jd(t.type,t.memoizedProps)),e&&(e=Fn)){if(Yd(t))throw tv(),Error(xe(418));for(;e;)ev(t,e),e=_r(e.nextSibling)}if(Um(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Fn=_r(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Fn=null}}else Fn=On?_r(t.stateNode.nextSibling):null;return!0}function tv(){for(var t=Fn;t;)t=_r(t.nextSibling)}function ta(){Fn=On=null,Ct=!1}function Vh(t){li===null?li=[t]:li.push(t)}var RM=Qi.ReactCurrentBatchConfig;function Ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function el(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function km(t){var e=t._init;return e(t._payload)}function nv(t){function e(p,x){if(t){var S=p.deletions;S===null?(p.deletions=[x],p.flags|=16):S.push(x)}}function n(p,x){if(!t)return null;for(;x!==null;)e(p,x),x=x.sibling;return null}function i(p,x){for(p=new Map;x!==null;)x.key!==null?p.set(x.key,x):p.set(x.index,x),x=x.sibling;return p}function r(p,x){return p=Er(p,x),p.index=0,p.sibling=null,p}function s(p,x,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<x?(p.flags|=2,x):S):(p.flags|=2,x)):(p.flags|=1048576,x)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,x,S,E){return x===null||x.tag!==6?(x=Lu(S,p.mode,E),x.return=p,x):(x=r(x,S),x.return=p,x)}function l(p,x,S,E){var b=S.type;return b===Ps?f(p,x,S.props.children,E,S.key):x!==null&&(x.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&km(b)===x.type)?(E=r(x,S.props),E.ref=Ma(p,x,S),E.return=p,E):(E=jl(S.type,S.key,S.props,null,p.mode,E),E.ref=Ma(p,x,S),E.return=p,E)}function c(p,x,S,E){return x===null||x.tag!==4||x.stateNode.containerInfo!==S.containerInfo||x.stateNode.implementation!==S.implementation?(x=Iu(S,p.mode,E),x.return=p,x):(x=r(x,S.children||[]),x.return=p,x)}function f(p,x,S,E,b){return x===null||x.tag!==7?(x=qr(S,p.mode,E,b),x.return=p,x):(x=r(x,S),x.return=p,x)}function u(p,x,S){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Lu(""+x,p.mode,S),x.return=p,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Vo:return S=jl(x.type,x.key,x.props,null,p.mode,S),S.ref=Ma(p,null,x),S.return=p,S;case Cs:return x=Iu(x,p.mode,S),x.return=p,x;case or:var E=x._init;return u(p,E(x._payload),S)}if(La(x)||xa(x))return x=qr(x,p.mode,S,null),x.return=p,x;el(p,x)}return null}function d(p,x,S,E){var b=x!==null?x.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return b!==null?null:o(p,x,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Vo:return S.key===b?l(p,x,S,E):null;case Cs:return S.key===b?c(p,x,S,E):null;case or:return b=S._init,d(p,x,b(S._payload),E)}if(La(S)||xa(S))return b!==null?null:f(p,x,S,E,null);el(p,S)}return null}function h(p,x,S,E,b){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(S)||null,o(x,p,""+E,b);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Vo:return p=p.get(E.key===null?S:E.key)||null,l(x,p,E,b);case Cs:return p=p.get(E.key===null?S:E.key)||null,c(x,p,E,b);case or:var M=E._init;return h(p,x,S,M(E._payload),b)}if(La(E)||xa(E))return p=p.get(S)||null,f(x,p,E,b,null);el(x,E)}return null}function m(p,x,S,E){for(var b=null,M=null,_=x,w=x=0,P=null;_!==null&&w<S.length;w++){_.index>w?(P=_,_=null):P=_.sibling;var A=d(p,_,S[w],E);if(A===null){_===null&&(_=P);break}t&&_&&A.alternate===null&&e(p,_),x=s(A,x,w),M===null?b=A:M.sibling=A,M=A,_=P}if(w===S.length)return n(p,_),Ct&&Gr(p,w),b;if(_===null){for(;w<S.length;w++)_=u(p,S[w],E),_!==null&&(x=s(_,x,w),M===null?b=_:M.sibling=_,M=_);return Ct&&Gr(p,w),b}for(_=i(p,_);w<S.length;w++)P=h(_,p,w,S[w],E),P!==null&&(t&&P.alternate!==null&&_.delete(P.key===null?w:P.key),x=s(P,x,w),M===null?b=P:M.sibling=P,M=P);return t&&_.forEach(function(N){return e(p,N)}),Ct&&Gr(p,w),b}function v(p,x,S,E){var b=xa(S);if(typeof b!="function")throw Error(xe(150));if(S=b.call(S),S==null)throw Error(xe(151));for(var M=b=null,_=x,w=x=0,P=null,A=S.next();_!==null&&!A.done;w++,A=S.next()){_.index>w?(P=_,_=null):P=_.sibling;var N=d(p,_,A.value,E);if(N===null){_===null&&(_=P);break}t&&_&&N.alternate===null&&e(p,_),x=s(N,x,w),M===null?b=N:M.sibling=N,M=N,_=P}if(A.done)return n(p,_),Ct&&Gr(p,w),b;if(_===null){for(;!A.done;w++,A=S.next())A=u(p,A.value,E),A!==null&&(x=s(A,x,w),M===null?b=A:M.sibling=A,M=A);return Ct&&Gr(p,w),b}for(_=i(p,_);!A.done;w++,A=S.next())A=h(_,p,w,A.value,E),A!==null&&(t&&A.alternate!==null&&_.delete(A.key===null?w:A.key),x=s(A,x,w),M===null?b=A:M.sibling=A,M=A);return t&&_.forEach(function(R){return e(p,R)}),Ct&&Gr(p,w),b}function g(p,x,S,E){if(typeof S=="object"&&S!==null&&S.type===Ps&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Vo:e:{for(var b=S.key,M=x;M!==null;){if(M.key===b){if(b=S.type,b===Ps){if(M.tag===7){n(p,M.sibling),x=r(M,S.props.children),x.return=p,p=x;break e}}else if(M.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===or&&km(b)===M.type){n(p,M.sibling),x=r(M,S.props),x.ref=Ma(p,M,S),x.return=p,p=x;break e}n(p,M);break}else e(p,M);M=M.sibling}S.type===Ps?(x=qr(S.props.children,p.mode,E,S.key),x.return=p,p=x):(E=jl(S.type,S.key,S.props,null,p.mode,E),E.ref=Ma(p,x,S),E.return=p,p=E)}return a(p);case Cs:e:{for(M=S.key;x!==null;){if(x.key===M)if(x.tag===4&&x.stateNode.containerInfo===S.containerInfo&&x.stateNode.implementation===S.implementation){n(p,x.sibling),x=r(x,S.children||[]),x.return=p,p=x;break e}else{n(p,x);break}else e(p,x);x=x.sibling}x=Iu(S,p.mode,E),x.return=p,p=x}return a(p);case or:return M=S._init,g(p,x,M(S._payload),E)}if(La(S))return m(p,x,S,E);if(xa(S))return v(p,x,S,E);el(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,x!==null&&x.tag===6?(n(p,x.sibling),x=r(x,S),x.return=p,p=x):(n(p,x),x=Lu(S,p.mode,E),x.return=p,p=x),a(p)):n(p,x)}return g}var na=nv(!0),iv=nv(!1),xc=Nr(null),vc=null,Os=null,Wh=null;function jh(){Wh=Os=vc=null}function Xh(t){var e=xc.current;Rt(xc),t._currentValue=e}function qd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ks(t,e){vc=t,Wh=Os=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(bn=!0),t.firstContext=null)}function qn(t){var e=t._currentValue;if(Wh!==t)if(t={context:t,memoizedValue:e,next:null},Os===null){if(vc===null)throw Error(xe(308));Os=t,vc.dependencies={lanes:0,firstContext:t}}else Os=Os.next=t;return e}var Kr=null;function Kh(t){Kr===null?Kr=[t]:Kr.push(t)}function rv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Kh(e)):(n.next=r.next,r.next=n),e.interleaved=n,Zi(t,i)}function Zi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var lr=!1;function $h(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Sr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ft&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Zi(t,n)}return r=i.interleaved,r===null?(e.next=e,Kh(i)):(e.next=r.next,r.next=e),i.interleaved=e,Zi(t,n)}function Bl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}function Fm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function _c(t,e,n,i){var r=t.updateQueue;lr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var f=t.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==a&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,f=c=l=null,o=s;do{var d=o.lane,h=o.eventTime;if((i&d)===d){f!==null&&(f=f.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,v=o;switch(d=e,h=n,v.tag){case 1:if(m=v.payload,typeof m=="function"){u=m.call(h,u,d);break e}u=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=v.payload,d=typeof m=="function"?m.call(h,u,d):m,d==null)break e;u=Lt({},u,d);break e;case 2:lr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else h={eventTime:h,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=h,l=u):f=f.next=h,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(f===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=f,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ns|=a,t.lanes=a,t.memoizedState=u}}function Om(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var Uo={},Ti=Nr(Uo),uo=Nr(Uo),fo=Nr(Uo);function $r(t){if(t===Uo)throw Error(xe(174));return t}function Yh(t,e){switch(wt(fo,e),wt(uo,t),wt(Ti,Uo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Nd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Nd(e,t)}Rt(Ti),wt(Ti,e)}function ia(){Rt(Ti),Rt(uo),Rt(fo)}function av(t){$r(fo.current);var e=$r(Ti.current),n=Nd(e,t.type);e!==n&&(wt(uo,t),wt(Ti,n))}function Zh(t){uo.current===t&&(Rt(Ti),Rt(uo))}var Pt=Nr(0);function Sc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Au=[];function qh(){for(var t=0;t<Au.length;t++)Au[t]._workInProgressVersionPrimary=null;Au.length=0}var zl=Qi.ReactCurrentDispatcher,Ru=Qi.ReactCurrentBatchConfig,ts=0,Dt=null,Xt=null,qt=null,yc=!1,ja=!1,ho=0,CM=0;function on(){throw Error(xe(321))}function Jh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!hi(t[n],e[n]))return!1;return!0}function Qh(t,e,n,i,r,s){if(ts=s,Dt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,zl.current=t===null||t.memoizedState===null?LM:IM,t=n(i,r),ja){s=0;do{if(ja=!1,ho=0,25<=s)throw Error(xe(301));s+=1,qt=Xt=null,e.updateQueue=null,zl.current=UM,t=n(i,r)}while(ja)}if(zl.current=Mc,e=Xt!==null&&Xt.next!==null,ts=0,qt=Xt=Dt=null,yc=!1,e)throw Error(xe(300));return t}function ep(){var t=ho!==0;return ho=0,t}function _i(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?Dt.memoizedState=qt=t:qt=qt.next=t,qt}function Jn(){if(Xt===null){var t=Dt.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var e=qt===null?Dt.memoizedState:qt.next;if(e!==null)qt=e,Xt=t;else{if(t===null)throw Error(xe(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},qt===null?Dt.memoizedState=qt=t:qt=qt.next=t}return qt}function po(t,e){return typeof e=="function"?e(t):e}function Cu(t){var e=Jn(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=Xt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var f=c.lane;if((ts&f)===f)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,Dt.lanes|=f,ns|=f}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,hi(i,e.memoizedState)||(bn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Dt.lanes|=s,ns|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Pu(t){var e=Jn(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);hi(s,e.memoizedState)||(bn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function ov(){}function lv(t,e){var n=Dt,i=Jn(),r=e(),s=!hi(i.memoizedState,r);if(s&&(i.memoizedState=r,bn=!0),i=i.queue,tp(dv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||qt!==null&&qt.memoizedState.tag&1){if(n.flags|=2048,mo(9,uv.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(xe(349));ts&30||cv(n,e,r)}return r}function cv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function uv(t,e,n,i){e.value=n,e.getSnapshot=i,fv(e)&&hv(t)}function dv(t,e,n){return n(function(){fv(e)&&hv(t)})}function fv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!hi(t,n)}catch{return!0}}function hv(t){var e=Zi(t,1);e!==null&&fi(e,t,1,-1)}function Bm(t){var e=_i();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:po,lastRenderedState:t},e.queue=t,t=t.dispatch=DM.bind(null,Dt,t),[e.memoizedState,t]}function mo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Dt.updateQueue,e===null?(e={lastEffect:null,stores:null},Dt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function pv(){return Jn().memoizedState}function Hl(t,e,n,i){var r=_i();Dt.flags|=t,r.memoizedState=mo(1|e,n,void 0,i===void 0?null:i)}function Xc(t,e,n,i){var r=Jn();i=i===void 0?null:i;var s=void 0;if(Xt!==null){var a=Xt.memoizedState;if(s=a.destroy,i!==null&&Jh(i,a.deps)){r.memoizedState=mo(e,n,s,i);return}}Dt.flags|=t,r.memoizedState=mo(1|e,n,s,i)}function zm(t,e){return Hl(8390656,8,t,e)}function tp(t,e){return Xc(2048,8,t,e)}function mv(t,e){return Xc(4,2,t,e)}function gv(t,e){return Xc(4,4,t,e)}function xv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function vv(t,e,n){return n=n!=null?n.concat([t]):null,Xc(4,4,xv.bind(null,e,t),n)}function np(){}function _v(t,e){var n=Jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Jh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Sv(t,e){var n=Jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Jh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function yv(t,e,n){return ts&21?(hi(n,e)||(n=Tx(),Dt.lanes|=n,ns|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,bn=!0),t.memoizedState=n)}function PM(t,e){var n=_t;_t=n!==0&&4>n?n:4,t(!0);var i=Ru.transition;Ru.transition={};try{t(!1),e()}finally{_t=n,Ru.transition=i}}function Mv(){return Jn().memoizedState}function NM(t,e,n){var i=Mr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Ev(t))wv(e,n);else if(n=rv(t,e,n,i),n!==null){var r=xn();fi(n,t,i,r),bv(n,e,i)}}function DM(t,e,n){var i=Mr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ev(t))wv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,hi(o,a)){var l=e.interleaved;l===null?(r.next=r,Kh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=rv(t,e,r,i),n!==null&&(r=xn(),fi(n,t,i,r),bv(n,e,i))}}function Ev(t){var e=t.alternate;return t===Dt||e!==null&&e===Dt}function wv(t,e){ja=yc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function bv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Lh(t,n)}}var Mc={readContext:qn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},LM={readContext:qn,useCallback:function(t,e){return _i().memoizedState=[t,e===void 0?null:e],t},useContext:qn,useEffect:zm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Hl(4194308,4,xv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Hl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Hl(4,2,t,e)},useMemo:function(t,e){var n=_i();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=_i();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=NM.bind(null,Dt,t),[i.memoizedState,t]},useRef:function(t){var e=_i();return t={current:t},e.memoizedState=t},useState:Bm,useDebugValue:np,useDeferredValue:function(t){return _i().memoizedState=t},useTransition:function(){var t=Bm(!1),e=t[0];return t=PM.bind(null,t[1]),_i().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Dt,r=_i();if(Ct){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),Jt===null)throw Error(xe(349));ts&30||cv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,zm(dv.bind(null,i,s,t),[t]),i.flags|=2048,mo(9,uv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=_i(),e=Jt.identifierPrefix;if(Ct){var n=Hi,i=zi;n=(i&~(1<<32-di(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ho++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=CM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},IM={readContext:qn,useCallback:_v,useContext:qn,useEffect:tp,useImperativeHandle:vv,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:Sv,useReducer:Cu,useRef:pv,useState:function(){return Cu(po)},useDebugValue:np,useDeferredValue:function(t){var e=Jn();return yv(e,Xt.memoizedState,t)},useTransition:function(){var t=Cu(po)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:ov,useSyncExternalStore:lv,useId:Mv,unstable_isNewReconciler:!1},UM={readContext:qn,useCallback:_v,useContext:qn,useEffect:tp,useImperativeHandle:vv,useInsertionEffect:mv,useLayoutEffect:gv,useMemo:Sv,useReducer:Pu,useRef:pv,useState:function(){return Pu(po)},useDebugValue:np,useDeferredValue:function(t){var e=Jn();return Xt===null?e.memoizedState=t:yv(e,Xt.memoizedState,t)},useTransition:function(){var t=Pu(po)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:ov,useSyncExternalStore:lv,useId:Mv,unstable_isNewReconciler:!1};function ai(t,e){if(t&&t.defaultProps){e=Lt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Jd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Lt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Kc={isMounted:function(t){return(t=t._reactInternals)?us(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=xn(),r=Mr(t),s=Wi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Sr(t,s,r),e!==null&&(fi(e,t,r,i),Bl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=xn(),r=Mr(t),s=Wi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Sr(t,s,r),e!==null&&(fi(e,t,r,i),Bl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=xn(),i=Mr(t),r=Wi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Sr(t,r,i),e!==null&&(fi(e,t,i,n),Bl(e,t,i))}};function Hm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ao(n,i)||!ao(r,s):!0}function Tv(t,e,n){var i=!1,r=Tr,s=e.contextType;return typeof s=="object"&&s!==null?s=qn(s):(r=Rn(e)?Qr:fn.current,i=e.contextTypes,s=(i=i!=null)?ea(t,r):Tr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Kc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Gm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Kc.enqueueReplaceState(e,e.state,null)}function Qd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},$h(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=qn(s):(s=Rn(e)?Qr:fn.current,r.context=ea(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Jd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Kc.enqueueReplaceState(r,r.state,null),_c(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ra(t,e){try{var n="",i=e;do n+=cy(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Nu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ef(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var kM=typeof WeakMap=="function"?WeakMap:Map;function Av(t,e,n){n=Wi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){wc||(wc=!0,df=i),ef(t,e)},n}function Rv(t,e,n){n=Wi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ef(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ef(t,e),typeof i!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Vm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new kM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=ZM.bind(null,t,e,n),e.then(t,t))}function Wm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function jm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wi(-1,1),e.tag=2,Sr(n,e,1))),n.lanes|=1),t)}var FM=Qi.ReactCurrentOwner,bn=!1;function gn(t,e,n,i){e.child=t===null?iv(e,null,n,i):na(e,t.child,n,i)}function Xm(t,e,n,i,r){n=n.render;var s=e.ref;return Ks(e,r),i=Qh(t,e,n,i,s,r),n=ep(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,qi(t,e,r)):(Ct&&n&&Hh(e),e.flags|=1,gn(t,e,i,r),e.child)}function Km(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!up(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Cv(t,e,s,i,r)):(t=jl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:ao,n(a,i)&&t.ref===e.ref)return qi(t,e,r)}return e.flags|=1,t=Er(s,i),t.ref=e.ref,t.return=e,e.child=t}function Cv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ao(s,i)&&t.ref===e.ref)if(bn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(bn=!0);else return e.lanes=t.lanes,qi(t,e,r)}return tf(t,e,n,i,r)}function Pv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},wt(zs,In),In|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,wt(zs,In),In|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,wt(zs,In),In|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,wt(zs,In),In|=i;return gn(t,e,r,n),e.child}function Nv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function tf(t,e,n,i,r){var s=Rn(n)?Qr:fn.current;return s=ea(e,s),Ks(e,r),n=Qh(t,e,n,i,s,r),i=ep(),t!==null&&!bn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,qi(t,e,r)):(Ct&&i&&Hh(e),e.flags|=1,gn(t,e,n,r),e.child)}function $m(t,e,n,i,r){if(Rn(n)){var s=!0;pc(e)}else s=!1;if(Ks(e,r),e.stateNode===null)Gl(t,e),Tv(e,n,i),Qd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=qn(c):(c=Rn(n)?Qr:fn.current,c=ea(e,c));var f=n.getDerivedStateFromProps,u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Gm(e,a,i,c),lr=!1;var d=e.memoizedState;a.state=d,_c(e,i,a,r),l=e.memoizedState,o!==i||d!==l||An.current||lr?(typeof f=="function"&&(Jd(e,n,f,i),l=e.memoizedState),(o=lr||Hm(e,n,o,i,d,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,sv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:ai(e.type,o),a.props=c,u=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=qn(l):(l=Rn(n)?Qr:fn.current,l=ea(e,l));var h=n.getDerivedStateFromProps;(f=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||d!==l)&&Gm(e,a,i,l),lr=!1,d=e.memoizedState,a.state=d,_c(e,i,a,r);var m=e.memoizedState;o!==u||d!==m||An.current||lr?(typeof h=="function"&&(Jd(e,n,h,i),m=e.memoizedState),(c=lr||Hm(e,n,c,i,d,m,l)||!1)?(f||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return nf(t,e,n,i,s,r)}function nf(t,e,n,i,r,s){Nv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Lm(e,n,!1),qi(t,e,s);i=e.stateNode,FM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=na(e,t.child,null,s),e.child=na(e,null,o,s)):gn(t,e,o,s),e.memoizedState=i.state,r&&Lm(e,n,!0),e.child}function Dv(t){var e=t.stateNode;e.pendingContext?Dm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Dm(t,e.context,!1),Yh(t,e.containerInfo)}function Ym(t,e,n,i,r){return ta(),Vh(r),e.flags|=256,gn(t,e,n,i),e.child}var rf={dehydrated:null,treeContext:null,retryLane:0};function sf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Lv(t,e,n){var i=e.pendingProps,r=Pt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),wt(Pt,r&1),t===null)return Zd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Zc(a,i,0,null),t=qr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=sf(n),e.memoizedState=rf,t):ip(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return OM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Er(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Er(o,s):(s=qr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?sf(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=rf,i}return s=t.child,t=s.sibling,i=Er(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function ip(t,e){return e=Zc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function tl(t,e,n,i){return i!==null&&Vh(i),na(e,t.child,null,n),t=ip(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function OM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Nu(Error(xe(422))),tl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Zc({mode:"visible",children:i.children},r,0,null),s=qr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&na(e,t.child,null,a),e.child.memoizedState=sf(a),e.memoizedState=rf,s);if(!(e.mode&1))return tl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(xe(419)),i=Nu(s,i,void 0),tl(t,e,a,i)}if(o=(a&t.childLanes)!==0,bn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Zi(t,r),fi(i,t,r,-1))}return cp(),i=Nu(Error(xe(421))),tl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=qM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Fn=_r(r.nextSibling),On=e,Ct=!0,li=null,t!==null&&(jn[Xn++]=zi,jn[Xn++]=Hi,jn[Xn++]=es,zi=t.id,Hi=t.overflow,es=e),e=ip(e,i.children),e.flags|=4096,e)}function Zm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),qd(t.return,e,n)}function Du(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Iv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=Pt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zm(t,n,e);else if(t.tag===19)Zm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(wt(Pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Sc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Du(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Sc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Du(e,!0,n,null,s);break;case"together":Du(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Gl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function qi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ns|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=Er(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Er(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function BM(t,e,n){switch(e.tag){case 3:Dv(e),ta();break;case 5:av(e);break;case 1:Rn(e.type)&&pc(e);break;case 4:Yh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;wt(xc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(wt(Pt,Pt.current&1),e.flags|=128,null):n&e.child.childLanes?Lv(t,e,n):(wt(Pt,Pt.current&1),t=qi(t,e,n),t!==null?t.sibling:null);wt(Pt,Pt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Iv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),wt(Pt,Pt.current),i)break;return null;case 22:case 23:return e.lanes=0,Pv(t,e,n)}return qi(t,e,n)}var Uv,af,kv,Fv;Uv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};af=function(){};kv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,$r(Ti.current);var s=null;switch(n){case"input":r=Ad(t,r),i=Ad(t,i),s=[];break;case"select":r=Lt({},r,{value:void 0}),i=Lt({},i,{value:void 0}),s=[];break;case"textarea":r=Pd(t,r),i=Pd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=fc)}Dd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Qa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Qa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Tt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Fv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ea(t,e){if(!Ct)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function zM(t,e,n){var i=e.pendingProps;switch(Gh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return Rn(e.type)&&hc(),ln(e),null;case 3:return i=e.stateNode,ia(),Rt(An),Rt(fn),qh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Qo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,li!==null&&(pf(li),li=null))),af(t,e),ln(e),null;case 5:Zh(e);var r=$r(fo.current);if(n=e.type,t!==null&&e.stateNode!=null)kv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return ln(e),null}if(t=$r(Ti.current),Qo(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[yi]=e,i[co]=s,t=(e.mode&1)!==0,n){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<Ua.length;r++)Tt(Ua[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":sm(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":om(i,s),Tt("invalid",i)}Dd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Jo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Jo(i.textContent,o,t),r=["children",""+o]):Qa.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Tt("scroll",i)}switch(n){case"input":Wo(i),am(i,s,!0);break;case"textarea":Wo(i),lm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=fc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=dx(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[yi]=e,t[co]=i,Uv(t,e,!1,!1),e.stateNode=t;e:{switch(a=Ld(n,i),n){case"dialog":Tt("cancel",t),Tt("close",t),r=i;break;case"iframe":case"object":case"embed":Tt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ua.length;r++)Tt(Ua[r],t);r=i;break;case"source":Tt("error",t),r=i;break;case"img":case"image":case"link":Tt("error",t),Tt("load",t),r=i;break;case"details":Tt("toggle",t),r=i;break;case"input":sm(t,i),r=Ad(t,i),Tt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Lt({},i,{value:void 0}),Tt("invalid",t);break;case"textarea":om(t,i),r=Pd(t,i),Tt("invalid",t);break;default:r=i}Dd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?px(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&fx(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&eo(t,l):typeof l=="number"&&eo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Qa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",t):l!=null&&Ah(t,s,l,a))}switch(n){case"input":Wo(t),am(t,i,!1);break;case"textarea":Wo(t),lm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Vs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Vs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=fc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)Fv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=$r(fo.current),$r(Ti.current),Qo(e)){if(i=e.stateNode,n=e.memoizedProps,i[yi]=e,(s=i.nodeValue!==n)&&(t=On,t!==null))switch(t.tag){case 3:Jo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Jo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[yi]=e,e.stateNode=i}return ln(e),null;case 13:if(Rt(Pt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ct&&Fn!==null&&e.mode&1&&!(e.flags&128))tv(),ta(),e.flags|=98560,s=!1;else if(s=Qo(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[yi]=e}else ta(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else li!==null&&(pf(li),li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Pt.current&1?Kt===0&&(Kt=3):cp())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return ia(),af(t,e),t===null&&oo(e.stateNode.containerInfo),ln(e),null;case 10:return Xh(e.type._context),ln(e),null;case 17:return Rn(e.type)&&hc(),ln(e),null;case 19:if(Rt(Pt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ea(s,!1);else{if(Kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Sc(t),a!==null){for(e.flags|=128,Ea(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return wt(Pt,Pt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ot()>sa&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304)}else{if(!i)if(t=Sc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ea(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ct)return ln(e),null}else 2*Ot()-s.renderingStartTime>sa&&n!==1073741824&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ot(),e.sibling=null,n=Pt.current,wt(Pt,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return lp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?In&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function HM(t,e){switch(Gh(e),e.tag){case 1:return Rn(e.type)&&hc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ia(),Rt(An),Rt(fn),qh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Zh(e),null;case 13:if(Rt(Pt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));ta()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(Pt),null;case 4:return ia(),null;case 10:return Xh(e.type._context),null;case 22:case 23:return lp(),null;case 24:return null;default:return null}}var nl=!1,dn=!1,GM=typeof WeakSet=="function"?WeakSet:Set,Pe=null;function Bs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){kt(t,e,i)}else n.current=null}function of(t,e,n){try{n()}catch(i){kt(t,e,i)}}var qm=!1;function VM(t,e){if(Vd=cc,t=Gx(),zh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,f=0,u=t,d=null;t:for(;;){for(var h;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(h=u.firstChild)!==null;)d=u,u=h;for(;;){if(u===t)break t;if(d===n&&++c===r&&(o=a),d===s&&++f===i&&(l=a),(h=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Wd={focusedElem:t,selectionRange:n},cc=!1,Pe=e;Pe!==null;)if(e=Pe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Pe=t;else for(;Pe!==null;){e=Pe;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var v=m.memoizedProps,g=m.memoizedState,p=e.stateNode,x=p.getSnapshotBeforeUpdate(e.elementType===e.type?v:ai(e.type,v),g);p.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(E){kt(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,Pe=t;break}Pe=e.return}return m=qm,qm=!1,m}function Xa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&of(e,n,s)}r=r.next}while(r!==i)}}function $c(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function lf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Ov(t){var e=t.alternate;e!==null&&(t.alternate=null,Ov(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[yi],delete e[co],delete e[Kd],delete e[bM],delete e[TM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Bv(t){return t.tag===5||t.tag===3||t.tag===4}function Jm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Bv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function cf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=fc));else if(i!==4&&(t=t.child,t!==null))for(cf(t,e,n),t=t.sibling;t!==null;)cf(t,e,n),t=t.sibling}function uf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(uf(t,e,n),t=t.sibling;t!==null;)uf(t,e,n),t=t.sibling}var Qt=null,oi=!1;function tr(t,e,n){for(n=n.child;n!==null;)zv(t,e,n),n=n.sibling}function zv(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(zc,n)}catch{}switch(n.tag){case 5:dn||Bs(n,e);case 6:var i=Qt,r=oi;Qt=null,tr(t,e,n),Qt=i,oi=r,Qt!==null&&(oi?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(oi?(t=Qt,n=n.stateNode,t.nodeType===8?bu(t.parentNode,n):t.nodeType===1&&bu(t,n),ro(t)):bu(Qt,n.stateNode));break;case 4:i=Qt,r=oi,Qt=n.stateNode.containerInfo,oi=!0,tr(t,e,n),Qt=i,oi=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&of(n,e,a),r=r.next}while(r!==i)}tr(t,e,n);break;case 1:if(!dn&&(Bs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){kt(n,e,o)}tr(t,e,n);break;case 21:tr(t,e,n);break;case 22:n.mode&1?(dn=(i=dn)||n.memoizedState!==null,tr(t,e,n),dn=i):tr(t,e,n);break;default:tr(t,e,n)}}function Qm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new GM),e.forEach(function(i){var r=JM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ti(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Qt=o.stateNode,oi=!1;break e;case 3:Qt=o.stateNode.containerInfo,oi=!0;break e;case 4:Qt=o.stateNode.containerInfo,oi=!0;break e}o=o.return}if(Qt===null)throw Error(xe(160));zv(s,a,r),Qt=null,oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Hv(e,t),e=e.sibling}function Hv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ti(e,t),mi(t),i&4){try{Xa(3,t,t.return),$c(3,t)}catch(v){kt(t,t.return,v)}try{Xa(5,t,t.return)}catch(v){kt(t,t.return,v)}}break;case 1:ti(e,t),mi(t),i&512&&n!==null&&Bs(n,n.return);break;case 5:if(ti(e,t),mi(t),i&512&&n!==null&&Bs(n,n.return),t.flags&32){var r=t.stateNode;try{eo(r,"")}catch(v){kt(t,t.return,v)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&cx(r,s),Ld(o,a);var c=Ld(o,s);for(a=0;a<l.length;a+=2){var f=l[a],u=l[a+1];f==="style"?px(r,u):f==="dangerouslySetInnerHTML"?fx(r,u):f==="children"?eo(r,u):Ah(r,f,u,c)}switch(o){case"input":Rd(r,s);break;case"textarea":ux(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Vs(r,!!s.multiple,h,!1):d!==!!s.multiple&&(s.defaultValue!=null?Vs(r,!!s.multiple,s.defaultValue,!0):Vs(r,!!s.multiple,s.multiple?[]:"",!1))}r[co]=s}catch(v){kt(t,t.return,v)}}break;case 6:if(ti(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(xe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(v){kt(t,t.return,v)}}break;case 3:if(ti(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ro(e.containerInfo)}catch(v){kt(t,t.return,v)}break;case 4:ti(e,t),mi(t);break;case 13:ti(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(ap=Ot())),i&4&&Qm(t);break;case 22:if(f=n!==null&&n.memoizedState!==null,t.mode&1?(dn=(c=dn)||f,ti(e,t),dn=c):ti(e,t),mi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!f&&t.mode&1)for(Pe=t,f=t.child;f!==null;){for(u=Pe=f;Pe!==null;){switch(d=Pe,h=d.child,d.tag){case 0:case 11:case 14:case 15:Xa(4,d,d.return);break;case 1:Bs(d,d.return);var m=d.stateNode;if(typeof m.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(v){kt(i,n,v)}}break;case 5:Bs(d,d.return);break;case 22:if(d.memoizedState!==null){tg(u);continue}}h!==null?(h.return=d,Pe=h):tg(u)}f=f.sibling}e:for(f=null,u=t;;){if(u.tag===5){if(f===null){f=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=hx("display",a))}catch(v){kt(t,t.return,v)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(v){kt(t,t.return,v)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ti(e,t),mi(t),i&4&&Qm(t);break;case 21:break;default:ti(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Bv(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(eo(r,""),i.flags&=-33);var s=Jm(t);uf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Jm(t);cf(t,o,a);break;default:throw Error(xe(161))}}catch(l){kt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function WM(t,e,n){Pe=t,Gv(t)}function Gv(t,e,n){for(var i=(t.mode&1)!==0;Pe!==null;){var r=Pe,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||nl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||dn;o=nl;var c=dn;if(nl=a,(dn=l)&&!c)for(Pe=r;Pe!==null;)a=Pe,l=a.child,a.tag===22&&a.memoizedState!==null?ng(r):l!==null?(l.return=a,Pe=l):ng(r);for(;s!==null;)Pe=s,Gv(s),s=s.sibling;Pe=r,nl=o,dn=c}eg(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Pe=s):eg(t)}}function eg(t){for(;Pe!==null;){var e=Pe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||$c(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ai(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Om(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Om(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&ro(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}dn||e.flags&512&&lf(e)}catch(d){kt(e,e.return,d)}}if(e===t){Pe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function tg(t){for(;Pe!==null;){var e=Pe;if(e===t){Pe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Pe=n;break}Pe=e.return}}function ng(t){for(;Pe!==null;){var e=Pe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{$c(4,e)}catch(l){kt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{lf(e)}catch(l){kt(e,s,l)}break;case 5:var a=e.return;try{lf(e)}catch(l){kt(e,a,l)}}}catch(l){kt(e,e.return,l)}if(e===t){Pe=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Pe=o;break}Pe=e.return}}var jM=Math.ceil,Ec=Qi.ReactCurrentDispatcher,rp=Qi.ReactCurrentOwner,Zn=Qi.ReactCurrentBatchConfig,ft=0,Jt=null,Vt=null,nn=0,In=0,zs=Nr(0),Kt=0,go=null,ns=0,Yc=0,sp=0,Ka=null,wn=null,ap=0,sa=1/0,ki=null,wc=!1,df=null,yr=null,il=!1,pr=null,bc=0,$a=0,ff=null,Vl=-1,Wl=0;function xn(){return ft&6?Ot():Vl!==-1?Vl:Vl=Ot()}function Mr(t){return t.mode&1?ft&2&&nn!==0?nn&-nn:RM.transition!==null?(Wl===0&&(Wl=Tx()),Wl):(t=_t,t!==0||(t=window.event,t=t===void 0?16:Lx(t.type)),t):1}function fi(t,e,n,i){if(50<$a)throw $a=0,ff=null,Error(xe(185));Do(t,n,i),(!(ft&2)||t!==Jt)&&(t===Jt&&(!(ft&2)&&(Yc|=n),Kt===4&&ur(t,nn)),Cn(t,i),n===1&&ft===0&&!(e.mode&1)&&(sa=Ot()+500,jc&&Dr()))}function Cn(t,e){var n=t.callbackNode;Ry(t,e);var i=lc(t,t===Jt?nn:0);if(i===0)n!==null&&dm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&dm(n),e===1)t.tag===0?AM(ig.bind(null,t)):Jx(ig.bind(null,t)),EM(function(){!(ft&6)&&Dr()}),n=null;else{switch(Ax(i)){case 1:n=Dh;break;case 4:n=wx;break;case 16:n=oc;break;case 536870912:n=bx;break;default:n=oc}n=Zv(n,Vv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Vv(t,e){if(Vl=-1,Wl=0,ft&6)throw Error(xe(327));var n=t.callbackNode;if($s()&&t.callbackNode!==n)return null;var i=lc(t,t===Jt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Tc(t,i);else{e=i;var r=ft;ft|=2;var s=jv();(Jt!==t||nn!==e)&&(ki=null,sa=Ot()+500,Zr(t,e));do try{$M();break}catch(o){Wv(t,o)}while(!0);jh(),Ec.current=s,ft=r,Vt!==null?e=0:(Jt=null,nn=0,e=Kt)}if(e!==0){if(e===2&&(r=Od(t),r!==0&&(i=r,e=hf(t,r))),e===1)throw n=go,Zr(t,0),ur(t,i),Cn(t,Ot()),n;if(e===6)ur(t,i);else{if(r=t.current.alternate,!(i&30)&&!XM(r)&&(e=Tc(t,i),e===2&&(s=Od(t),s!==0&&(i=s,e=hf(t,s))),e===1))throw n=go,Zr(t,0),ur(t,i),Cn(t,Ot()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:Vr(t,wn,ki);break;case 3:if(ur(t,i),(i&130023424)===i&&(e=ap+500-Ot(),10<e)){if(lc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){xn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Xd(Vr.bind(null,t,wn,ki),e);break}Vr(t,wn,ki);break;case 4:if(ur(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-di(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ot()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*jM(i/1960))-i,10<i){t.timeoutHandle=Xd(Vr.bind(null,t,wn,ki),i);break}Vr(t,wn,ki);break;case 5:Vr(t,wn,ki);break;default:throw Error(xe(329))}}}return Cn(t,Ot()),t.callbackNode===n?Vv.bind(null,t):null}function hf(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&(Zr(t,e).flags|=256),t=Tc(t,e),t!==2&&(e=wn,wn=n,e!==null&&pf(e)),t}function pf(t){wn===null?wn=t:wn.push.apply(wn,t)}function XM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!hi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function ur(t,e){for(e&=~sp,e&=~Yc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-di(e),i=1<<n;t[n]=-1,e&=~i}}function ig(t){if(ft&6)throw Error(xe(327));$s();var e=lc(t,0);if(!(e&1))return Cn(t,Ot()),null;var n=Tc(t,e);if(t.tag!==0&&n===2){var i=Od(t);i!==0&&(e=i,n=hf(t,i))}if(n===1)throw n=go,Zr(t,0),ur(t,e),Cn(t,Ot()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Vr(t,wn,ki),Cn(t,Ot()),null}function op(t,e){var n=ft;ft|=1;try{return t(e)}finally{ft=n,ft===0&&(sa=Ot()+500,jc&&Dr())}}function is(t){pr!==null&&pr.tag===0&&!(ft&6)&&$s();var e=ft;ft|=1;var n=Zn.transition,i=_t;try{if(Zn.transition=null,_t=1,t)return t()}finally{_t=i,Zn.transition=n,ft=e,!(ft&6)&&Dr()}}function lp(){In=zs.current,Rt(zs)}function Zr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,MM(n)),Vt!==null)for(n=Vt.return;n!==null;){var i=n;switch(Gh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&hc();break;case 3:ia(),Rt(An),Rt(fn),qh();break;case 5:Zh(i);break;case 4:ia();break;case 13:Rt(Pt);break;case 19:Rt(Pt);break;case 10:Xh(i.type._context);break;case 22:case 23:lp()}n=n.return}if(Jt=t,Vt=t=Er(t.current,null),nn=In=e,Kt=0,go=null,sp=Yc=ns=0,wn=Ka=null,Kr!==null){for(e=0;e<Kr.length;e++)if(n=Kr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}Kr=null}return t}function Wv(t,e){do{var n=Vt;try{if(jh(),zl.current=Mc,yc){for(var i=Dt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}yc=!1}if(ts=0,qt=Xt=Dt=null,ja=!1,ho=0,rp.current=null,n===null||n.return===null){Kt=1,go=e,Vt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=nn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,f=o,u=f.tag;if(!(f.mode&1)&&(u===0||u===11||u===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var h=Wm(a);if(h!==null){h.flags&=-257,jm(h,a,o,s,e),h.mode&1&&Vm(s,c,e),e=h,l=c;var m=e.updateQueue;if(m===null){var v=new Set;v.add(l),e.updateQueue=v}else m.add(l);break e}else{if(!(e&1)){Vm(s,c,e),cp();break e}l=Error(xe(426))}}else if(Ct&&o.mode&1){var g=Wm(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),jm(g,a,o,s,e),Vh(ra(l,o));break e}}s=l=ra(l,o),Kt!==4&&(Kt=2),Ka===null?Ka=[s]:Ka.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Av(s,l,e);Fm(s,p);break e;case 1:o=l;var x=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(yr===null||!yr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var E=Rv(s,o,e);Fm(s,E);break e}}s=s.return}while(s!==null)}Kv(n)}catch(b){e=b,Vt===n&&n!==null&&(Vt=n=n.return);continue}break}while(!0)}function jv(){var t=Ec.current;return Ec.current=Mc,t===null?Mc:t}function cp(){(Kt===0||Kt===3||Kt===2)&&(Kt=4),Jt===null||!(ns&268435455)&&!(Yc&268435455)||ur(Jt,nn)}function Tc(t,e){var n=ft;ft|=2;var i=jv();(Jt!==t||nn!==e)&&(ki=null,Zr(t,e));do try{KM();break}catch(r){Wv(t,r)}while(!0);if(jh(),ft=n,Ec.current=i,Vt!==null)throw Error(xe(261));return Jt=null,nn=0,Kt}function KM(){for(;Vt!==null;)Xv(Vt)}function $M(){for(;Vt!==null&&!_y();)Xv(Vt)}function Xv(t){var e=Yv(t.alternate,t,In);t.memoizedProps=t.pendingProps,e===null?Kv(t):Vt=e,rp.current=null}function Kv(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=HM(n,e),n!==null){n.flags&=32767,Vt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Kt=6,Vt=null;return}}else if(n=zM(n,e,In),n!==null){Vt=n;return}if(e=e.sibling,e!==null){Vt=e;return}Vt=e=t}while(e!==null);Kt===0&&(Kt=5)}function Vr(t,e,n){var i=_t,r=Zn.transition;try{Zn.transition=null,_t=1,YM(t,e,n,i)}finally{Zn.transition=r,_t=i}return null}function YM(t,e,n,i){do $s();while(pr!==null);if(ft&6)throw Error(xe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Cy(t,s),t===Jt&&(Vt=Jt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||il||(il=!0,Zv(oc,function(){return $s(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Zn.transition,Zn.transition=null;var a=_t;_t=1;var o=ft;ft|=4,rp.current=null,VM(t,n),Hv(n,t),mM(Wd),cc=!!Vd,Wd=Vd=null,t.current=n,WM(n),Sy(),ft=o,_t=a,Zn.transition=s}else t.current=n;if(il&&(il=!1,pr=t,bc=r),s=t.pendingLanes,s===0&&(yr=null),Ey(n.stateNode),Cn(t,Ot()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(wc)throw wc=!1,t=df,df=null,t;return bc&1&&t.tag!==0&&$s(),s=t.pendingLanes,s&1?t===ff?$a++:($a=0,ff=t):$a=0,Dr(),null}function $s(){if(pr!==null){var t=Ax(bc),e=Zn.transition,n=_t;try{if(Zn.transition=null,_t=16>t?16:t,pr===null)var i=!1;else{if(t=pr,pr=null,bc=0,ft&6)throw Error(xe(331));var r=ft;for(ft|=4,Pe=t.current;Pe!==null;){var s=Pe,a=s.child;if(Pe.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Pe=c;Pe!==null;){var f=Pe;switch(f.tag){case 0:case 11:case 15:Xa(8,f,s)}var u=f.child;if(u!==null)u.return=f,Pe=u;else for(;Pe!==null;){f=Pe;var d=f.sibling,h=f.return;if(Ov(f),f===c){Pe=null;break}if(d!==null){d.return=h,Pe=d;break}Pe=h}}}var m=s.alternate;if(m!==null){var v=m.child;if(v!==null){m.child=null;do{var g=v.sibling;v.sibling=null,v=g}while(v!==null)}}Pe=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Pe=a;else e:for(;Pe!==null;){if(s=Pe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Pe=p;break e}Pe=s.return}}var x=t.current;for(Pe=x;Pe!==null;){a=Pe;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Pe=S;else e:for(a=x;Pe!==null;){if(o=Pe,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:$c(9,o)}}catch(b){kt(o,o.return,b)}if(o===a){Pe=null;break e}var E=o.sibling;if(E!==null){E.return=o.return,Pe=E;break e}Pe=o.return}}if(ft=r,Dr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(zc,t)}catch{}i=!0}return i}finally{_t=n,Zn.transition=e}}return!1}function rg(t,e,n){e=ra(n,e),e=Av(t,e,1),t=Sr(t,e,1),e=xn(),t!==null&&(Do(t,1,e),Cn(t,e))}function kt(t,e,n){if(t.tag===3)rg(t,t,n);else for(;e!==null;){if(e.tag===3){rg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(yr===null||!yr.has(i))){t=ra(n,t),t=Rv(e,t,1),e=Sr(e,t,1),t=xn(),e!==null&&(Do(e,1,t),Cn(e,t));break}}e=e.return}}function ZM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=xn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(nn&n)===n&&(Kt===4||Kt===3&&(nn&130023424)===nn&&500>Ot()-ap?Zr(t,0):sp|=n),Cn(t,e)}function $v(t,e){e===0&&(t.mode&1?(e=Ko,Ko<<=1,!(Ko&130023424)&&(Ko=4194304)):e=1);var n=xn();t=Zi(t,e),t!==null&&(Do(t,e,n),Cn(t,n))}function qM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),$v(t,n)}function JM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),$v(t,n)}var Yv;Yv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||An.current)bn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return bn=!1,BM(t,e,n);bn=!!(t.flags&131072)}else bn=!1,Ct&&e.flags&1048576&&Qx(e,gc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Gl(t,e),t=e.pendingProps;var r=ea(e,fn.current);Ks(e,n),r=Qh(null,e,i,t,r,n);var s=ep();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Rn(i)?(s=!0,pc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,$h(e),r.updater=Kc,e.stateNode=r,r._reactInternals=e,Qd(e,i,t,n),e=nf(null,e,i,!0,s,n)):(e.tag=0,Ct&&s&&Hh(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Gl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=e1(i),t=ai(i,t),r){case 0:e=tf(null,e,i,t,n);break e;case 1:e=$m(null,e,i,t,n);break e;case 11:e=Xm(null,e,i,t,n);break e;case 14:e=Km(null,e,i,ai(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),tf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),$m(t,e,i,r,n);case 3:e:{if(Dv(e),t===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,sv(t,e),_c(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ra(Error(xe(423)),e),e=Ym(t,e,i,n,r);break e}else if(i!==r){r=ra(Error(xe(424)),e),e=Ym(t,e,i,n,r);break e}else for(Fn=_r(e.stateNode.containerInfo.firstChild),On=e,Ct=!0,li=null,n=iv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ta(),i===r){e=qi(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return av(e),t===null&&Zd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,jd(i,r)?a=null:s!==null&&jd(i,s)&&(e.flags|=32),Nv(t,e),gn(t,e,a,n),e.child;case 6:return t===null&&Zd(e),null;case 13:return Lv(t,e,n);case 4:return Yh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=na(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Xm(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,wt(xc,i._currentValue),i._currentValue=a,s!==null)if(hi(s.value,a)){if(s.children===r.children&&!An.current){e=qi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?l.next=l:(l.next=f.next,f.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),qd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(xe(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),qd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ks(e,n),r=qn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=ai(i,e.pendingProps),r=ai(i.type,r),Km(t,e,i,r,n);case 15:return Cv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Gl(t,e),e.tag=1,Rn(i)?(t=!0,pc(e)):t=!1,Ks(e,n),Tv(e,i,r),Qd(e,i,r,n),nf(null,e,i,!0,t,n);case 19:return Iv(t,e,n);case 22:return Pv(t,e,n)}throw Error(xe(156,e.tag))};function Zv(t,e){return Ex(t,e)}function QM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,e,n,i){return new QM(t,e,n,i)}function up(t){return t=t.prototype,!(!t||!t.isReactComponent)}function e1(t){if(typeof t=="function")return up(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ch)return 11;if(t===Ph)return 14}return 2}function Er(t,e){var n=t.alternate;return n===null?(n=Yn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function jl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")up(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ps:return qr(n.children,r,s,e);case Rh:a=8,r|=8;break;case Ed:return t=Yn(12,n,e,r|2),t.elementType=Ed,t.lanes=s,t;case wd:return t=Yn(13,n,e,r),t.elementType=wd,t.lanes=s,t;case bd:return t=Yn(19,n,e,r),t.elementType=bd,t.lanes=s,t;case ax:return Zc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case rx:a=10;break e;case sx:a=9;break e;case Ch:a=11;break e;case Ph:a=14;break e;case or:a=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=Yn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function qr(t,e,n,i){return t=Yn(7,t,i,e),t.lanes=n,t}function Zc(t,e,n,i){return t=Yn(22,t,i,e),t.elementType=ax,t.lanes=n,t.stateNode={isHidden:!1},t}function Lu(t,e,n){return t=Yn(6,t,null,e),t.lanes=n,t}function Iu(t,e,n){return e=Yn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function t1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pu(0),this.expirationTimes=pu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function dp(t,e,n,i,r,s,a,o,l){return t=new t1(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Yn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},$h(s),t}function n1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Cs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function qv(t){if(!t)return Tr;t=t._reactInternals;e:{if(us(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Rn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(Rn(n))return qx(t,n,e)}return e}function Jv(t,e,n,i,r,s,a,o,l){return t=dp(n,i,!0,t,r,s,a,o,l),t.context=qv(null),n=t.current,i=xn(),r=Mr(n),s=Wi(i,r),s.callback=e??null,Sr(n,s,r),t.current.lanes=r,Do(t,r,i),Cn(t,i),t}function qc(t,e,n,i){var r=e.current,s=xn(),a=Mr(r);return n=qv(n),e.context===null?e.context=n:e.pendingContext=n,e=Wi(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Sr(r,e,a),t!==null&&(fi(t,r,a,s),Bl(t,r,a)),a}function Ac(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function sg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function fp(t,e){sg(t,e),(t=t.alternate)&&sg(t,e)}function i1(){return null}var Qv=typeof reportError=="function"?reportError:function(t){console.error(t)};function hp(t){this._internalRoot=t}Jc.prototype.render=hp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));qc(t,e,null,null)};Jc.prototype.unmount=hp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;is(function(){qc(null,t,null,null)}),e[Yi]=null}};function Jc(t){this._internalRoot=t}Jc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Px();t={blockedOn:null,target:t,priority:e};for(var n=0;n<cr.length&&e!==0&&e<cr[n].priority;n++);cr.splice(n,0,t),n===0&&Dx(t)}};function pp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Qc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ag(){}function r1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Ac(a);s.call(c)}}var a=Jv(e,i,t,0,null,!1,!1,"",ag);return t._reactRootContainer=a,t[Yi]=a.current,oo(t.nodeType===8?t.parentNode:t),is(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Ac(l);o.call(c)}}var l=dp(t,0,!1,null,null,!1,!1,"",ag);return t._reactRootContainer=l,t[Yi]=l.current,oo(t.nodeType===8?t.parentNode:t),is(function(){qc(e,l,n,i)}),l}function eu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Ac(a);o.call(l)}}qc(e,a,t,r)}else a=r1(n,e,t,r,i);return Ac(a)}Rx=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ia(e.pendingLanes);n!==0&&(Lh(e,n|1),Cn(e,Ot()),!(ft&6)&&(sa=Ot()+500,Dr()))}break;case 13:is(function(){var i=Zi(t,1);if(i!==null){var r=xn();fi(i,t,1,r)}}),fp(t,1)}};Ih=function(t){if(t.tag===13){var e=Zi(t,134217728);if(e!==null){var n=xn();fi(e,t,134217728,n)}fp(t,134217728)}};Cx=function(t){if(t.tag===13){var e=Mr(t),n=Zi(t,e);if(n!==null){var i=xn();fi(n,t,e,i)}fp(t,e)}};Px=function(){return _t};Nx=function(t,e){var n=_t;try{return _t=t,e()}finally{_t=n}};Ud=function(t,e,n){switch(e){case"input":if(Rd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Wc(i);if(!r)throw Error(xe(90));lx(i),Rd(i,r)}}}break;case"textarea":ux(t,n);break;case"select":e=n.value,e!=null&&Vs(t,!!n.multiple,e,!1)}};xx=op;vx=is;var s1={usingClientEntryPoint:!1,Events:[Io,Is,Wc,mx,gx,op]},wa={findFiberByHostInstance:Xr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},a1={bundleType:wa.bundleType,version:wa.version,rendererPackageName:wa.rendererPackageName,rendererConfig:wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=yx(t),t===null?null:t.stateNode},findFiberByHostInstance:wa.findFiberByHostInstance||i1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{zc=rl.inject(a1),bi=rl}catch{}}Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=s1;Gn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!pp(e))throw Error(xe(200));return n1(t,e,null,n)};Gn.createRoot=function(t,e){if(!pp(t))throw Error(xe(299));var n=!1,i="",r=Qv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=dp(t,1,!1,null,null,n,!1,i,r),t[Yi]=e.current,oo(t.nodeType===8?t.parentNode:t),new hp(e)};Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=yx(e),t=t===null?null:t.stateNode,t};Gn.flushSync=function(t){return is(t)};Gn.hydrate=function(t,e,n){if(!Qc(e))throw Error(xe(200));return eu(null,t,e,!0,n)};Gn.hydrateRoot=function(t,e,n){if(!pp(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Qv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Jv(e,null,t,1,n??null,r,!1,s,a),t[Yi]=e.current,oo(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Jc(e)};Gn.render=function(t,e,n){if(!Qc(e))throw Error(xe(200));return eu(null,t,e,!1,n)};Gn.unmountComponentAtNode=function(t){if(!Qc(t))throw Error(xe(40));return t._reactRootContainer?(is(function(){eu(null,null,t,!1,function(){t._reactRootContainer=null,t[Yi]=null})}),!0):!1};Gn.unstable_batchedUpdates=op;Gn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Qc(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return eu(t,e,n,!1,i)};Gn.version="18.3.1-next-f1338f8080-20240426";function e_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e_)}catch(t){console.error(t)}}e_(),ex.exports=Gn;var o1=ex.exports,t_,og=o1;t_=og.createRoot,og.hydrateRoot;const l1={start:{name:"Startstück",size:"2×2",blk:[0,0,2,2],exit:[2,0,0],drop:0,len:0,path:[{line:[[1,1],[2,.5]]}]},end:{name:"Zielstück",size:"2×2",blk:[0,0,2,2],exit:null,drop:0,len:1,path:[{line:[[0,.5],[1,1]]}]},s2:{name:"Kurze Bahn",size:"2×2",inv:"s2",w:1.2,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,path:[{line:[[0,.5],[2,.5]]}]},s4:{name:"Mittlere Bahn",size:"4×2",inv:"s4",w:1.5,blk:[0,0,4,2],exit:[4,0,0],drop:0,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},s8:{name:"Lange Bahn",size:"8×2",inv:"s8",w:1.3,blk:[0,0,8,2],exit:[8,0,0],drop:0,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},c2r:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,0,2,2],exit:[1,2,1],drop:0,len:2.2,path:[{arc:{c:[0,1],r:.5,a0:270,a1:360}},{line:[[.5,1],[.5,2]]}]},c2l:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,-1,2,2],exit:[1,-1,3],drop:0,len:2.2,path:[{line:[[0,.5],[1,.5]]},{arc:{c:[1,0],r:.5,a0:90,a1:0}},{line:[[1.5,0],[1.5,-1]]}]},c4r:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,0,4,4],exit:[3,4,1],drop:0,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},c4l:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,-3,4,4],exit:[3,-3,3],drop:0,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},w6:{name:"Kehre",size:"6×6",inv:"w6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:0,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]},x2:{name:"Kreuzung",size:"2×2",inv:"x2",w:1.6,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,cross:1,path:[{line:[[0,.5],[2,.5]]}]},r2:{name:"Kurze Rutsche",size:"2×2",inv:"r2",w:1.8,blk:[0,0,2,2],exit:[2,0,0],drop:1,len:2,path:[{line:[[0,.5],[2,.5]]}]},r4:{name:"Mittlere Rutsche",size:"4×2",inv:"r4",w:2.4,blk:[0,0,4,2],exit:[4,0,0],drop:1,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},r8:{name:"Lange Rutsche",size:"8×2",inv:"r8",w:2.2,blk:[0,0,8,2],exit:[8,0,0],drop:1,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},cr4r:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,0,4,4],exit:[3,4,1],drop:1,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},cr4l:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,-3,4,4],exit:[3,-3,3],drop:1,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},wr6:{name:"Wenderutsche",size:"6×6",inv:"wr6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:1,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]}},c1={s2:"#F5C400",s4:"#F5C400",s8:"#F5C400",c2r:"#E30613",c2l:"#E30613",c4r:"#E30613",c4l:"#E30613",w6:"#0061A8",x2:"#F5C400",r2:"#008D36",r4:"#008D36",r8:"#008D36",cr4r:"#0061A8",cr4l:"#0061A8",wr6:"#008D36",start:"#90A4AE",end:"#90A4AE"},u1={klein:{label:"Klein",emoji:"🐭",level:3,target:16,grid:14},mittel:{label:"Mittel",emoji:"🦊",level:5,target:30,grid:22},gross:{label:"Groß",emoji:"🐲",level:7,target:48,grid:30}},d1={gemischt:"Gemischt",kurvenreich:"Kurvenreich",rasant:"Rasant"},f1={mini45:{short:"Mini",parts:45,plates:1,label:"Baukasten mini (45 Teile)",desc:"45 Teile: 21 Bahnelemente, 21 Bausteine, 1 Grundplatte, 2 Kugeln",inv:{switch:0,s2:2,s4:2,s8:0,c2:6,c4:2,w6:0,x2:0,r2:3,r4:2,r8:0,cr4:0,wr6:0,tunnel:2,terminal:2,bricks:21,kugeln:2}},basis123:{short:"Basis",parts:123,plates:2,label:"Baukasten basis (123 Teile)",desc:"123 Teile: 50 Bahnelemente, 67 Bausteine, 2 Grundplatten, 4 Kugeln",inv:{switch:0,s2:8,s4:2,s8:3,c2:6,c4:7,w6:5,x2:1,r2:3,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:67,kugeln:4}},maxi213:{brickStock:{1:20,2:44,3:16,4:20,6:8,8:8,tiles:2},short:"Maxi",parts:213,plates:1,label:"Baukasten maxi (213 Teile)",desc:"213 Teile: 90 Bahnelemente, 118 Bausteine, 1 Grundplatte, 4 Kugeln",inv:{switch:0,s2:12,s4:8,s8:4,c2:12,c4:8,w6:5,x2:1,r2:4,r4:8,r8:0,cr4:8,wr6:8,tunnel:8,terminal:4,bricks:118,kugeln:4}},mega585:{brickStock:{1:84,2:146,3:52,4:43,6:23,8:25,tiles:4},short:"Mega",parts:585,plates:2,label:"Baukasten mega (585 Teile)",desc:"585 Teile: 162 Bahnelemente, 377 Bausteine, 18 Sonderbauteile, 2 Grundplatten, 26 Kugeln",inv:{switch:3,s2:19,s4:14,s8:12,c2:26,c4:13,w6:6,x2:1,r2:17,r4:14,r8:0,cr4:18,wr6:2,tunnel:16,terminal:4,bricks:377,kugeln:26}},bahnelemente55:{short:"Bahnelemente 55",parts:55,plates:0,label:"55-teiliges Bahnelemente Set",desc:"55 Teile: 51 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{switch:0,s2:8,s4:2,s8:4,c2:6,c4:8,w6:5,x2:1,r2:2,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:0,kugeln:4}},bahnelemente128:{short:"Bahnelemente 128",parts:128,plates:0,label:"128-teiliges Bahnelemente Set",desc:"128 Teile: 124 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{switch:0,s2:12,s4:8,s8:8,c2:16,c4:12,w6:8,x2:2,r2:10,r4:12,r8:0,cr4:16,wr6:8,tunnel:8,terminal:4,bricks:0,kugeln:4}},"xxl-sammlung":{short:"Sammlung XXL",parts:0,plates:0,label:"Sammlung XXL (4× mega + 2× Bahnelemente 128)",desc:"Empfehlung für die Riesigen Bahnen: 4× Baukasten mega und 2× Bahnelemente-Set 128 = 792 Bahnelemente, rund 3200 Bausteine für die hohen Stütztürme, 24 Start-/Zielstücke, 80 Tunneldächer, 112 Kugeln. Kein offizielles Set, sondern die Sammlung, für die die Riesigen Bahnen gerechnet sind. Für die Grundfläche (bis 56 x 6 Noppen) braucht ihr mehrere große Grundplatten (24 x 24 Noppen) nebeneinander – Grundplatten sind in keinem Set enthalten.",official:!1,inv:{switch:0,s2:100,s4:72,s8:64,c2:136,c4:76,w6:40,x2:8,r2:88,r4:80,r8:0,cr4:104,wr6:24,tunnel:80,terminal:24,bricks:3200,kugeln:112}}},h1=[{inv:"switch",name:"Weiche (mehrstöckig)",size:"2×2",color:"#f97316"},{inv:"s2",name:"Kurze Bahn",size:"2×2",color:"#F5C400"},{inv:"s4",name:"Mittlere Bahn",size:"4×2",color:"#F5C400"},{inv:"s8",name:"Lange Bahn",size:"8×2",color:"#F5C400"},{inv:"c2",name:"Kurve",size:"2×2",color:"#E30613"},{inv:"c4",name:"Große Kurve",size:"4×4",color:"#E30613"},{inv:"w6",name:"Kehre (180°)",size:"6×6",color:"#0061A8"},{inv:"x2",name:"Kreuzung",size:"2×2",color:"#F5C400"},{inv:"r2",name:"Kurze Rutsche",size:"2×2",color:"#008D36"},{inv:"r4",name:"Mittlere Rutsche",size:"4×2",color:"#008D36"},{inv:"r8",name:"Lange Rutsche",size:"8×2",color:"#008D36"},{inv:"cr4",name:"Kurvenrutsche",size:"4×4",color:"#0061A8"},{inv:"wr6",name:"Wenderutsche (180°)",size:"6×6",color:"#008D36"},{inv:"tunnel",name:"Tunneldach",size:"3×2",color:"#607D8B"},{inv:"terminal",name:"Start-/Zielstück",size:"2×2",color:"#90A4AE"},{inv:"bricks",name:"Bausteine (für Stütztürme)",size:"-",color:"#F4F4F0"},{inv:"kugeln",name:"Kugeln",size:"-",color:"#CFD8DC"}],_n={pieces:l1,colors:c1,sizes:u1,styles:d1,presets:f1,partRows:h1},tu=[1,2,3,4,6,8];function mf(t){const e={1:0,2:0,3:0,4:0,6:0,8:0,tiles:0};for(const[n,i]of Object.entries(t||{})){const r=_n.presets[n];if(!(!i||!(r!=null&&r.inv.bricks))){if(!r.brickStock)return null;for(const s of Object.keys(e))e[s]+=r.brickStock[s]*i}}return tu.some(n=>e[n])?e:null}function p1(t){var r;if((r=t.network)!=null&&r.layered)return t.towers;const e=new Map;for(const s of t.pieces)if(s.def.shape!=="network")for(let a=s.bx;a<s.bx+s.bw;a++)for(let o=s.by;o<s.by+s.bh;o++){const l=a+","+o;e.set(l,Math.min(e.get(l)??1/0,s.level-s.drop))}if(!t.network){const s=[];for(const a of t.pieces){const o=a.level-a.drop;if(!o)continue;const l=[];for(let d=a.bx;d<=a.bx+a.bw-2;d++)for(let h=a.by;h<=a.by+a.bh-2;h++)[[d,h],[d+1,h],[d,h+1],[d+1,h+1]].every(m=>e.get(m.join())===o)&&l.push([d,h]);if(!l.length)return null;const c=([d,h],[m,v])=>(d+1-m)**2+(h+1-v)**2,f=d=>l.sort((h,m)=>c(h,d)-c(m,d))[0],u=f(a.entry);if(s.push({cell:u,h:o,width:2}),a.exitPt&&a.len>=4){const d=f(a.exitPt);(Math.abs(d[0]-u[0])>=2||Math.abs(d[1]-u[1])>=2)&&s.push({cell:d,h:o,width:2})}}return s}const n=new Set,i=[];for(const s of t.towers){const[a,o]=s.cell;let l=s.h;for(let c=a;c<a+2;c++)for(let f=o;f<o+2;f++){const u=c+","+f;if(n.has(u)||c<0||f<0||c>=t.bbox[2]||f>=t.bbox[3])return null;n.add(u),l=Math.min(l,e.get(u)??l)}l>0&&i.push({...s,h:l})}return i}function m1(t,e,n=0,i=1/0){const r=[];for(const{cell:[f,u],h:d,base:h=0}of t)for(let m=h;m<d;m++)r.push({x:f,y:u,z:m});const s=(f,u,d)=>f+","+u+","+d,a=r.map(f=>s(f.x,f.y,f.z)),o=new Map(a.map((f,u)=>[f,u]));if(o.size!==r.length)return null;const l=[];for(const[f,u]of r.entries())for(const d of[!1,!0]){const h=[f];for(let m=1;m<=3;m++){const v=o.get(s(u.x+(d?0:2*m),u.y+(d?2*m:0),u.z));if(v===void 0)break;h.push(v),l.push({...u,vertical:d,ids:[...h],n:h.length*2})}}let c;for(let f=0;f<6;f++){let m=function({x:v,y:g,z:p},x,S,E=0){u[x]--,d.push({x:v+(S?0:E),y:g+(S?E:0),z:p,w:S?2:x,h:S?x:2,n:x})};const u={...e},d=[],h=new Set;for(const v of l){const g=!v.vertical&&Math.floor(v.x/20)!==Math.floor((v.x+v.n-1)/20);v.score=v.n*4+(g?3:0)+((v.z+f)%2===Number(v.vertical)?2:0)+(v.z+Math.floor((v.vertical?v.y:v.x)/2)+f)%2+(f%3===0?-v.z:f%3===1?v.z:0)*.05}l.sort((v,g)=>g.score-v.score);for(const v of l)if(!v.ids.some(g=>h.has(g))){if(u[v.n]&&d.length+r.length-h.size-v.ids.length+1>=n)m(v,v.n,v.vertical);else if(v.n===6&&u[3]>=2&&d.length+r.length-h.size-1>=n)m(v,3,v.vertical),m(v,3,v.vertical,3);else if(v.n===4&&u[3]&&u[1]&&(f<2||!u[4])){const g=v.z%2?1:3;m(v,g,v.vertical),m(v,4-g,v.vertical,g)}else continue;for(const g of v.ids)h.add(g)}for(const[v,g]of r.entries())if(!h.has(v)){if(u[2])m(g,2,!1);else if(u[1]>=2)m(g,1,!!(g.z%2)),m(g,1,!!(g.z%2),1);else break;h.add(v)}h.size!==r.length||d.length<n||d.length>i||(!c||d.length<c.length)&&(c=d)}return(c==null?void 0:c.sort((f,u)=>f.z-u.z||f.y-u.y||f.x-u.x))??null}function nu(t,e,n,i){const r=p1(t);if(!r)return!1;const s=m1(r,e,n,i);if(!(s!=null&&s.length))return!1;const a=Object.fromEntries(tu.map(o=>[o,0]));for(const o of s)a[o.n]++;return t.supports={stock:e,used:a,blocks:s},t.towers=r,t.bricks=s.length,!0}const gf={1:"#a34415",2:"#2259aa",3:"#007269",4:"#7341b3",6:"#a52561",8:"#334155"},Xl=t=>t===1?"1×2":"2×"+t,Rc=t=>t<26?String.fromCharCode(65+t):Rc(Math.floor(t/26)-1)+Rc(t%26),lg=t=>Rc(t.x)+(t.y+1),cg=t=>t.w===t.h?"–":t.w>t.h?"waagerecht":"senkrecht";function g1({supports:{stock:t,used:e}}){return y.jsxs("div",{className:"mt-4",children:[y.jsx("h3",{className:"font-bold",children:"Steinformate der Unterkonstruktion"}),y.jsxs("table",{className:"w-full text-center text-sm mt-2",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{className:"text-left",children:"Format"}),y.jsx("th",{children:"Benötigt"}),y.jsx("th",{children:"Aus Sets"}),y.jsx("th",{children:"Übrig"})]})}),y.jsx("tbody",{children:tu.map(n=>y.jsxs("tr",{className:"border-t",children:[y.jsx("th",{className:"py-1 text-left",style:{color:gf[n]},children:Xl(n)}),y.jsx("td",{children:e[n]}),y.jsx("td",{children:t[n]}),y.jsx("td",{children:t[n]-e[n]})]},n))})]}),y.jsxs("p",{className:"text-xs mt-2 text-slate-600",children:[t.tiles," glatte Decksteine bleiben unverbaut. Die Formate stammen aus den Setlisten. Manuelle Änderungen der Gesamtzahl begrenzen die Menge, ergänzen aber keine Formate."]})]})}function x1({plan:t}){var u;const[e,n]=ve.useState(0),{blocks:i}=t.supports,r=i.at(-1).z+1,s=Math.min(e,r-1),a=i.filter(d=>d.z===s),[o,l,c,f]=t.bbox;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5 space-y-3",children:[y.jsxs("h3",{className:"font-bold",children:["Unterkonstruktion · ",i.length," Steine"]}),y.jsx("p",{className:"text-sm",children:"Beginne auf der Grundplatte mit Lage 1. Die Zahlen im Raster sind die Steinnummern dieser Lage. Die Position bezeichnet die linke obere Noppe."}),y.jsx("div",{className:"flex flex-wrap gap-2",children:Array.from({length:r},(d,h)=>y.jsxs("button",{"aria-pressed":h===s,onClick:()=>n(h),className:"rounded-full text-sm font-bold px-3 py-2 "+(h===s?"bg-slate-800 text-white":"bg-slate-100"),children:["Lage ",h+1]},h))}),y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm font-bold",children:[y.jsxs("span",{children:[a.length," Steine"]}),tu.map(d=>{const h=a.filter(m=>m.n===d).length;return h?y.jsxs("span",{style:{color:gf[d]},children:[h," × ",Xl(d)]},d):null})]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("svg",{className:"w-full",style:{minWidth:c*17},viewBox:[-2,-1.7,c+2.2,f+2].join(" "),role:"img","aria-label":"Stützen in Lage "+(s+1),children:[y.jsx("defs",{children:y.jsx("pattern",{id:"studGrid",width:"1",height:"1",patternUnits:"userSpaceOnUse",children:y.jsx("rect",{width:"1",height:"1",fill:"#f1f5f9",stroke:"#cbd5e1",strokeWidth:".04"})})}),y.jsx("rect",{width:c,height:f,fill:"url(#studGrid)"}),y.jsxs("g",{fontSize:".6",textAnchor:"middle",fill:"#334155",children:[Array.from({length:c},(d,h)=>y.jsx("text",{x:h+.5,y:-.4,children:Rc(h+o)},h)),Array.from({length:f},(d,h)=>y.jsx("text",{x:-1,y:h+.72,children:h+l+1},h))]}),Array.from({length:(((u=t.network)==null?void 0:u.plates)||1)-1},(d,h)=>y.jsx("rect",{x:20*(h+1)-.06,width:".12",height:f,fill:"#64748b"},h)),y.jsx("g",{transform:"translate("+-o+" "+-l+")",children:a.map((d,h)=>y.jsxs("g",{children:[y.jsxs("title",{children:[lg(d)," · ",Xl(d.n)," · ",cg(d)]}),y.jsx("rect",{x:d.x+.04,y:d.y+.04,width:d.w-.08,height:d.h-.08,rx:".16",fill:gf[d.n]}),y.jsx("text",{x:d.x+d.w/2,y:d.y+d.h/2,fill:"white",textAnchor:"middle",dominantBaseline:"central",fontWeight:"bold",fontSize:d.w===1?".58":".75",children:h+1})]},h))})]})}),y.jsxs("details",{children:[y.jsxs("summary",{className:"text-sm font-bold cursor-pointer",children:["Positionen für Lage ",s+1]}),y.jsx("div",{className:"grid gap-1 md:grid-cols-3 text-xs mt-3",children:a.map((d,h)=>y.jsxs("div",{className:"rounded bg-slate-50 p-2",children:[y.jsxs("b",{children:[h+1,". ",lg(d)]})," · ",Xl(d.n)," ",cg(d)]},h))})]})]})}const mp=_n.presets,Cc=Object.keys(mp),n_=[...new Set(Object.values(mp).flatMap(t=>Object.keys(t.inv)))];function xf(t,e={}){const n={...e};for(const i of n_){const r=Cc.reduce((s,a)=>s+(t[a]||0)*(mp[a].inv[i]||0),0);n[i]=Math.max(0,r+(e[i]||0))}return n}function i_(t,e,n={}){const i=xf(t),r=xf(t,n),s={...n};for(const[a,o]of Object.entries(e)){if(r[a]===o)continue;const l=o-(i[a]||0);l===0?delete s[a]:s[a]=l}return s}function ug(t){const e=(t==null?void 0:t.presetId)??(t!=null&&t.inv?"custom":"maxi213"),n=(t==null?void 0:t.counts)??(Cc.includes(e)?{[e]:1}:{});return{counts:n,extras:(t==null?void 0:t.extras)??i_(n,(t==null?void 0:t.inv)||{})}}const dg=n_;function r_(t,e,n,i){const r=Array.from({length:t*e},()=>[]),s=[],a={},o=[],l=()=>o.length;function c(d){for(;o.length>d;)o.pop()()}function f([d,h],m){if(!m)return!0;const v=[0,1,t,t+1].map(x=>r[h*t+d+x]);let g=0,p;for(const x of v)for(const S of x)if(!(S.lo>=m)){if(S.hi>m)return!1;S.hi>g&&(g=S.hi,p=S.q)}if(g&&!(p!=null&&p.def.tun))return!1;if(p){if(!v.every(S=>S.some(E=>E.q===p)))return!1;const x=p.dir%2?h+1-p.by-p.bh/2:d+1-p.bx-p.bw/2;if(Math.abs(x)>(p.k==="s8"?2:.5)||p.tunnel||(a.tunnel||0)>=i("tunnel"))return!1;p.tunnel=p.bearing=!0,p.shift=x*(p.dir>=2?-1:1),a.tunnel=(a.tunnel||0)+1,o.push(()=>{delete p.shift,delete p.tunnel,delete p.bearing,a.tunnel--})}if(g<m){s.push({cell:[d,h],width:2,base:g,h:m});for(const x of v)x.push({lo:g,hi:m});o.push(()=>{s.pop();for(const x of v)x.pop()})}return!0}function u(d,h=!1){const{bx:m,by:v,bw:g,bh:p,level:x,drop:S}=d,E=x-S,b=x+2,M=d.def.inv||"terminal";if(E<0||m<0||v<0||m+g>t||v+p>e||(a[M]||0)>=i(M))return!1;const _=new Set,w=[];let P=1;for(let D=m;D<m+g;D++)for(let B=v;B<v+p;B++){if(!h&&D>=n.bx&&D<n.bx+n.bw&&B>=n.by&&B<n.by+n.bh)return!1;const O=r[B*t+D];let U=1;for(const H of O){if(E<H.hi&&b>H.lo)return!1;if(H.q){U++;const k=H.q;k.dir===k.next&&d.dir===d.next&&k.dir%2!==d.dir%2&&(k.dir%2?k.entry[0]>m&&k.entry[0]<m+g:k.entry[1]>v&&k.entry[1]<v+p)&&(d.dir%2?d.entry[0]>k.bx&&d.entry[0]<k.bx+k.bw:d.entry[1]>k.by&&d.entry[1]<k.by+k.bh)&&_.add(k)}}P=Math.max(P,U),w.push(O)}const A=l(),N=(D,B)=>f([D[0]-1+[1,0,-1,0][B],D[1]-1+[0,1,0,-1][B]],E);if(!(N(d.entry,d.dir)||d.def.blk[2]===4&&d.dir===d.next&&f([m+g/2-1,v+p/2-1],E)||d.def.blk[2]===4&&d.dir===d.next&&N(d.exitPt,(d.next+2)%4))||(d.def.blk[2]>=8||d.dir!==d.next&&d.def.blk[2]>=4)&&!N(d.exitPt,(d.next+2)%4))return c(A),!1;d.crossing=_.size,d.depth=P;for(const D of w)D.push({lo:E,hi:b,q:d});return a[M]=(a[M]||0)+1,o.push(()=>{for(const D of w)D.pop();--a[M]||delete a[M]}),!0}return{place:u,mark:l,rollback:c,pad:f,towers:s,used:a}}const fg=[[1,0],[0,1],[-1,0],[0,-1]],nr=([t,e],n,i)=>[t+fg[n][0]*i,e+fg[n][1]*i],hg=t=>(t+2)%4;function xo(t,e,n,i,r,s){var P;const a=e.blk[2],o=((P=e.exit)==null?void 0:P[2])||0,l=(i+o)%4,c=o?nr(nr(n,i,a-1),l,a-1):nr(n,i,a),f=o?nr(nr(n,i,a/2),l,a/2-1):nr(n,i,a/2),u=o||i%2===0?a:2,d=o||i%2?a:2,{inlet:h,outlet:m}=s,v=h?c:n,g=h?n:c,p=h?hg(l):i,x=h?hg(i):l,S=x===(p+1)%4,E=p*90+(S?-90:90),b=o?[{arc:{c:nr(v,x,a-1),r:a-1,a0:E,a1:p*90}}]:[{line:[v,g]}],[M,_]=nr(v,(p+3)%4,1);return{k:h&&o?t.slice(0,-1)+(S?"r":"l"):t,dir:p,next:x,entry:v,exitPt:g,path:b,ox:M,oy:_,bx:f[0]-u/2,by:f[1]-d/2,bw:u,bh:d,level:r+(h?e.drop:0),drop:e.drop,len:e.len,inlet:h,outlet:m,label:h?"Einlauf "+h:"Auslauf "+m}}function s_(t){const{mesh:e,offset:n}=t.def,{bw:i,bh:r}=t,s=new Set;for(let l=0;l<e.length;l+=3){if(e[l+2]>1)continue;const c=Math.floor(e[l]/16+n[0]),f=Math.floor(e[l+1]/16+n[1]);c>=0&&c<i&&f>=0&&f<r&&s.add(f*i+c)}const a=[];for(let l=1;l<=r-3;l++)for(let c=1;c<=i-3;c++)[0,1,i,i+1].every(f=>s.has(l*i+c+f))&&a.push([c,l]);const o=[];for(;o.length<4&&a.length;){const l=([f,u])=>Math.min(...(o.length?o:[[i/2-1,r/2-1]]).map(([d,h])=>(f-d)**2+(u-h)**2));a.sort((f,u)=>l(u)-l(f));const c=a.shift();o.every(([f,u])=>Math.abs(f-c[0])>=2||Math.abs(u-c[1])>=2)&&o.push(c)}return o.map(([l,c])=>[t.bx+l,t.by+c])}const Wr=([t,e],n,i)=>[t+[1,0,-1,0][n]*i,e+[0,1,0,-1][n]*i],gp=t=>(t+2)%4,pg=["s2","s4","s8","c2l","c2r","c4l","c4r","x2","w6"],mg=["r2","r4","r8","cr4l","cr4r","wr6"];function v1(t,e,n,i,r,s){const a=gp(i),o=Wr(n,(i+1)%4,s.inlet?-4:4),l=s.inlet?o:n,c=s.inlet?n:o,[f,u]=Wr(l,(i+3)%4,1),d=Wr(Wr(l,i,3),(i+1)%4,2),h=i*90-90;return{k:t,def:e,entry:l,exitPt:c,dir:i,next:a,ox:f,oy:u,bx:d[0]-3,by:d[1]-3,bw:6,bh:6,level:r+(s.inlet?e.drop:0),drop:e.drop,len:e.len,inlet:s.inlet,outlet:s.outlet,label:s.inlet?"Einlauf "+s.inlet:"Auslauf "+s.outlet,path:[{line:[l,Wr(l,i,3)]},{arc:{c:d,r:2,a0:h,a1:h+180}},{line:[Wr(c,i,3),c]}]}}function Uu(t,e,n,i,r,s){if(t==="w6"||t==="wr6")return v1(t,e[t],n,i,r,s);const a=xo(t,e[t],n,i,r,s);return a.def=e[a.k],a}function gg(t,e,n){const i=a=>xo(a,{...e[a],drop:1},t.pos,t.dir,t.z,t),r=i("c2l"),s=i("c2r");return r.k="switch",r.def={...e.c2l,name:"Weiche",inv:"switch",drop:1,color:"#f97316",shape:"c2l"},r.fork={next:s.next,path:s.path,exitPt:s.exitPt,def:{...r.def,shape:"c2r"}},r.goals=[t.outlet,n],r}function ku(t,e){t.pos=t.inlet?e.entry:e.exitPt,t.dir=t.inlet?gp(e.dir):e.next,t.z+=t.inlet?e.drop:-e.drop,t.path.push(e)}function a_({formats:t,wr6Stock:e,part:n,inputs:i,outputs:r,edges:s,hub:a,cap:o,need:l,limits:c,defs:f,rng:u,style:d,grid:h,plates:m}){const v=Math.min(m,h<20?1:h<30?2:3),g=v*20,p=28;if(!t||!v||a.bw+8>g||a.bh+8>p||!i.length||!r.length)return;const x=!!a.factory,S=x?0:Math.min(r.length,o("switch"),o("terminal")-r.length);if(S+Number(x)<l("switch"))return;const E=d==="rasant",b=d==="kurvenreich",M=x?[[0,0]]:s_({...a,bx:0,by:0});let _,w=-1/0;for(let P=0;P<(x?36:145);P++){let at=function(q){if(q===ce.length)return!0;const{a:fe}=ce[q],Ge=Math.max(fe.path.length+2,pe-(fe.inlet?3:fe.parent?5:fe.path.length>1?3:0)),ke=fe.inlet?Math.min(Ge-2,v+1+(E?1:0)):fe.z,nt=new Set;for(let Ye=0;Ye<ke;Ye++)nt.add(fe.inlet?Ge-1-Math.round(Ye*(Ge-2)/(ke-.6)):fe.path.length+Math.floor((Ye+.32)*(Ge-fe.path.length)/ke));const $e=[],rt=[],gt=ce.slice(q+1).map(({a:Ye})=>Wr(Ye.pos,Ye.dir,1)),xt=fe.inlet?fe.inlet<=$?"start":"s2":"end";for(let Ye=0;Ye<2&&Ce>0;Ye++){let z=function(J,Be,Ke,me){if(--ct<0||--Ce<0)return!1;const ut=me===Ge,Le=me>=5&&(fe.inlet?Ke>=fe.z+2:Ke===0),Fe=ut?[xt]:[...nt.has(me)?fe.inlet?[...mg,...pg]:mg:pg,...Le?[xt]:[]],L=[],T=H.tunnel||0;for(const[j,se]of Fe.entries()){const ae=ut||Le&&j===Fe.length-1,ge=f[se].inv||"terminal";if((H[ge]||0)>=o(ge))continue;const I=Uu(se,f,J,Be,Ke,fe);if(gt.some(([Se,F])=>Se+1>I.bx&&Se-1<I.bx+I.bw&&F+1>I.by&&F-1<I.by+I.bh))continue;const X=I.next!==I.dir,Y=(se==="x2"?-.45:0)+(nt.has(me)&&!I.drop?-2:0)+(X?b?.24:E?-.12:.06:0)+(se.startsWith("w")?-.02:0)+(se==="s8"?fe.inlet?.3:-.2:0)+((H[ge]||0)<l(ge)?4:0);let ue=0;if(fe.inlet){const Se=G();if(!k(I))continue;ue=I.crossing*.75+((H.tunnel||0)>T?1:0),V(Se)}L.push({q:I,stop:ae,s:ae?-1:u()+Y+ue})}L.sort((j,se)=>se.s-j.s);for(const{q:j,stop:se}of L){const ae=G();if(!k(j))continue;rt.push(j);const ge=se||z(fe.inlet?j.entry:j.exitPt,fe.inlet?gp(j.dir):j.next,Ke+(fe.inlet?j.drop:-j.drop),me+1);if(se){fe.inlet&&xt==="s2"&&(j.openStart=!0,j.label="Offener Start "+fe.inlet);const I=rt.length+rt.reduce((X,Y)=>X+6*Y.crossing+ +(Y.depth>1)+(Y.k.startsWith("w")?1:0)+Y.len*.04,0)+2*(H.tunnel||0);$e.push({path:[...rt],value:I})}if(rt.pop(),V(ae),ge)return!0;if(Ce<0)break}return!1},ct=35;z(fe.pos,fe.dir,fe.z,fe.path.length)}for(const Ye of $e.sort((ct,z)=>z.value-ct.value)){const ct=G();if(Ye.path.every(z=>k(z))&&(fe.tail=Ye.path,at(q+1)))return!0;if(V(ct),Ce<0)break}return!1};const A=x?v+1:v>=3?2:1,N=P%3?0:Math.floor(u()*5)*2-4,R=g/2-Math.floor(a.bw/2)+N,D=p/2-Math.floor(a.bh/2),B={...a,ox:R,oy:D,bx:R,by:D,base:A,level:a.level+A};x&&Object.assign(B,gg({pos:[R,D+1],dir:0,z:A+1,outlet:1},f,2),{label:"Zentrale Weiche",outlet:void 0});const O=M.map(([q,fe])=>[q+R,fe+D]),U=r_(g,p,B,o),{used:H,place:k,mark:G,rollback:V}=U;if(!O.length||!O.every(q=>U.pad(q,A)))continue;const Q=x?0:Math.max(l("switch"),Math.min(S,P%8===7?1:2)),oe=Math.floor(u()*r.length),ne=[...r.map((q,fe)=>({p:q,outlet:fe+1})),...i.map((q,fe)=>({p:q,inlet:fe+1}))].map(q=>({...q,path:[],pos:[R+q.p.xy[0],D+q.p.xy[1]],dir:q.p.dir,z:q.p.level+A})),$=Math.min(i.length,o("terminal")-r.length-Q),le=[];let re=!1;for(const q of ne){const fe=q.outlet&&(q.outlet-1+oe)%r.length<Q,ke=(fe?["s4","s8","s2"]:u()<.5?["s4","s2"]:["s2","s4"]).map(nt=>Uu(nt,f,q.pos,q.dir,q.z,q)).find(nt=>k(nt,!0));if(!ke){re=!0;break}if(ke.connector=!0,ku(q,ke),fe){const nt=r.length+1+le.length,$e=gg(q,f,nt);if(!k($e)){re=!0;break}ke.goals=$e.goals,ku(q,$e),le.push({outlet:nt,pos:$e.fork.exitPt,dir:$e.fork.next,z:q.z,path:[],parent:q.outlet})}}if(re)continue;ne.push(...le);for(const q of ne){if(q.inlet||!q.parent&&q.path.length===1)continue;const Ge=["s2","s4"].map(ke=>Uu(ke,f,q.pos,q.dir,q.z,q)).find(ke=>k(ke));Ge&&ku(q,Ge)}const pe=x?v*6+5-P%3:v*5+1-P%3,ce=ne.map(q=>({a:q,priority:(q.inlet?P%4===0?-3:P%4===1?0:3:q.dir%2?-.25:0)+u()})).sort((q,fe)=>q.priority-fe.priority);let Ce=640;if(!at(0))continue;ne.sort((q,fe)=>(q.outlet||1e3+q.inlet)-(fe.outlet||1e3+fe.inlet));const Ae=q=>q.path.concat(q.tail),ze=[...ne.filter(q=>q.outlet).flatMap(Ae),B,...ne.filter(q=>q.inlet).flatMap(q=>Ae(q).reverse())];for(const[q,fe]of[[9,!0],[14,!0],[9,!1],[14,!1],[0,!1]]){const Ge=_1(ze,B,O,g,p,o,l,f,q,fe);if(!Ge)continue;const{pieces:ke,space:nt,risk:$e}=Ge,{used:rt}=nt,gt=rt.tunnel||0;let xt=gt;for(const T of ke)xt<l("tunnel")&&T.def.tun&&!T.tunnel&&(T.tunnel=!0,xt++);const Ye={...rt,[n.id]:1};if(delete Ye.tunnel,(Ye.wr6||0)>Math.ceil((e??1/0)/2))continue;const ct={...Ye,tunnel:xt,kugeln:1};if(Object.keys(c).some(T=>T!=="bricks"&&((ct[T]||0)<l(T)||(ct[T]||0)>o(T))))continue;const z=s.flatMap(T=>[T,...le.filter(j=>j.parent===T.outlet).map(j=>({...T,outlet:j.outlet,via:j.parent}))]),J=z.map(T=>1+ke.filter(j=>{var se;return!j.factory&&(j.inlet===T.inlet||j.outlet===T.outlet||((se=j.goals)==null?void 0:se.includes(T.outlet)))}).length);if(!J.length)continue;const Be=ke.reduce((T,j)=>T+(j.crossing||0),0),Ke=ke.filter(T=>T.next!==void 0&&T.next!==T.dir&&!T.fork).length,me=ke.filter(T=>T.k!==B.k&&!T.fork&&T.drop).length,ut=Math.min(...J),Le=Math.max(...J),Fe=10*fe-2*$e+4*ut+J.reduce((T,j)=>T+j,0)/J.length+Be*9+gt*10+ke.filter(T=>T.depth>1).length+Q*18+(rt.w6||0)+(rt.wr6||0)+Ke*(b?.3:.06)+ke.length*.6;if(Fe<=w)continue;const L={ok:!0,network:{factory:x,layered:!0,feet:O.length,inputs:i.length,outputs:r.length+Q,edges:z,plates:v},pieces:ke,used:Ye,towers:nt.towers,startLevel:Math.max(...ke.map(T=>T.level)),bbox:[0,0,g,p],name:n.name+" · Mehrstöckig",tun:xt,stats:{turns:Ke,slides:me,crossings:Be,structural:gt,min:ut,max:Le,trackUsed:ke.length-Ye.terminal}};nu(L,t,l("bricks"),o("bricks"))&&(_=L,w=Fe)}}return _}const Fu={s2:"r2",s4:"r4",s8:"r8",w6:"wr6",c4l:"cr4l",c4r:"cr4r"};function _1(t,e,n,i,r,s,a,o,l,c){var g,p,x,S,E;const f=r_(i,r,e,s);if(!n.every(b=>f.pad(b,e.base+Number(c))))return;const u=t.map(b=>{if(b===e)return{...b};const M={...b};return delete M.shift,delete M.tunnel,delete M.bearing,M}),d={};for(const b of u)d[b.def.inv]=(d[b.def.inv]||0)+1;if(c){const b=new Map;for(const w of u)w.outlet&&!w.goals&&(b.has(w.outlet)||b.set(w.outlet,[]),b.get(w.outlet).push(w));const M=new Set;for(const w of b.values()){let P=0,A=-1,N;for(let R=0;R<w.length;R++){const D=w[R],B=(g=o[Fu[D.k]])==null?void 0:g.inv;if(D.drop){P=0;continue}if(!D.connector&&B&&d[D.def.inv]>a(D.def.inv)&&(d[B]||0)<s(B)){let O=0;for(let H=R+1;H<w.length&&!w[H].drop;H++)O+=w[H].len;const U=Math.min(P,O)*2+D.len;U>A&&(A=U,N=D)}P+=D.len}if(!N)return;M.add(N),d[N.def.inv]--,N.k=Fu[N.k],N.def=o[N.k],N.drop=1,d[N.def.inv]=(d[N.def.inv]||0)+1}const _=new Set;for(const w of u)(w.inlet||w.k===e.k||!_.has(w.outlet))&&w.level++,M.has(w)&&_.add(w.outlet);u.find(w=>w.k===e.k).base++}let h,m=0,v=0;for(let b=u.length-1;b>=0;b--){const M=u[b];if(!M.inlet)break;const _=(h==null?void 0:h.inlet)!==M.inlet;_&&(m=0);const w=M.def.inv,P=Fu[M.k],A=(p=o[P])==null?void 0:p.inv,N=((x=u[b-1])==null?void 0:x.inlet)!==M.inlet,R=((S=u[b-2])==null?void 0:S.inlet)!==M.inlet;l&&!_&&!N&&P&&!M.openStart&&d[w]>a(w)&&(d[A]||0)<s(A)&&(!(M.k==="c4l"||M.k==="c4r")||!((E=u[b-1])!=null&&E.drop))&&(m+M.len>l||R&&m>4)&&(d[w]--,d[A]=(d[A]||0)+1,M.k=P,M.def=o[P],M.drop=M.def.drop),M.level=(_?M.level-M.drop:h.level)+M.drop,m=M.drop?0:m+M.len,N&&(v+=Math.max(0,m-3)*4),v+=Math.max(0,m-14),h=M}for(const b of u.slice().sort((M,_)=>M.level-_.level))if(b.k!==e.k&&!f.place(b,b.connector))return;for(const b of u)b.outlet&&((h==null?void 0:h.outlet)!==b.outlet&&(m=0),m=b.drop?0:m+b.len,v+=Math.max(0,m-13),h=b);return{pieces:u,space:f,risk:v}}const xg=[[1,0],[0,1],[-1,0],[0,-1]],Ya=([t,e],n,i)=>[t+xg[n][0]*i,e+xg[n][1]*i],Pc=t=>(t+2)%4;function S1({formats:t,part:e,inputs:n,outputs:i,edges:r,hub:s,cap:a,need:o,limits:l,defs:c,rng:f,style:u,grid:d,plates:h}){const m=O=>({error:O}),v=t?Object.values(t).reduce((O,U)=>O+U,0):a("bricks"),g=n.length+i.length;if(a("terminal")<g)return m("Mehrstöckig braucht "+g+" Start- und Zielstücke. Bitte Bestand und Höchstmenge prüfen.");if(!h)return m("Mehrstöckig braucht mindestens eine große Grundplatte (20 × 28 Noppen).");const p=Math.min(h,d<20?1:d<30?2:3),x=p*20,S=28;if(s.bw+8>x||s.bh+8>S)return m("Für das Druckteil fehlen freie Ränder. Bitte eine größere Bahn wählen.");const E=p===3?2:1,b=x/2-Math.floor(s.bw/2),M=S/2-Math.floor(s.bh/2);Object.assign(s,{ox:b,oy:M,bx:b,by:M,base:E,level:s.level+E});const _=s_(s);if(_.length<1)return m("Keine tragende 2×2-Fläche an der Unterseite erkannt. Bitte den einfachen Aufbau verwenden.");const w=[...i.map((O,U)=>({p:O,outlet:U+1})),...n.map((O,U)=>({p:O,inlet:U+1}))],P=u==="rasant",A=u==="kurvenreich",N=["s2","s4","s8","c2l","c2r","c4l","c4r","x2"],R=["r2","r4","r8","cr4l","cr4r"];let D,B=-1;for(let O=0;O<48||!D&&O<110;O++){let Q=function(q,fe){fe>0&&(k.push({cell:q,h:fe,width:2}),G+=fe)},oe=function(q,fe){const{bx:Ge,by:ke,bw:nt,bh:$e,level:rt,drop:gt,entry:xt,exitPt:Ye,dir:ct,next:z}=q,J=q.def=c[q.k],Be=J.inv||"terminal";if(Ge<0||ke<0||Ge+nt>x||ke+$e>S||rt<gt||(U[Be]||0)>=a(Be))return;const Ke=[],me=new Set;for(let L=Ge;L<Ge+nt;L++)for(let T=ke;T<ke+$e;T++){if(!fe&&L>=b&&L<b+s.bw&&T>=M&&T<M+s.bh)return;const j=T*x+L,se=H[j];if(se){const ae=ct%2?T-ke:L-Ge;if(q.k!=="s8"||ae<2||ae>=6||rt-se.level<3||se.crossing||se.dir%2===ct%2||se.next!==se.dir||se.k==="end"||se.k==="start")return;me.add(se)}Ke.push([j,se])}const ut=k.length,Le=G,Fe=(L,T)=>Q(L.map(j=>j-1),T);if(Fe(Ya(xt,ct,1),rt),(J.blk[2]>=8||ct!==z&&J.blk[2]>=4)&&Fe(Ya(Ye,Pc(z),1),rt-gt),G>v){G=Le,k.length=ut;return}q.crossing=me.size;for(const[L]of Ke)H[L]=q;return U[Be]=(U[Be]||0)+1,()=>{for(const[L,T]of Ke)H[L]=T;--U[Be]===0&&delete U[Be],k.length=ut,G=Le}};const U={[e.id]:1},H=new Array(x*S),k=[];let G=0,V=!0;for(const q of _)Q(q,E);const ne=w.map(q=>({...q,path:[],pos:[b+q.p.xy[0],M+q.p.xy[1]],dir:q.p.dir,z:q.p.level+E}));for(const q of ne){for(const fe of f()<.5?["s4","s2"]:["s2","s4"]){const Ge=xo(fe,c[fe],q.pos,q.dir,q.z,q);if(oe(Ge,!0)){q.path.push(Ge),q.pos=q.inlet?Ge.entry:Ge.exitPt;break}}if(!q.path.length){V=!1;break}}if(!V)continue;const $=Math.max(4,p*5-Math.floor(O/10));for(const q of ne){let $e=function(rt,gt,xt,Ye){if(--nt<0)return!1;const ct=Ye===fe?[q.inlet?"start":"end"]:ke.has(Ye)?R:N,z=[];for(const J of ct){const Be=c[J],Ke=Be.inv||"terminal";if((U[Ke]||0)>=a(Ke))continue;const me=xo(J,Be,rt,gt,xt,q),ut=J.startsWith("c"),Le=(ut?A?.21:P?-.12:.12:0)+(J==="s8"&&q.inlet?.24:0)+(J==="x2"?.06:0)+(Be.blk[2]===4&&ut?-.17:0);z.push({q:me,s:f()+Le+((U[Ke]||0)<o(Ke)?3:0)})}z.sort((J,Be)=>Be.s-J.s);for(const{q:J}of z){const Be=oe(J,!1);if(Be){if(q.path.push(J),Ye===fe||$e(q.inlet?J.entry:J.exitPt,q.inlet?Pc(J.dir):J.next,xt+(q.inlet?J.drop:-J.drop),Ye+1))return!0;if(q.path.pop(),Be(),nt<0)break}}return!1};const fe=Math.max(4,$-(q.inlet?3:0)),Ge=q.inlet?Math.min(fe-2,p+(P?2:0)):q.z;if(Ge>fe-1){V=!1;break}const ke=new Set;for(let rt=0;rt<Ge;rt++)ke.add(q.inlet?fe-1-Math.round(rt*(fe-2)/(Ge-.7)):1+Math.floor((rt+.4)*(fe-1)/Ge));let nt=180;if(!$e(q.pos,q.dir,q.z,1)){V=!1;break}}if(!V)continue;const le=[...ne.filter(q=>q.outlet).flatMap(q=>q.path),s,...ne.filter(q=>q.inlet).flatMap(q=>q.path.reverse())],re=le.reduce((q,fe)=>q+(fe.crossing||0),0),pe=(U.c2||0)+(U.c4||0)+(U.cr4||0),ce=le.filter(q=>q.def.tun),Ce=Math.min(a("tunnel"),ce.length,Math.max(o("tunnel"),Math.floor(le.length/6))),at={...U,bricks:G,tunnel:Ce,kugeln:1};if(Object.keys(l).filter(q=>!t||q!=="bricks").some(q=>(at[q]||0)<o(q)||(at[q]||0)>a(q)))continue;const Ae=le.length+Math.min(re,6)*3+pe*(A?.3:.06)+G/200;if(Ae<=B)continue;for(let q=0;q<Ce;q++)ce[Math.floor(q*ce.length/Ce)].tunnel=!0;const ze={ok:!0,network:{feet:_.length,inputs:n.length,outputs:i.length,edges:r,plates:p},pieces:le,used:U,towers:k,bricks:G,startLevel:Math.max(...le.map(q=>q.level)),bbox:[0,0,x,S],name:e.name+" · Mehrstöckig",tun:Ce,stats:{turns:pe,slides:le.filter(q=>q!==s&&q.drop).length,crossings:re,trackUsed:le.length-g}};o("bricks")||y1(ze),!(t&&!nu(ze,t,o("bricks"),a("bricks")))&&(B=Ae,D=ze)}return D||m("Kein mehrstöckiger Plan passt. Prüfe Stützen, Pflichtmengen und Grundplatten oder wähle eine andere Größe.")}function y1(t){var n;const e=t.pieces;for(let i=0;i<e.length;i++){const r=e[i];if(!r.outlet||r.k!=="s8"||r.level===0)continue;let s=i+1;for(;["s2","s4","s8"].includes((n=e[s])==null?void 0:n.k);)s++;const a=e[s];if((a==null?void 0:a.k)!=="r4"||s-i<3)continue;const o=e.slice(i,s+1),l=h=>Ya(h.entry,h.dir,1).map(m=>m-1),c=o.flatMap(h=>h.k==="s8"?[l(h),Ya(h.exitPt,Pc(h.dir),1).map(m=>m-1)]:[l(h)]);t.towers=t.towers.filter(h=>!c.some(([m,v])=>h.cell[0]===m&&h.cell[1]===v));let f=r.entry,u=r.level;const d=[a,...o.slice(1,-1),r];for(const[h,m]of d.entries()){const v=xo(m.k,m.def,f,r.dir,u,r);v.def=m.def,v.tunnel=m.tunnel,u&&(t.towers.push({cell:l(v),h:u,width:2}),v.k==="s8"&&t.towers.push({cell:Ya(v.exitPt,Pc(v.dir),1).map(g=>g-1),h:u,width:2})),e[i+h]=v,f=v.exitPt,u-=v.drop}i=s}t.bricks=t.towers.reduce((i,r)=>i+r.h,0)}function M1(t){const e=a_(t);return e||(t.need("switch")?{error:"Keine passende Weichenverzweigung gefunden. Prüfe Platz, Ziele und Mindestmengen."}:S1(t))}const vg=[[1,0],[0,1],[-1,0],[0,-1]],Yr=([t,e],n,i)=>[t+vg[n][0]*i,e+vg[n][1]*i];function o_(t){const{w:e,h:n}=t.graph;return{inv:t.id,name:t.name,color:"#9333ea",size:e+"×"+n,shape:"network",blk:[0,0,e,n],drop:t.drop,len:0,mesh:t.mesh,offset:[(e-t.dims[0]/16)/2,(n-t.dims[1]/16)/2]}}function Ou(t,e,n,i,r,s){var g;const a=e.blk[2],o=((g=e.exit)==null?void 0:g[2])||0,l=Yr(n,i,a/2),c=(i+o)%4,f=Yr(l,c,a/2),[u,d]=Yr(n,(i+3)%4,1),h=i%2?2:a,m=i%2?a:2,v=o?[{arc:{c:Yr(n,c,1),r:1,a0:i*90+(o===1?-90:90),a1:i*90}}]:[{line:[n,f]}];return{k:t,def:e,dir:i,ox:u,oy:d,level:r,bx:l[0]-h/2,by:l[1]-m/2,bw:h,bh:m,len:e.len,drop:e.drop,label:s,entry:n,exitPt:f,path:v,next:c}}function _g(t,e,n,i,r,s,a,o){const l=N=>({error:N}),c=N=>{var R;return Math.min(e[N]??0,((R=n[N])==null?void 0:R.max)??1/0)},f=N=>{var R;return((R=n[N])==null?void 0:R.min)??0},{w:u,h:d,ports:h,routes:m}=t.graph,v=h.filter(N=>N.role==="in"),g=h.filter(N=>N.role==="out");if(!t.mesh||t.pending)return l("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");for(const[N,R]of Object.entries(n))if(![R.min??0,R.max??0].every(D=>Number.isSafeInteger(D)&&D>=0)||f(N)>c(N))return l("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");if(c(t.id)<1||c("terminal")<g.length||c("kugeln")<1)return l("Für dieses Teil werden "+g.length+" Ziele und eine Kugel benötigt.");const p=Math.max(i,u+8),x=Math.max(i,d+8),S=Math.floor((p-u)/2),E=Math.floor((x-d)/2),b=o_(t),M=Math.max(...v.map(N=>N.level))+1,_={k:t.id,def:b,dir:0,ox:S,oy:E,bx:S,by:E,bw:u,bh:d,level:M-1,drop:t.drop,len:0,path:[],label:"Druckteil"},w=N=>[S+N.xy[0],E+N.xy[1]],P=m.filter(N=>h[N.from].role==="in"&&h[N.to].role==="out").map(N=>({...N,inlet:v.findIndex(R=>R.id===N.from)+1,outlet:g.findIndex(R=>R.id===N.to)+1})),A=mf(a==null?void 0:a.counts);if(a!=null&&a.multi)return M1({formats:A,wr6Stock:e.wr6,part:t,inputs:v,outputs:g,edges:P,hub:_,cap:c,need:f,limits:n,defs:r,rng:s,style:o,grid:i,plates:a.plates});for(let N=0;N<160;N++){let U=function(ne,$=!1){const{bx:le,by:re,bw:pe,bh:ce}=ne,Ce=ne.def.inv||"terminal";if((B[Ce]||0)>=c(Ce)||le<0||re<0||le+pe>p||re+ce>x)return!1;const at=[];for(let Ae=le;Ae<le+pe;Ae++)for(let ze=re;ze<re+ce;ze++){const q=Ae+","+ze;if(O.has(q)||!$&&Ae>=S&&Ae<S+u&&ze>=E&&ze<E+d)return!1;at.push(q)}return at.forEach(Ae=>O.add(Ae)),B[Ce]=(B[Ce]||0)+1,R.push(ne),!0},H=function(ne,$,le){const re=ne.map(pe=>({k:pe,score:s()+((B[r[pe].inv]||0)<f(r[pe].inv)?2:0)})).sort((pe,ce)=>ce.score-pe.score);for(const{k:pe}of re){const ce=$(pe,r[pe]);if(U(ce,le))return ce}};const R=[],D=[],B={[t.id]:1},O=new Set;let k=!0;for(const[ne,$]of g.entries()){let le=w($),re=$.dir,pe=$.level;const ce=Math.max(1,pe)+(N>100?0:Math.floor(s()*(i<20?2:4)));for(let Ce=0;Ce<ce;Ce++){const at=pe?["r2","r4","r8"]:["s2","s4","s8"];Ce>0&&!pe&&at.push("c2l","c2r");const Ae=H(at,(ze,q)=>Ou(ze,q,le,re,pe,"Auslauf "+(ne+1)),Ce===0);if(!Ae){k=!1;break}Ae.outlet=ne+1,pe&&D.push({cell:Yr(le,re,1).map(ze=>ze-1),h:pe,width:2}),le=Ae.exitPt,re=Ae.next,pe-=Ae.drop}if(!k||pe||!U(Ou("end",r.end,le,re,0,"Ziel "+(ne+1)))){k=!1;break}R.at(-1).outlet=ne+1}if(!k)continue;R.push(_);for(const[ne,$]of v.entries()){const le=w($),re=H(["r2","r4","r8"],(pe,ce)=>Ou(pe,ce,Yr(le,$.dir,ce.len),($.dir+2)%4,$.level+1,"Einlauf "+(ne+1)),!0);if(!re){k=!1;break}re.inlet=ne+1;for(const pe of re.len===2?[1]:[1,re.len-1]){const ce=Yr(le,$.dir,pe);($.level||pe===re.len-1)&&D.push({cell:ce.map(Ce=>Ce-1),h:$.level+(pe===re.len-1?1:0),width:2})}}if(!k)continue;let G=0;for(const ne of R)ne.def.tun&&G<f("tunnel")&&(ne.tunnel=!0,G++);const V=D.reduce((ne,$)=>ne+$.h,0),Q={...B,bricks:V,kugeln:1,tunnel:G};if(Object.keys(n).filter(ne=>!A||ne!=="bricks").some(ne=>(Q[ne]||0)<f(ne)||(Q[ne]||0)>c(ne)))continue;const oe={ok:!0,network:{inputs:v.length,outputs:g.length,edges:P},pieces:R,used:B,towers:D,bricks:V,startLevel:M,bbox:[0,0,p,x],name:t.name+" · "+g.length+" Ziele",tun:G,stats:{turns:B.c2||0,slides:R.filter(ne=>ne!==_&&ne.drop).length,crossings:0,trackUsed:R.length-g.length}};if(!A||nu(oe,A,f("bricks"),c("bricks")))return oe}return l("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.")}const E1={straight:"Gerade",c2l:"Links 2×2",c2r:"Rechts 2×2",c4l:"Links 4×4",c4r:"Rechts 4×4",w6:"Kehre 6×6"};function l_({id:t,name:e,shape:n,length:i,drop:r,extra:s,mesh:a,channel:o}){if(o)return{...o,inv:t,name:e,color:"#9333ea",shape:n,mesh:a,size:o.blk.slice(2).join("×"),w:1.6,tun:!1,drop:r,extra:s};if(!/^print_[a-z0-9_-]+$/i.test(t)||!e.trim()||!Object.hasOwn(E1,n))throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");const l=(f,u,d)=>Number.isInteger(f)&&f>=u&&f<=d;if(!l(i,2,24)||!l(r,0,3)||!l(s,0,6))throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");const c=n==="straight"?{blk:[0,0,i,2],exit:[i,0,0],len:i,path:[{line:[[0,.5],[i,.5]]}]}:_n.pieces[n];return{...c,inv:t,name:e.trim(),color:"#9333ea",shape:n,mesh:a,size:c.blk.slice(2).join("×")+(r?" ↓"+r:""),w:1.6,tun:!1,drop:r,extra:s}}function w1(t,{parts:e=[],limits:n={}},i){var f,u;const r=e.map(l_),s={..._n.pieces};for(const d of r){if(s[d.inv])throw Error("Doppelte Druckteil-Kennung.");s[d.inv]=d}for(const d of Object.keys(s))s[d]=T1(d,s[d]);const a={},o={};let l=0,c=0;for(const{inv:d,name:h}of[..._n.partRows,...r]){const m=t[d]??0,{min:v=0,max:g=m}=n[d]||{};if(![m,v,g].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error(h+" braucht ganze Stückzahlen ab null.");if(a[d]=Math.min(m,g),v>a[d])throw Error(h+" benötigt mindestens "+v+". Verfügbar und erlaubt sind "+a[d]+".");v&&(o[d]=v);const p=((f=Object.values(s).find(x=>x.inv===d))==null?void 0:f.drop)||0;l+=v*p,c+=a[d]*p}if(a.terminal<2||o.terminal>2)throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");if(!a.kugeln||o.kugeln>1)throw Error("Die Planung verwendet genau eine Kugel.");if(l>i)throw Error("Die Pflichtteile brauchen "+l+" Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");if(o.tunnel>Object.values(s).filter(d=>d.tun).reduce((d,h)=>d+a[h.inv],0))throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");return{defs:s,custom:r,inv:a,min:o,availableDrop:c,requiredDrop:l,brickCap:((u=n.bricks)==null?void 0:u.max)===void 0&&!o.bricks?1/0:a.bricks}}function b1(t,{min:e,brickCap:n}){const i={...t.used,tunnel:t.tun,bricks:t.bricks,kugeln:1};return t.bricks<=n&&Object.entries(e).every(([r,s])=>(i[r]||0)>=s)}function T1(t,e){var s;const n=e.blk[2],i=(s=e.exit)==null?void 0:s[2],r={...e,centered:!0};if(e.offset){const a=structuredClone(e.path);a[0].line[0]=[0,1];const[o,l]=e.exit;return a.at(-1).line[1]=[o+[0,-1,0,1][i],l+[1,0,-1,0][i]],{...r,path:a}}if(i===1||i===3){const a=i===3;return{...r,blk:[0,a?2-n:0,n,n],exit:a?[n-2,2-n,3]:[n,n,1],path:[{arc:{c:[0,a?2-n:n],r:n-1,a0:a?90:-90,a1:0}}]}}return i===2?{...r,path:[{line:[[0,1],[3,1]]},{arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]}:{...r,path:[{line:[[t==="start"?1:0,1],[t==="end"?1:n,1]]}]}}const vo=[[1,0],[0,1],[-1,0],[0,-1]],_o=[[0,1],[-1,0],[0,-1],[1,0]],en=(t,e,n)=>[n[0]+t[0]*vo[e][0]+t[1]*_o[e][0],n[1]+t[0]*vo[e][1]+t[1]*_o[e][1]],Sg=(t,e)=>{const n=Math.PI/180;return[t.c[0]+Math.cos(e*n)*t.r,t.c[1]+Math.sin(e*n)*t.r]},xp=(t,e)=>(t+e+4)%4,A1=(t,e)=>Math.abs(t[0]-e[0])+Math.abs(t[1]-e[1]);function c_(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function u_(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}const vf=(t,e)=>e[Math.floor(t()*e.length)],R1=(t,e)=>{for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1)),r=t[n];t[n]=t[i],t[i]=r}},mr=_n.pieces,So=_n.colors,_f=_n.sizes,C1=_n.styles,tn=_n.presets,Sf=_n.partRows,yf=["s2","s4","s8","c2r","c2l","c4r","c4l","w6","x2","r2","r4","r8","cr4r","cr4l","wr6"],Mf=t=>t.drop?"slide":t.exit&&t.exit[2]?"turn":"straight",P1=["Turbo","Blitz","Raketen","Achter","Schlangen","Kometen","Donner","Piraten","Drachen","Wirbel","Galaxie","Flink"],N1=["loop","schuss","schlange","sturzflug","kurve","sprint","tornado","sprung","wirbel","flitzer","rutsche","achterbahn"];function jr(t,e,n,i,r,s,a,o){const l=vo[i],c=_o[i],f=t.blk[0],u=t.blk[1],d=t.blk[2],h=t.blk[3];if(r-t.drop<0)return null;const m=[];for(let p=0;p<d;p++)for(let x=0;x<h;x++){const S=[e+(f+p)*l[0]+(u+x)*c[0],n+(f+p)*l[1]+(u+x)*c[1]],E=S[0]+l[0]+c[0],b=S[1]+l[1]+c[1];if(Math.min(S[0],E)<0||Math.max(S[0],E)>a||Math.min(S[1],b)<0||Math.max(S[1],b)>o)return null;m.push(Math.min(S[0],E)+","+Math.min(S[1],b))}const v=Array.from({length:1+t.drop+(t.extra||0)},(p,x)=>r-t.drop+x);let g=0;for(const p of m){const x=s.get(p);if(!x)continue;let S=!1,E=!1;for(const b of x){for(const M of v){const _=Math.abs(b-M);if(_<2){E=!0;break}_>=2&&(S=!0)}if(E)break}if(E)return null;S&&(g=1)}return{cells:m,levels:v,crossing:g}}const D1=(t,e,n,i,r)=>t===0?i-e:t===1?r-n:t===2?e:n;function L1(t,e,n,i,r,s,a){const o=(a==null?void 0:a.defs)||_n.pieces,l=a?yf.concat(a.custom.map(O=>O.inv)):yf,c=(a==null?void 0:a.min)||{},f=e.grid,u=e.grid,d=new Map,h={},m=[];let v=0,g=0,p=0,x=r,S=0,E=0,b="start",M="start",_=0;const w=Math.max(5,Math.min(22,Math.round(s*3.2/r))),P=[];for(let O=0;O<r;O++)P.push(w-2+Math.floor(t()*5));const A=2+Math.floor(t()*5),N=Math.max(8,Math.floor(s*.35)),R=(O,U)=>{const H=o[O];for(const k of U.cells){let G=d.get(k);G||d.set(k,G=new Set);for(const V of U.levels)G.add(V)}if(h[H.inv||"terminal"]=(h[H.inv||"terminal"]||0)+1,m.push({k:O,ox:v,oy:g,dir:p,level:x,drop:H.drop,len:H.len,crossing:U.crossing,def:H}),b=O,M=Mf(H),E=Math.max(E,S),S=H.drop?0:S+H.len,H.drop&&_++,x-=H.drop,H.exit){const k=en([H.exit[0],H.exit[1]],p,[v,g]);v=k[0],g=k[1],p=xp(p,H.exit[2])}return!0};let D=!1;for(let O=0;O<30&&!D;O++){v=3+Math.floor(t()*(f-6)),g=3+Math.floor(t()*(u-6)),p=Math.floor(t()*4);const U=jr(o.start,v,g,p,x,d,f,u);if(!U)continue;const H=en([2,0],p,[v,g]);jr(o.s2,H[0],H[1],p,x,d,f,u)&&(R("start",U),D=!0)}if(!D)return null;let B=0;for(;;){if(B++,B>240)return null;const O=m.length;if(x===0&&S>=A){if(O<N)return null;const ne=(h.terminal||0)<(i.terminal||0)?jr(o.end,v,g,p,0,d,f,u):null;if(ne)return R("end",ne),{pieces:m,used:h,occ:d,maxFlat:E,startLevel:r};if(O>=s)return null}if(x===0&&S>=A+8||O>=s+10)return null;const U=[],H=x>0?Math.max(2,P[Math.min(_,r-1)]):2,k=Math.max(.05,Math.min(1,D1(p,v,g,f,u)/10));for(const ne of l){const $=o[ne];if(x===0&&$.drop||(h[$.inv]||0)>=(i[$.inv]||0))continue;if(jr($,v,g,p,x,d,f,u)){let re=$.w;(h[$.inv]||0)<c[$.inv]&&(re*=50),$.tun&&c.tunnel&&(re*=2);const pe=Mf($);if(b===ne?re*=.3:o[b]&&o[b].inv===$.inv&&(re*=.6),M==="straight"&&pe==="straight"&&(re*=.4),M==="turn"&&pe==="turn"&&(re*=.5),n==="kurvenreich"&&pe==="turn"&&(re*=1.7),n==="rasant"&&pe==="slide"&&(re*=1.5),x>0){const ce=S/H;pe==="slide"?re*=.06+ce*ce*7:(re*=Math.max(.03,1-ce*.9),ce>1.4&&(re*=.05),S>20&&(re*=.01))}else re*=.85;U.push({k:ne,w:Math.max(re*k,.001)})}}if(!U.length){if(x===0){const ne=(h.terminal||0)<(i.terminal||0)?jr(o.end,v,g,p,0,d,f,u):null;if(ne)return R("end",ne),{pieces:m,used:h,occ:d,maxFlat:E,startLevel:r}}return null}let G=0;for(const ne of U)G+=ne.w;let V=t()*G,Q=U[0].k;for(const ne of U)if(V-=ne.w,V<=0){Q=ne.k;break}const oe=jr(o[Q],v,g,p,x,d,f,u);if(!oe)return null;R(Q,oe)}}function d_(t,e,n,i,r=0){const s=t.pieces,a=t.used,o=t.occ,l=t.maxFlat,c=t.startLevel;let f=0;if(i)for(const R of i)s[R]&&s[R].def.tun&&(s[R].tunnel=!0,f++);else{const R=s.map((B,O)=>O).filter(B=>s[B].def.tun);R1(R,n);const D=Math.min(e.tunnel||0,Math.max(r,1+Math.floor(s.length/10)));for(const B of R){if(f>=D)break;s[B].tunnel=!0,f++}}const u=[];let d=null;for(const R of s)if(R.k!=="end"&&R.level>0&&((!d||A1([R.ox,R.oy],d)>=3)&&(u.push({cell:[R.ox,R.oy],h:R.level}),d=[R.ox,R.oy]),R.len>=8)){const D=en([R.def.blk[0]+R.def.blk[2]-1,R.def.blk[1]],R.dir,[R.ox,R.oy]);u.push({cell:D,h:R.level})}for(const R of u){const D=o.get(R.cell[0]+","+R.cell[1]);R.shifted=D?[...D].some(B=>B<=R.h-2):!1}const h=Math.round(u.reduce((R,D)=>R+D.h,0)*1.15);let m=0;for(const R of s){const D=R.def,B=D.centered?1:.5;if(R.entry=en([0,B],R.dir,[R.ox,R.oy]),R.path=(D.path||[]).map(ne=>ne.line?{line:[en(ne.line[0],R.dir,[R.ox,R.oy]),en(ne.line[1],R.dir,[R.ox,R.oy])]}:{arc:{c:en(ne.arc.c,R.dir,[R.ox,R.oy]),r:ne.arc.r,a0:ne.arc.a0+R.dir*90,a1:ne.arc.a1+R.dir*90}}),R.k==="start")R.exitPt=en([2,B],R.dir,[R.ox,R.oy]);else if(R.k==="end")R.exitPt=null;else{const ne=en([D.exit[0],D.exit[1]],R.dir,[R.ox,R.oy]),$=xp(R.dir,D.exit[2]);R.exitPt=en([0,B],$,ne)}R.chan=[];for(const ne of R.path)R.chan.push(ne.line?ne.line[0]:Sg(ne.arc,ne.arc.a0));const O=R.path[R.path.length-1];O&&R.chan.push(O.line?O.line[1]:Sg(O.arc,O.arc.a1)),R.chan.length||(R.chan=[R.entry]),R.t0=m,m+=R.len;const U=D.blk[0],H=D.blk[1],k=D.blk[2],G=D.blk[3],V=[[U,H],[U+k,H],[U,H+G],[U+k,H+G]].map(ne=>en(ne,R.dir,[R.ox,R.oy])),Q=V.map(ne=>ne[0]),oe=V.map(ne=>ne[1]);R.bx=Math.min(...Q),R.by=Math.min(...oe),R.bw=Math.max(...Q)-R.bx,R.bh=Math.max(...oe)-R.by}let v=1e9,g=1e9,p=-1e9,x=-1e9;for(const R of s)v=Math.min(v,R.bx),g=Math.min(g,R.by),p=Math.max(p,R.bx+R.bw),x=Math.max(x,R.by+R.bh);const S=[[0,c]];let E=c;for(const R of s){if(R.k==="end")break;S.push([R.t0+R.len,E]),E-=R.drop,S.push([R.t0+R.len,E])}const b=s.filter(R=>R.k!=="start"&&R.k!=="end").length,M=s.filter(R=>Mf(R.def)==="turn").length,_=s.filter(R=>R.drop).length,w=s.reduce((R,D)=>R+D.crossing,0),P=Math.max(1,Math.min(5,Math.round((2+w*.6+f*.3+M*.05+_*.12+(c-2)*.25)*2)/2)),A=Math.max(1,Math.min(5,Math.round(1+b/14+w*.4))),N=vf(n,P1)+"-"+vf(n,N1);return{ok:!0,pieces:s,towers:u,bricks:h,tun:f,profile:S,travel:m,bbox:[v,g,p-v,x-g],startLevel:c,maxFlat:l,used:a,stats:{trackUsed:b,turns:M,slides:_,crossings:w,fun:P,diff:A},name:N}}function I1(t,e,n,i,r={}){var S,E,b;const s=c_(u_(i)),a=_f[t],o=((S=r.parts)==null?void 0:S.filter(M=>M.shape==="network"))||[],l=o.find(M=>{var _,w;return((w=(_=r.limits)==null?void 0:_[M.id])==null?void 0:w.min)>0});if(r.multi&&!l){const M=r.limits||{},_=A=>{var N;return Math.min(n[A]||0,((N=M[A])==null?void 0:N.max)??1/0)},w=A=>{var N;return((N=M[A])==null?void 0:N.min)||0};return!_("switch")||!_("kugeln")?{error:"Für Mehrstöckig eine Weiche und Kugel erlauben oder ein verzweigtes Druckteil als Pflichtteil wählen."}:a_({formats:mf(r.counts),wr6Stock:n.wr6,part:{id:"switch",name:"Weichenbahn"},inputs:[{xy:[0,1],dir:2,level:1}],outputs:[{xy:[1,0],dir:3,level:0},{xy:[1,2],dir:1,level:0}],edges:[1,2].map(A=>({inlet:1,outlet:A,path:[]})),hub:{factory:!0,bw:2,bh:2,level:1},cap:_,need:w,limits:M,defs:mr,rng:s,style:e,grid:a.grid,plates:r.plates})||{error:"Keine passende Weichenbahn gefunden. Prüfe Stückzahlen und verfügbare Grundplatten."}}if(!r.multi&&((b=(E=r.limits)==null?void 0:E.switch)!=null&&b.min))return{error:"Bitte für Weichen die Option Mehrstöckig aktivieren."};if(!l&&o.length&&s()<.4){const M=vf(s,o),_=_g(M,n,r.limits||{},a.grid,mr,s,r,e);if(_.ok)return _}if(l)return _g(l,n,r.limits,a.grid,mr,s,r,e);r.parts&&(r={...r,parts:r.parts.filter(M=>M.shape!=="network")});let c;try{c=w1(n,r,a.level)}catch(M){return{error:M.message}}const f=mf(r.counts),{inv:u,min:d,custom:h,availableDrop:m,requiredDrop:v}=c,g=[...new Set([...yf.map(M=>mr[M].inv),...h.map(M=>M.inv)])].reduce((M,_)=>M+u[_],0),p=Math.min(a.level,m),x=Math.min(a.target,Math.max(8,g-2));if((u.terminal||0)<2||p<1||g<6)return{error:"Mit diesem Bestand kann ich keine Bahn planen: Es fehlen Start-/Zielstücke oder Rutschen. Passe unten im Tab 'Mein Bestand' an."};for(let M=0;M<250;M++){const _=h.some(P=>P.drop>1)?p-M%(p-Math.max(1,v)+1):p,w=L1(s,a,e,u,_,x+Math.floor(s()*7)-3,c);if(w){const P=d_(w,u,s,void 0,d.tunnel);if(f&&!nu(P,f,d.bricks||0,u.bricks))continue;if(b1(P,c))return P}}return{error:"kein Erfolg"}}function U1(t,e,n,i,r){for(const s of[i,i+"-b",i+"-c",i+"-d",i+"-e"]){const a=I1(t,e,n,s,r);if(a.ok||a.error!=="kein Erfolg")return a}return{error:"In 1.250 Versuchen wurde keine vollständige Bahn mit diesen Vorgaben gefunden. Ändere die Größe, die Mengen oder den Bahncode."}}function yg({counts:t,extras:e,change:n,inline:i=!1}){const r=ve.useRef(null);ve.useEffect(()=>{if(i)return;const u=d=>{var h;(h=r.current)!=null&&h.contains(d.target)||(r.current.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[i]);const s=Cc.filter(u=>t[u]),a=dg.some(u=>e[u]),o=s.map(u=>(t[u]>1?t[u]+"× ":"")+tn[u].short),l=s.reduce((u,d)=>u+t[d]*tn[d].plates,0);function c(u,d){const h={...t};d?h[u]=d:delete h[u],n(h,e)}const f=y.jsxs("fieldset",{className:"space-y-1 text-sm",children:[y.jsx("legend",{className:"sr-only",children:"Meine Sets"}),Cc.map(u=>{const d=tn[u],h=t[u]||0;return y.jsxs("div",{className:"flex items-center gap-1 p-2 rounded-lg "+(h?"bg-sky-50":"hover:bg-slate-50"),children:[y.jsxs("label",{className:"flex items-center gap-2 flex-1 cursor-pointer",children:[y.jsx("input",{type:"checkbox",className:"w-4 h-4 shrink-0",checked:!!h,onChange:()=>c(u,h?0:1)}),y.jsxs("span",{children:[y.jsx("b",{children:d.short}),y.jsx("span",{className:"block text-xs text-slate-600",children:d.official===!1?"Vorlage mit 3.200 Bausteinen":d.parts+" Teile · "+d.plates+" Grundplatte"+(d.plates===1?"":"n")})]})]}),y.jsx("button",{"aria-label":d.short+" entfernen",className:"rounded-full bg-white border w-8 h-8 disabled:opacity-40",disabled:!h,onClick:()=>c(u,h-1),children:"−"}),y.jsx("b",{className:"min-w-6 text-center",children:h}),y.jsx("button",{"aria-label":d.short+" hinzufügen",className:"rounded-full bg-white border w-8 h-8",onClick:()=>c(u,h+1),children:"+"})]},u)}),s.length>0&&y.jsxs("p",{className:"pt-2 font-semibold",children:[o.join(" + "),!s.includes("xxl-sammlung")&&" · "+l+" Grundplatte"+(l===1?"":"n")]}),a&&y.jsxs("div",{className:"text-xs text-slate-600 pt-1",children:["Manuelle Abweichungen werden mitgerechnet."," ",y.jsx("button",{className:"underline text-sky-800",onClick:()=>n(t,Object.fromEntries(Object.entries(e).filter(([u])=>!dg.includes(u)))),children:"Manuelle Korrekturen zurücksetzen"})]})]});return i?f:y.jsxs("details",{className:"relative",ref:r,onKeyDown:u=>{u.key==="Escape"&&(r.current.open=!1,r.current.querySelector("summary").focus())},children:[y.jsx("summary",{className:"cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px] break-words",children:o.length?o.join(" + ")+(a?" · angepasst":""):a?"Eigener Bestand":"Sets auswählen"}),y.jsxs("div",{className:"fixed inset-x-3 bottom-3 sm:absolute sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:w-80 mt-2 z-50 bg-white shadow-xl border rounded-2xl p-3 max-h-[75vh] overflow-auto",children:[f,y.jsx("button",{className:"w-full mt-3 rounded-full bg-slate-800 text-white py-2 text-sm font-bold",onClick:()=>{r.current.open=!1},children:"Fertig"})]})]})}function k1({settings:t,seed:e,setSeed:n,onBusy:i}){const[r,s]=ve.useState(null),a=ve.useRef(null);function o(){var c;(c=a.current)==null||c.terminate(),a.current=null,i(!1)}ve.useEffect(()=>(s(c=>(c==null?void 0:c.settings)===t&&c.current===e?c:null),o),[t,e]);function l(){const c={settings:t,current:e,original:e};s({...c,busy:!0,rows:[]}),i(!0);function f(u){o(),s({...c,message:u,rows:[]})}try{const u=a.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-DGPn3a4b.js",import.meta.url),{type:"module"});u.onerror=()=>{a.current===u&&f("Die Simulation konnte nicht gestartet werden.")},u.onmessage=({data:d})=>{if(a.current===u&&(d.type==="progress"&&s({...c,busy:!0,...d.progress}),d.type==="error"&&f(d.message),d.type==="selection")){o();const{winner:h,rows:m}=d.result,v=h??e,g=h?h===e?"Die bisherige Bahn bleibt die beste Wahl.":"Bahn "+h+" wurde übernommen.":"Keine Variante hat von jedem Start aus ein Ziel erreicht. Die bisherige Bahn bleibt erhalten.";s({...c,rows:m,current:v,winner:h,message:g}),n(v)}},u.postMessage({type:"optimize",input:{...t,seed:e}})}catch(u){f(u.message)}}return y.jsxs("section",{className:"bg-white shadow rounded-2xl p-4 space-y-3 text-sm",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 items-center",children:[y.jsxs("div",{className:"flex-1 min-w-[220px]",children:[y.jsx("h2",{className:"font-bold text-base",children:"Mit Physik optimieren"}),y.jsx("p",{className:"text-slate-600",children:"Vergleicht diese Bahn mit bis zu zwei Varianten und übernimmt die beste automatisch. Fünf Geschwindigkeiten je Start, bei Weichen jeweils links und rechts. Große Druckteile können mehrere Minuten dauern."})]}),r!=null&&r.busy?y.jsx("button",{className:"bg-slate-100 font-bold rounded-full px-4 py-2",onClick:()=>{o(),s(null)},children:"Suche abbrechen"}):y.jsx("button",{className:"bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-full px-4 py-2",onClick:l,children:"Beste Bahn suchen"})]}),(r==null?void 0:r.busy)&&y.jsxs("div",{role:"status",children:[r.total?y.jsxs(y.Fragment,{children:[y.jsxs("b",{children:["Bahn ",r.code," · ",r.done," von ",r.total," Läufen"]}),y.jsx("progress",{className:"block w-full",value:r.done,max:r.total})]}):"Erzeuge Varianten …",y.jsx("p",{className:"text-xs",children:"Ein Tabwechsel oder geänderte Vorgaben beenden die Suche."})]}),(r==null?void 0:r.message)&&y.jsxs("div",{role:"status",className:"flex flex-wrap items-center gap-3",children:[y.jsx("b",{children:r.message}),r.current!==r.original&&y.jsxs("button",{className:"text-sky-800 underline",onClick:()=>n(r.original),children:["Zurück zu ",r.original]})]}),!!(r!=null&&r.rows.length)&&y.jsxs(y.Fragment,{children:[y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-center whitespace-nowrap",children:[y.jsx("thead",{children:y.jsx("tr",{children:["Bahncode","Im Ziel","Offen","Fehler","Treffer je Start","Erreichte Ziele"].map(c=>y.jsx("th",{className:"p-2",children:c},c))})}),y.jsx("tbody",{children:r.rows.map(c=>y.jsxs("tr",{className:c.code===r.winner?"bg-sky-100 font-bold":"border-t",children:[y.jsxs("td",{className:"p-2",children:[c.code,c.code===r.original?" (Ausgangsbahn)":""]}),y.jsxs("td",{children:[c.passed,"/",c.total," · ",Math.round(100*c.passed/c.total)," %"]}),y.jsx("td",{children:c.open}),y.jsx("td",{children:c.failed}),y.jsxs("td",{children:[c.hits.join(" · "),c.hits.includes(0)?" (ausgeschieden)":""]}),y.jsx("td",{children:c.goals})]},c.code))})]})}),y.jsx("p",{className:"text-xs text-slate-600",children:"Jeder Start braucht mindestens einen Treffer. Es zählen zuerst die meisten Treffer, dann der schwächste Start, weniger Fehler und mehr erreichte Ziele. Nach 20 Sekunden bleibt ein Lauf offen. Die Simulation ist eine Näherung."})]})]})}class f_ extends wh.Component{constructor(){super(...arguments);Ho(this,"state",{failed:!1});Ho(this,"lost",()=>this.setState({failed:!0}))}static getDerivedStateFromError(){return{failed:!0}}componentDidMount(){this.host.addEventListener("webglcontextlost",this.lost,!0)}componentWillUnmount(){this.host.removeEventListener("webglcontextlost",this.lost,!0)}render(){return y.jsx("div",{ref:n=>{this.host=n},children:this.state.failed?y.jsxs("div",{className:"rounded-xl bg-slate-100 p-3 text-sm",children:[this.props.fallback,y.jsxs("p",{className:"mt-2",children:["Die 3D-Ansicht ist nicht verfügbar. Der Generator bleibt bedienbar."," ",y.jsx("button",{className:"underline text-sky-800",onClick:()=>this.setState({failed:!1}),children:"3D erneut versuchen"})]})]}):this.props.children})}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vp="188",Ys={ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},F1=0,Mg=1,O1=2,Kl=1,h_=2,ka=3,rs=0,Pn=1,Mi=2,Zs=0,Za=1,Eg=2,wg=3,bg=4,B1=5,As=100,z1=101,H1=102,G1=103,V1=104,W1=200,j1=201,X1=202,K1=203,p_=204,m_=205,$1=206,Y1=207,Z1=208,q1=209,J1=210,Q1=211,eE=212,tE=213,nE=214,Ef=0,wf=1,bf=2,yo=3,Tf=4,Af=5,Rf=6,Cf=7,g_=0,iE=1,rE=2,ji=0,x_=1,v_=2,__=3,S_=4,y_=5,M_=6,E_=7,w_=300,Ar=301,ss=302,$l=303,Yl=304,Pf=1e3,Gi=1001,Nf=1002,Ft=1003,Bu=1004,Tg=1005,Tn=1006,sE=1007,aa=1008,kn=1009,b_=1010,T_=1011,Mo=1012,_p=1013,Ri=1014,$n=1015,Ci=1016,Sp=1017,yp=1018,oa=1020,A_=35902,R_=35899,C_=1021,P_=1022,Ei=1023,Ji=1026,Bi=1027,Mp=1028,Ep=1029,as=1030,wp=1031,bp=1033,Zl=33776,ql=33777,Jl=33778,Ql=33779,Df=35840,Lf=35841,If=35842,Uf=35843,kf=36196,Ff=37492,Of=37496,Bf=37488,zf=37489,Nc=37490,Hf=37491,Gf=37808,Vf=37809,Wf=37810,jf=37811,Xf=37812,Kf=37813,$f=37814,Yf=37815,Zf=37816,qf=37817,Jf=37818,Qf=37819,eh=37820,th=37821,nh=36492,ih=36494,rh=36495,sh=36283,ah=36284,Dc=36285,oh=36286,aE=3200,lh=0,oE=1,dr="",En="srgb",Lc="srgb-linear",Ic="linear",vt="srgb",zu=7680,lE=519,cE=512,uE=513,dE=514,N_=515,fE=516,hE=517,D_=518,L_=519,pE=35044,Ag="300 es",ui=2e3,Eo=2001;function mE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Uc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gE(){const t=Uc("canvas");return t.style.display="block",t}const Rg={};function Cg(...t){const e="THREE."+t.shift();console.log(e,...t)}function I_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function je(...t){t=I_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=I_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Vi(...t){const e=t.join(" ");e in Rg||(Rg[e]=!0,je(...t))}function xE(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const vE={[Ef]:Ef,[bf]:Rf,[Tf]:Tf,[yo]:Af,[wf]:wf,[Rf]:bf,[Cf]:Cf,[Af]:yo};class Lr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ec=Math.PI/180,ch=180/Math.PI;function ko(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function tt(t,e,n){return Math.max(e,Math.min(n,t))}function _E(t,e){return(t%e+e)%e}function Hu(t,e,n){return(1-n)*t+n*e}function uh(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Tp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function SE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Tp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function yE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=Tp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const ME={DEG2RAD:ec},Op=class Op{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Op.prototype.isVector2=!0;let He=Op;class Rr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],d=s[a+0],h=s[a+1],m=s[a+2],v=s[a+3];if(u!==v||l!==d||c!==h||f!==m){let g=l*d+c*h+f*m+u*v;g<0&&(d=-d,h=-h,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),S=Math.sin(x);p=Math.sin(p*x)/S,o=Math.sin(o*x)/S,l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+v*o}else{l=l*p+d*o,c=c*p+h*o,f=f*p+m*o,u=u*p+v*o;const x=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=x,c*=x,f*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],d=s[a+1],h=s[a+2],m=s[a+3];return e[n]=o*m+f*u+l*h-c*d,e[n+1]=l*m+f*d+c*u-o*h,e[n+2]=c*m+f*h+o*d-l*u,e[n+3]=f*m-o*u-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),d=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"YXZ":this._x=d*f*u+c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"ZXY":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u-d*h*m;break;case"ZYX":this._x=d*f*u-c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u+d*h*m;break;case"YZX":this._x=d*f*u+c*h*m,this._y=c*h*u+d*f*m,this._z=c*f*m-d*h*u,this._w=c*f*u-d*h*m;break;case"XZY":this._x=d*f*u-c*h*m,this._y=c*h*u-d*f*m,this._z=c*f*m+d*h*u,this._w=c*f*u+d*h*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],u=n[10],d=i+o+u;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(f-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bp=class Bp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Pg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Pg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bp.prototype.isVector3=!0;let K=Bp;const Gu=new K,Pg=new Rr,zp=class zp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],h=i[5],m=i[8],v=r[0],g=r[3],p=r[6],x=r[1],S=r[4],E=r[7],b=r[2],M=r[5],_=r[8];return s[0]=a*v+o*x+l*b,s[3]=a*g+o*S+l*M,s[6]=a*p+o*E+l*_,s[1]=c*v+f*x+u*b,s[4]=c*g+f*S+u*M,s[7]=c*p+f*E+u*_,s[2]=d*v+h*x+m*b,s[5]=d*g+h*S+m*M,s[8]=d*p+h*E+m*_,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,d=o*l-f*s,h=c*s-a*l,m=n*u+i*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(r*c-f*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(f*n-r*l)*v,e[5]=(r*s-o*n)*v,e[6]=h*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*s)*v,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vu.makeScale(e,n)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vu.makeRotation(-e)),this}translate(e,n){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zp.prototype.isMatrix3=!0;let Xe=zp;const Vu=new Xe,Ng=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dg=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function EE(){const t={enabled:!0,workingColorSpace:Lc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=Xi(r.r),r.g=Xi(r.g),r.b=Xi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?Ic:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Lc]:{primaries:e,whitePoint:i,transfer:Ic,toXYZ:Ng,fromXYZ:Dg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Ng,fromXYZ:Dg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),t}const ot=EE();function Xi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let hs;class wE{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=Uc("canvas")),hs.width=e.width,hs.height=e.height;const r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Uc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Xi(n[i]/255)*255):n[i]=Xi(n[i]);return{data:n,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bE=0;class Ap{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bE++}),this.uuid=ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Wu(r[a].image)):s.push(Wu(r[a]))}else s=Wu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Wu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?wE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let TE=0;const ju=new K;class vn extends Lr{constructor(e=vn.DEFAULT_IMAGE,n=vn.DEFAULT_MAPPING,i=Gi,r=Gi,s=Tn,a=aa,o=Ei,l=kn,c=vn.DEFAULT_ANISOTROPY,f=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:TE++}),this.uuid=ko(),this.name="",this.source=new Ap(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ju).x}get height(){return this.source.getSize(ju).y}get depth(){return this.source.getSize(ju).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==w_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pf:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pf:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=w_;vn.DEFAULT_ANISOTROPY=1;const Hp=class Hp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=tt(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],h=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,E=(h+1)/2,b=(p+1)/2,M=(f+d)/4,_=(u+v)/4,w=(m+g)/4;return S>E&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=M/i,s=_/i):E>b?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=M/r,s=w/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=_/s,r=w/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-v)/x,this.z=(d-f)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this.w=tt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this.w=tt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hp.prototype.isVector4=!0;let At=Hp;class AE extends Lr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new vn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Ap(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends AE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class U_ extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class RE extends vn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Oc=class Oc{constructor(e,n,i,r,s,a,o,l,c,f,u,d,h,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,f,u,d,h,m,v,g)}set(e,n,i,r,s,a,o,l,c,f,u,d,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,h=a*u,m=o*f,v=o*u;n[0]=l*f,n[4]=-l*u,n[8]=c,n[1]=h+m*c,n[5]=d-v*c,n[9]=-o*l,n[2]=v-d*c,n[6]=m+h*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*f,h=l*u,m=c*f,v=c*u;n[0]=d+v*o,n[4]=m*o-h,n[8]=a*c,n[1]=a*u,n[5]=a*f,n[9]=-o,n[2]=h*o-m,n[6]=v+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*f,h=l*u,m=c*f,v=c*u;n[0]=d-v*o,n[4]=-a*u,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*f,n[9]=v-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*f,h=a*u,m=o*f,v=o*u;n[0]=l*f,n[4]=m*c-h,n[8]=d*c+v,n[1]=l*u,n[5]=v*c+d,n[9]=h*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,m=o*l,v=o*c;n[0]=l*f,n[4]=v-d*u,n[8]=m*u+h,n[1]=u,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=h*u+m,n[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,h=a*c,m=o*l,v=o*c;n[0]=l*f,n[4]=-u,n[8]=c*f,n[1]=d*u+v,n[5]=a*f,n[9]=h*u-m,n[2]=m*u-h,n[6]=o*f,n[10]=v*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(CE,e,PE)}lookAt(e,n,i){const r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),ir.crossVectors(i,Dn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),ir.crossVectors(i,Dn)),ir.normalize(),sl.crossVectors(Dn,ir),r[0]=ir.x,r[4]=sl.x,r[8]=Dn.x,r[1]=ir.y,r[5]=sl.y,r[9]=Dn.y,r[2]=ir.z,r[6]=sl.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],S=i[7],E=i[11],b=i[15],M=r[0],_=r[4],w=r[8],P=r[12],A=r[1],N=r[5],R=r[9],D=r[13],B=r[2],O=r[6],U=r[10],H=r[14],k=r[3],G=r[7],V=r[11],Q=r[15];return s[0]=a*M+o*A+l*B+c*k,s[4]=a*_+o*N+l*O+c*G,s[8]=a*w+o*R+l*U+c*V,s[12]=a*P+o*D+l*H+c*Q,s[1]=f*M+u*A+d*B+h*k,s[5]=f*_+u*N+d*O+h*G,s[9]=f*w+u*R+d*U+h*V,s[13]=f*P+u*D+d*H+h*Q,s[2]=m*M+v*A+g*B+p*k,s[6]=m*_+v*N+g*O+p*G,s[10]=m*w+v*R+g*U+p*V,s[14]=m*P+v*D+g*H+p*Q,s[3]=x*M+S*A+E*B+b*k,s[7]=x*_+S*N+E*O+b*G,s[11]=x*w+S*R+E*U+b*V,s[15]=x*P+S*D+E*H+b*Q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*h-c*d,S=o*h-c*u,E=o*d-l*u,b=a*h-c*f,M=a*d-l*f,_=a*u-o*f;return n*(v*x-g*S+p*E)-i*(m*x-g*b+p*M)+r*(m*S-v*b+p*_)-s*(m*E-v*M+g*_)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return n*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=n*o-i*a,S=n*l-r*a,E=n*c-s*a,b=i*l-r*o,M=i*c-s*o,_=r*c-s*l,w=f*v-u*m,P=f*g-d*m,A=f*p-h*m,N=u*g-d*v,R=u*p-h*v,D=d*p-h*g,B=x*D-S*R+E*N+b*A-M*P+_*w;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/B;return e[0]=(o*D-l*R+c*N)*O,e[1]=(r*R-i*D-s*N)*O,e[2]=(v*_-g*M+p*b)*O,e[3]=(d*M-u*_-h*b)*O,e[4]=(l*A-a*D-c*P)*O,e[5]=(n*D-r*A+s*P)*O,e[6]=(g*E-m*_-p*S)*O,e[7]=(f*_-d*E+h*S)*O,e[8]=(a*R-o*A+c*w)*O,e[9]=(i*A-n*R-s*w)*O,e[10]=(m*M-v*E+p*x)*O,e[11]=(u*E-f*M-h*x)*O,e[12]=(o*P-a*N-l*w)*O,e[13]=(n*N-i*P+r*w)*O,e[14]=(v*S-m*b-g*x)*O,e[15]=(f*b-u*S+d*x)*O,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,f=a+a,u=o+o,d=s*c,h=s*f,m=s*u,v=a*f,g=a*u,p=o*u,x=l*c,S=l*f,E=l*u,b=i.x,M=i.y,_=i.z;return r[0]=(1-(v+p))*b,r[1]=(h+E)*b,r[2]=(m-S)*b,r[3]=0,r[4]=(h-E)*M,r[5]=(1-(d+p))*M,r[6]=(g+x)*M,r[7]=0,r[8]=(m+S)*_,r[9]=(g-x)*_,r[10]=(1-(d+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ps.set(r[0],r[1],r[2]).length();const o=ps.set(r[4],r[5],r[6]).length(),l=ps.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ni.copy(this);const c=1/a,f=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,n.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=ui,l=!1){const c=this.elements,f=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let m,v;if(l)m=s/(a-s),v=a*s/(a-s);else if(o===ui)m=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Eo)m=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ui,l=!1){const c=this.elements,f=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,v;if(l)m=1/(a-s),v=a/(a-s);else if(o===ui)m=-2/(a-s),v=-(a+s)/(a-s);else if(o===Eo)m=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Oc.prototype.isMatrix4=!0;let St=Oc;const ps=new K,ni=new St,CE=new K(0,0,0),PE=new K(1,1,1),ir=new K,sl=new K,Dn=new K,Lg=new St,Ig=new Rr;class Cr{constructor(e=0,n=0,i=0,r=Cr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cr.DEFAULT_ORDER="XYZ";class k_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let NE=0;const Ug=new K,ms=new Rr,Pi=new St,al=new K,ba=new K,DE=new K,LE=new Rr,kg=new K(1,0,0),Fg=new K(0,1,0),Og=new K(0,0,1),Bg={type:"added"},IE={type:"removed"},gs={type:"childadded",child:null},Xu={type:"childremoved",child:null};let Ku=!0,$u=!0;class zn extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NE++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new K,n=new Cr,i=new Rr,r=new K(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new Xe}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Ku,this.matrixWorldAutoUpdate=$u,this.matrixWorldNeedsUpdate=!1,this.layers=new k_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,n){return ms.setFromAxisAngle(e,n),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(kg,e)}rotateY(e){return this.rotateOnAxis(Fg,e)}rotateZ(e){return this.rotateOnAxis(Og,e)}translateOnAxis(e,n){return Ug.copy(e).applyQuaternion(this.quaternion),this.position.add(Ug.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(kg,e)}translateY(e){return this.translateOnAxis(Fg,e)}translateZ(e){return this.translateOnAxis(Og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?al.copy(e):al.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ba,al,this.up):Pi.lookAt(al,ba,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ms.setFromRotationMatrix(Pi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bg),gs.child=e,this.dispatchEvent(gs),gs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(IE),Xu.child=e,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bg),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,DE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,LE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ku}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ku=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$u=e}}zn.DEFAULT_UP=new K(0,1,0);class wi extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UE={type:"move"};class Yu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=n.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(UE)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Zu(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ot.workingColorSpace){return this.r=e,this.g=n,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ot.workingColorSpace){if(e=_E(e,1),n=tt(n,0,1),i=tt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Zu(a,s,e+1/3),this.g=Zu(a,s,e),this.b=Zu(a,s,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,n=En){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=En){const i=F_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return ot.workingToColorSpace(un.copy(this),e),Math.round(tt(un.r*255,0,255))*65536+Math.round(tt(un.g*255,0,255))*256+Math.round(tt(un.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ot.workingColorSpace){ot.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const f=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=ot.workingColorSpace){return ot.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=En){ot.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==En?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+n,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ii),e.getHSL(Fr),ii.s===0&&(ii.h=Fr.h),Fr.s===0&&(Fr.h=ii.h);const i=Hu(ii.h,Fr.h,n),r=Hu(ii.s,Fr.s,n),s=Hu(ii.l,Fr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Qe;Qe.NAMES=F_;class Rp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qe(e),this.near=n,this.far=i}clone(){return new Rp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O_ extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ri=new K,Ni=new K,qu=new K,Di=new K,xs=new K,vs=new K,zg=new K,Ju=new K,Qu=new K,ed=new K,td=new At,nd=new At,id=new At;class fr{constructor(e=new K,n=new K,i=new K){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ri.subVectors(e,n),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ri.subVectors(r,n),Ni.subVectors(i,n),qu.subVectors(e,n);const a=ri.dot(ri),o=ri.dot(Ni),l=ri.dot(qu),c=Ni.dot(Ni),f=Ni.dot(qu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,h=(c*l-o*f)*d,m=(a*f-o*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return td.setScalar(0),nd.setScalar(0),id.setScalar(0),td.fromBufferAttribute(e,n),nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(td,s.x),a.addScaledVector(nd,s.y),a.addScaledVector(id,s.z),a}static isFrontFacing(e,n,i,r){return ri.subVectors(i,n),Ni.subVectors(e,n),ri.cross(Ni).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;xs.subVectors(r,i),vs.subVectors(s,i),Ju.subVectors(e,i);const l=xs.dot(Ju),c=vs.dot(Ju);if(l<=0&&c<=0)return n.copy(i);Qu.subVectors(e,r);const f=xs.dot(Qu),u=vs.dot(Qu);if(f>=0&&u<=f)return n.copy(r);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),n.copy(i).addScaledVector(xs,a);ed.subVectors(e,s);const h=xs.dot(ed),m=vs.dot(ed);if(m>=0&&h<=m)return n.copy(s);const v=h*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(vs,o);const g=f*m-h*u;if(g<=0&&u-f>=0&&h-m>=0)return zg.subVectors(s,r),o=(u-f)/(u-f+(h-m)),n.copy(r).addScaledVector(zg,o);const p=1/(g+v+d);return a=v*p,o=d*p,n.copy(i).addScaledVector(xs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ds{constructor(e=new K(1/0,1/0,1/0),n=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(s,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),ll.subVectors(this.max,Ta),_s.subVectors(e.a,Ta),Ss.subVectors(e.b,Ta),ys.subVectors(e.c,Ta),!rd(kE,_s,Ss,ys,ll)))return!1;rr.subVectors(Ss,_s),sr.subVectors(ys,Ss),Or.subVectors(_s,ys);let n=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-Or.z,Or.y,rr.z,0,-rr.x,sr.z,0,-sr.x,Or.z,0,-Or.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-Or.y,Or.x,0];return rd(n,_s,Ss,ys,ll)?(cl.crossVectors(rr,sr),n=[cl.x,cl.y,cl.z],rd(n,_s,Ss,ys,ll)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new K,new K,new K,new K,new K,new K,new K,new K],si=new K,ol=new ds,_s=new K,Ss=new K,ys=new K,rr=new K,sr=new K,Or=new K,Ta=new K,ll=new K,cl=new K,Br=new K,kE=[1,0,0,0,1,0,0,0,1];function rd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Br.fromArray(t,s);const o=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=n.dot(Br),f=i.dot(Br);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}const Ht=new K,ul=new He;let FE=0;class Nn extends Lr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:FE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=pE,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Tp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ul.fromBufferAttribute(this,n),ul.applyMatrix3(e),this.setXY(n,ul.x,ul.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix3(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyMatrix4(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.applyNormalMatrix(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ht.fromBufferAttribute(this,n),Ht.transformDirection(e),this.setXYZ(n,Ht.x,Ht.y,Ht.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):SE(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):yE(e,this.array)}}class B_ extends Nn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class z_ extends Nn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Bt extends Nn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const OE=new ds,Aa=new K,sd=new K;class Fo{constructor(e=new K,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):OE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);const n=Aa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(sd)),this.expandByPoint(Aa.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let BE=0;const Wn=new St,ad=new zn,Ms=new K,Ln=new ds,Ra=new ds,gi=new K,dl=new K,fl=new K;class hn extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BE++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mE(e)?z_:B_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,n,i){return Wn.makeTranslation(e,n,i),this.applyMatrix4(Wn),this}scale(e,n,i){return Wn.makeScale(e,n,i),this.applyMatrix4(Wn),this}lookAt(e){return ad.lookAt(e),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(dl.addVectors(this.boundingBox.min,Ln.min),fl.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(dl),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(dl.addVectors(Ln.min,Ra.min),fl.addVectors(Ln.max,Ra.max),Ln.expandByPoint(dl),Ln.expandByPoint(fl)):(Ln.expandByPoint(Ra.min),Ln.expandByPoint(Ra.max))}Ln.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)gi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)gi.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),gi.add(Ms)),r=Math.max(r,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new K,l[P]=new K;const f=new K,u=new K,d=new K,h=new He,m=new He,v=new He,g=new K,p=new K;function x(P,A,N){c[P]=c[A]=c[N]=1,f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,N),h.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),v.fromBufferAttribute(s,N),u.sub(f),d.sub(f),m.sub(h),v.sub(h);const R=1/(m.x*v.y-v.x*m.y);isFinite(R)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(R),o[P].add(g),o[A].add(g),o[N].add(g),l[P].add(p),l[A].add(p),l[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,A=S.length;P<A;++P){const N=S[P],R=N.start,D=N.count;for(let B=R,O=Math.min(e.count,R+D);B<O;B+=3)x(e.getX(B+0),e.getX(B+1),e.getX(B+2))}const E=new K,b=new K,M=new K,_=new K;function w(P){M.fromBufferAttribute(r,P),_.copy(M);const A=o[P];E.copy(A),E.sub(M.multiplyScalar(M.dot(A))).normalize(),E.lengthSq()===0&&(Math.abs(_.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(_,E).normalize()),b.crossVectors(_,A);const R=b.dot(l[P])<0?-1:1;a.setXYZW(P,E.x,E.y,E.z,R)}for(let P=0,A=i.count;P<A;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Nn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new K,s=new K,a=new K,o=new K,l=new K,c=new K,f=new K,u=new K;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gi.fromBufferAttribute(e,n),gi.normalize(),e.setXYZ(n,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){const c=o.array,f=o.itemSize,u=o.normalized,d=new c.constructor(l.length*f);let h=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*f;for(let p=0;p<f;p++)d[m++]=c[h++]}return new Nn(d,f,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new hn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){const d=c[f],h=e(d,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const h=c[u];f.push(h.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const f=r[c];this.setAttribute(c,f.clone(n))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const od=new K,zE=new K,HE=new Xe;class Oi{constructor(e=new K(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=od.subVectors(i,n).cross(zE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(od),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||HE.getNormalMatrix(e),r=this.coplanarPoint(od).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let GE=0;class Oo extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:GE++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=Za,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=p_,this.blendDst=m_,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zu,this.stencilZFail=zu,this.stencilZPass=zu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new He().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new K,ld=new K,hl=new K,pl=new K;class H_{constructor(e=new K,n=new K(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ii.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,n),Ii.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){ld.copy(e).add(n).multiplyScalar(.5),hl.copy(n).sub(e).normalize(),pl.copy(this.origin).sub(ld);const s=e.distanceTo(n)*.5,a=-this.direction.dot(hl),o=pl.dot(this.direction),l=-pl.dot(hl),c=pl.lengthSq(),f=Math.abs(1-a*a);let u,d,h,m;if(f>0)if(u=a*l-o,d=a*o-l,m=s*f,u>=0)if(d>=-m)if(d<=m){const v=1/f;u*=v,d*=v,h=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),h=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ld).addScaledVector(hl,d),h}intersectSphere(e,n){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,d=e.y-a.y,h=e.z-a.z,m=n.x-a.x,v=n.y-a.y,g=n.z-a.z,p=i.x-a.x,x=i.y-a.y,S=i.z-a.z,E=Math.abs(l),b=Math.abs(c),M=Math.abs(f);let _,w,P,A,N,R,D,B,O,U,H,k;if(E>=b&&E>=M?(P=l,R=u,O=m,k=p,l>=0?(_=c,w=f,A=d,N=h,D=v,B=g,U=x,H=S):(_=f,w=c,A=h,N=d,D=g,B=v,U=S,H=x)):b>=M?(P=c,R=d,O=v,k=x,c>=0?(_=f,w=l,A=h,N=u,D=g,B=m,U=S,H=p):(_=l,w=f,A=u,N=h,D=m,B=g,U=p,H=S)):(P=f,R=h,O=g,k=S,f>=0?(_=l,w=c,A=u,N=d,D=m,B=v,U=p,H=x):(_=c,w=l,A=d,N=u,D=v,B=m,U=x,H=p)),P===0)return null;const G=_/P,V=w/P,Q=1/P,oe=A-G*R,ne=N-V*R,$=D-G*O,le=B-V*O,re=U-G*k,pe=H-V*k,ce=re*le-pe*$,Ce=oe*pe-ne*re,at=$*ne-le*oe;if(r){if(ce<0||Ce<0||at<0)return null}else if((ce<0||Ce<0||at<0)&&(ce>0||Ce>0||at>0))return null;const Ae=ce+Ce+at;if(Ae===0)return null;const ze=Q*(ce*R+Ce*O+at*k);return(Ae>0?ze<0:ze>0)?null:this.at(ze/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class VE extends Oo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=g_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Hg=new St,zr=new H_,ml=new Fo,Gg=new K,gl=new K,xl=new K,vl=new K,Vg=new K,Wg=new K,jg=new K,_l=new He,Sl=new He,yl=new He,cd=new At,Ml=new At,Xg=new K,El=new K;class Mt extends zn{constructor(e=new hn,n=new VE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){Ml.setScalar(0);for(let c=0,f=a.length;c<f;c++){const u=l[c];u!==0&&(cd.fromBufferAttribute(a[c],n),o?Ml.addScaledVector(cd,u):Ml.addScaledVector(cd.sub(i),u))}i.add(Ml)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),zr.copy(e.ray).recast(e.near),!(ml.containsPoint(zr.origin)===!1&&(zr.intersectSphere(ml,Gg)===null||zr.origin.distanceToSquared(Gg)>(e.far-e.near)**2))&&(Hg.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Hg),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,zr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),S=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let E=x,b=S;E<b;E+=3){const M=o.getX(E),_=o.getX(E+1),w=o.getX(E+2);r=wl(this,p,e,i,c,f,u,M,_,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),S=o.getX(g+1),E=o.getX(g+2);r=wl(this,a,e,i,c,f,u,x,S,E),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),S=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let E=x,b=S;E<b;E+=3){const M=E,_=E+1,w=E+2;r=wl(this,p,e,i,c,f,u,M,_,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const x=g,S=g+1,E=g+2;r=wl(this,a,e,i,c,f,u,x,S,E),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function WE(t,e,n,i,r,s,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===rs,o),l===null)return null;El.copy(o),El.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(El);return c<n.near||c>n.far?null:{distance:c,point:El.clone(),object:t}}function wl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,gl),t.getVertexAttribute("position",l,xl),t.getVertexAttribute("position",c,vl);const f=WE(t,e,n,i,gl,xl,vl,Xg);if(f){const u=new K;fr.getBarycoord(Xg,gl,xl,vl,u),r&&(t.getVertexAttribute("uv",o,_l),t.getVertexAttribute("uv",l,Sl),t.getVertexAttribute("uv",c,yl),f.uv=new He().addScaledVector(_l,u.x).addScaledVector(Sl,u.y).addScaledVector(yl,u.z)),s&&(t.getVertexAttribute("uv1",o,_l),t.getVertexAttribute("uv1",l,Sl),t.getVertexAttribute("uv1",c,yl),f.uv1=new He().addScaledVector(_l,u.x).addScaledVector(Sl,u.y).addScaledVector(yl,u.z)),a&&(t.getVertexAttribute("normal",o,Vg),t.getVertexAttribute("normal",l,Wg),t.getVertexAttribute("normal",c,jg),f.normal=new K().addScaledVector(Vg,u.x).addScaledVector(Wg,u.y).addScaledVector(jg,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new K,materialIndex:0};fr.getNormal(gl,xl,vl,d.normal),f.face=d,f.barycoord=u}return f}class G_ extends vn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Ft,f=Ft,u,d){super(null,a,o,l,c,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kg extends Nn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Es=new St,$g=new St,bl=[],Yg=new ds,jE=new St,Ca=new Mt,Pa=new Fo;class V_ extends Mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Kg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jE)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Es),Yg.copy(e.boundingBox).applyMatrix4(Es),this.boundingBox.union(Yg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Es),Pa.copy(e.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(Pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Es),$g.multiplyMatrices(i,Es),Ca.matrixWorld=$g,Ca.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){const l=bl[a];l.instanceId=s,l.object=this,n.push(l)}bl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Kg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new G_(new Float32Array(r*this.count),r,this.count,Mp,$n));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const Hr=new Fo,XE=new He(.5,.5),Tl=new K;class wo{constructor(e=new Oi,n=new Oi,i=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ui,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],d=s[6],h=s[7],m=s[8],v=s[9],g=s[10],p=s[11],x=s[12],S=s[13],E=s[14],b=s[15];if(r[0].setComponents(c-a,h-f,p-m,b-x).normalize(),r[1].setComponents(c+a,h+f,p+m,b+x).normalize(),r[2].setComponents(c+o,h+u,p+v,b+S).normalize(),r[3].setComponents(c-o,h-u,p-v,b-S).normalize(),i)r[4].setComponents(l,d,g,E).normalize(),r[5].setComponents(c-l,h-d,p-g,b-E).normalize();else if(r[4].setComponents(c-l,h-d,p-g,b-E).normalize(),n===ui)r[5].setComponents(c+l,h+d,p+g,b+E).normalize();else if(n===Eo)r[5].setComponents(l,d,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);const n=XE.distanceTo(e.center);return Hr.radius=.7071067811865476+n,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Tl.x=r.normal.x>0?e.max.x:e.min.x,Tl.y=r.normal.y>0?e.max.y:e.min.y,Tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zg=new St;class Cp{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Zg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new wo),i[r].setFromProjectionMatrix(Zg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new wo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Cp().copy(this)}}class W_ extends vn{constructor(e=[],n=Ar,i,r,s,a,o,l,c,f){super(e,n,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends vn{constructor(e,n,i=Ri,r,s,a,o=Ft,l=Ft,c,f=Ji,u=1){if(f!==Ji&&f!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:u};super(d,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ap(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class j_ extends la{constructor(e,n=Ri,i=Ar,r,s,a=Ft,o=Ft,l,c=Ji){const f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class X_ extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Hn extends hn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,h=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2));function m(v,g,p,x,S,E,b,M,_,w,P){const A=E/_,N=b/w,R=E/2,D=b/2,B=M/2,O=_+1,U=w+1;let H=0,k=0;const G=new K;for(let V=0;V<U;V++){const Q=V*N-D;for(let oe=0;oe<O;oe++){const ne=oe*A-R;G[v]=ne*x,G[g]=Q*S,G[p]=B,c.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[p]=M>0?1:-1,f.push(G.x,G.y,G.z),u.push(oe/_),u.push(1-V/w),H+=1}}for(let V=0;V<w;V++)for(let Q=0;Q<_;Q++){const oe=d+Q+O*V,ne=d+Q+O*(V+1),$=d+(Q+1)+O*(V+1),le=d+(Q+1)+O*V;l.push(oe,ne,le),l.push(ne,$,le),k+=6}o.addGroup(h,k,P),h+=k,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Js extends hn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const f=[],u=[],d=[],h=[];let m=0;const v=[],g=i/2;let p=0;x(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(d,3)),this.setAttribute("uv",new Bt(h,2));function x(){const E=new K,b=new K;let M=0;const _=(n-e)/i;for(let w=0;w<=s;w++){const P=[],A=w/s,N=A*(n-e)+e;for(let R=0;R<=r;R++){const D=R/r,B=D*l+o,O=Math.sin(B),U=Math.cos(B);b.x=N*O,b.y=-A*i+g,b.z=N*U,u.push(b.x,b.y,b.z),E.set(O,_,U).normalize(),d.push(E.x,E.y,E.z),h.push(D,1-A),P.push(m++)}v.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const A=v[P][w],N=v[P+1][w],R=v[P+1][w+1],D=v[P][w+1];(e>0||P!==0)&&(f.push(A,N,D),M+=3),(n>0||P!==s-1)&&(f.push(N,R,D),M+=3)}c.addGroup(p,M,0),p+=M}function S(E){const b=m,M=new He,_=new K;let w=0;const P=E===!0?e:n,A=E===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,g*A,0),d.push(0,A,0),h.push(.5,.5),m++;const N=m;for(let R=0;R<=r;R++){const B=R/r*l+o,O=Math.cos(B),U=Math.sin(B);_.x=P*U,_.y=g*A,_.z=P*O,u.push(_.x,_.y,_.z),d.push(0,A,0),M.x=O*.5+.5,M.y=U*.5*A+.5,h.push(M.x,M.y),m++}for(let R=0;R<r;R++){const D=b+R,B=N+R;E===!0?f.push(B,B+1,D):f.push(B+1,B,D),w+=3}c.addGroup(p,w,E===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function KE(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=K_(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=JE(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let f=o,u=l;for(let d=n;d<r;d+=n){const h=t[d],m=t[d+1];h<o&&(o=h),m<l&&(l=m),h>f&&(f=h),m>u&&(u=m)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return bo(s,a,n,o,l,c,0),a}function K_(t,e,n,i,r){let s;if(r===cw(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=qg(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=qg(a/i|0,t[a],t[a+1],s);return s&&ca(s,s.next)&&(Ao(s),s=s.next),s}function os(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ca(n,n.next)||Nt(n.prev,n,n.next)===0)){if(Ao(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function bo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&iw(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?YE(t,i,r,s):$E(t)){e.push(l.i,t.i,c.i),Ao(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=ZE(os(t),e),bo(t,e,n,i,r,s,2)):a===2&&qE(t,e,n,i,r,s):bo(os(t),e,n,i,r,s,1);break}}}function $E(t){const e=t.prev,n=t,i=t.next;if(Nt(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,f=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),h=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=f&&m.x<=d&&m.y>=u&&m.y<=h&&Fa(r,o,s,l,a,c,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function YE(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Nt(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,f=r.y,u=s.y,d=a.y,h=Math.min(o,l,c),m=Math.min(f,u,d),v=Math.max(o,l,c),g=Math.max(f,u,d),p=dh(h,m,e,n,i),x=dh(v,g,e,n,i);let S=t.prevZ,E=t.nextZ;for(;S&&S.z>=p&&E&&E.z<=x;){if(S.x>=h&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,f,l,u,c,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0||(S=S.prevZ,E.x>=h&&E.x<=v&&E.y>=m&&E.y<=g&&E!==r&&E!==a&&Fa(o,f,l,u,c,d,E.x,E.y)&&Nt(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;S&&S.z>=p;){if(S.x>=h&&S.x<=v&&S.y>=m&&S.y<=g&&S!==r&&S!==a&&Fa(o,f,l,u,c,d,S.x,S.y)&&Nt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;E&&E.z<=x;){if(E.x>=h&&E.x<=v&&E.y>=m&&E.y<=g&&E!==r&&E!==a&&Fa(o,f,l,u,c,d,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function ZE(t,e){let n=t;do{const i=n.prev,r=n.next.next;!ca(i,r)&&Y_(i,n,n.next,r)&&To(i,r)&&To(r,i)&&(e.push(i.i,n.i,r.i),Ao(n),Ao(n.next),n=t=r),n=n.next}while(n!==t);return os(n)}function qE(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&aw(a,o)){let l=Z_(a,o);a=os(a,a.next),l=os(l,l.next),bo(a,e,n,i,r,s,0),bo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function JE(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=K_(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(sw(c))}r.sort(QE);for(let s=0;s<r.length;s++)n=ew(r[s],n);return n}function QE(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function ew(t,e){const n=tw(t,e);if(!n)return e;const i=Z_(n,t);return os(i,i.next),os(n,n.next)}function tw(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(ca(t,n))return n;do{if(ca(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let f=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&$_(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);To(n,t)&&(u<f||u===f&&(n.x>a.x||n.x===a.x&&nw(a,n)))&&(a=n,f=u)}n=n.next}while(n!==o);return a}function nw(t,e){return Nt(t.prev,t,e.prev)<0&&Nt(e.next,t,t.next)<0}function iw(t,e,n,i){let r=t;do r.z===0&&(r.z=dh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,rw(r)}function rw(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function dh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function sw(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function $_(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Fa(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&$_(t,e,n,i,r,s,a,o)}function aw(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!ow(t,e)&&(To(t,e)&&To(e,t)&&lw(t,e)&&(Nt(t.prev,t,e.prev)||Nt(t,e.prev,e))||ca(t,e)&&Nt(t.prev,t,t.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ca(t,e){return t.x===e.x&&t.y===e.y}function Y_(t,e,n,i){const r=Rl(Nt(t,e,n)),s=Rl(Nt(t,e,i)),a=Rl(Nt(n,i,t)),o=Rl(Nt(n,i,e));return!!(r!==s&&a!==o||r===0&&Al(t,n,e)||s===0&&Al(t,i,e)||a===0&&Al(n,t,i)||o===0&&Al(n,e,i))}function Al(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Rl(t){return t>0?1:t<0?-1:0}function ow(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Y_(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function To(t,e){return Nt(t.prev,t,t.next)<0?Nt(t,e,t.next)>=0&&Nt(t,t.prev,e)>=0:Nt(t,e,t.prev)<0||Nt(t,t.next,e)<0}function lw(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function Z_(t,e){const n=fh(t.i,t.x,t.y),i=fh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function qg(t,e,n,i){const r=fh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ao(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function fh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cw(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class uw{static triangulate(e,n,i=2){return KE(e,n,i)}}class Pp{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Pp.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Jg(e),Qg(i,e);let a=e.length;n.forEach(Jg);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Qg(i,n[l]);const o=uw.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Jg(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Qg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class iu extends hn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,d=n/l,h=[],m=[],v=[],g=[];for(let p=0;p<f;p++){const x=p*d-a;for(let S=0;S<c;S++){const E=S*u-s;m.push(E,-x,0),v.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const S=x+c*p,E=x+c*(p+1),b=x+1+c*(p+1),M=x+1+c*p;h.push(S,E,M),h.push(E,b,M)}this.setIndex(h),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.width,e.height,e.widthSegments,e.heightSegments)}}class ru extends hn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const f=[],u=new K,d=new K,h=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){const x=[],S=p/i,E=a+S*o,b=e*Math.cos(E),M=Math.sqrt(e*e-b*b);let _=0;p===0&&a===0?_=.5/n:p===i&&l===Math.PI&&(_=-.5/n);for(let w=0;w<=n;w++){const P=w/n,A=r+P*s;u.x=-M*Math.cos(A),u.y=b,u.z=M*Math.sin(A),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(P+_,1-S),x.push(c++)}f.push(x)}for(let p=0;p<i;p++)for(let x=0;x<n;x++){const S=f[p][x+1],E=f[p][x],b=f[p+1][x],M=f[p+1][x+1];(p!==0||a>0)&&h.push(S,E,M),(p!==i-1||l<Math.PI)&&h.push(E,b,M)}this.setIndex(h),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ru(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Np extends hn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],f=[],u=[],d=new K,h=new K,m=new K;for(let v=0;v<=i;v++){const g=a+v/i*o;for(let p=0;p<=r;p++){const x=p/r*s;h.x=(e+n*Math.cos(g))*Math.cos(x),h.y=(e+n*Math.cos(g))*Math.sin(x),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(h,d).normalize(),f.push(m.x,m.y,m.z),u.push(p/r),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=r;g++){const p=(r+1)*v+g-1,x=(r+1)*(v-1)+g-1,S=(r+1)*(v-1)+g,E=(r+1)*v+g;l.push(p,x,E),l.push(x,S,E)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Np(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ua(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(e0(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(e0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=ua(t[n]);for(const r in i)e[r]=i[r]}return e}function e0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function dw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function q_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const fw={clone:ua,merge:mn};var hw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ls extends Oo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hw,this.fragmentShader=pw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=dw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new He().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new St().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class mw extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ki extends Oo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gw extends Oo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=aE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xw extends Oo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const t0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(n0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!n0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function n0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class vw{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){const u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=c.length;u<d;u+=2){const h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const _w=new vw;class Dp{constructor(e){this.manager=e!==void 0?e:_w,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Dp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class Sw extends Error{constructor(e,n){super(e),this.response=n}}class yw extends Dp{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=t0.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:n,onProgress:i,onError:r});return}Ui[e]=[],Ui[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const f=Ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=d?parseInt(d):0,m=h!==0;let v=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:S,value:E})=>{if(S)p.close();else{v+=E.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:h});for(let M=0,_=f.length;M<_;M++){const w=f[M];w.onProgress&&w.onProgress(b)}p.enqueue(E),x()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Sw(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(f=>new DOMParser().parseFromString(f,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(d);return c.arrayBuffer().then(m=>h.decode(m))}}}).then(c=>{t0.add(`file:${e}`,c);const f=Ui[e];delete Ui[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{const f=Ui[e];if(f===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,d=f.length;u<d;u++){const h=f[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class J_ extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Q_ extends J_{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const ud=new St,i0=new K,r0=new K;class Mw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;i0.setFromMatrixPosition(e.matrixWorld),n.position.copy(i0),r0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(r0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){ud.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ud,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Eo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(ud)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cl=new K,Pl=new Rr,xi=new K;class eS extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cl,Pl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Cl,Pl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,xi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const ar=new K,s0=new He,a0=new He;class Kn extends eS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ch*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,n){return this.getViewBounds(e,s0,a0),n.subVectors(a0,s0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(ec*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class tS extends eS{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Ew extends Mw{constructor(){super(new tS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hh extends J_{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Ew}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const ws=-90,bs=1;class Lp extends zn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(ws,bs,e,n);r.layers=this.layers,this.add(r);const s=new Kn(ws,bs,e,n);s.layers=this.layers,this.add(s);const a=new Kn(ws,bs,e,n);a.layers=this.layers,this.add(a);const o=new Kn(ws,bs,e,n);o.layers=this.layers,this.add(o);const l=new Kn(ws,bs,e,n);l.layers=this.layers,this.add(l);const c=new Kn(ws,bs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),e.setRenderTarget(u,d,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class ww extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class bw{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class o0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=tt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(tt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Tw extends Lr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function l0(t,e,n,i){const r=Aw(i);switch(n){case C_:return t*e;case Mp:return t*e/r.components*r.byteLength;case Ep:return t*e/r.components*r.byteLength;case as:return t*e*2/r.components*r.byteLength;case wp:return t*e*2/r.components*r.byteLength;case P_:return t*e*3/r.components*r.byteLength;case Ei:return t*e*4/r.components*r.byteLength;case bp:return t*e*4/r.components*r.byteLength;case Zl:case ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Jl:case Ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lf:case Uf:return Math.max(t,16)*Math.max(e,8)/4;case Df:case If:return Math.max(t,8)*Math.max(e,8)/2;case kf:case Ff:case Bf:case zf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Of:case Nc:case Hf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case jf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case $f:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Yf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Zf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case qf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Qf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case sh:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Dc:case oh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Aw(t){switch(t){case kn:case b_:return{byteLength:1,components:1};case Mo:case T_:case Ci:return{byteLength:2,components:1};case Sp:case yp:return{byteLength:2,components:4};case Ri:case _p:case $n:return{byteLength:4,components:1};case A_:case R_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vp}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nS(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function Rw(t){const e=new WeakMap;function n(l,c){const f=l.array,u=l.usage,d=f.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,f,u),l.onUploadCallback();let m;if(f instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)m=t.HALF_FLOAT;else if(f instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)m=t.SHORT;else if(f instanceof Uint32Array)m=t.UNSIGNED_INT;else if(f instanceof Int32Array)m=t.INT;else if(f instanceof Int8Array)m=t.BYTE;else if(f instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:h,type:m,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,f){const u=c.array,d=c.updateRanges;if(t.bindBuffer(f,l),d.length===0)t.bufferSubData(f,0,u);else{d.sort(r);let h=0;for(let m=1;m<d.length;m++){const v=d[h],g=d[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++h,d[h]=g)}d.length=h+1;for(let m=0,v=d.length;m<v;m++){const g=d[m];t.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var Cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pw=`#ifdef USE_ALPHAHASH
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
#endif`,Nw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uw=`#ifdef USE_AOMAP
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
#endif`,kw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fw=`#ifdef USE_BATCHING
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
#endif`,Ow=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gw=`#ifdef USE_IRIDESCENCE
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
#endif`,Vw=`#ifdef USE_BUMPMAP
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
#endif`,Ww=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jw=`#define PI 3.141592653589793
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
} // validated`,Qw=`vec3 transformedNormal = objectNormal;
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
#endif`,eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ib=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rb="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mb=`#ifdef USE_GRADIENTMAP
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
}`,gb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_b=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sb=`#ifdef USE_ANISOTROPY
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
#endif`,yb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bb=`PhysicalMaterial material;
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
#endif`,Tb=`uniform sampler2D dfgLUT;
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
}`,Ab=`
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ob=`#if defined( USE_POINTS_UV )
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
#endif`,Bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`#ifdef USE_MORPHTARGETS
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
#endif`,jb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qb=`#ifdef USE_NORMALMAP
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
#endif`,Jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hT=`float getShadowMask() {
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
}`,pT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mT=`#ifdef USE_SKINNING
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
#endif`,gT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xT=`#ifdef USE_SKINNING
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
#endif`,vT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_T=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ST=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MT=`#ifdef USE_TRANSMISSION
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
#endif`,ET=`#ifdef USE_TRANSMISSION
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
#endif`,wT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CT=`uniform sampler2D t2D;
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
}`,PT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NT=`uniform float backgroundBlurriness;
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
}`,DT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IT=`#include <common>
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
}`,UT=`#if DEPTH_PACKING == 3200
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
}`,kT=`#define DISTANCE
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
}`,FT=`#define DISTANCE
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
}`,OT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zT=`uniform float scale;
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
}`,HT=`uniform vec3 diffuse;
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
}`,GT=`#include <common>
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
}`,VT=`uniform vec3 diffuse;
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
}`,WT=`#define LAMBERT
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
}`,jT=`#define LAMBERT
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
}`,XT=`#define MATCAP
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
}`,KT=`#define MATCAP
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
}`,$T=`#define NORMAL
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
}`,YT=`#define NORMAL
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
}`,ZT=`#define PHONG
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
}`,qT=`#define PHONG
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
}`,JT=`#define STANDARD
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
}`,QT=`#define STANDARD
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
}`,e2=`#define TOON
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
}`,t2=`#define TOON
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
}`,n2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,r2=`#include <common>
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
}`,s2=`uniform vec3 color;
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
}`,a2=`uniform float rotation;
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
}`,o2=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Cw,alphahash_pars_fragment:Pw,alphamap_fragment:Nw,alphamap_pars_fragment:Dw,alphatest_fragment:Lw,alphatest_pars_fragment:Iw,aomap_fragment:Uw,aomap_pars_fragment:kw,batching_pars_vertex:Fw,batching_vertex:Ow,begin_vertex:Bw,beginnormal_vertex:zw,bsdfs:Hw,iridescence_fragment:Gw,bumpmap_pars_fragment:Vw,clipping_planes_fragment:Ww,clipping_planes_pars_fragment:jw,clipping_planes_pars_vertex:Xw,clipping_planes_vertex:Kw,color_fragment:$w,color_pars_fragment:Yw,color_pars_vertex:Zw,color_vertex:qw,common:Jw,defaultnormal_vertex:Qw,displacementmap_pars_vertex:eb,displacementmap_vertex:tb,emissivemap_fragment:nb,emissivemap_pars_fragment:ib,colorspace_fragment:rb,colorspace_pars_fragment:sb,envmap_fragment:ab,envmap_common_pars_fragment:ob,envmap_pars_fragment:lb,envmap_pars_vertex:cb,envmap_physical_pars_fragment:Sb,envmap_vertex:ub,fog_vertex:db,fog_pars_vertex:fb,fog_fragment:hb,fog_pars_fragment:pb,gradientmap_pars_fragment:mb,lightmap_pars_fragment:gb,lights_lambert_fragment:xb,lights_lambert_pars_fragment:vb,lights_pars_begin:_b,lights_toon_fragment:yb,lights_toon_pars_fragment:Mb,lights_phong_fragment:Eb,lights_phong_pars_fragment:wb,lights_physical_fragment:bb,lights_physical_pars_fragment:Tb,lights_fragment_begin:Ab,lights_fragment_maps:Rb,lights_fragment_end:Cb,lightprobes_pars_fragment:Pb,logdepthbuf_fragment:Nb,logdepthbuf_pars_fragment:Db,logdepthbuf_pars_vertex:Lb,logdepthbuf_vertex:Ib,map_fragment:Ub,map_pars_fragment:kb,map_particle_fragment:Fb,map_particle_pars_fragment:Ob,metalnessmap_fragment:Bb,metalnessmap_pars_fragment:zb,morphinstance_vertex:Hb,morphcolor_vertex:Gb,morphnormal_vertex:Vb,morphtarget_pars_vertex:Wb,morphtarget_vertex:jb,normal_fragment_begin:Xb,normal_fragment_maps:Kb,normal_pars_fragment:$b,normal_pars_vertex:Yb,normal_vertex:Zb,normalmap_pars_fragment:qb,clearcoat_normal_fragment_begin:Jb,clearcoat_normal_fragment_maps:Qb,clearcoat_pars_fragment:eT,iridescence_pars_fragment:tT,opaque_fragment:nT,packing:iT,premultiplied_alpha_fragment:rT,project_vertex:sT,dithering_fragment:aT,dithering_pars_fragment:oT,roughnessmap_fragment:lT,roughnessmap_pars_fragment:cT,shadowmap_pars_fragment:uT,shadowmap_pars_vertex:dT,shadowmap_vertex:fT,shadowmask_pars_fragment:hT,skinbase_vertex:pT,skinning_pars_vertex:mT,skinning_vertex:gT,skinnormal_vertex:xT,specularmap_fragment:vT,specularmap_pars_fragment:_T,tonemapping_fragment:ST,tonemapping_pars_fragment:yT,transmission_fragment:MT,transmission_pars_fragment:ET,uv_pars_fragment:wT,uv_pars_vertex:bT,uv_vertex:TT,worldpos_vertex:AT,background_vert:RT,background_frag:CT,backgroundCube_vert:PT,backgroundCube_frag:NT,cube_vert:DT,cube_frag:LT,depth_vert:IT,depth_frag:UT,distance_vert:kT,distance_frag:FT,equirect_vert:OT,equirect_frag:BT,linedashed_vert:zT,linedashed_frag:HT,meshbasic_vert:GT,meshbasic_frag:VT,meshlambert_vert:WT,meshlambert_frag:jT,meshmatcap_vert:XT,meshmatcap_frag:KT,meshnormal_vert:$T,meshnormal_frag:YT,meshphong_vert:ZT,meshphong_frag:qT,meshphysical_vert:JT,meshphysical_frag:QT,meshtoon_vert:e2,meshtoon_frag:t2,points_vert:n2,points_frag:i2,shadow_vert:r2,shadow_frag:s2,sprite_vert:a2,sprite_frag:o2};class Ip extends Ai{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new W_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hn(5,5,5),s=new ls({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Zs});s.uniforms.tEquirect.value=n;const a=new Mt(r,s),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Tn),new Lp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class iS{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Lp(1,10,null),this._boxMesh=new Mt(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Ar||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=u0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=u0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function kc(t,e,n){return new Ip(t,{minFilter:aa,generateMipmaps:e,type:Ci,colorSpace:Lc,depthBuffer:n})}function pa(t,e,n){return new ls({name:t,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:n,side:Pn,blending:Zs,depthTest:!1,depthWrite:!1})}function c0(t){return pa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function u0(t){return pa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const l2=256,d0=256,c2=512;class u2{constructor(e){this._cubeMapGenerator=new iS(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(uh(6/s),16),l2),o=Math.min(2*a,d0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=kc(a,!1,!1),i.texture.minFilter=Tn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=d2());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(f*f),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Ar||e.mapping===ss?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(uh(r),d0),c2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=kc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function d2(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Te={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Si={basic:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:mn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:mn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:mn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:mn([Te.points,Te.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:mn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:mn([Te.common,Te.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:mn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:mn([Te.sprite,Te.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:mn([Te.common,Te.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:mn([Te.lights,Te.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Si.physical={uniforms:mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const Nl={r:0,b:0,g:0},f2=new St,rS=new Xe;rS.set(-1,0,0,0,1,0,0,0,1);function h2(t,e,n,i,r,s){const a=new Qe(0);let o=r===!0?0:1,l,c,f=null,u=0,d=null,h=new WeakMap,m=null;function v(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){const _=M.mapping;(_===Ar||_===ss||_===$l||_===Yl)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(b):M=e.get(M)}return M}function g(b){const M=b.background;let _=h.get(b);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},h.set(b,_));const w=b.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==w){const P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new u2(t)),_.renderTarget=m.fromTexture(M,w,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function p(b){let M=!1;const _=v(b);_===null?S(a,o):_&&_.isColor&&(S(_,1),M=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(b,M){const _=v(M);_&&_.isCubeTexture?(c===void 0&&(c=new Mt(new Hn(1,1,1),new ls({name:"BackgroundCubeMaterial",uniforms:ua(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rS),c.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,(f!==_||u!==_.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,d=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Mt(new iu(2,2),new ls({name:"BackgroundMaterial",uniforms:ua(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(_.colorSpace)!==vt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,d=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,M){b.getRGB(Nl,q_(t)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,M,s)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:p,addToRenderList:x,dispose:E}}function p2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(N,R,D,B,O){let U=!1;const H=u(N,B,D,R);s!==H&&(s=H,c(s.object)),U=h(N,B,D,O),U&&m(N,B,D,O),O!==null&&e.update(O,t.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,E(N,R,D,B),O!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function f(N){return t.deleteVertexArray(N)}function u(N,R,D,B){const O=B.wireframe===!0;let U=i[R.id];U===void 0&&(U={},i[R.id]=U);const H=N.isInstancedMesh===!0?N.id:0;let k=U[H];k===void 0&&(k={},U[H]=k);let G=k[D.id];G===void 0&&(G={},k[D.id]=G);let V=G[O];return V===void 0&&(V=d(l()),G[O]=V),V}function d(N){const R=[],D=[],B=[];for(let O=0;O<n;O++)R[O]=0,D[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:B,object:N,attributes:{},index:null}}function h(N,R,D,B){const O=s.attributes,U=R.attributes;let H=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){const Q=O[G];let oe=U[G];if(oe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;H++}return s.attributesNum!==H||s.index!==B}function m(N,R,D,B){const O={},U=R.attributes;let H=0;const k=D.getAttributes();for(const G in k)if(k[G].location>=0){let Q=U[G];Q===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));const oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),O[G]=oe,H++}s.attributes=O,s.attributesNum=H,s.index=B}function v(){const N=s.newAttributes;for(let R=0,D=N.length;R<D;R++)N[R]=0}function g(N){p(N,0)}function p(N,R){const D=s.newAttributes,B=s.enabledAttributes,O=s.attributeDivisors;D[N]=1,B[N]===0&&(t.enableVertexAttribArray(N),B[N]=1),O[N]!==R&&(t.vertexAttribDivisor(N,R),O[N]=R)}function x(){const N=s.newAttributes,R=s.enabledAttributes;for(let D=0,B=R.length;D<B;D++)R[D]!==N[D]&&(t.disableVertexAttribArray(D),R[D]=0)}function S(N,R,D,B,O,U,H){H===!0?t.vertexAttribIPointer(N,R,D,O,U):t.vertexAttribPointer(N,R,D,B,O,U)}function E(N,R,D,B){v();const O=B.attributes,U=D.getAttributes(),H=R.defaultAttributeValues;for(const k in U){const G=U[k];if(G.location>=0){let V=O[k];if(V===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){const Q=V.normalized,oe=V.itemSize,ne=e.get(V);if(ne===void 0)continue;const $=ne.buffer,le=ne.type,re=ne.bytesPerElement,pe=le===t.INT||le===t.UNSIGNED_INT||V.gpuType===_p;if(V.isInterleavedBufferAttribute){const ce=V.data,Ce=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,at=V.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ae=0;Ae<G.locationSize;Ae++)p(G.location+Ae,ce.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<G.locationSize;Ae++)g(G.location+Ae);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Ae=0;Ae<G.locationSize;Ae++)S(G.location+Ae,oe/G.locationSize,le,Q,Ce*re,(at+oe/G.locationSize*Ae)*re,pe)}else{if(V.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,V.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce);t.bindBuffer(t.ARRAY_BUFFER,$);for(let ce=0;ce<G.locationSize;ce++)S(G.location+ce,oe/G.locationSize,le,Q,oe*re,oe/G.locationSize*ce*re,pe)}}else if(H!==void 0){const Q=H[k];if(Q!==void 0)switch(Q.length){case 2:t.vertexAttrib2fv(G.location,Q);break;case 3:t.vertexAttrib3fv(G.location,Q);break;case 4:t.vertexAttrib4fv(G.location,Q);break;default:t.vertexAttrib1fv(G.location,Q)}}}}x()}function b(){P();for(const N in i){const R=i[N];for(const D in R){const B=R[D];for(const O in B){const U=B[O];for(const H in U)f(U[H].object),delete U[H];delete B[O]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;const R=i[N.id];for(const D in R){const B=R[D];for(const O in B){const U=B[O];for(const H in U)f(U[H].object),delete U[H];delete B[O]}}delete i[N.id]}function _(N){for(const R in i){const D=i[R];for(const B in D){const O=D[B];if(O[N.id]===void 0)continue;const U=O[N.id];for(const H in U)f(U[H].object),delete U[H];delete O[N.id]}}}function w(N){for(const R in i){const D=i[R],B=N.isInstancedMesh===!0?N.id:0,O=D[B];if(O!==void 0){for(const U in O){const H=O[U];for(const k in H)f(H[k].object),delete H[k];delete O[U]}delete D[B],Object.keys(D).length===0&&delete i[R]}}}function P(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function m2(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,f){f!==0&&(t.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function g2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ei&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const w=_===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==kn&&_!==$n&&!w&&i.convert(_)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const f=l(c);f!==c&&(je("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:E,maxSamples:b,samples:M}}function x2(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Oi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=f(u,d,0)},this.setState=function(u,d,h){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?f(null):c();else{const x=s?0:i,S=x*4;let E=p.clippingState||null;l.value=E,E=f(m,d,S,h);for(let b=0;b!==S;++b)E[b]=n[b];p.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=h+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,E=h;S!==v;++S,E+=4)a.copy(u[S]).applyMatrix4(x,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const f0=256,v2=3,_2=20,sS=256,aS=16,S2=3,y2=new K,M2=new Qe;class Fc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new iS(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=y2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(M2));const g=new Lp(i,r,f);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=v,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(f0,uh(e))}_fromTexture(e,n){e.mapping===Ar||e.mapping===ss?this._setSize(e.image.length===0?f0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=kc(e,!1,!1),i=Math.log2(e)-v2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=E2(),this._integrationMaterial=w2());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/aS);for(let a=0;a<=i;a++){const o=Fc.lodToRoughness(a,i);if(a>i-S2)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(sS*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=b2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function E2(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sS}u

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
	`)}function w2(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:aS}},`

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
	`)}function b2(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_2}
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
	`)}function T2(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===$l||h===Yl)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Ip(m.height);return v.fromEquirectangularTexture(t,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===$l||h===Yl,v=h===Ar||h===ss;if(m||v){let g=n.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new Fc(t)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new Fc(t)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===$l?d.mapping=Ar:h===Yl&&(d.mapping=ss),d}function l(d){let h=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function f(d){const h=d.target;h.removeEventListener("dispose",f);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function A2(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Vi("WebGLRenderer: "+i+" extension not supported."),r}}}function R2(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const v=s.get(m);v&&(e.remove(v),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),a.register(v,v.id,v),n.memory.geometries++),v}function f(m){const v=m.attributes;for(const g in v)e.update(v[g],t.ARRAY_BUFFER)}function u(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=v!==null?v.count:g.count-1,S=g.count>=65535?z_:B_,E=new S(Math.ceil(x/3)*6,1),b=E.array;if(v!==null){const _=v.array;p=v.version;for(let w=0,P=0;w<x;w+=3){const A=_[w+0],N=_[w+1],R=_[w+2];b[P++]=A,b[P++]=N,b[P++]=N,b[P++]=R,b[P++]=R,b[P++]=A}}else{p=g.version;for(let _=0,w=0;_<x;_+=3){const P=_+0,A=_+1,N=_+2;b[w++]=P,b[w++]=A,b[w++]=A,b[w++]=N,b[w++]=N,b[w++]=P}}E.version=p;const M=s.get(m);M&&e.remove(M),s.set(m,E)}function d(m){const v=s.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&u(m)}else u(m);return s.get(m)}function h(){for(const m in r){const v=r[m].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function C2(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,h){h!==0&&(t.drawElementsInstanced(i,d,s,u*a,h),n.update(d,i,h))}function f(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,h);let v=0;for(let g=0;g<h;g++)v+=d[g];n.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function P2(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function N2(t,e,n){const i=new WeakMap,r=new At;function s(a,o,l){const c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let P=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();const h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let E=o.attributes.position.count*S,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const M=new Float32Array(E*b*4*u),_=new U_(M,E,b,u);_.type=$n,_.needsUpdate=!0;const w=S*4;for(let A=0;A<u;A++){const N=g[A],R=p[A],D=x[A],B=E*b*4*A;for(let O=0;O<N.count;O++){const U=O*w;h===!0&&(r.fromBufferAttribute(N,O),M[B+U+0]=r.x,M[B+U+1]=r.y,M[B+U+2]=r.z,M[B+U+3]=0),m===!0&&(r.fromBufferAttribute(R,O),M[B+U+4]=r.x,M[B+U+5]=r.y,M[B+U+6]=r.z,M[B+U+7]=0),v===!0&&(r.fromBufferAttribute(D,O),M[B+U+8]=r.x,M[B+U+9]=r.y,M[B+U+10]=r.z,M[B+U+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:_,size:new He(E,b)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function D2(t,e,n,i,r){let s=new WeakMap;function a(c){const f=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==f&&(e.update(d),s.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==f&&(h.update(),s.set(h,f))}return d}function o(){s=new WeakMap}function l(c){const f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:a,dispose:o}}const L2={[x_]:"LINEAR_TONE_MAPPING",[v_]:"REINHARD_TONE_MAPPING",[__]:"CINEON_TONE_MAPPING",[S_]:"ACES_FILMIC_TONE_MAPPING",[M_]:"AGX_TONE_MAPPING",[E_]:"NEUTRAL_TONE_MAPPING",[y_]:"CUSTOM_TONE_MAPPING"};function I2(t,e,n,i,r,s){const a=new Ai(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const f=new hn;f.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Bt([0,2,0,0,2,0],2));const u=new mw({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(f,u),h=new tS(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,x=null,S=[],E=!1,b=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let w=0;w<S.length;w++){const P=S[w];P.setSize&&P.setSize(M,_)}},this.setEffects=function(M){S=M,E=S.length>0&&S[0].isRenderPass===!0;const _=a.width,w=a.height;S.length>0&&o===null&&(o=new Ai(_,w,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(_,w,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&S.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new la(_,w),s===!0&&(c.format=Bi,c.type=oa)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<S.length;A++){const N=S[A];N.setSize&&N.setSize(_,w),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,_){if(g||M.toneMapping===ji&&S.length===0)return!1;if(x=_,_!==null){const w=_.width,P=_.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=ji,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=p,g=!0;const _=performance.now(),w=(_-b)/1e3;b=_;let P=a,A=o;for(let N=0;N<S.length;N++){const R=S[N];R.enabled!==!1&&(R.render(M,A,P,w),R.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(m!==M.outputColorSpace||v!==M.toneMapping){m=M.outputColorSpace,v=M.toneMapping,u.defines={},ot.getTransfer(m)===vt&&(u.defines.SRGB_TRANSFER="");const N=L2[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(x),M.render(d,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}const oS=new vn,lS=new la(1,1),cS=new j_(1),uS=new U_,dS=new RE,fS=new W_,h0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),x0=new Float32Array(4);function ma(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=h0[r];if(s===void 0&&(s=new Float32Array(r),h0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Yt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function su(t,e){let n=p0[e];n===void 0&&(n=new Int32Array(e),p0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function U2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function k2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Yt(n,e)}}function F2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Yt(n,e)}}function O2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Yt(n,e)}}function B2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;x0.set(i),t.uniformMatrix2fv(this.addr,!1,x0),Yt(n,i)}}function z2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;g0.set(i),t.uniformMatrix3fv(this.addr,!1,g0),Yt(n,i)}}function H2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Yt(n,e)}else{if($t(n,i))return;m0.set(i),t.uniformMatrix4fv(this.addr,!1,m0),Yt(n,i)}}function G2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function V2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Yt(n,e)}}function W2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Yt(n,e)}}function j2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Yt(n,e)}}function X2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function K2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Yt(n,e)}}function $2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Yt(n,e)}}function Y2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Yt(n,e)}}function au(t){return t.version===0&&(t.compareFunction=L_,t.needsUpdate=!0),t}function Z2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=au(lS):s=oS,n.setTexture2D(e||s,r)}function q2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||dS,r)}function J2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=au(cS):s=fS,n.setTextureCube(e||s,r)}function Q2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||uS,r)}function eA(t){switch(t){case 5126:return U2;case 35664:return k2;case 35665:return F2;case 35666:return O2;case 35674:return B2;case 35675:return z2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return W2;case 35669:case 35673:return j2;case 5125:return X2;case 36294:return K2;case 36295:return $2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}function tA(t,e){t.uniform1fv(this.addr,e)}function nA(t,e){const n=ma(e,this.size,2);t.uniform2fv(this.addr,n)}function iA(t,e){const n=ma(e,this.size,3);t.uniform3fv(this.addr,n)}function rA(t,e){const n=ma(e,this.size,4);t.uniform4fv(this.addr,n)}function sA(t,e){const n=ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function aA(t,e){const n=ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function oA(t,e){const n=ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lA(t,e){t.uniform1iv(this.addr,e)}function cA(t,e){t.uniform2iv(this.addr,e)}function uA(t,e){t.uniform3iv(this.addr,e)}function dA(t,e){t.uniform4iv(this.addr,e)}function fA(t,e){t.uniform1uiv(this.addr,e)}function hA(t,e){t.uniform2uiv(this.addr,e)}function pA(t,e){t.uniform3uiv(this.addr,e)}function mA(t,e){t.uniform4uiv(this.addr,e)}function gA(t,e,n){const i=this.cache,r=e.length,s=su(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=au(lS):a=oS;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function xA(t,e,n){const i=this.cache,r=e.length,s=su(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||dS,s[a])}function vA(t,e,n){const i=this.cache,r=e.length,s=su(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=au(cS):a=fS;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function _A(t,e,n){const i=this.cache,r=e.length,s=su(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Yt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||uS,s[a])}function SA(t){switch(t){case 5126:return tA;case 35664:return nA;case 35665:return iA;case 35666:return rA;case 35674:return sA;case 35675:return aA;case 35676:return oA;case 5124:case 35670:return lA;case 35667:case 35671:return cA;case 35668:case 35672:return uA;case 35669:case 35673:return dA;case 5125:return fA;case 36294:return hA;case 36295:return pA;case 36296:return mA;case 35678:case 36198:case 36298:case 36306:case 35682:return gA;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}class yA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eA(n.type)}}class MA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=SA(n.type)}}class EA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const dd=/(\w+)(\])?(\[|\.)?/g;function v0(t,e){t.seq.push(e),t.map[e.id]=e}function wA(t,e,n){const i=t.name,r=i.length;for(dd.lastIndex=0;;){const s=dd.exec(i),a=dd.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){v0(n,c===void 0?new yA(o,t,e):new MA(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new EA(o),v0(n,u)),n=u}}}class tc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);wA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function _0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const bA=37297;let TA=0;function AA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const S0=new Xe;function RA(t){ot._getMatrix(S0,ot.workingColorSpace,t);const e=`mat3( ${S0.elements.map(n=>n.toFixed(4))} )`;switch(ot.getTransfer(t)){case Ic:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function y0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+AA(t.getShaderSource(e),o)}else return s}function CA(t,e){const n=RA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const PA={[x_]:"Linear",[v_]:"Reinhard",[__]:"Cineon",[S_]:"ACESFilmic",[M_]:"AgX",[E_]:"Neutral",[y_]:"Custom"};function NA(t,e){const n=PA[e];return n===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Dl=new K;function DA(){ot.getLuminanceCoefficients(Dl);const t=Dl.x.toFixed(4),e=Dl.y.toFixed(4),n=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function IA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function UA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Oa(t){return t!==""}function M0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function E0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kA=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(t){return t.replace(kA,FA)}function FA(t,e){const n=Je[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(n)}const OA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(t){return t.replace(OA,BA)}function BA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function b0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const zA={[Kl]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function HA(t){return zA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GA={[ss]:"ENVMAP_MODE_REFRACTION"};function VA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":GA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const WA={[g_]:"ENVMAP_BLENDING_MULTIPLY",[iE]:"ENVMAP_BLENDING_MIX",[rE]:"ENVMAP_BLENDING_ADD"};function jA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":WA[t.combine]||"ENVMAP_BLENDING_NONE"}function XA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=HA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=VA(n),u=jA(n),d=LA(n),h=IA(s),m=r.createProgram();let v,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(v=[b0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[b0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?Je.tonemapping_pars_fragment:"",n.toneMapping!==ji?NA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,CA("linearToOutputTexel",n.outputColorSpace),DA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oa).join(`
`)),a=ph(a),a=M0(a,n),a=E0(a,n),o=ph(o),o=M0(o,n),o=E0(o,n),a=w0(a),o=w0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Ag?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ag?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+v+a,S=p+g+o,E=_0(r,r.VERTEX_SHADER,x),b=_0(r,r.FRAGMENT_SHADER,S);r.attachShader(m,E),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(A){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",R=r.getShaderInfoLog(E)||"",D=r.getShaderInfoLog(b)||"",B=N.trim(),O=R.trim(),U=D.trim();let H=!0,k=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,E,b);else{const G=y0(r,E,"vertex"),V=y0(r,b,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+G+`
`+V)}else B!==""?je("WebGLProgram: Program Info Log:",B):(O===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:H,programLog:B,vertexShader:{log:O,prefix:v},fragmentShader:{log:U,prefix:g}})}r.deleteShader(E),r.deleteShader(b),_=new tc(r,m),w=UA(r,m)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,bA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=b,this}let KA=0;class $A{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new YA(e),n.set(e,i)),i}}class YA{constructor(e){this.id=KA++,this.code=e,this.usedTimes=0}}function ZA(t){return t===as||t===Nc||t===Dc}function qA(t,e,n,i,r,s){const a=new k_,o=new $A,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,P,A,N,R){const D=A.fog,B=N.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,H=e.get(_.envMap||O,U),k=d[_.type];let G=i.precision;_.precision!==null&&(G=i.getMaxPrecision(_.precision),G!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));const V=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Q=V!==void 0?V.length:0;let oe=0;B.morphAttributes.position!==void 0&&(oe=1),B.morphAttributes.normal!==void 0&&(oe=2),B.morphAttributes.color!==void 0&&(oe=3);let ne,$,le,re;if(k){const be=Si[k];ne=be.vertexShader,$=be.fragmentShader}else{ne=_.vertexShader,$=_.fragmentShader;const be=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,be,qe),le=be.id,re=qe.id}const pe=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,at=N.isBatchedMesh===!0,Ae=!!_.map,ze=!!_.matcap,q=!!H,fe=q&&H.isPMREMTexture===!0,Ge=!!_.aoMap,ke=!!_.lightMap,nt=!!_.bumpMap&&_.wireframe===!1,$e=!!_.normalMap,rt=!!_.displacementMap,gt=!!_.emissiveMap,xt=!!_.metalnessMap,Ye=!!_.roughnessMap,ct=_.anisotropy>0,z=_.clearcoat>0,J=_.diffuseRoughness>0,Be=_.dispersion>0,Ke=_.retroreflectivity>0,me=_.iridescence>0,ut=_.sheen>0,Le=_.transmission>0,Fe=ct&&!!_.anisotropyMap,L=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,j=z&&!!_.clearcoatRoughnessMap,se=J&&!!_.diffuseRoughnessMap,ae=me&&!!_.iridescenceMap,ge=me&&!!_.iridescenceThicknessMap,I=ut&&!!_.sheenColorMap,X=ut&&!!_.sheenRoughnessMap,Y=!!_.specularMap,ue=!!_.specularColorMap,Se=!!_.specularIntensityMap,F=Le&&!!_.transmissionMap,ie=Le&&!!_.thicknessMap,de=!!_.gradientMap,_e=!!_.alphaMap,Ee=_.alphaTest>0,we=!!_.alphaHash,Ve=!!_.extensions;let he=ji;_.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(he=t.toneMapping);const Ze=fe?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ue={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:$,defines:_.defines,customVertexShaderID:le,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:at,batchingColor:at&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:pe===null?t.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:ze,envMap:q,envMapMode:q&&H.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ze.length-1:null,envMapSize:fe?Ze[0].width:null,aoMap:Ge,lightMap:ke,bumpMap:nt,normalMap:$e,displacementMap:rt,emissiveMap:gt,normalMapObjectSpace:$e&&_.normalMapType===oE,normalMapTangentSpace:$e&&_.normalMapType===lh,packedNormalMap:$e&&_.normalMapType===lh&&ZA(_.normalMap.format),metalnessMap:xt,roughnessMap:Ye,anisotropy:ct,anisotropyMap:Fe,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:J,diffuseRoughnessMap:se,dispersion:Be,retroreflection:Ke,iridescence:me,iridescenceMap:ae,iridescenceThicknessMap:ge,sheen:ut,sheenColorMap:I,sheenRoughnessMap:X,specularMap:Y,specularColorMap:ue,specularIntensityMap:Se,transmission:Le,transmissionMap:F,thicknessMap:ie,gradientMap:de,opaque:_.transparent===!1&&_.blending===Za&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ee,alphaHash:we,combine:_.combine,mapUv:Ae&&h(_.map.channel),aoMapUv:Ge&&h(_.aoMap.channel),lightMapUv:ke&&h(_.lightMap.channel),bumpMapUv:nt&&h(_.bumpMap.channel),normalMapUv:$e&&h(_.normalMap.channel),displacementMapUv:rt&&h(_.displacementMap.channel),emissiveMapUv:gt&&h(_.emissiveMap.channel),metalnessMapUv:xt&&h(_.metalnessMap.channel),roughnessMapUv:Ye&&h(_.roughnessMap.channel),anisotropyMapUv:Fe&&h(_.anisotropyMap.channel),clearcoatMapUv:L&&h(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&h(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&h(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&h(_.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&h(_.iridescenceThicknessMap.channel),sheenColorMapUv:I&&h(_.sheenColorMap.channel),sheenRoughnessMapUv:X&&h(_.sheenRoughnessMap.channel),specularMapUv:Y&&h(_.specularMap.channel),specularColorMapUv:ue&&h(_.specularColorMap.channel),specularIntensityMapUv:Se&&h(_.specularIntensityMap.channel),transmissionMapUv:F&&h(_.transmissionMap.channel),thicknessMapUv:ie&&h(_.thicknessMap.channel),alphaMapUv:_e&&h(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&($e||ct),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Ae||_e),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&$e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:oe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(be=>be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:he,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:gt&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Mi,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function v(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)w.push(P),w.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(w,_),p(w,_)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const w=d[_.type];let P;if(w){const A=Si[w];P=fw.clone(A.uniforms)}else P=_.uniforms;return P}function S(_,w){let P=f.get(w);return P!==void 0?++P.usedTimes:(P=new XA(t,w,_,r),c.push(P),f.set(w,P)),P}function E(_){if(--_.usedTimes===0){const w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:E,releaseShaderCache:b,programs:c,dispose:M}}function JA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function QA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function T0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function A0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,m,v,g,p){let x=t[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:p},t[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=m,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function l(d,h,m,v,g,p,x){x.reversedDepth===!0&&(g=-g);const S=o(d,h,m,v,g,p);m.transmission>0?i.push(S):m.transparent===!0?r.push(S):n.push(S)}function c(d,h,m,v,g,p){const x=o(d,h,m,v,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function f(d,h){n.length>1&&n.sort(d||QA),i.length>1&&i.sort(h||T0),r.length>1&&r.sort(h||T0)}function u(){for(let d=e,h=t.length;d<h;d++){const m=t[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function eR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new A0,t.set(i,[a])):r>=s.length?(a=new A0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function tR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new K,color:new Qe};break;case"SpotLight":n={position:new K,direction:new K,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new K,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new K,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new K,halfWidth:new K,halfHeight:new K};break}return t[e.id]=n,n}}}function nR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let iR=0;function rR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sR(t){const e=new tR,n=nR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new K,s=new St,a=new St;function o(c){let f=0,u=0,d=0,h=0,m=0,v=0,g=0,p=0,x=0,S=0,E=0,b=0,M=0,_=0,w=0,P=0;c.sort(rR);for(let N=0,R=c.length;N<R;N++){const D=c[N],B=D.color,O=D.intensity,U=D.distance;let H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===as?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)f+=B.r*O,u+=B.g*O,d+=B.b*O;else if(D.isSunLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,V=n.get(D);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=V,i.sunShadowMap[m]=H;const Q=G.getViewportCount();for(let oe=0;oe<Q;oe++)i.sunShadowMatrix[v+oe]=G.getMatrix(oe),i.sunShadowCascade[v+oe]=G._cascadeData[oe];v+=Q,m++}i.sun[h]=k,h++}else if(D.isDirectionalLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,V=n.get(D);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=D.shadow.matrix,b++}i.directional[g]=k,g++}else if(D.isSpotLight){const k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(B).multiplyScalar(O),k.distance=U,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,i.spot[x]=k;const G=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,G.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[x]=G.matrix,D.castShadow){const V=n.get(D);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=H,_++}x++}else if(D.isRectAreaLight){const k=e.get(D);k.color.copy(B).multiplyScalar(O),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),i.rectArea[S]=k,S++}else if(D.isPointLight){const k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){const G=D.shadow,V=n.get(D);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=D.shadow.matrix,M++}i.point[p]=k,p++}else if(D.isHemisphereLight){const k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(O),k.groundColor.copy(D.groundColor).multiplyScalar(O),i.hemi[E]=k,E++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.sunLength!==h||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==S||A.hemiLength!==E||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==w)&&(i.sun.length=h,i.directional.length=g,i.spot.length=x,i.rectArea.length=S,i.point.length=p,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,A.sunLength=h,A.directionalLength=g,A.pointLength=p,A.spotLength=x,A.rectAreaLength=S,A.hemiLength=E,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=w,i.version=iR++)}function l(c,f){let u=0,d=0,h=0,m=0,v=0,g=0;const p=f.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const E=c[x];if(E.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(p),u++}else if(E.isDirectionalLight){const b=i.directional[d];b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),d++}else if(E.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const b=i.rectArea[v];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function R0(t){const e=new sR(t),n=[],i=[],r=[];function s(u){f.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function aR(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new R0(t),e.set(r,[o])):s>=a.length?(o=new R0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const oR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lR=`uniform sampler2D shadow_pass;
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
}`,cR=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],uR=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],C0=new St,Na=new K,fd=new K;function dR(t,e,n){let i=new wo;const r=new He,s=new He,a=new At,o=new gw,l=new xw,c={},f=n.maxTextureSize,u={[rs]:Pn,[Pn]:rs,[Mi]:Mi},d=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:oR,fragmentShader:lR}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Mt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let p=this.type;this.render=function(M,_,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===h_&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kl);const P=t.getRenderTarget(),A=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),R=t.state;R.setBlending(Zs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const D=p!==this.type;D&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(O=>O.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,O=M.length;B<O;B++){const U=M[B],H=U.shadow;if(H===void 0){je("WebGLShadowMap:",U,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const k=H.getFrameExtents();r.multiply(k),s.copy(H.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/k.x),r.x=s.x*k.x,H.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/k.y),r.y=s.y*k.y,H.mapSize.y=s.y));const G=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=G,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ka){if(U.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Ai(r.x,r.y,{format:as,type:Ci,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),H.map.texture.name=U.name+".shadowMap",H.map.depthTexture=new la(r.x,r.y,$n),H.map.depthTexture.name=U.name+".shadowMapDepth",H.map.depthTexture.format=Ji,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft}else U.isPointLight?(H.map=new Ip(r.x),H.map.depthTexture=new j_(r.x,Ri)):(H.map=new Ai(r.x,r.y),H.map.depthTexture=new la(r.x,r.y,Ri)),H.map.depthTexture.name=U.name+".shadowMap",H.map.depthTexture.format=Ji,this.type===Kl?(H.map.depthTexture.compareFunction=G?D_:N_,H.map.depthTexture.minFilter=Tn,H.map.depthTexture.magFilter=Tn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);const V=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();U.isPointLight!==!0&&H.updateMatrices(U,w);const Q=H.camera.layers.mask&4294967294?H.camera.layers:w.layers;for(let oe=0;oe<V;oe++){const ne=H.getCamera(oe);if(U.isPointLight){const $=H.camera,le=H.matrix,re=U.distance||$.far;re!==$.far&&($.far=re,$.updateProjectionMatrix()),Na.setFromMatrixPosition(U.matrixWorld),$.position.copy(Na),fd.copy($.position),fd.add(cR[oe]),$.up.copy(uR[oe]),$.lookAt(fd),$.updateMatrixWorld(),le.makeTranslation(-Na.x,-Na.y,-Na.z),C0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(C0,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,oe),t.clear();else{oe===0&&(t.setRenderTarget(H.map),t.clear());const $=H.getViewport(oe);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),R.viewport(a)}i=H.getFrustum(oe),E(_,w,ne,U,Q,this.type)}H.isPointLightShadow!==!0&&this.type===ka&&x(H,w),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(P,A,N)};function x(M,_){const w=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ai(r.x,r.y,{format:as,type:Ci}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(_,null,w,d,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(_,null,w,h,v,null)}function S(M,_,w,P){let A=null;const N=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=w.isPointLight===!0?l:o,t.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const R=A.uuid,D=_.uuid;let B=c[R];B===void 0&&(B={},c[R]=B);let O=B[D];O===void 0&&(O=A.clone(),B[D]=O,_.addEventListener("dispose",b)),A=O}if(A.visible=_.visible,A.wireframe=_.wireframe,P===ka?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:u[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const R=t.properties.get(A);R.light=w}return A}function E(M,_,w,P,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ka)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const B=e.update(M),O=M.material;if(Array.isArray(O)){const U=B.groups;for(let H=0,k=U.length;H<k;H++){const G=U[H],V=O[G.materialIndex];if(V&&V.visible){const Q=S(M,V,P,N);M.onBeforeShadow(t,M,_,w,B,Q,G),t.renderBufferDirect(w,null,B,Q,M,G),M.onAfterShadow(t,M,_,w,B,Q,G)}}}else if(O.visible){const U=S(M,O,P,N);M.onBeforeShadow(t,M,_,w,B,U,null),t.renderBufferDirect(w,null,B,U,M,null),M.onAfterShadow(t,M,_,w,B,U,null)}}const D=M.children;for(let B=0,O=D.length;B<O;B++)E(D[B],_,w,P,A,N)}function b(M){M.target.removeEventListener("dispose",b);for(const w in c){const P=c[w],A=M.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function fR(t,e){function n(){let F=!1;const ie=new At;let de=null;const _e=new At(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!F&&(t.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){F=Ee},setClear:function(Ee,we,Ve,he,Ze){Ze===!0&&(Ee*=he,we*=he,Ve*=he),ie.set(Ee,we,Ve,he),_e.equals(ie)===!1&&(t.clearColor(Ee,we,Ve,he),_e.copy(ie))},reset:function(){F=!1,de=null,_e.set(-1,0,0,0)}}}function i(){let F=!1,ie=!1,de=null,_e=null,Ee=null;return{setReversed:function(we){if(ie!==we){const Ve=e.get("EXT_clip_control");we?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ie=we;const he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return ie},setTest:function(we){we?ce(t.DEPTH_TEST):Ce(t.DEPTH_TEST)},setMask:function(we){de!==we&&!F&&(t.depthMask(we),de=we)},setFunc:function(we){if(ie&&(we=vE[we]),_e!==we){switch(we){case Ef:t.depthFunc(t.NEVER);break;case wf:t.depthFunc(t.ALWAYS);break;case bf:t.depthFunc(t.LESS);break;case yo:t.depthFunc(t.LEQUAL);break;case Tf:t.depthFunc(t.EQUAL);break;case Af:t.depthFunc(t.GEQUAL);break;case Rf:t.depthFunc(t.GREATER);break;case Cf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}_e=we}},setLocked:function(we){F=we},setClear:function(we){Ee!==we&&(Ee=we,ie&&(we=1-we),t.clearDepth(we))},reset:function(){F=!1,de=null,_e=null,Ee=null,ie=!1}}}function r(){let F=!1,ie=null,de=null,_e=null,Ee=null,we=null,Ve=null,he=null,Ze=null;return{setTest:function(Ue){F||(Ue?ce(t.STENCIL_TEST):Ce(t.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!F&&(t.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,be,qe){(de!==Ue||_e!==be||Ee!==qe)&&(t.stencilFunc(Ue,be,qe),de=Ue,_e=be,Ee=qe)},setOp:function(Ue,be,qe){(we!==Ue||Ve!==be||he!==qe)&&(t.stencilOp(Ue,be,qe),we=Ue,Ve=be,he=qe)},setLocked:function(Ue){F=Ue},setClear:function(Ue){Ze!==Ue&&(t.clearStencil(Ue),Ze=Ue)},reset:function(){F=!1,ie=null,de=null,_e=null,Ee=null,we=null,Ve=null,he=null,Ze=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let f={},u={},d={},h=new WeakMap,m=[],v=null,g=!1,p=null,x=null,S=null,E=null,b=null,M=null,_=null,w=new Qe(0,0,0),P=0,A=!1,N=null,R=null,D=null,B=null,O=null;const U=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,k=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=k>=2);let V=null,Q={};const oe=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),$=new At().fromArray(oe),le=new At().fromArray(ne);function re(F,ie,de,_e){const Ee=new Uint8Array(4),we=t.createTexture();t.bindTexture(F,we),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ve=0;Ve<de;Ve++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(ie,0,t.RGBA,1,1,_e,0,t.RGBA,t.UNSIGNED_BYTE,Ee):t.texImage2D(ie+Ve,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ee);return we}const pe={};pe[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),pe[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),pe[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(t.DEPTH_TEST),a.setFunc(yo),$e(!1),rt(Mg),ce(t.CULL_FACE),ke(Zs);function ce(F){f[F]!==!0&&(t.enable(F),f[F]=!0)}function Ce(F){f[F]!==!1&&(t.disable(F),f[F]=!1)}function at(F,ie){return F===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===ie&&d[t.READ_FRAMEBUFFER]===ie?!1:(t.bindFramebuffer(t.FRAMEBUFFER,ie),d[t.DRAW_FRAMEBUFFER]=ie,d[t.READ_FRAMEBUFFER]=ie,!0):d[F]===ie?!1:(t.bindFramebuffer(F,ie),d[F]=ie,!0)}function Ae(F){return F===t.FRAMEBUFFER&&(F=t.DRAW_FRAMEBUFFER),d[F]||null}function ze(F,ie){let de=m,_e=!1;if(F){de=h.get(ie),de===void 0&&(de=[],h.set(ie,de));const Ee=F.textures;if(de.length!==Ee.length||de[0]!==t.COLOR_ATTACHMENT0){for(let we=0,Ve=Ee.length;we<Ve;we++)de[we]=t.COLOR_ATTACHMENT0+we;de.length=Ee.length,_e=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,_e=!0);_e&&t.drawBuffers(de)}function q(F){return v!==F?(t.useProgram(F),v=F,!0):!1}const fe={[As]:t.FUNC_ADD,[z1]:t.FUNC_SUBTRACT,[H1]:t.FUNC_REVERSE_SUBTRACT};fe[G1]=t.MIN,fe[V1]=t.MAX;const Ge={[W1]:t.ZERO,[j1]:t.ONE,[X1]:t.SRC_COLOR,[p_]:t.SRC_ALPHA,[J1]:t.SRC_ALPHA_SATURATE,[Z1]:t.DST_COLOR,[$1]:t.DST_ALPHA,[K1]:t.ONE_MINUS_SRC_COLOR,[m_]:t.ONE_MINUS_SRC_ALPHA,[q1]:t.ONE_MINUS_DST_COLOR,[Y1]:t.ONE_MINUS_DST_ALPHA,[Q1]:t.CONSTANT_COLOR,[eE]:t.ONE_MINUS_CONSTANT_COLOR,[tE]:t.CONSTANT_ALPHA,[nE]:t.ONE_MINUS_CONSTANT_ALPHA};function ke(F,ie,de,_e,Ee,we,Ve,he,Ze,Ue){if(F===Zs){g===!0&&(Ce(t.BLEND),g=!1);return}if(g===!1&&(ce(t.BLEND),g=!0),F!==B1){if(F!==p||Ue!==A){if((x!==As||b!==As)&&(t.blendEquation(t.FUNC_ADD),x=As,b=As),Ue)switch(F){case Za:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Eg:t.blendFunc(t.ONE,t.ONE);break;case wg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",F);break}else switch(F){case Za:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Eg:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case wg:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bg:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",F);break}S=null,E=null,M=null,_=null,w.set(0,0,0),P=0,p=F,A=Ue}return}Ee=Ee||ie,we=we||de,Ve=Ve||_e,(ie!==x||Ee!==b)&&(t.blendEquationSeparate(fe[ie],fe[Ee]),x=ie,b=Ee),(de!==S||_e!==E||we!==M||Ve!==_)&&(t.blendFuncSeparate(Ge[de],Ge[_e],Ge[we],Ge[Ve]),S=de,E=_e,M=we,_=Ve),(he.equals(w)===!1||Ze!==P)&&(t.blendColor(he.r,he.g,he.b,Ze),w.copy(he),P=Ze),p=F,A=!1}function nt(F,ie){F.side===Mi?Ce(t.CULL_FACE):ce(t.CULL_FACE);let de=F.side===Pn;ie&&(de=!de),$e(de),F.blending===Za&&F.transparent===!1?ke(Zs):ke(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const _e=F.stencilWrite;o.setTest(_e),_e&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(t.SAMPLE_ALPHA_TO_COVERAGE):Ce(t.SAMPLE_ALPHA_TO_COVERAGE)}function $e(F){N!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),N=F)}function rt(F){F!==F1?(ce(t.CULL_FACE),F!==R&&(F===Mg?t.cullFace(t.BACK):F===O1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ce(t.CULL_FACE),R=F}function gt(F){F!==D&&(H&&t.lineWidth(F),D=F)}function xt(F,ie,de){F?(ce(t.POLYGON_OFFSET_FILL),(B!==ie||O!==de)&&(B=ie,O=de,a.getReversed()&&(ie=-ie,de=-de),t.polygonOffset(ie,de))):Ce(t.POLYGON_OFFSET_FILL)}function Ye(F){F?ce(t.SCISSOR_TEST):Ce(t.SCISSOR_TEST)}function ct(F){F===void 0&&(F=t.TEXTURE0+U-1),V!==F&&(t.activeTexture(F),V=F)}function z(F,ie,de){de===void 0&&(V===null?de=t.TEXTURE0+U-1:de=V);let _e=Q[de];_e===void 0&&(_e={type:void 0,texture:void 0},Q[de]=_e),(_e.type!==F||_e.texture!==ie)&&(V!==de&&(t.activeTexture(de),V=de),t.bindTexture(F,ie||pe[F]),_e.type=F,_e.texture=ie)}function J(){const F=Q[V];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Be(){try{t.compressedTexImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Ke(){try{t.compressedTexImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function me(){try{t.texSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function ut(){try{t.texSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function Le(){try{t.compressedTexSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function L(){try{t.texStorage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function T(){try{t.texStorage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function j(){try{t.texImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function se(){try{t.texImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function ae(F){return u[F]!==void 0?u[F]:t.getParameter(F)}function ge(F,ie){u[F]!==ie&&(t.pixelStorei(F,ie),u[F]=ie)}function I(F){$.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function X(F){le.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),le.copy(F))}function Y(F,ie){let de=c.get(ie);de===void 0&&(de=new WeakMap,c.set(ie,de));let _e=de.get(F);_e===void 0&&(_e=t.getUniformBlockIndex(ie,F.name),t.uniformBlockBinding(ie,_e,_e),de.set(F,_e))}function ue(F,ie,de){const Ee=c.get(ie).get(F);l[Ee]!==de&&(t.bindBufferBase(t.UNIFORM_BUFFER,Ee,de),l[Ee]=de)}function Se(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),f={},u={},V=null,Q={},d={},l={},h=new WeakMap,m=[],v=null,g=!1,p=null,x=null,S=null,E=null,b=null,M=null,_=null,w=new Qe(0,0,0),P=0,A=!1,N=null,R=null,D=null,B=null,O=null,$.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Ce,bindFramebuffer:at,getBoundFramebuffer:Ae,drawBuffers:ze,useProgram:q,setBlending:ke,setMaterial:nt,setFlipSided:$e,setCullFace:rt,setLineWidth:gt,setPolygonOffset:xt,setScissorTest:Ye,activeTexture:ct,bindTexture:z,unbindTexture:J,compressedTexImage2D:Be,compressedTexImage3D:Ke,texImage2D:j,texImage3D:se,pixelStorei:ge,getParameter:ae,updateUBOMapping:Y,uniformBlockBinding:ue,texStorage2D:L,texStorage3D:T,texSubImage2D:me,texSubImage3D:ut,compressedTexSubImage2D:Le,compressedTexSubImage3D:Fe,scissor:I,viewport:X,reset:Se}}function hR(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new He,f=new WeakMap,u=new Set;let d;const h=new WeakMap,m=new Set,v=new FinalizationRegistry(L=>m.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,T){return g?new OffscreenCanvas(L,T):Uc("canvas")}function x(L,T,j){let se=1;const ae=Fe(L);if((ae.width>j||ae.height>j)&&(se=j/Math.max(ae.width,ae.height)),se<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ge=Math.floor(se*ae.width),I=Math.floor(se*ae.height);d===void 0&&(d=p(ge,I));const X=T?p(ge,I):d;return X.width=ge,X.height=I,X.getContext("2d").drawImage(L,0,0,ge,I),je("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ge+"x"+I+")."),X}else return"data"in L&&je("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function S(L){return L.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function E(L){t.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(L,T,j,se,ae,ge=!1){if(L!==null){if(t[L]!==void 0)return t[L];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let I;se&&(I=e.get("EXT_texture_norm16"),I||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=T;if(T===t.RED&&(j===t.FLOAT&&(X=t.R32F),j===t.HALF_FLOAT&&(X=t.R16F),j===t.UNSIGNED_BYTE&&(X=t.R8),j===t.UNSIGNED_SHORT&&I&&(X=I.R16_EXT),j===t.SHORT&&I&&(X=I.R16_SNORM_EXT)),T===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(X=t.R8UI),j===t.UNSIGNED_SHORT&&(X=t.R16UI),j===t.UNSIGNED_INT&&(X=t.R32UI),j===t.BYTE&&(X=t.R8I),j===t.SHORT&&(X=t.R16I),j===t.INT&&(X=t.R32I)),T===t.RG&&(j===t.FLOAT&&(X=t.RG32F),j===t.HALF_FLOAT&&(X=t.RG16F),j===t.UNSIGNED_BYTE&&(X=t.RG8),j===t.UNSIGNED_SHORT&&I&&(X=I.RG16_EXT),j===t.SHORT&&I&&(X=I.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(X=t.RG8UI),j===t.UNSIGNED_SHORT&&(X=t.RG16UI),j===t.UNSIGNED_INT&&(X=t.RG32UI),j===t.BYTE&&(X=t.RG8I),j===t.SHORT&&(X=t.RG16I),j===t.INT&&(X=t.RG32I)),T===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(X=t.RGB8UI),j===t.UNSIGNED_SHORT&&(X=t.RGB16UI),j===t.UNSIGNED_INT&&(X=t.RGB32UI),j===t.BYTE&&(X=t.RGB8I),j===t.SHORT&&(X=t.RGB16I),j===t.INT&&(X=t.RGB32I)),T===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),j===t.UNSIGNED_INT&&(X=t.RGBA32UI),j===t.BYTE&&(X=t.RGBA8I),j===t.SHORT&&(X=t.RGBA16I),j===t.INT&&(X=t.RGBA32I)),T===t.RGB&&(j===t.UNSIGNED_SHORT&&I&&(X=I.RGB16_EXT),j===t.SHORT&&I&&(X=I.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),T===t.RGBA){const Y=ge?Ic:ot.getTransfer(ae);j===t.FLOAT&&(X=t.RGBA32F),j===t.HALF_FLOAT&&(X=t.RGBA16F),j===t.UNSIGNED_BYTE&&(X=Y===vt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&I&&(X=I.RGBA16_EXT),j===t.SHORT&&I&&(X=I.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(L,T){let j;return L?T===null||T===Ri||T===oa?j=t.DEPTH24_STENCIL8:T===$n?j=t.DEPTH32F_STENCIL8:T===Mo&&(j=t.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ri||T===oa?j=t.DEPTH_COMPONENT24:T===$n?j=t.DEPTH_COMPONENT32F:T===Mo&&(j=t.DEPTH_COMPONENT16),j}function w(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==Tn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){const T=new WeakRef(L);i.get(L).__ref=T,m.add(T),v.register(L,T,T)}function A(L){const T=i.get(L).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function N(L){D(L.target)}function R(L){B(L.target)}function D(L){L.removeEventListener("dispose",N),A(L),U(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&u.delete(L)}function B(L){L.removeEventListener("dispose",R),A(L),k(L)}function O(){for(const L of m){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):D(T))}m.clear(),u.clear()}function U(L){const T=i.get(L);if(T.__webglInit===void 0)return;const j=L.source,se=h.get(j);if(se){const ae=se[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&H(L),Object.keys(se).length===0&&h.delete(j)}i.remove(L)}function H(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const j=L.source,se=h.get(j);delete se[T.__cacheKey],a.memory.textures--}function k(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=L.depthTexture;if(j&&j.renderTarget===L&&D(j),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let ge=0;ge<T.__webglFramebuffer[ae].length;ge++)t.deleteFramebuffer(T.__webglFramebuffer[ae][ge]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const se=L.textures;for(let ae=0,ge=se.length;ae<ge;ae++){const I=i.get(se[ae]);I.__webglTexture&&(t.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(se[ae])}i.remove(L)}let G=0;function V(){G=0}function Q(){return G}function oe(L){G=L}function ne(){const L=G;return L>=r.maxTextures&&je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,L}function $(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function le(L,T){const j=i.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){const se=L.image;if(se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(j,L,T);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+T)}function re(L,T){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ke(j,L,T);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+T)}function pe(L,T){const j=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){ke(j,L,T);return}n.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+T)}function ce(L,T){const j=i.get(L);if(L.version>0&&j.__version!==L.version){nt(j,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+T)}const Ce={[Pf]:t.REPEAT,[Gi]:t.CLAMP_TO_EDGE,[Nf]:t.MIRRORED_REPEAT},at={[Ft]:t.NEAREST,[Bu]:t.NEAREST_MIPMAP_NEAREST,[Tg]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[sE]:t.LINEAR_MIPMAP_NEAREST,[aa]:t.LINEAR_MIPMAP_LINEAR},Ae={[cE]:t.NEVER,[L_]:t.ALWAYS,[uE]:t.LESS,[N_]:t.LEQUAL,[dE]:t.EQUAL,[D_]:t.GEQUAL,[fE]:t.GREATER,[hE]:t.NOTEQUAL};function ze(L,T){let j=T.magFilter,se=T.minFilter;if(T.type===$n&&T.format!==Ji&&T.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((j!==Ft||se!==Ft&&se!==Bu)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Ft,se=se!==Ft&&se!==Tn&&T.mipmaps.length>0?Bu:Ft),t.texParameteri(L,t.TEXTURE_WRAP_S,Ce[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ce[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ce[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,at[j]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,at[se]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,Ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ft||T.minFilter!==Tg&&T.minFilter!==aa||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function q(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",N),P(T));const se=T.source;let ae=h.get(se);ae===void 0&&(ae={},h.set(se,ae));const ge=$(T);if(ge!==L.__cacheKey){ae[ge]===void 0&&(ae[ge]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ae[ge].usedTimes++;const I=ae[L.__cacheKey];I!==void 0&&(ae[L.__cacheKey].usedTimes--,I.usedTimes===0&&H(T)),L.__cacheKey=ge,L.__webglTexture=ae[ge].texture}return j}function fe(L,T,j){return Math.floor(Math.floor(L/j)/T)}function Ge(L,T,j,se){const ge=L.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,j,se,T.data);else{ge.sort((Se,F)=>Se.start-F.start);let I=0;for(let Se=1;Se<ge.length;Se++){const F=ge[I],ie=ge[Se],de=F.start+F.count,_e=fe(ie.start,T.width,4),Ee=fe(F.start,T.width,4);ie.start<=de+1&&_e===Ee&&fe(ie.start+ie.count-1,T.width,4)===_e?F.count=Math.max(F.count,ie.start+ie.count-F.start):(++I,ge[I]=ie)}ge.length=I+1;const X=n.getParameter(t.UNPACK_ROW_LENGTH),Y=n.getParameter(t.UNPACK_SKIP_PIXELS),ue=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Se=0,F=ge.length;Se<F;Se++){const ie=ge[Se],de=Math.floor(ie.start/4),_e=Math.ceil(ie.count/4),Ee=de%T.width,we=Math.floor(de/T.width),Ve=_e,he=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,we),n.texSubImage2D(t.TEXTURE_2D,0,Ee,we,Ve,he,j,se,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,X),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Y),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue)}}function ke(L,T,j){let se=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=t.TEXTURE_3D);const ae=q(L,T),ge=T.source;n.bindTexture(se,L.__webglTexture,t.TEXTURE0+j);const I=i.get(ge);if(ge.version!==I.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const he=ot.getPrimaries(ot.workingColorSpace),Ze=T.colorSpace===dr?null:ot.getPrimaries(T.colorSpace),Ue=T.colorSpace===dr||he===Ze?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=x(T.image,!1,r.maxTextureSize);Y=Le(T,Y);const ue=s.convert(T.format,T.colorSpace),Se=s.convert(T.type);let F=M(T.internalFormat,ue,Se,T.normalized,T.colorSpace,T.isVideoTexture);ze(se,T);let ie;const de=T.mipmaps,_e=T.isVideoTexture!==!0,Ee=I.__version===void 0||ae===!0,we=ge.dataReady,Ve=w(T,Y);if(T.isDepthTexture)F=_(T.format===Bi,T.type),Ee&&(_e?n.texStorage2D(t.TEXTURE_2D,1,F,Y.width,Y.height):n.texImage2D(t.TEXTURE_2D,0,F,Y.width,Y.height,0,ue,Se,null));else if(T.isDataTexture)if(de.length>0){_e&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ve,F,de[0].width,de[0].height);for(let he=0,Ze=de.length;he<Ze;he++)ie=de[he],_e?we&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,ie.width,ie.height,ue,Se,ie.data):n.texImage2D(t.TEXTURE_2D,he,F,ie.width,ie.height,0,ue,Se,ie.data);T.generateMipmaps=!1}else _e?(Ee&&n.texStorage2D(t.TEXTURE_2D,Ve,F,Y.width,Y.height),we&&Ge(T,Y,ue,Se)):n.texImage2D(t.TEXTURE_2D,0,F,Y.width,Y.height,0,ue,Se,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,F,de[0].width,de[0].height,Y.depth);for(let he=0,Ze=de.length;he<Ze;he++)if(ie=de[he],T.format!==Ei)if(ue!==null)if(_e){if(we)if(T.layerUpdates.size>0){const Ue=l0(ie.width,ie.height,T.format,T.type);for(const be of T.layerUpdates){const qe=ie.data.subarray(be*Ue/ie.data.BYTES_PER_ELEMENT,(be+1)*Ue/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,be,ie.width,ie.height,1,ue,qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,Y.depth,ue,ie.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,he,F,ie.width,ie.height,Y.depth,0,ie.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?we&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,ie.width,ie.height,Y.depth,ue,Se,ie.data):n.texImage3D(t.TEXTURE_2D_ARRAY,he,F,ie.width,ie.height,Y.depth,0,ue,Se,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ve,F,de[0].width,de[0].height);for(let he=0,Ze=de.length;he<Ze;he++)ie=de[he],T.format!==Ei?ue!==null?_e?we&&n.compressedTexSubImage2D(t.TEXTURE_2D,he,0,0,ie.width,ie.height,ue,ie.data):n.compressedTexImage2D(t.TEXTURE_2D,he,F,ie.width,ie.height,0,ie.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?we&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,ie.width,ie.height,ue,Se,ie.data):n.texImage2D(t.TEXTURE_2D,he,F,ie.width,ie.height,0,ue,Se,ie.data)}else if(T.isDataArrayTexture)if(_e){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,F,Y.width,Y.height,Y.depth),we)if(T.layerUpdates.size>0){const he=l0(Y.width,Y.height,T.format,T.type);for(const Ze of T.layerUpdates){const Ue=Y.data.subarray(Ze*he/Y.data.BYTES_PER_ELEMENT,(Ze+1)*he/Y.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ze,Y.width,Y.height,1,ue,Se,Ue)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ue,Se,Y.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,F,Y.width,Y.height,Y.depth,0,ue,Se,Y.data);else if(T.isData3DTexture)_e?(Ee&&n.texStorage3D(t.TEXTURE_3D,Ve,F,Y.width,Y.height,Y.depth),we&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ue,Se,Y.data)):n.texImage3D(t.TEXTURE_3D,0,F,Y.width,Y.height,Y.depth,0,ue,Se,Y.data);else if(T.isFramebufferTexture){if(Ee)if(_e)n.texStorage2D(t.TEXTURE_2D,Ve,F,Y.width,Y.height);else{let he=Y.width,Ze=Y.height;for(let Ue=0;Ue<Ve;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,F,he,Ze,0,ue,Se,null),he>>=1,Ze>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const he=t.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==he){he.appendChild(Y),u.add(T),he.onpaint=qe=>{const zt=qe.changedElements;for(const Qn of u)zt.includes(Qn.image)&&(Qn.needsUpdate=!0)},he.requestPaint();return}let Ze;try{Ze=he.getElementImageDefaultSize(Y)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;he.requestPaint();return}const Ue=Math.ceil(Ze.width),be=Math.ceil(Ze.height);if(Ue===0||be===0)return;(Ee||L.__width!==Ue||L.__height!==be)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ue,be,0,t.RGBA,t.UNSIGNED_BYTE,null),L.__width=Ue,L.__height=be),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Y,{width:Ue,height:be}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(de.length>0){if(_e&&Ee){const he=Fe(de[0]);n.texStorage2D(t.TEXTURE_2D,Ve,F,he.width,he.height)}for(let he=0,Ze=de.length;he<Ze;he++)ie=de[he],_e?we&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,ue,Se,ie):n.texImage2D(t.TEXTURE_2D,he,F,ue,Se,ie);T.generateMipmaps=!1}else if(_e){if(Ee){const he=Fe(Y);n.texStorage2D(t.TEXTURE_2D,Ve,F,he.width,he.height)}we&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ue,Se,Y)}else n.texImage2D(t.TEXTURE_2D,0,F,ue,Se,Y);S(T)&&T.mipmapsAutoUpdate===!0&&E(se),I.__version=ge.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function nt(L,T,j){if(T.image.length!==6)return;const se=q(L,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+j);const ge=i.get(ae);if(ae.version!==ge.__version||se===!0){n.activeTexture(t.TEXTURE0+j);const I=ot.getPrimaries(ot.workingColorSpace),X=T.colorSpace===dr?null:ot.getPrimaries(T.colorSpace),Y=T.colorSpace===dr||I===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);const ue=T.isCompressedTexture||T.image[0].isCompressedTexture,Se=T.image[0]&&T.image[0].isDataTexture,F=[];for(let be=0;be<6;be++)!ue&&!Se?F[be]=x(T.image[be],!0,r.maxCubemapSize):F[be]=Se?T.image[be].image:T.image[be],F[be]=Le(T,F[be]);const ie=F[0],de=s.convert(T.format,T.colorSpace),_e=s.convert(T.type);let Ee=M(T.internalFormat,de,_e,T.normalized,T.colorSpace);const we=T.isVideoTexture!==!0,Ve=ge.__version===void 0||se===!0,he=ae.dataReady;let Ze=w(T,ie);ze(t.TEXTURE_CUBE_MAP,T);let Ue;if(T.isDepthTexture){if(Ee=_(T.format===Bi,T.type),Ve)if(we)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Ee,ie.width,ie.height);else for(let be=0;be<6;be++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,ie.width,ie.height,0,de,_e,null)}else if(ue){we&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Ee,ie.width,ie.height);for(let be=0;be<6;be++){Ue=F[be].mipmaps;for(let qe=0;qe<Ue.length;qe++){const zt=Ue[qe];T.format!==Ei?de!==null?we?he&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,zt.width,zt.height,de,zt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,Ee,zt.width,zt.height,0,zt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,zt.width,zt.height,de,_e,zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,Ee,zt.width,zt.height,0,de,_e,zt.data)}}}else{if(Ue=T.mipmaps,we&&Ve){Ue.length>0&&Ze++;const be=Fe(F[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ze,Ee,be.width,be.height)}for(let be=0;be<6;be++)if(Se){we?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,F[be].width,F[be].height,de,_e,F[be].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,F[be].width,F[be].height,0,de,_e,F[be].data);for(let qe=0;qe<Ue.length;qe++){const Qn=Ue[qe].image[be].image;we?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,Qn.width,Qn.height,de,_e,Qn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,Ee,Qn.width,Qn.height,0,de,_e,Qn.data)}}else{we?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de,_e,F[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,de,_e,F[be]);for(let qe=0;qe<Ue.length;qe++){const zt=Ue[qe];we?he&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,de,_e,zt.image[be]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,Ee,de,_e,zt.image[be])}}}S(T)&&T.mipmapsAutoUpdate===!0&&E(t.TEXTURE_CUBE_MAP),ge.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function $e(L,T,j,se,ae,ge){const I=s.convert(j.format,j.colorSpace),X=s.convert(j.type),Y=M(j.internalFormat,I,X,j.normalized,j.colorSpace),ue=i.get(T),Se=i.get(j);if(Se.__renderTarget=T,!ue.__hasExternalTextures){const F=Math.max(1,T.width>>ge),ie=Math.max(1,T.height>>ge);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,ge,Y,F,ie,T.depth,0,I,X,null):n.texImage2D(ae,ge,Y,F,ie,0,I,X,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),me(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,ae,Se.__webglTexture,0,Ke(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,ae,Se.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rt(L,T,j){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const se=T.depthTexture,ae=se&&se.isDepthTexture?se.type:null,ge=_(T.stencilBuffer,ae),I=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;me(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ke(T),ge,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke(T),ge,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ge,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,I,t.RENDERBUFFER,L)}else{const se=T.textures;for(let ae=0;ae<se.length;ae++){const ge=se[ae],I=s.convert(ge.format,ge.colorSpace),X=s.convert(ge.type),Y=M(ge.internalFormat,I,X,ge.normalized,ge.colorSpace);me(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ke(T),Y,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,Ke(T),Y,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Y,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function gt(L,T,j){const se=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const ge=se?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),se?ce(T.depthTexture,0):le(T.depthTexture,0);const I=ae.__webglTexture,X=Ke(T),Y=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,ue=T.depthTexture.format===Bi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ji)me(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Y,I,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Y,I,0);else if(T.depthTexture.format===Bi)me(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ue,Y,I,0,X):t.framebufferTexture2D(t.FRAMEBUFFER,ue,Y,I,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(L){const T=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const se=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ae)};se.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=se}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let se=0;se<6;se++)gt(T.__webglFramebuffer[se],L,se);else L.texture.mipmaps.length>0?gt(T.__webglFramebuffer[0],L,0):gt(T.__webglFramebuffer,L,0);else if(j){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=t.createRenderbuffer(),rt(T.__webglDepthbuffer[se],L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ge)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),rt(T.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,ge)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(L,T,j){const se=i.get(L);T!==void 0&&$e(se.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&xt(L)}function ct(L){const T=L.texture,j=i.get(L),se=i.get(T);L.addEventListener("dispose",R),P(L);const ae=L.textures,ge=L.isWebGLCubeRenderTarget===!0,I=ae.length>1;if(I||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=T.version,a.memory.textures++),ge){j.__webglFramebuffer=[];for(let X=0;X<6;X++)if(T.mipmaps.length>0){j.__webglFramebuffer[X]=[];for(let Y=0;Y<T.mipmaps.length;Y++)j.__webglFramebuffer[X][Y]=t.createFramebuffer()}else j.__webglFramebuffer[X]=t.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let X=0;X<T.mipmaps.length;X++)j.__webglFramebuffer[X]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(I)for(let X=0,Y=ae.length;X<Y;X++){const ue=i.get(ae[X]);ue.__webglTexture===void 0&&(ue.__webglTexture=t.createTexture(),a.memory.textures++)}if(L.samples>0&&me(L)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let X=0;X<ae.length;X++){const Y=ae[X];j.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[X]);const ue=s.convert(Y.format,Y.colorSpace),Se=s.convert(Y.type),F=M(Y.internalFormat,ue,Se,Y.normalized,Y.colorSpace,L.isXRRenderTarget===!0),ie=Ke(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,F,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,j.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),rt(j.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),ze(t.TEXTURE_CUBE_MAP,T);for(let X=0;X<6;X++)if(T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)$e(j.__webglFramebuffer[X][Y],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,Y);else $e(j.__webglFramebuffer[X],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);S(T)?E(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(I){for(let X=0,Y=ae.length;X<Y;X++){const ue=ae[X],Se=i.get(ue);let F=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(F,Se.__webglTexture),ze(F,ue),$e(j.__webglFramebuffer,L,ue,t.COLOR_ATTACHMENT0+X,F,0),S(ue)&&E(F)}n.unbindTexture()}else{let X=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(X=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(X,se.__webglTexture),ze(X,T),T.mipmaps.length>0)for(let Y=0;Y<T.mipmaps.length;Y++)$e(j.__webglFramebuffer[Y],L,T,t.COLOR_ATTACHMENT0,X,Y);else $e(j.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,X,0);S(T)?E(X):T.mipmaps.length>0&&t.texParameteri(X,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&xt(L)}function z(L){const T=L.textures;for(let j=0,se=T.length;j<se;j++){const ae=T[j];if(S(ae)&&ae.mipmapsAutoUpdate===!0){const ge=b(L),I=i.get(ae).__webglTexture;n.bindTexture(ge,I),E(ge),n.unbindTexture()}}}const J=[];function Be(L){if(L.samples>0){if(me(L)===!1){const T=L.textures,j=L.width,se=L.height;let ae=t.COLOR_BUFFER_BIT;const ge=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,I=i.get(L),X=T.length>1;if(X)for(let ue=0;ue<T.length;ue++)n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,I.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let ue=0;ue<T.length;ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,I.__webglColorRenderbuffer[ue]);const Se=i.get(T[ue]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Se,0)}t.blitFramebuffer(0,0,j,se,0,0,j,se,ae,t.NEAREST),l===!0&&(J.length=0,J.push(t.COLOR_ATTACHMENT0+ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&J.push(ge),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,J))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let ue=0;ue<T.length;ue++){n.bindFramebuffer(t.FRAMEBUFFER,I.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.RENDERBUFFER,I.__webglColorRenderbuffer[ue]);const Se=i.get(T[ue]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,I.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ue,t.TEXTURE_2D,Se,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function Ke(L){return Math.min(r.maxSamples,L.samples)}function me(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(L){const T=a.render.frame;f.get(L)!==T&&(f.set(L,T),L.update())}function Le(L,T){const j=L.colorSpace,se=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Lc&&j!==dr&&(ot.getTransfer(j)===vt?(se!==Ei||ae!==kn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",j)),T}function Fe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=V,this.getTextureUnits=Q,this.setTextureUnits=oe,this.setTexture2D=le,this.setTexture2DArray=re,this.setTexture3D=pe,this.setTextureCube=ce,this.rebindTextures=Ye,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=me,this.dispose=O}function pR(t,e){function n(i,r=dr){let s;const a=ot.getTransfer(r);if(i===kn)return t.UNSIGNED_BYTE;if(i===Sp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===yp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===A_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===R_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===b_)return t.BYTE;if(i===T_)return t.SHORT;if(i===Mo)return t.UNSIGNED_SHORT;if(i===_p)return t.INT;if(i===Ri)return t.UNSIGNED_INT;if(i===$n)return t.FLOAT;if(i===Ci)return t.HALF_FLOAT;if(i===C_)return t.ALPHA;if(i===P_)return t.RGB;if(i===Ei)return t.RGBA;if(i===Ji)return t.DEPTH_COMPONENT;if(i===Bi)return t.DEPTH_STENCIL;if(i===Mp)return t.RED;if(i===Ep)return t.RED_INTEGER;if(i===as)return t.RG;if(i===wp)return t.RG_INTEGER;if(i===bp)return t.RGBA_INTEGER;if(i===Zl||i===ql||i===Jl||i===Ql)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ql)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Df||i===Lf||i===If||i===Uf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Df)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===If)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kf||i===Ff||i===Of||i===Bf||i===zf||i===Nc||i===Hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kf||i===Ff)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Of)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bf)return s.COMPRESSED_R11_EAC;if(i===zf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Nc)return s.COMPRESSED_RG11_EAC;if(i===Hf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gf||i===Vf||i===Wf||i===jf||i===Xf||i===Kf||i===$f||i===Yf||i===Zf||i===qf||i===Jf||i===Qf||i===eh||i===th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$f)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qf)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nh)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===ah||i===Dc||i===oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const mR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gR=`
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

}`;class xR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new X_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ls({vertexShader:mR,fragmentShader:gR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new iu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vR extends Lr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,d=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new xR,p={},x=n.getContextAttributes();let S=null,E=null;const b=[],M=[],_=new He;let w=null,P=null;const A=new Kn;A.viewport=new At;const N=new Kn;N.viewport=new At;const R=[A,N],D=new ww;let B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let le=b[$];return le===void 0&&(le=new Yu,b[$]=le),le.getTargetRaySpace()},this.getControllerGrip=function($){let le=b[$];return le===void 0&&(le=new Yu,b[$]=le),le.getGripSpace()},this.getHand=function($){let le=b[$];return le===void 0&&(le=new Yu,b[$]=le),le.getHandSpace()};function U($){const le=M.indexOf($.inputSource);if(le===-1)return;const re=b[le];re!==void 0&&(re.update($.inputSource,$.frame,c||a),re.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",k);for(let $=0;$<b.length;$++){const le=M[$];le!==null&&(M[$]=null,b[$].disconnect(le))}B=null,O=null,g.reset();for(const $ in p)delete p[$];if(e.setRenderTarget(S),h=null,d=null,u=null,r=null,E=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",H),r.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,pe=null,ce=null;x.depth&&(ce=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=x.stencil?Bi:Ji,pe=x.stencil?oa:Ri);const Ce={colorFormat:n.RGBA8,depthFormat:ce,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Ai(d.textureWidth,d.textureHeight,{format:Ei,type:kn,depthTexture:new la(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const re={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),E=new Ai(h.framebufferWidth,h.framebufferHeight,{format:Ei,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k($){for(let le=0;le<$.removed.length;le++){const re=$.removed[le],pe=M.indexOf(re);pe>=0&&(M[pe]=null,b[pe].disconnect(re))}for(let le=0;le<$.added.length;le++){const re=$.added[le];let pe=M.indexOf(re);if(pe===-1){for(let Ce=0;Ce<b.length;Ce++)if(Ce>=M.length){M.push(re),pe=Ce;break}else if(M[Ce]===null){M[Ce]=re,pe=Ce;break}if(pe===-1)break}const ce=b[pe];ce&&ce.connect(re)}}function G($,le){le===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(le.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let le=$.near,re=$.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(re=g.depthFar)),D.near=N.near=A.near=le,D.far=N.far=A.far=re,(B!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,O=D.far),D.layers.mask=$.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const pe=$.parent,ce=D.cameras;G(D,pe);for(let Ce=0;Ce<ce.length;Ce++)G(ce[Ce],pe);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),V($,D,pe)};function V($,le,re){re===null?$.matrix.copy(le.matrixWorld):($.matrix.copy(re.matrixWorld),$.matrix.invert(),$.matrix.multiply(le.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(le.projectionMatrix),$.projectionMatrixInverse.copy(le.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ch*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return p[$]};let Q=null;function oe($,le){if(f=le.getViewerPose(c||a),m=le,f!==null){const re=f.views;h!==null&&(e.setRenderTargetFramebuffer(E,h.framebuffer),e.setRenderTarget(E));let pe=!1;re.length!==D.cameras.length&&(D.cameras.length=0,pe=!0);for(let Ae=0;Ae<re.length;Ae++){const ze=re[Ae];let q=null;if(h!==null)q=h.getViewport(ze);else{const Ge=u.getViewSubImage(d,ze);q=Ge.viewport,Ae===0&&(e.setRenderTargetTextures(E,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(E))}let fe=R[Ae];fe===void 0&&(fe=new Kn,fe.layers.enable(Ae),fe.viewport=new At,R[Ae]=fe),fe.matrix.fromArray(ze.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(ze.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(q.x,q.y,q.width,q.height),Ae===0&&(D.matrix.copy(fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),pe===!0&&D.cameras.push(fe)}const ce=r.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ae=u.getDepthInformation(re[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,r.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ae=0;Ae<re.length;Ae++){const ze=re[Ae].camera;if(ze){let q=p[ze];q||(q=new X_,p[ze]=q);const fe=u.getCameraImage(ze);q.sourceTexture=fe}}}}for(let re=0;re<b.length;re++){const pe=M[re],ce=b[re];pe!==null&&ce!==void 0&&ce.update(pe,le,c||a)}Q&&Q($,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),m=null}const ne=new nS;ne.setAnimationLoop(oe),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}}const _R=new St,hS=new Xe;hS.set(-1,0,0,0,1,0,0,0,1);function SR(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,q_(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,S,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,E)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),S=x.envMap,E=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(_R.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hS),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yR(t,e,n,i){let r={},s={};function a(x,S){const E=S.program;i.uniformBlockBinding(x,E,r[x.id])}function o(x,S){let E=r[x.id];E===void 0&&(m(x),E=l(x),r[x.id]=E,x.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(x,b);const M=e.render.frame;s[x.id]!==M&&(c(x),s[x.id]=M)}function l(x){const S=t.createBuffer(),E=x.__size,b=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,E,b),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(x){const S=r[x.id],E=x.uniforms,b=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let M=0,_=E.length;M<_;M++){const w=E[M];if(Array.isArray(w))for(let P=0,A=w.length;P<A;P++)f(w[P],M,P,b);else f(w,M,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function f(x,S,E,b){if(d(x,S,E,b)===!0){const M=x.__offset,_=x.value;if(Array.isArray(_)){let w=0;for(let P=0;P<_.length;P++){const A=_[P],N=v(A,!0);u(A,x.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,x.__data)}}function u(x,S,E){typeof x=="number"||typeof x=="boolean"?S[E]=x:x.isMatrix3?(S[E]=x.elements[0],S[E+1]=x.elements[1],S[E+2]=x.elements[2],S[E+3]=0,S[E+4]=x.elements[3],S[E+5]=x.elements[4],S[E+6]=x.elements[5],S[E+7]=0,S[E+8]=x.elements[6],S[E+9]=x.elements[7],S[E+10]=x.elements[8],S[E+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-E),E):x.toArray(S,E)}function d(x,S,E,b){const M=x.value,_=S+"_"+E;if(Array.isArray(M)){b[_]===void 0&&(b[_]=[]);const w=b[_];let P=!1;for(let A=0;A<M.length;A++)h(M[A],w,A)===!0&&(P=!0);return P}return h(M,b,_)}function h(x,S,E){if(S[E]===void 0)return typeof x=="number"||typeof x=="boolean"?S[E]=x:ArrayBuffer.isView(x)?S[E]=x.slice():S[E]=x.clone(),!0;{const b=S[E];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){const S=x.uniforms;let E=0;const b=16;for(let _=0,w=S.length;_<w;_++){const P=Array.isArray(S[_])?S[_]:[S[_]];for(let A=0,N=P.length;A<N;A++){const R=P[A],D=Array.isArray(R.value)?R.value:[R.value],B=Array.isArray(S[_])||Array.isArray(R.value);let O=E;for(let H=0,k=D.length;H<k;H++){const G=D[H],V=v(G,B),Q=E%b,oe=Q%V.boundary,ne=Q+oe;E+=oe,ne!==0&&b-ne<V.storage&&(E+=b-ne),H===0&&(O=E),E+=V.storage}const U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((E-O)/Float32Array.BYTES_PER_ELEMENT),R.__offset=O}}const M=E%b;return M>0&&(E+=b-M),x.__size=E,x.__cache={},this}function v(x,S){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):je("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(x){const S=x.target;S.removeEventListener("dispose",g),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:p}}const MR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let vi=null;function ER(){return vi===null&&(vi=new G_(MR,16,16,as,Ci),vi.name="DFG_LUT",vi.minFilter=Tn,vi.magFilter=Tn,vi.wrapS=Gi,vi.wrapT=Gi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}class pS{constructor(e={}){const{canvas:n=gE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const v=h,g=new Set([bp,wp,Ep]),p=new Set([kn,Ri,Mo,oa,Sp,yp]),x=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,M=null;const _=[],w=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,R=null,D=null,B=null,O=null;this._outputColorSpace=En;let U=0,H=0,k=null,G=-1,V=null;const Q=new At,oe=new At;let ne=null;const $=new Qe(0);let le=0,re=n.width,pe=n.height,ce=1,Ce=null,at=null;const Ae=new At(0,0,re,pe),ze=new At(0,0,re,pe);let q=!1;const fe=new wo,Ge=new Cp;let ke=!1,nt=!1;const $e=new St,rt=new K,gt=new At,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function ct(){return k===null?ce:1}let z=i;function J(C,W){return n.getContext(C,W)}let Be,Ke,me,ut,Le,Fe,L,T,j,se,ae,ge,I,X,Y,ue,Se,F,ie,de,_e,Ee,we;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${vp}`),n.addEventListener("webglcontextlost",Ze,!1),n.addEventListener("webglcontextrestored",Ue,!1),n.addEventListener("webglcontextcreationerror",be,!1),z===null){const W="webgl2";if(z=J(W,C),z===null)throw J(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(C){throw n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",be,!1),pt("WebGLRenderer: "+C.message),C}function Ve(){Be=new A2(z),Be.init(),_e=new pR(z,Be),Ke=new g2(z,Be,e,_e),me=new fR(z,Be),Ke.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),D=z.createFramebuffer(),B=z.createFramebuffer(),O=z.createFramebuffer(),ut=new P2(z),Le=new JA,Fe=new hR(z,Be,me,Le,Ke,_e,ut),L=new T2(A),T=new Rw(z),Ee=new p2(z,T),j=new R2(z,T,ut,Ee),se=new D2(z,j,T,Ee,ut),F=new N2(z,Ke,Fe),Y=new x2(Le),ae=new qA(A,L,Be,Ke,Ee,Y),ge=new SR(A,Le),I=new eR,X=new aR(Be),Se=new h2(A,L,me,se,m,l),ue=new dR(A,se,Ke),we=new yR(z,ut,Ke,me),ie=new m2(z,Be,ut),de=new C2(z,Be,ut),ut.programs=ae.programs,A.capabilities=Ke,A.extensions=Be,A.properties=Le,A.renderLists=I,A.shadowMap=ue,A.state=me,A.info=ut}v!==kn&&(P=new I2(v,n.width,n.height,o,r,s));const he=new vR(A,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=Be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C===void 0||C===ce||(ce=C,this.setSize(re,pe,!1))},this.getSize=function(C){return C.set(re,pe)},this.setSize=function(C,W,te=!0){if(he.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}re=C,pe=W,n.width=Math.floor(C*ce),n.height=Math.floor(W*ce),te===!0&&(n.style.width=C+"px",n.style.height=W+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(re*ce,pe*ce).floor()},this.setDrawingBufferSize=function(C,W,te){re=C,pe=W,ce=te,n.width=Math.floor(C*te),n.height=Math.floor(W*te),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v===kn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Q)},this.getViewport=function(C){return C.copy(Ae)},this.setViewport=function(C,W,te,Z){C.isVector4?Ae.set(C.x,C.y,C.z,C.w):Ae.set(C,W,te,Z),me.viewport(Q.copy(Ae).multiplyScalar(ct()).round())},this.getScissor=function(C){return C.copy(ze)},this.setScissor=function(C,W,te,Z){C.isVector4?ze.set(C.x,C.y,C.z,C.w):ze.set(C,W,te,Z),me.scissor(oe.copy(ze).multiplyScalar(ct()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(C){me.setScissorTest(q=C)},this.setOpaqueSort=function(C){Ce=C},this.setTransparentSort=function(C){at=C},this.getClearColor=function(C){return C.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,te=!0){let Z=0;if(C){let ee=!1;if(k!==null){const ye=k.texture.format;ee=g.has(ye)}if(ee){const ye=k.texture.type,Ne=p.has(ye),Me=Se.getClearColor(),Re=Se.getClearAlpha(),Oe=Me.r,We=Me.g,st=Me.b;Ne?(x[0]=Oe,x[1]=We,x[2]=st,x[3]=Re,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=Oe,S[1]=We,S[2]=st,S[3]=Re,z.clearBufferiv(z.COLOR,0,S))}else Z|=z.COLOR_BUFFER_BIT}W&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){n.removeEventListener("webglcontextlost",Ze,!1),n.removeEventListener("webglcontextrestored",Ue,!1),n.removeEventListener("webglcontextcreationerror",be,!1),P!==null&&P.dispose(),Se.dispose(),I.dispose(),X.dispose(),Fe.dispose(),Le.dispose(),L.dispose(),se.dispose(),j.dispose(),Ee.dispose(),we.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",Vp),he.removeEventListener("sessionend",Wp),Ir.stop()};function Ze(C){C.preventDefault(),Cg("WebGLRenderer: Context Lost."),N=!0}function Ue(){Cg("WebGLRenderer: Context Restored."),N=!1;const C=ut.autoReset,W=ue.enabled,te=ue.autoUpdate,Z=ue.needsUpdate,ee=ue.type;Ve(),ut.autoReset=C,ue.enabled=W,ue.autoUpdate=te,ue.needsUpdate=Z,ue.type=ee}function be(C){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function qe(C){const W=C.target;W.removeEventListener("dispose",qe),zt(W)}function zt(C){Qn(C),Le.remove(C)}function Qn(C){const W=Le.get(C).programs;W!==void 0&&(W.forEach(function(te){ae.releaseProgram(te)}),(C.isShaderMaterial||C.isNodeMaterial)&&ae.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,te,Z,ee,ye){W===null&&(W=xt);const Ne=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Me=PS(C,W,te,Z,ee);me.setMaterial(Z,Ne);let Re=te.index,Oe=1;if(Z.wireframe===!0){if(Re=j.getWireframeAttribute(te),Re===void 0)return;Oe=2}const We=te.drawRange,st=te.attributes.position;let Ie=We.start*Oe,et=(We.start+We.count)*Oe;ye!==null&&(Ie=Math.max(Ie,ye.start*Oe),et=Math.min(et,(ye.start+ye.count)*Oe)),Re!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Re.count)):st!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,st.count));const It=et-Ie;if(It<0||It===1/0)return;Ee.setup(ee,Z,Me,te,Re);let Et,yt=ie;if(Re!==null&&(Et=T.get(Re),yt=de,yt.setIndex(Et)),ee.isMesh)Z.wireframe===!0?(me.setLineWidth(Z.wireframeLinewidth*ct()),yt.setMode(z.LINES)):yt.setMode(z.TRIANGLES);else if(ee.isLine){let sn=Z.linewidth;sn===void 0&&(sn=1),me.setLineWidth(sn*ct()),ee.isLineSegments?yt.setMode(z.LINES):ee.isLineLoop?yt.setMode(z.LINE_LOOP):yt.setMode(z.LINE_STRIP)}else ee.isPoints?yt.setMode(z.POINTS):ee.isSprite&&yt.setMode(z.TRIANGLES);if(ee.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))yt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const sn=ee._multiDrawStarts,De=ee._multiDrawCounts,pn=ee._multiDrawCount,ht=Re?T.get(Re).bytesPerElement:1,Ur=Le.get(Z).currentProgram.getUniforms();for(let an=0;an<pn;an++)Ur.setValue(z,"_gl_DrawID",an),yt.render(sn[an]/ht,De[an])}else if(ee.isInstancedMesh)yt.renderInstances(Ie,It,ee.count);else if(te.isInstancedBufferGeometry){const sn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,De=Math.min(te.instanceCount,sn);yt.renderInstances(Ie,It,De)}else yt.render(Ie,It)};function Gp(C,W,te,Z){R!==null&&C.isNodeMaterial&&R.setObject(Z,C),ke===!0&&Y.setState(C,te,!1),C.transparent===!0&&C.side===Mi&&C.forceSinglePass===!1?(C.side=Pn,C.needsUpdate=!0,ga(C,W,Z),C.side=rs,C.needsUpdate=!0,ga(C,W,Z),C.side=Mi):ga(C,W,Z)}this.compile=function(C,W,te=null){te===null&&(te=C),R!==null&&R.renderStart(C,W,te),M=X.get(te),M.init(W),w.push(M),te.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),C!==te&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),nt=this.localClippingEnabled,ke=Y.init(this.clippingPlanes,nt),ke===!0&&Y.setGlobalState(this.clippingPlanes,W),R!==null&&ue.render(M.state.shadowsArray,te,W);const Z=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const ye=ee.material;if(ye)if(Array.isArray(ye))for(let Ne=0;Ne<ye.length;Ne++){const Me=ye[Ne];Gp(Me,te,W,ee),Z.add(Me)}else Gp(ye,te,W,ee),Z.add(ye)}),M=w.pop(),R!==null&&R.renderEnd(),Z},this.compileAsync=function(C,W,te=null){const Z=this.compile(C,W,te);return new Promise(ee=>{function ye(){if(Z.forEach(function(Ne){const Re=Le.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&Z.delete(Ne)}),Z.size===0){ee(C);return}setTimeout(ye,10)}Be.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ou=null;function RS(C){ou&&ou(C)}function Vp(){Ir.stop()}function Wp(){Ir.start()}const Ir=new nS;Ir.setAnimationLoop(RS),typeof self<"u"&&Ir.setContext(self),this.setAnimationLoop=function(C){ou=C,he.setAnimationLoop(C),C===null?Ir.stop():Ir.start()},he.addEventListener("sessionstart",Vp),he.addEventListener("sessionend",Wp),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;R!==null&&R.renderStart(C,W);const te=he.enabled===!0&&he.isPresenting===!0,Z=P!==null&&(k===null||te)&&P.begin(A,k);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(W),W=he.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,W,k),M=X.get(C,w.length),M.init(W),M.state.textureUnits=Fe.getTextureUnits(),w.push(M),$e.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ge.setFromArrayCamera(W):fe.setFromProjectionMatrix($e,ui,W.reversedDepth),nt=this.localClippingEnabled,ke=Y.init(this.clippingPlanes,nt),b=I.get(C,_.length),b.init(),_.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){const Ne=A.xr.getDepthSensingMesh();Ne!==null&&lu(Ne,W,-1/0,A.sortObjects)}lu(C,W,0,A.sortObjects),b.finish(),R!==null&&R.updateLights(M.state.lightsArray),A.sortObjects===!0&&b.sort(Ce,at),Ye=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ye&&Se.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),ke===!0&&Y.beginShadows();const ee=M.state.shadowsArray;if(ue.render(ee,C,W),ke===!0&&Y.endShadows(),(Z&&P.hasRenderPass())===!1){const Ne=b.opaque,Me=b.transmissive;if(M.setupLights(),W.isArrayCamera){const Re=W.cameras;if(Me.length>0)for(let Oe=0,We=Re.length;Oe<We;Oe++){const st=Re[Oe];Xp(Ne,Me,C,st)}Ye&&Se.render(C);for(let Oe=0,We=Re.length;Oe<We;Oe++){const st=Re[Oe];jp(b,C,st,st.viewport)}}else Me.length>0&&Xp(Ne,Me,C,W),Ye&&Se.render(C),jp(b,C,W)}k!==null&&H===0&&(Fe.updateMultisampleRenderTarget(k),Fe.updateRenderTargetMipmap(k)),Z&&P.end(A),C.isScene===!0&&C.onAfterRender(A,C,W),Ee.resetDefaultState(),G=-1,V=null,w.pop(),w.length>0?(M=w[w.length-1],Fe.setTextureUnits(M.state.textureUnits),ke===!0&&Y.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,R!==null&&R.renderEnd()};function lu(C,W,te,Z){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)te=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){const Ne=W.isArrayCamera?Ge:fe;if(!C.frustumCulled||C.intersectsFrustum(Ne)){Z&&gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4($e);const Me=se.update(C),Re=C.material;Re.visible&&b.push(C,Me,Re,te,gt.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){const Ne=W.isArrayCamera?Ge:fe;if(!C.frustumCulled||C.intersectsFrustum(Ne)){const Me=se.update(C),Re=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),gt.copy(C.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),gt.copy(Me.boundingSphere.center)),gt.applyMatrix4(C.matrixWorld).applyMatrix4($e)),Array.isArray(Re)){const Oe=Me.groups;for(let We=0,st=Oe.length;We<st;We++){const Ie=Oe[We],et=Re[Ie.materialIndex];et&&et.visible&&b.push(C,Me,et,te,gt.z,Ie,W)}}else Re.visible&&b.push(C,Me,Re,te,gt.z,null,W)}}}const ye=C.children;for(let Ne=0,Me=ye.length;Ne<Me;Ne++)lu(ye[Ne],W,te,Z)}function jp(C,W,te,Z){const{opaque:ee,transmissive:ye,transparent:Ne}=C;M.setupLightsView(te),ke===!0&&Y.setGlobalState(A.clippingPlanes,te),Z&&me.viewport(Q.copy(Z)),ee.length>0&&Bo(ee,W,te),ye.length>0&&Bo(ye,W,te),Ne.length>0&&Bo(Ne,W,te),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Xp(C,W,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){const Ie=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new Ai(1,1,{generateMipmaps:!0,type:Ie?Ci:kn,minFilter:aa,samples:Math.max(4,Ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const ye=M.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||Q;ye.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);const Me=A.getRenderTarget(),Re=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();A.setRenderTarget(ye),A.getClearColor($),le=A.getClearAlpha(),le<1&&A.setClearColor(16777215,.5),A.clear(),Ye&&Se.render(te);const We=A.toneMapping;A.toneMapping=ji;const st=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ke===!0&&Y.setGlobalState(A.clippingPlanes,Z),Bo(C,te,Z),Fe.updateMultisampleRenderTarget(ye),Fe.updateRenderTargetMipmap(ye),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,It=W.length;et<It;et++){const Et=W[et],{object:yt,geometry:sn,material:De,group:pn}=Et;if(De.side===Mi&&yt.layers.test(Z.layers)){const ht=De.side;De.side=Pn,De.needsUpdate=!0,Kp(yt,te,Z,sn,De,pn),De.side=ht,De.needsUpdate=!0,Ie=!0}}Ie===!0&&(Fe.updateMultisampleRenderTarget(ye),Fe.updateRenderTargetMipmap(ye))}A.setRenderTarget(Me,Re,Oe),A.setClearColor($,le),st!==void 0&&(Z.viewport=st),A.toneMapping=We}function Bo(C,W,te){const Z=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ye=C.length;ee<ye;ee++){const Ne=C[ee],{object:Me,geometry:Re,group:Oe}=Ne;let We=Ne.material;We.allowOverride===!0&&Z!==null&&(We=Z),Me.layers.test(te.layers)&&Kp(Me,W,te,Re,We,Oe)}}function Kp(C,W,te,Z,ee,ye){R!==null&&ee.isNodeMaterial&&R.setObject(C,ee),C.onBeforeRender(A,W,te,Z,ee,ye),C.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(A,W,te,Z,C,ye),ee.transparent===!0&&ee.side===Mi&&ee.forceSinglePass===!1?(ee.side=Pn,ee.needsUpdate=!0,A.renderBufferDirect(te,W,Z,ee,C,ye),ee.side=rs,ee.needsUpdate=!0,A.renderBufferDirect(te,W,Z,ee,C,ye),ee.side=Mi):A.renderBufferDirect(te,W,Z,ee,C,ye),C.onAfterRender(A,W,te,Z,ee,ye)}function $p(C){let W=0;for(const te of C)te.texture!==null&&W++;return W}function ga(C,W,te){W.isScene!==!0&&(W=xt);const Z=Le.get(C),ee=M.state.lights,ye=M.state.shadowsArray,Ne=ee.state.version,Me=ae.getParameters(C,ee.state,ye,W,te,M.state.lightProbeGridArray),Re=ae.getProgramCacheKey(Me);let Oe=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;const We=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=L.get(C.envMap||Z.environment,We),Z.envMapRotation=Z.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",qe),Oe=new Map,Z.programs=Oe,Z.programVariants=new Map);let st=Oe.get(Re);if(st!==void 0){if(Z.currentProgram===st&&Z.lightsStateVersion===Ne)return Zp(C,Me),st}else Me.uniforms=ae.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,te,Me),C.onBeforeCompile(Me,A),st=ae.acquireProgram(Me,Re),Oe.set(Re,st),Z.uniforms=Me.uniforms;const Ie=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ie.clippingPlanes=Y.uniform),Zp(C,Me),Z.needsLights=DS(C),Z.lightsStateVersion=Ne,Z.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),Z.numLightProbeGrids=$p(M.state.lightProbeGridArray),Z.currentProgram=st,Z.uniformsList=null,st}function CS(C,W,te,Z,ee){const ye=Le.get(C),Ne=ye.currentProgram.id+","+Z+","+ee;let Me=ye.programVariants.get(Ne);return Me===void 0?(Me=ga(C,W,te),ye.programVariants.set(Ne,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=Z,ye.toneMapping=ee),Me}function Yp(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=tc.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Zp(C,W){const te=Le.get(C);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function PS(C,W,te,Z,ee){W.isScene!==!0&&(W=xt),Fe.resetTextureUnits();const ye=W.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,Me=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ot.workingColorSpace,Re=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Oe=L.get(Z.envMap||Ne,Re),We=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,st=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ie=!!te.morphAttributes.position,et=!!te.morphAttributes.normal,It=!!te.morphAttributes.color;let Et=ji;Z.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Et=A.toneMapping);const yt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,sn=yt!==void 0?yt.length:0,De=Le.get(Z),pn=M.state.lights;if(ke===!0&&(nt===!0||C!==V)){const bt=C===V&&Z.id===G;Y.setState(Z,C,bt)}let ht=!1,Ur=!1;Z.version===De.__version?De.needsLights&&De.lightsStateVersion!==pn.state.version||ee.isBatchedMesh&&De.batching===!1||!ee.isBatchedMesh&&De.batching===!0||ee.isBatchedMesh&&De.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&De.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&De.instancing===!1||!ee.isInstancedMesh&&De.instancing===!0||ee.isSkinnedMesh&&De.skinning===!1||!ee.isSkinnedMesh&&De.skinning===!0||ee.isInstancedMesh&&De.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&De.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&De.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&De.instancingMorph===!1&&ee.morphTexture!==null||De.envMap!==Oe||Z.fog===!0&&De.fog!==ye||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Y.numPlanes||De.numIntersection!==Y.numIntersection)||De.vertexAlphas!==We||De.vertexTangents!==st||De.morphTargets!==Ie||De.morphNormals!==et||De.morphColors!==It||De.morphTargetsCount!==sn||De.numLightProbeGrids!==$p(M.state.lightProbeGridArray)?ht=!0:(De.outputColorSpace!==Me||De.toneMapping!==Et)&&(Ur=!0):(ht=!0,De.__version=Z.version);let an=De.currentProgram;(ht===!0||Ur===!0)&&(an=Ur===!0?CS(Z,W,ee,Me,Et):ga(Z,W,ee),R&&Z.isNodeMaterial&&R.onUpdateProgram(Z,an,De));let zo=!1,er=!1,kr=!1;const dt=an.getUniforms(),Zt=De.uniforms;if(me.useProgram(an.program)&&(zo=!0,er=!0,kr=!0),Z.id!==G&&(G=Z.id,er=!0),zo||V!==C){me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),dt.setValue(z,"projectionMatrix",C.projectionMatrix),dt.setValue(z,"viewMatrix",C.matrixWorldInverse);const Wt=dt.map.cameraPosition;Wt!==void 0&&Wt.setValue(z,rt.setFromMatrixPosition(C.matrixWorld)),Ke.logarithmicDepthBuffer&&dt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),V!==C&&(V=C,er=!0,kr=!0)}if(De.needsLights&&(pn.state.sunShadowMap.length>0&&dt.setValue(z,"sunShadowMap",pn.state.sunShadowMap,Fe),pn.state.directionalShadowMap.length>0&&dt.setValue(z,"directionalShadowMap",pn.state.directionalShadowMap,Fe),pn.state.spotShadowMap.length>0&&dt.setValue(z,"spotShadowMap",pn.state.spotShadowMap,Fe),pn.state.pointShadowMap.length>0&&dt.setValue(z,"pointShadowMap",pn.state.pointShadowMap,Fe)),ee.isSkinnedMesh){dt.setOptional(z,ee,"bindMatrix"),dt.setOptional(z,ee,"bindMatrixInverse");const bt=ee.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),dt.setValue(z,"boneTexture",bt.boneTexture,Fe))}ee.isBatchedMesh&&(dt.setOptional(z,ee,"batchingTexture"),dt.setValue(z,"batchingTexture",ee._matricesTexture,Fe),dt.setOptional(z,ee,"batchingIdTexture"),dt.setValue(z,"batchingIdTexture",ee._indirectTexture,Fe),dt.setOptional(z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(z,"batchingColorTexture",ee._colorsTexture,Fe));const ei=te.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&F.update(ee,te,an),(er||De.receiveShadow!==ee.receiveShadow)&&(De.receiveShadow=ee.receiveShadow,dt.setValue(z,"receiveShadow",ee.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=ER()),er){if(dt.setValue(z,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&NS(Zt,kr),ye&&Z.fog===!0&&ge.refreshFogUniforms(Zt,ye),ge.refreshMaterialUniforms(Zt,Z,ce,pe,M.state.transmissionRenderTarget[C.id]),De.needsLights&&De.numLightProbeGrids>0){const bt=E;let Wt=0;for(const pi of M.state.lightProbeGridArray)pi.texture!==null&&(bt.textures[Wt]=pi.texture,bt.min[Wt]=pi.boundingBox.min,bt.max[Wt]=pi.boundingBox.max,bt.resolution[Wt]=pi.resolution,bt.intensity[Wt]=pi.intensity,Wt++);for(const pi in bt)bt[pi].length=Wt;Zt.probesSH.value=bt.textures,Zt.probesMin.value=bt.min,Zt.probesMax.value=bt.max,Zt.probesResolution.value=bt.resolution,Zt.probesIntensity.value=bt.intensity}tc.upload(z,Yp(De),Zt,Fe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(tc.upload(z,Yp(De),Zt,Fe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(z,"center",ee.center),dt.setValue(z,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(z,"normalMatrix",ee.normalMatrix),dt.setValue(z,"modelMatrix",ee.matrixWorld),Z.uniformsGroups!==void 0){const bt=Z.uniformsGroups;for(let Wt=0,pi=bt.length;Wt<pi;Wt++){const Jp=bt[Wt];we.update(Jp,an),we.bind(Jp,an)}}return an}function NS(C,W){C.ambientLightColor.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function DS(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(C,W,te){const Z=Le.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Le.get(C.texture).__webglTexture=W,Le.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const te=Le.get(C);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,te=0){k=C,U=W,H=te;let Z=null,ee=!1,ye=!1;if(C){const Me=Le.get(C);if(Me.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(z.FRAMEBUFFER,Me.__webglFramebuffer),Q.copy(C.viewport),oe.copy(C.scissor),ne=C.scissorTest,me.viewport(Q),me.scissor(oe),me.setScissorTest(ne),G=-1;return}else if(Me.__webglFramebuffer===void 0)Fe.setupRenderTarget(C);else if(Me.__hasExternalTextures)Fe.rebindTextures(C,Le.get(C.texture).__webglTexture,Le.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const We=C.depthTexture;if(Me.__boundDepthTexture!==We){if(We!==null&&Le.has(We)&&(C.width!==We.image.width||C.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(C)}}const Re=C.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);const Oe=Le.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Oe[W])?Z=Oe[W][te]:Z=Oe[W],ee=!0):C.samples>0&&Fe.useMultisampledRTT(C)===!1?Z=Le.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?Z=Oe[te]:Z=Oe,Q.copy(C.viewport),oe.copy(C.scissor),ne=C.scissorTest}else Q.copy(Ae).multiplyScalar(ce).round(),oe.copy(ze).multiplyScalar(ce).round(),ne=q;if(te!==0&&(Z=D),me.bindFramebuffer(z.FRAMEBUFFER,Z)&&me.drawBuffers(C,Z),me.viewport(Q),me.scissor(oe),me.setScissorTest(ne),ee){const Me=Le.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Me.__webglTexture,te)}else if(ye){const Me=W;for(let Re=0;Re<C.textures.length;Re++){const Oe=Le.get(C.textures[Re]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,te,Me)}}else if(C!==null&&te!==0){const Me=Le.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,te)}G=-1};function qp(C){const W=Le.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=Ke.textureFormatReadable(C.format),W.__typeReadable=Ke.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,te,Z,ee,ye,Ne,Me=0){if(!(C&&C.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re){const Oe=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Re);try{const We=C.textures[Me],st=We.format,Ie=We.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Me);const et=qp(We);if(et.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Z&&te>=0&&te<=C.height-ee&&z.readPixels(W,te,Z,ee,_e.convert(st),_e.convert(Ie),ye)}finally{me.bindFramebuffer(z.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,W,te,Z,ee,ye,Ne,Me=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Le.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne]),Array.isArray(Re)&&(Re=Re[0]),Re)if(W>=0&&W<=C.width-Z&&te>=0&&te<=C.height-ee){const Oe=me.getBoundFramebuffer(z.READ_FRAMEBUFFER);me.bindFramebuffer(z.READ_FRAMEBUFFER,Re);const We=C.textures[Me],st=We.format,Ie=We.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Me);const et=qp(We);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const It=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.bufferData(z.PIXEL_PACK_BUFFER,ye.byteLength,z.STREAM_READ),z.readPixels(W,te,Z,ee,_e.convert(st),_e.convert(Ie),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),me.bindFramebuffer(z.READ_FRAMEBUFFER,Oe);const Et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xE(z,Et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,It),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ye),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(It),z.deleteSync(Et),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,te=0){const Z=Math.pow(2,-te),ee=Math.floor(C.image.width*Z),ye=Math.floor(C.image.height*Z),Ne=W!==null?W.x:0,Me=W!==null?W.y:0;Fe.setTexture2D(C,0),me.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,te,0,0,Ne,Me,ee,ye),me.unbindTexture()},this.copyTextureToTexture=function(C,W,te=null,Z=null,ee=0,ye=0){let Ne,Me,Re,Oe,We,st,Ie,et,It;const Et=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(te!==null)Ne=te.max.x-te.min.x,Me=te.max.y-te.min.y,Re=te.isBox3?te.max.z-te.min.z:1,Oe=te.min.x,We=te.min.y,st=te.isBox3?te.min.z:0;else{const dt=Math.pow(2,-ee);Ne=Math.floor(C.width*dt),Me=Math.floor(C.height*dt),C.isDataArrayTexture?Re=Et.depth:C.isData3DTexture?Re=Math.floor(Et.depth*dt):Re=1,Oe=0,We=0,st=0}Z!==null?(Ie=Z.x,et=Z.y,It=Z.z):(Ie=0,et=0,It=0);const yt=_e.convert(W.format),sn=_e.convert(W.type);let De;W.isData3DTexture?(Fe.setTexture3D(W,0),De=z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Fe.setTexture2DArray(W,0),De=z.TEXTURE_2D_ARRAY):(Fe.setTexture2D(W,0),De=z.TEXTURE_2D),me.activeTexture(z.TEXTURE0),me.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),me.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),me.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment);const pn=me.getParameter(z.UNPACK_ROW_LENGTH),ht=me.getParameter(z.UNPACK_IMAGE_HEIGHT),Ur=me.getParameter(z.UNPACK_SKIP_PIXELS),an=me.getParameter(z.UNPACK_SKIP_ROWS),zo=me.getParameter(z.UNPACK_SKIP_IMAGES);me.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Oe),me.pixelStorei(z.UNPACK_SKIP_ROWS,We),me.pixelStorei(z.UNPACK_SKIP_IMAGES,st);const er=C.isDataArrayTexture||C.isData3DTexture,kr=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const dt=Le.get(C),Zt=Le.get(W),ei=Le.get(dt.__renderTarget),bt=Le.get(Zt.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Wt=0;Wt<Re;Wt++)er&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(C).__webglTexture,ee,st+Wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Le.get(W).__webglTexture,ye,It+Wt)),z.blitFramebuffer(Oe,We,Oe+Ne,We+Me,Ie,et,Ie+Ne,et+Me,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||Le.has(C)){const dt=Le.get(C),Zt=Le.get(W);me.bindFramebuffer(z.READ_FRAMEBUFFER,B),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let ei=0;ei<Re;ei++)er?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,dt.__webglTexture,ee,st+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,ee),kr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.__webglTexture,ye,It+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Zt.__webglTexture,ye),ee!==0?z.blitFramebuffer(Oe,We,Oe+Ne,We+Me,Ie,et,Ie+Ne,et+Me,z.COLOR_BUFFER_BIT,z.NEAREST):kr?z.copyTexSubImage3D(De,ye,Ie,et,It+ei,Oe,We,Ne,Me):z.copyTexSubImage2D(De,ye,Ie,et,Oe,We,Ne,Me);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else kr?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(De,ye,Ie,et,It,Ne,Me,Re,yt,sn,Et.data):W.isCompressedArrayTexture?z.compressedTexSubImage3D(De,ye,Ie,et,It,Et.width,Et.height,Re,yt,Et.data):z.texSubImage3D(De,ye,Ie,et,It,Ne,Me,Re,yt,sn,Et):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ye,Ie,et,Ne,Me,yt,sn,Et.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ye,Ie,et,Et.width,Et.height,yt,Et.data):z.texSubImage2D(z.TEXTURE_2D,ye,Ie,et,Ne,Me,yt,sn,Et);me.pixelStorei(z.UNPACK_ROW_LENGTH,pn),me.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht),me.pixelStorei(z.UNPACK_SKIP_PIXELS,Ur),me.pixelStorei(z.UNPACK_SKIP_ROWS,an),me.pixelStorei(z.UNPACK_SKIP_IMAGES,zo),ye===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&z.generateMipmap(De),me.unbindTexture()},this.initRenderTarget=function(C){Le.get(C).__webglFramebuffer===void 0&&Fe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Fe.setTextureCube(C,0):C.isData3DTexture?Fe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Fe.setTexture2DArray(C,0):Fe.setTexture2D(C,0),me.unbindTexture()},this.resetState=function(){U=0,H=0,k=null,me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),n.unpackColorSpace=ot._getUnpackColorSpace()}}const P0={type:"change"},Up={type:"start"},mS={type:"end"},Ll=new H_,N0=new Oi,wR=Math.cos(70*ME.DEG2RAD),jt=new K,Mn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hd=1e-6;class bR extends Tw{constructor(e,n=null){super(e,n),this.state=mt.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new Rr,this._lastTargetPosition=new K,this._quat=new Rr().setFromUnitVectors(e.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new o0,this._sphericalDelta=new o0,this._scale=1,this._panOffset=new K,this._rotateStart=new He,this._rotateEnd=new He,this._rotateDelta=new He,this._panStart=new He,this._panEnd=new He,this._panDelta=new He,this._dollyStart=new He,this._dollyEnd=new He,this._dollyDelta=new He,this._dollyDirection=new K,this._mouse=new He,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AR.bind(this),this._onPointerDown=TR.bind(this),this._onPointerUp=RR.bind(this),this._onContextMenu=UR.bind(this),this._onMouseWheel=NR.bind(this),this._onKeyDown=DR.bind(this),this._onTouchStart=LR.bind(this),this._onTouchMove=IR.bind(this),this._onMouseDown=CR.bind(this),this._onMouseMove=PR.bind(this),this._interceptControlDown=kR.bind(this),this._interceptControlUp=FR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=mt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(P0),this.update(),this.state=mt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;jt.copy(n).sub(this.target),jt.applyQuaternion(this._quat),this._spherical.setFromVector3(jt),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),r<-Math.PI?r+=Mn:r>Math.PI&&(r-=Mn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(jt.setFromSpherical(this._spherical),jt.applyQuaternion(this._quatInverse),n.copy(this.target).add(jt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=jt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=jt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ll.origin.copy(this.object.position),Ll.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ll.direction))<wR?this.object.lookAt(this.target):(N0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ll.intersectPlane(N0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>hd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hd||this._lastTargetPosition.distanceToSquared(this.target)>hd?(this.dispatchEvent(P0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Mn/60*this.autoRotateSpeed*e:Mn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){jt.setFromMatrixColumn(n,0),jt.multiplyScalar(-e),this._panOffset.add(jt)}_panUp(e,n){this.screenSpacePanning===!0?jt.setFromMatrixColumn(n,1):(jt.setFromMatrixColumn(n,0),jt.crossVectors(this.object.up,jt)),jt.multiplyScalar(e),this._panOffset.add(jt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;jt.copy(r).sub(this.target);let s=jt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new He,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function TR(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AR(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function RR(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mS),this.state=mt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function CR(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=mt.DOLLY;break;case Ys.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=mt.ROTATE}break;case Ys.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Up)}function PR(t){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function NR(t){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(t.preventDefault(),this.dispatchEvent(Up),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(mS))}function DR(t){this.enabled!==!1&&this._handleKeyDown(t)}function LR(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1){this.state=mt.NONE;break}this._handleTouchStartRotate(t),this.state=mt.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1){this.state=mt.NONE;break}this._handleTouchStartPan(t),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=mt.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Up)}function IR(t){switch(this._trackPointer(t),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=mt.NONE}}function UR(t){this.enabled!==!1&&t.preventDefault()}function kR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function FR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const lt=16,ci=19.2,mh=24.5,Un=6,qa=13,gh=[[1,0],[0,1],[-1,0],[0,-1]],OR=1/240,D0="physics-1";function BR(t){const{w:e,h:n,ports:i}=t.graph,r=i.filter(s=>s.role!=="off").map(s=>({dir:s.dir,role:s.role,x:s.xy[0]*lt+(t.dims[0]-e*lt)/2,y:s.xy[1]*lt+(t.dims[1]-n*lt)/2,z:s.z}));return{mesh:t.mesh,dims:t.dims,sockets:r}}function gS(){const t=[[-16,-Un],[16,-Un],[16,ci-Un]];for(let e=0;e<=32;e++){const n=e*Math.PI/32;t.push([qa*Math.cos(n),qa*(1-Math.sin(n))])}return t.push([-16,ci-Un]),t}function zR({model:t,inlet:e,trace:n,playing:i,rate:r,reset:s,onFinish:a,failed:o}){const l=ve.useRef(null),c=ve.useRef({});return ve.useEffect(()=>{const f=l.current,u=new O_,d=new Kn(38,1,.1,1e4),h=new pS({antialias:!0});h.setPixelRatio(Math.min(2,devicePixelRatio)),h.setClearColor(15857145),f.appendChild(h.domElement);const m=new bR(d,h.domElement);d.up.set(0,0,1),m.screenSpacePanning=!1,m.enablePan=!!t.groups;const[v,g,p]=t.dims,x=Math.hypot(v,g,p),S=new K(v/2,g/2,p/2);m.target.copy(S),d.position.copy(S).add(new K(.55,-1.05,1.14).multiplyScalar(x)),m.update();const E=new hh(16775146,2.1);E.position.set(-2,-4,8),u.add(E,new Q_(16777215,11322605,1.9));const b=new hn;b.setAttribute("position",new Nn(t.mesh,3)),b.computeVertexNormals();const M=(t.groups||[{color:7557578}]).map(({color:O,start:U,count:H},k)=>(t.groups&&b.addGroup(U,H,k),new Ki({color:O,side:Mi,roughness:.65}))),_=new Mt(b,t.groups?M:M[0]);u.add(_);let w;t.supports&&(w=new V_(new Hn(1,1,1),new Ki({color:14870768}),t.supports.length),t.supports.forEach((O,U)=>w.setMatrixAt(U,new St().makeScale(O.w-.5,O.h-.5,O.d-.5).setPosition(O.x,O.y,O.z))),u.add(w));const P=new Mt(new ru(mh/2,36,24),new Ki({color:16756224,emissive:7942912,roughness:.3}));u.add(P);const A=[];let N=0,R=0;for(const O of t.sockets){const U=document.createElement("span"),H=O.role==="in";U.textContent=H?(t.groups?"S":"E")+ ++N:(t.groups?"Z":"A")+ ++R,U.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1",U.style.background=H?"#065f46":"#1d4ed8",f.appendChild(U);const[k,G]=gh[O.dir];A.push([U,new K(O.x+k*14,O.y+G*14,O.z+10)])}function D(){h.render(u,d);for(const[O,U]of A){const H=U.clone().project(d);O.style.left=(H.x+1)*50+"%",O.style.top=(1-H.y)*50+"%",O.style.transform="translate(-50%,-50%)"}}m.addEventListener("change",D);const B=new ResizeObserver(()=>{!f.clientWidth||!f.clientHeight||(h.setSize(f.clientWidth,f.clientHeight),d.aspect=f.clientWidth/f.clientHeight,d.updateProjectionMatrix(),D())});return B.observe(f),c.current={ball:P,draw:D,materials:M,frame:0},()=>{B.disconnect(),m.dispose(),h.dispose(),b.dispose(),M.forEach(O=>O.dispose()),P.material.dispose(),P.geometry.dispose(),w&&(w.dispose(),w.geometry.dispose(),w.material.dispose()),f.replaceChildren()}},[t]),ve.useEffect(()=>{const f=c.current;f.frame=0,f.materials.forEach((d,h)=>d.emissive.setHex(h===o?12131356:0));const u=t.sockets.filter(d=>d.role==="in")[e];n!=null&&n.length?f.ball.position.fromArray(n):f.ball.position.set(u.x,u.y,u.z+mh/2),f.draw()},[n,t,s,e,o]),ve.useEffect(()=>{if(!i||!(n!=null&&n.length))return;const f=c.current;let u=performance.now(),d;function h(m){f.frame+=Math.min(.08,(m-u)/1e3)*r/OR,u=m;const v=Math.min(Math.floor(f.frame),n.length/3-1);f.ball.position.fromArray(n,v*3),f.draw(),v*3+3<n.length?d=requestAnimationFrame(h):a()}return d=requestAnimationFrame(h),()=>cancelAnimationFrame(d)},[i,r,n,s,t,a]),y.jsx("div",{ref:l,className:"relative overflow-hidden rounded-xl w-full",style:{height:"clamp(280px,44vh,540px)"}})}function xS(t){return y.jsx(f_,{fallback:y.jsx("p",{children:"Die Berechnung und die Ergebnistabelle funktionieren auch ohne Wiedergabe."}),children:y.jsx(zR,{...t})})}const L0=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(t=>{const e=_n.pieces[t];return[t,e?e.name+" "+e.size+(t.endsWith("l")?" links":t.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"]}));function vS(t,e=t==="tunnel",n,i=0){const r=n||_n.pieces[t==="tunnel"?"s4":t],s=r.blk[2]*lt,a=r.drop*ci,o=t.startsWith("c"),l=t.endsWith("l"),c=t==="w6"||t==="wr6",f=o||c?s:32,u=[],d=[],h=(v,g,p,x,S)=>d.push({x:v,y:g,z:p,dir:x,role:S}),m=(v,g,p,x)=>u.push(...v,...g,...p,...v,...p,...x);if(t==="x2"){const v=(g,p)=>{const x=Math.min(Math.abs(g-16),Math.abs(p-16),qa);return[g,p,Un+qa-Math.sqrt(qa**2-x**2)]};for(let g=0;g<32;g++)for(let p=0;p<32;p++)m(v(g,p),v(g+1,p),v(g+1,p+1),v(g,p+1));h(0,16,Un,2,"in"),h(32,16,Un,0,"out"),h(16,0,Un,3,"out"),h(16,32,Un,1,"out")}else{let E=function(b,M,_,w){let P=b.map(S(M));for(let A=1;A<=w;A++){const N=b.map(S(M+(_-M)*A/w));for(let R=0;R<P.length;R++){const D=(R+1)%P.length;m(P[R],P[D],N[D],N[R])}P=N}};const v=o?Math.PI/2:c?Math.PI:0,g=c?s/2-16:s-16,p=c?s/2:0,x=v?p*2+g*v:s,S=b=>{const M=b*x,_=Math.min(v,Math.max(0,(M-p)/g)),w=v?Math.min(M,p)+g*Math.sin(_)-Math.max(0,M-p-g*v):M,P=16+g*(1-Math.cos(_)),A=l?-1:1,N=Un+a*(1-b*b*(3-2*b));return([R,D])=>[w-R*Math.sin(_),(l?f-P:P)+A*R*Math.cos(_),N+D]};if(E(gS(),0,1,Math.ceil(x/1.5)),e){const b=[[-16,32],[16,32],[16,13]];for(let _=0;_<=24;_++)b.push([14*Math.cos(_*Math.PI/24),13+14*Math.sin(_*Math.PI/24)]);b.push([-16,13]);const M=.5+i*lt/x;E(b,M-24/x,M+24/x,32)}h(...S(0)([0,0]),2,"in"),h(...S(1)([0,0]),c?2:o?l?3:1:0,"out")}return{mesh:new Float32Array(u),dims:[s,f,e?38+a:ci+a],sockets:d}}const Ts=[.2,.35,.5,.65,.8];function HR(t,e=!1){var x,S;const[n,i,r,s]=t.bbox,a=[],o=[],l=[],c=[],f=[];let u=0,d=0,h;for(const[E,b]of t.pieces.entries()){const M=e&&b.fork?{...b,...b.fork}:b,_=M.def,w=_.shape==="network",P=w?(M.base||0)*ci:(M.level-M.drop)*ci,[A,N]=gh[M.dir],R=(V,Q,oe)=>({x:(V[0]-n)*lt,y:(V[1]-i)*lt,z:oe,dir:Q,index:E});if(M.factory&&(h=E),w)h=E;else{const V=R(M.entry,M.dir,M.level*ci+Un);if(f[E]=V,M.k==="start"||M.openStart||M.inlet&&!t.network.plates){const Q=M.k==="start"||M.openStart?14:0;l.push({...V,x:V.x+A*Q,y:V.y+N*Q,role:"in",dir:(M.dir+2)%4})}M.k==="end"&&c.push({...V,x:V.x+A*16,y:V.y+N*16,role:"out"})}let D,B,O,U=M.dir;if(_.offset){if(!((x=_.mesh)!=null&&x.length))throw Error("Druckmodell fehlt. Bitte erneut importieren.");D=_.mesh,U=(U-(_.forward||0)+4)%4,B=(M.ox-n+A*_.offset[0]-N*_.offset[1])*lt,O=(M.oy-i+N*_.offset[0]+A*_.offset[1])*lt}else{const V=_.shape||M.k,Q=vS(V,!!M.tunnel,_,M.shift);D=Q.mesh,B=(M.entry[0]-n)*lt+N*Q.sockets[0].y,O=(M.entry[1]-i)*lt-A*Q.sockets[0].y}const[H,k]=gh[U],G=new Float32Array(D.length);for(let V=0;V<D.length;V+=3)G[V]=B+H*D[V]-k*D[V+1],G[V+1]=O+k*D[V]+H*D[V+1],G[V+2]=P+D[V+2],d=Math.max(d,G[V+2]);a.push({start:u/3,count:G.length/3,color:_.color||_n.colors[M.k]||"#64748b",name:_.name}),o.push(G),u+=G.length}const m=new Float32Array(u);let v=0;for(const E of o)m.set(E,v),v+=E.length;const g=l.map((E,b)=>c.flatMap((M,_)=>{if(!t.network)return[{goal:_,gates:f.slice(1)}];if(!t.network.edges.some(D=>D.inlet===b+1&&D.outlet===_+1))return[];const w=f.filter((D,B)=>t.pieces[B].inlet===b+1),P=t.pieces[w.at(-1).index],[A,N]=P.exitPt,R={x:(A-n)*lt,y:(N-i)*lt,z:(P.level-P.drop)*ci+Un,dir:P.next,index:h};return[{goal:_,gates:[...w.slice(1),R,...f.filter((D,B)=>{var O;return!t.pieces[B].factory&&(((O=t.pieces[B].goals)==null?void 0:O.includes(_+1))||t.pieces[B].outlet===_+1)})]}]})),p=(S=t.supports)==null?void 0:S.blocks.map(E=>({x:(E.x-n+E.w/2)*lt,y:(E.y-i+E.h/2)*lt,z:(E.z+.5)*ci,w:E.w*lt,h:E.h*lt,d:ci}));return{mesh:m,supports:p,dims:[r*lt,s*lt,d],groups:a,sockets:[...l,...c],routes:g}}const GR={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",blocked:"Start blockiert",offroute:"Übergang verpasst"},Rs="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200",VR=Rs+" !bg-sky-700 text-white hover:!bg-sky-800",pd=t=>t.toFixed(2).replace(".",",")+" m/s",I0=t=>t.status==="exit"?"Ziel "+(t.outlet+1):GR[t.status];function WR({plan:t,seed:e}){var a;const[n,i]=ve.useState(null),[r,s]=ve.useState(!1);return ve.useEffect(()=>{try{i({plan:t,right:r,model:HR(t,r)})}catch(o){i({plan:t,right:r,error:o.message})}},[t,r]),(n==null?void 0:n.plan)!==t||n.right!==r?y.jsx("p",{children:"Baue das Physikmodell …"}):n.error?y.jsx("p",{role:"alert",children:n.error}):y.jsxs(y.Fragment,{children:[((a=t.used)==null?void 0:a.switch)>0&&y.jsxs("label",{className:"block p-3 bg-orange-50 rounded-xl",children:["Feste Stellung aller Weichen",y.jsxs("select",{className:"mx-3 p-1 rounded",value:Number(r),onChange:o=>s(o.target.value==="1"),children:[y.jsx("option",{value:"0",children:"Links"}),y.jsx("option",{value:"1",children:"Rechts"})]}),y.jsx("span",{className:"text-sm",children:"Vereinfachte Kurve mit Gefälle. Die Kippmechanik wird noch nicht simuliert."})]}),y.jsx(jR,{model:n.model,name:t.name,seed:e},String(r))]})}function jR({model:t,name:e,seed:n}){const i=ve.useRef(),[r,s]=ve.useState(""),[a,o]=ve.useState(0),[l,c]=ve.useState(!1),[f,u]=ve.useState(0),[d,h]=ve.useState(.35),[m,v]=ve.useState([]),[g,p]=ve.useState(0),[x,S]=ve.useState(!1),[E,b]=ve.useState(1),[M,_]=ve.useState(0),w=t.routes.map((U,H)=>H),P=m[g],A=m.filter(U=>U.status==="exit").length;ve.useEffect(()=>()=>{var U;return(U=i.current)==null?void 0:U.terminate()},[]);function N(){var U;(U=i.current)==null||U.terminate(),i.current=null,c(!1)}function R(U){p(U),_(H=>H+1),S(!0)}function D(U){const H=U?w.flatMap(V=>Ts.map(Q=>({inlet:V,speed:Q}))):[{inlet:f,speed:d}];s(""),v([]),p(0),S(!1),o(H.length),c(!0);const k=i.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-DGPn3a4b.js",import.meta.url),{type:"module"});function G(V){N(),s(V)}k.onerror=()=>G("Die Simulation konnte nicht ausgeführt werden."),k.onmessage=({data:V})=>{if(i.current===k){if(V.type==="error")return G(V.message);V.type==="shot"&&(v(Q=>[...Q,V.result]),U||R(0)),H.length?k.postMessage({type:"shot",...H.shift()}):N()}},k.postMessage({type:"init",model:t})}const B=m.filter(U=>U.status==="timeout").length,O=(P==null?void 0:P.last)??t.sockets[(P==null?void 0:P.inlet)??f].index;return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["Bahnprüfung · ",e," ",y.jsxs("small",{className:"text-slate-500",children:["#",n]})]}),y.jsxs("div",{className:"flex flex-wrap gap-3 items-center text-sm",children:[y.jsxs("label",{children:["Start ",y.jsx("select",{className:"rounded border p-2",value:f,disabled:l,onChange:U=>u(+U.target.value),children:w.map(U=>y.jsxs("option",{value:U,children:["S",U+1]},U))})]}),y.jsxs("label",{children:["Tempo ",y.jsx("select",{className:"rounded border p-2",value:d,disabled:l,onChange:U=>h(+U.target.value),children:Ts.map(U=>y.jsx("option",{value:U,children:pd(U)},U))})]}),y.jsx("button",{className:Rs,disabled:l,onClick:()=>D(!1),children:"Einzellauf"}),l?y.jsx("button",{className:Rs,onClick:N,children:"Abbrechen"}):y.jsxs("button",{className:VR,onClick:()=>D(!0),children:["Alle Starts prüfen · ",w.length*Ts.length," Läufe"]})]}),y.jsx("p",{className:"text-sm text-slate-600",children:"Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht."}),r&&y.jsx("p",{role:"alert",children:r}),a>0&&y.jsxs("div",{className:"rounded-xl p-3 "+(A===a?"bg-emerald-50":l?"bg-sky-50":"bg-amber-50"),"aria-live":"polite",children:[y.jsxs("b",{children:[l?"Prüfung läuft":m.length<a?"Unvollständig":A===a?"Alle Läufe im Ziel":B+A===m.length?"Ausgang offen":"Prüfung mit Ausfällen"," · ",m.length," von ",a," berechnet"]}),l&&y.jsx("progress",{className:"block w-full my-2",value:m.length,max:a}),m.length>0&&y.jsxs("div",{children:[A," von ",m.length," im Ziel (",Math.round(100*A/m.length)," %) · ",B," offen · ",m.length-B-A," fehlgeschlagen · Erreichte Ziele ",new Set(m.filter(U=>U.status==="exit").map(U=>U.outlet)).size," von ",t.sockets.length-w.length]})]}),y.jsx(xS,{model:t,inlet:(P==null?void 0:P.inlet)??f,trace:P==null?void 0:P.trace,playing:x,rate:E,reset:M,failed:P&&P.status!=="exit"?O:null,onFinish:()=>S(!1)}),P&&y.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[y.jsxs("b",{children:["S",P.inlet+1," · ",pd(P.speed)," · ",I0(P)," · ",P.duration.toFixed(2)," s"]}),P.status!=="exit"&&y.jsxs("span",{className:"text-red-700",children:["Zuletzt erreicht · Teil ",O+1," (",t.groups[O].name,")"]}),!!P.trace.length&&y.jsxs(y.Fragment,{children:[y.jsx("button",{className:Rs,onClick:()=>R(g),children:"Von vorn"}),y.jsx("button",{className:Rs,onClick:()=>S(!x),children:x?"Pause":"Abspielen"}),y.jsx("button",{className:Rs,onClick:()=>b(E===1?.25:1),children:E===1?"Zeitlupe":"Normaltempo"})]})]}),m.length>0&&y.jsxs("div",{className:"overflow-auto",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Lauf zur Wiedergabe auswählen"}),y.jsxs("table",{className:"text-sm w-full",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Start"}),(a===1?[m[0].speed]:Ts).map(U=>y.jsx("th",{children:pd(U)},U))]})}),y.jsx("tbody",{children:(a===1?[m[0].inlet]:w).map(U=>y.jsxs("tr",{children:[y.jsxs("th",{children:["S",U+1]}),(a===1?[0]:Ts.map((H,k)=>U*Ts.length+k)).map(H=>{const k=m[H];return y.jsx("td",{className:"text-center p-1",children:k?y.jsx("button",{onClick:()=>R(H),className:"w-full rounded-lg p-2 "+(k.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(g===H?" ring-2 ring-slate-700":""),children:I0(k)}):"–"},H)})]},U))})]})]}),y.jsxs("p",{className:"text-xs text-slate-500",children:["Modelltest mit einer 24,5-mm-Kugel. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. ",t.supports?"Die Stützsteine sind feste Hindernisse. Die Standfestigkeit bleibt ungeprüft.":"Stütztürme sind nicht simuliert."," Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen."]})]})}function XR(t,e,n,i){const r=e*8,s=n*8,a=Array.from({length:r*s},()=>[]),o=(e*16-i[0])/2,l=(n*16-i[1])/2;let c=25e6;for(let f=0;f<t.length;f+=9){const u=t[f]+o,d=t[f+1]+l,h=t[f+2],m=t[f+3]-t[f],v=t[f+4]-t[f+1],g=t[f+6]-t[f],p=t[f+7]-t[f+1],x=m*p-v*g;if(Math.abs(x)<1e-8)continue;const S=Math.max(0,Math.ceil((u+Math.min(0,m,g)-1)/2)),E=Math.min(r-1,(u+Math.max(0,m,g)-1)/2),b=Math.max(0,Math.ceil((d+Math.min(0,v,p)-1)/2)),M=Math.min(s-1,(d+Math.max(0,v,p)-1)/2);if(c-=Math.max(0,Math.floor(M)-b+1)*Math.max(0,Math.floor(E)-S+1),c<0)throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");for(let _=b;_<=M;_++)for(let w=S;w<=E;w++){const P=w*2+1-u,A=_*2+1-d,N=(P*p-A*g)/x,R=(A*m-P*v)/x;N>=-1e-6&&R>=-1e-6&&N+R<=1.000001&&a[_*r+w].push(h+N*(t[f+5]-h)+R*(t[f+8]-h))}}for(const f of a){f.sort((d,h)=>d-h);let u=0;for(const d of f)(!u||d-f[u-1]>.01)&&(f[u++]=d);if(f.length=u,u>100)throw Error("Zu viele Schichten im Modell.")}return(f,u)=>f>=0&&u>=0&&f<e*16&&u<n*16?a[Math.floor(u/2)*r+Math.floor(f/2)]:[]}const Gs=[[1,0],[0,1],[-1,0],[0,-1]],Ro=([t,e],n,i)=>[t+Gs[n][0]*i,e+Gs[n][1]*i],xh=19.2,Jr=11.5;function KR(t,e,n){const i=[];for(let r=0;r<4;r++){const s=r%2?e:n,a=r%2?n:e;for(let o=1;o<s;o++)for(let l=0;l<a/2;l++){const c=[[e-l,o],[o,n-l],[l,o],[o,l]][r],f=(d,h=0)=>t(...Ro(Ro(c.map(m=>16*m),r,-d),(r+1)%4,h)),u=f(3);for(let d=u.length-1;d>=0;d--){const h=u[d],m=Math.max(0,Math.round((h-6)/xh));if(u[d+1]-h<2*Jr||Math.abs(h-6-m*xh)>7||![3,7].every(g=>{const p=f(g).find(x=>Math.abs(x-h)<4);return p!==void 0&&[-12,12].every(x=>f(g,x).some(S=>S>p+1.6&&S<p+20))}))continue;let v=!0;for(let g=-1;g>=-16*l;g-=2)for(const p of[-11,0,11])f(g,p).some(x=>x>h-4&&x<h+21)&&(v=!1);v&&!i.some(g=>g.dir===r&&g.level===m&&g.xy[r%2?0:1]===o)&&i.push({xy:c,dir:r,level:m,z:h})}}}return i}function $R(t,e,n){const i=e*8,r=n*8,s=[];for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){const l=Jr**2-4*(a*a+o*o);l>0&&s.push([2*a,2*o,Math.sqrt(l)])}return Array.from({length:i*r},(a,o)=>{const l=o%i*2+1,c=Math.floor(o/i)*2+1,f=t(l,c);if(!f.length)return[];const u=[];for(const[m,v,g]of s){const p=t(l+m,c+v);for(let x=0;x<p.length;x++)u.push([p[x]-g,p[x]+g])}u.sort((m,v)=>m[0]-v[0]);const d=[];let h=-1/0;for(const[m,v]of u)m>h+.3&&h>=Jr&&f.some(g=>g<=h-Jr+.1&&g>=h-34)&&d.push({x:l,y:c,i:o,top:h,ceiling:m}),h=Math.max(h,v);return d.push({x:l,y:c,i:o,top:h,ceiling:1/0}),d})}function YR(t,e,n,i){function r(l){const[c,f]=Ro(l.xy.map(d=>d*16),l.dir,-3),u=[];for(const d of[-1,1])for(const h of[-1,1]){const m=t[Math.floor((f+h)/2)*e+Math.floor((c+d)/2)];for(const v of m||[])Math.abs(v.top-l.z-Jr)<5&&u.push(v)}return u}const s=r(n),a=new Map(s.map(l=>[l,null])),o=new Map(s.map(l=>[l,l.top]));for(let l=0;l<s.length;l++){const c=s[l];for(const f of[1,-1,e,-e,e+1,e-1,1-e,-1-e])for(const u of t[c.i+f]||[])a.has(u)||Math.abs(c.x-u.x)>2||u.top>c.top+1.15||u.top>o.get(c)+3.5||u.top>n.z+Jr+3.2||c.top>u.ceiling+1||c.top-u.top>2*Jr||(o.set(u,Math.min(o.get(c),u.top)),a.set(u,c),s.push(u))}return i.flatMap(l=>{let c=r(l).find(u=>a.has(u));if(!c)return[];const f=[];for(;c;)f.push([c.x/16,c.y/16,Math.round(c.top*10)/10]),c=a.get(c);return[{from:n.id,to:l.id,path:f.reverse()}]})}function ZR(t,e){const[n,i]=e.map(u=>Math.round(u/16));if(n<2||i<2||n>24||i>24||Math.abs(n*16-e[0])>2||Math.abs(i*16-e[1])>2)return null;const r=XR(t,n,i,e),s=KR(r,n,i).map((u,d)=>({...u,id:d}));if(s.length<2||s.length>32)return{w:n,h:i,ports:[],routes:[]};const a=$R(r,n,i),o=s.flatMap(u=>YR(a,n*8,u,s.filter(d=>d!==u&&d.level<=u.level))),l=new Set(o.flatMap(u=>[u.from,u.to]));if(!l.size)return{w:n,h:i,ports:[],routes:[]};const c=s.filter(u=>l.has(u.id)),f=new Map(c.map((u,d)=>[u.id,d]));return{w:n,h:i,ports:c.map((u,d)=>({...u,id:d})),routes:o.map(u=>({...u,from:f.get(u.from),to:f.get(u.to)}))}}function kp(t,e=ZR(t.mesh,t.dims)){const n={...t,analysis:2,shape:"network",pending:!0,graph:e};if(!e)return n;const{ports:i,routes:r}=e,s=r.filter(c=>i[c.from].level>i[c.to].level),a=i.filter(c=>r.some(f=>f.from===c.id)).sort((c,f)=>(c.dir+2)%4-(f.dir+2)%4)[0],o=s.length?s:r.filter(c=>c.from===(a==null?void 0:a.id)),l=i.map(c=>({...c,role:o.some(f=>f.from===c.id)?"in":o.some(f=>f.to===c.id)?"out":"off"}));return _S(n,l,!1)}function _S(t,e,n=!0){const i=e.filter(w=>w.role==="in"),r=e.filter(w=>w.role==="out"),s=t.graph.routes.filter(w=>{var P,A;return((P=e[w.from])==null?void 0:P.role)==="in"&&((A=e[w.to])==null?void 0:A.role)==="out"}),a=!i.length||!r.length||i.some(w=>!s.some(P=>P.from===w.id))||r.some(w=>!s.some(P=>P.to===w.id)),o=a?0:Math.max(...i.map(w=>w.level))-Math.min(...r.map(w=>w.level)),l={...t.graph,ports:e},c={...t,channel:void 0,manual:n,graph:l,drop:o,pending:a,shape:"network",length:l.w,extra:0};if(a||i.length!==1||r.length!==1||r[0].level!==0)return c;const[f]=i,[u]=r,d=w=>w.xy[w.dir%2]===[l.w,l.h,0,0][w.dir];if(!d(f)||!d(u))return c;const h=(f.dir+2)%4,m=([w,P])=>{const A=w-f.xy[0],N=P-f.xy[1];return[A*Gs[h][0]+N*Gs[h][1],1-A*Gs[h][1]+N*Gs[h][0]]},v=[[0,0],[l.w,l.h]].map(m),g=[0,1].map(w=>Math.min(...v.map(P=>P[w])));g.push(...h%2?[l.h,l.w]:[l.w,l.h]);const p=(u.dir-h+4)%4,x=m(u.xy),S=[...Ro(x,(p+3)%4,1),p],E=[[0,.5],...s[0].path.filter((w,P)=>P%3===1).map(w=>m(w)),Ro(x,(p+3)%4,.5)],b=E.slice(1).map((w,P)=>({line:[E[P],w]})),M=b.reduce((w,{line:[P,A]})=>w+Math.hypot(A[0]-P[0],A[1]-P[1]),0),_=p===0&&x[1]===1&&g[3]===2?"straight":"channel";return{...c,shape:_,length:g[2],extra:Math.max(0,Math.ceil((t.dims[2]-4)/xh)-1-o),channel:{blk:g,exit:S,path:b,len:M,forward:h,offset:m([(l.w-t.dims[0]/16)/2,(l.h-t.dims[1]/16)/2])}}}class qR extends Dp{constructor(e){super(e)}load(e,n,i,r){const s=this,a=new yw(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){function n(c){const f=new DataView(c),u=32/8*3+32/8*3*3+16/8,d=f.getUint32(80,!0);if(80+32/8+d*u===f.byteLength)return!0;const m=[115,111,108,105,100];for(let v=0;v<5;v++)if(i(m,f,v))return!1;return!0}function i(c,f,u){for(let d=0,h=c.length;d<h;d++)if(c[d]!==f.getUint8(u+d))return!1;return!0}function r(c){const f=new DataView(c),u=f.getUint32(80,!0);let d,h,m,v=!1,g,p,x,S,E;for(let N=0;N<=70;N++)f.getUint32(N,!1)==1129270351&&f.getUint8(N+4)==82&&f.getUint8(N+5)==61&&(v=!0,g=new Float32Array(u*3*3),p=f.getUint8(N+6)/255,x=f.getUint8(N+7)/255,S=f.getUint8(N+8)/255,E=f.getUint8(N+9)/255);const b=84,M=12*4+2,_=new hn,w=new Float32Array(u*3*3),P=new Float32Array(u*3*3),A=new Qe;for(let N=0;N<u;N++){const R=b+N*M,D=f.getFloat32(R,!0),B=f.getFloat32(R+4,!0),O=f.getFloat32(R+8,!0);if(v){const U=f.getUint16(R+48,!0);U&32768?(d=p,h=x,m=S):(d=(U&31)/31,h=(U>>5&31)/31,m=(U>>10&31)/31)}for(let U=1;U<=3;U++){const H=R+U*12,k=N*3*3+(U-1)*3;w[k]=f.getFloat32(H,!0),w[k+1]=f.getFloat32(H+4,!0),w[k+2]=f.getFloat32(H+8,!0),P[k]=D,P[k+1]=B,P[k+2]=O,v&&(A.setRGB(d,h,m,En),g[k]=A.r,g[k+1]=A.g,g[k+2]=A.b)}}return _.setAttribute("position",new Nn(w,3)),_.setAttribute("normal",new Nn(P,3)),v&&(_.setAttribute("color",new Nn(g,3)),_.hasColors=!0,_.alpha=E),_}function s(c){const f=new hn,u=/solid([\s\S]*?)endsolid/g,d=/facet([\s\S]*?)endfacet/g,h=/solid\s(.+)/;let m=0;const v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+v+v+v,"g"),p=new RegExp("normal"+v+v+v,"g"),x=[],S=[],E=[],b=new K;let M,_=0,w=0,P=0;for(;(M=u.exec(c))!==null;){w=P;const A=M[0],N=(M=h.exec(A))!==null?M[1]:"";for(E.push(N);(M=d.exec(A))!==null;){let B=0,O=0;const U=M[0];for(;(M=p.exec(U))!==null;)b.x=parseFloat(M[1]),b.y=parseFloat(M[2]),b.z=parseFloat(M[3]),O++;for(;(M=g.exec(U))!==null;)x.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),S.push(b.x,b.y,b.z),B++,P++;O!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),B!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const R=w,D=P-w;f.userData.groupNames=E,f.addGroup(R,D,_),_++}return f.setAttribute("position",new Bt(x,3)),f.setAttribute("normal",new Bt(S,3)),f}function a(c){return typeof c!="string"?new TextDecoder().decode(c):c}function o(c){if(typeof c=="string"){const f=new Uint8Array(c.length);for(let u=0;u<c.length;u++)f[u]=c.charCodeAt(u)&255;return f.buffer||f}else return c}const l=o(e);return n(l)?r(l):s(a(e))}}async function JR(t){const e=new DataView(t),n=d=>e.getUint16(d,!0),i=d=>e.getUint32(d,!0),r=new TextDecoder;let s=t.byteLength-22;for(;s>=0&&s>=t.byteLength-65557&&i(s)!==101010256;)s--;if(s<0||i(s)!==101010256)throw Error("Kein lesbares 3MF-Archiv.");let a=i(s+16),o=[],l=0;for(let d=0;d<n(s+10);d++){if(i(a)!==33639248)throw Error("Archivverzeichnis nicht lesbar.");let h=r.decode(new Uint8Array(t,a+46,n(a+28))),m=i(a+42),v=n(a+10),g=i(a+20);if(a+=46+n(a+28)+n(a+30)+n(a+32),!/\.model$/i.test(h))continue;const p=m+30+n(m+26)+n(m+28);let x=new Blob([t.slice(p,p+g)]).stream();if(v===8)x=x.pipeThrough(new DecompressionStream("deflate-raw"));else if(v!==0)throw Error("Kompression nicht unterstützt.");let S=x.getReader(),E=[];for(;;){let{value:M,done:_}=await S.read();if(_)break;if(l+=M.length,l>6e7)throw await S.cancel(),Error("3MF größer als 60 MB entpackt.");E.push(M)}let b=await new Blob(E).text();if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(b))throw Error("3MF muss Millimeter verwenden.");for(let M of b.matchAll(/\btransform=["']([^"']+)/g))if(M[1].trim().split(/\s+/).map(Number).slice(0,9).join()!=="1,0,0,0,1,0,0,0,1")throw Error("Bitte ohne Drehung oder Skalierung als STL exportieren.");for(let M of b.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))o.push(M[1])}if(o.length!==1)throw Error("Bitte ein einzelnes Netz als STL oder 3MF wählen.");const c=[],f=[];function u(d,h){let m=d.match(new RegExp("\\b"+h+`\\s*=\\s*["']([^"']+)`));return m?Number(m[1]):NaN}for(let d of o[0].matchAll(/<vertex\s[^>]*>/g))for(let h of["x","y","z"])c.push(u(d[0],h));for(let d of o[0].matchAll(/<triangle\s[^>]*>/g)){if(f.length>=54e5)throw Error("Mehr als 600.000 Dreiecke.");for(let h of["v1","v2","v3"]){let m=3*u(d[0],h);f.push(c[m],c[m+1],c[m+2])}}return f}const SS=2e7,yS="Die Datei darf höchstens 20 MB groß sein.";async function QR(t){var o,l,c;let e;try{e=new URL(t.trim())}catch{}if((e==null?void 0:e.protocol)!=="https:"||e.username||e.password)throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");const n=await fetch(e,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(3e4)});if(!n.ok||!n.body||(o=n.headers.get("content-type"))!=null&&o.includes("text/html"))throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");const i=n.body.getReader(),r=[];let s=0;for(;;){const{value:f,done:u}=await i.read();if(u)break;if(s+=f.byteLength,s>SS)throw await i.cancel(),Error(yS);r.push(f)}const a=((c=(l=n.headers.get("content-disposition"))==null?void 0:l.match(/filename="?([^";]+)/i))==null?void 0:c[1])||decodeURIComponent(e.pathname.split("/").pop())||"Druckteil";return new File(r,a)}async function eC(t){if(t.size>SS)throw Error(yS);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,Math.min(1,e.byteLength))[0]===80&&new Uint8Array(e)[1]===75;let i;if(n)i=new Float32Array(await JR(e));else{if(e.byteLength<84)throw Error("Keine vollständige STL- oder 3MF-Datei.");i=new qR().parse(e).attributes.position.array}if(!i.length||i.length%9||i.length>54e5||!i.every(Number.isFinite))throw Error("Ungültiges oder zu großes Dreiecksnetz.");const r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];i.forEach((l,c)=>{r[c%3]=Math.min(r[c%3],l),s[c%3]=Math.max(s[c%3],l)});const a=s.map((l,c)=>l-r[c]);if(a.some(l=>l<=0))throw Error("Das Modell hat kein Volumen.");i.forEach((l,c)=>{i[c]=l-r[c%3]});const o={id:"print_"+crypto.randomUUID(),name:t.name.replace(/\.(stl|3mf)$/i,"").trim()||"Druckteil",dims:a,mesh:i,pending:!0,shape:null,drop:null,length:null,extra:null};return kp(o)}function tC(t,e){return t.analysis===2?{...t,mesh:e}:!t.pending&&t.shape==="straight"?{...t,mesh:e}:kp({...t,mesh:e})}function Co(t,e){return new Promise((n,i)=>{const r=indexedDB.open("marbles-prints",1);r.onupgradeneeded=()=>r.result.createObjectStore("meshes"),r.onerror=()=>i(r.error),r.onsuccess=()=>{const s=r.result,a=s.transaction("meshes",e===void 0?"readonly":"readwrite"),o=a.objectStore("meshes"),l=e===void 0?o.get(t):e===null?o.delete(t):o.put(e,t);a.oncomplete=()=>{s.close(),n(l.result)},a.onabort=()=>{s.close(),i(a.error)}}})}const vh={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"},md="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40",nC="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40",Ba=t=>t.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),iC=()=>new Worker(new URL("/marvelous-marbles/assets/physics.worker-DGPn3a4b.js",import.meta.url),{type:"module"});function rC({runs:t,entries:e,exits:n}){if(!t.length)return null;const i=t.filter(s=>s.status==="exit"),r=Object.keys(vh).filter(s=>s!=="exit");return y.jsxs("div",{className:"space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap gap-3 text-sm",children:[y.jsxs("strong",{className:"text-green-800",children:[i.length," von ",t.length," am Auslauf"]}),r.map(s=>y.jsxs("span",{children:[vh[s]," ",t.filter(a=>a.status===s).length]},s))]}),y.jsx("div",{className:"overflow-auto",children:y.jsxs("table",{className:"w-full text-sm text-center",children:[y.jsx("thead",{className:"bg-slate-100",children:y.jsxs("tr",{children:[y.jsx("th",{className:"p-2",children:"Start"}),y.jsx("th",{children:"Läufe"}),n.map((s,a)=>y.jsxs("th",{className:"p-2",children:["A",a+1]},a)),y.jsx("th",{children:"Ø Austritt"}),y.jsx("th",{children:"Ø Laufzeit*"})]})}),y.jsx("tbody",{children:e.map((s,a)=>{const o=i.filter(c=>c.inlet===a),l=(c,f)=>o.length?Ba(o.reduce((u,d)=>u+d[c],0)/o.length)+f:"–";return y.jsxs("tr",{className:"border-b",children:[y.jsxs("th",{className:"p-2 text-green-800",children:["E",a+1]}),y.jsx("td",{children:t.filter(c=>c.inlet===a).length}),n.map((c,f)=>y.jsx("td",{className:"text-blue-800",children:o.filter(u=>u.outlet===f).length},f)),y.jsx("td",{children:l("final"," m/s")}),y.jsx("td",{children:l("duration"," s")})]},a)})})]})}),y.jsx("p",{className:"text-xs text-slate-500",children:"* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein."})]})}function sC({model:t,cacheKey:e,active:n,automatic:i,done:r,halt:s}){const[a,o]=ve.useState(0),[l,c]=ve.useState(.45),[f,u]=ve.useState(.25),[d,h]=ve.useState(!1),[m,v]=ve.useState(0),[g,p]=ve.useState(null),[x,S]=ve.useState(!1),[E,b]=ve.useState([]),[M,_]=ve.useState(!1),[w,P]=ve.useState(!1),[A,N]=ve.useState(""),R=ve.useRef(null),D=ve.useRef(!1),B=t.sockets.filter(Q=>Q.role==="in"),O=t.sockets.filter(Q=>Q.role==="out"),U=B.length*100,H=ve.useCallback(()=>{D.current=!0,h(!1)},[]);ve.useEffect(()=>{let Q=!0,oe,ne=[];function $(re){Q&&(N(re),_(!1),S(!1),P(!1),s(),oe==null||oe.terminate())}async function le(){try{ne=await Co(e)||[]}catch{ne=[]}if(Q){if(b([...ne]),ne.length===U&&!n){r();return}oe=iC(),R.current=oe,oe.onerror=()=>$("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite."),oe.onmessage=({data:re})=>{Q&&(re.type==="ready"&&(P(!0),i&&ne.length<U?(oe.postMessage({type:"batch",index:ne.length}),_(!0)):i&&r()),re.type==="error"&&$(re.message||"Berechnung fehlgeschlagen."),re.type==="shot"&&(p(re.result),S(!1),D.current=!1,h(re.result.trace.length>0)),re.type==="trial"&&re.index===ne.length+1&&(ne.push(re.result),b([...ne]),ne.length%5===0&&Co(e,[...ne]).catch(()=>{Q&&N("Ergebnisse konnten nur für diese Sitzung gespeichert werden.")}),ne.length===U&&(_(!1),r())))},oe.postMessage({type:"init",model:t})}}return le().catch(re=>$(re.message)),()=>{Q=!1,oe==null||oe.terminate()}},[e,t]);function k(){h(!1),S(!0),p(null),R.current.postMessage({type:"shot",inlet:a,speed:l})}function G(){R.current.postMessage({type:M?"pause":"batch",index:E.length}),_(!M),M&&s()}function V(){h(!1),D.current=!1,v(Q=>Q+1)}return n?y.jsxs(y.Fragment,{children:[y.jsxs("div",{className:"grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]",children:[y.jsxs("div",{children:[y.jsx(xS,{model:t,inlet:a,trace:g==null?void 0:g.trace,playing:d,rate:f,reset:m,onFinish:H}),y.jsxs("p",{className:"text-xs mt-2 text-slate-500",children:["Ziehen zum Drehen · Scrollen zum Zoomen · ",y.jsx("b",{className:"text-green-800",children:"E Eingang"})," · ",y.jsx("b",{className:"text-blue-800",children:"A Ausgang"})]})]}),y.jsxs("div",{className:"space-y-4 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Einzelkugel · Ø 24,5 mm"}),y.jsxs("label",{className:"block",children:["Einlauf",y.jsx("select",{className:"w-full p-2 mt-1 border rounded-xl",value:a,disabled:x,onChange:Q=>{V(),p(null),o(+Q.target.value)},children:B.map((Q,oe)=>y.jsxs("option",{value:oe,children:["E",oe+1]},oe))})]}),y.jsxs("label",{className:"block",children:["Starttempo · ",y.jsxs("b",{children:[Ba(l)," m/s"]}),y.jsx("input",{className:"block w-full mt-2",type:"range",min:"0",max:"1.5",step:".05",value:l,disabled:x,onChange:Q=>{V(),c(+Q.target.value),p(null)}})]}),y.jsxs("div",{className:"flex gap-2 flex-wrap",children:[y.jsx("button",{className:nC,disabled:!w||x,onClick:k,children:x?"Berechne …":w?"Kugel starten":"Modell laden …"}),y.jsx("button",{className:md,disabled:!(g!=null&&g.trace.length),onClick:()=>{D.current&&V(),h(!d)},children:d?"Pause":D.current?"Wiederholen":"Weiter"}),y.jsx("button",{className:md,disabled:!g,onClick:V,children:"Zurücksetzen"})]}),y.jsxs("label",{className:"block",children:["Wiedergabe",y.jsx("select",{className:"ml-2 border p-1 rounded",value:f,onChange:Q=>u(+Q.target.value),children:[.1,.25,.5,1].map(Q=>y.jsxs("option",{value:Q,children:[Q.toLocaleString("de-DE"),"×"]},Q))})]}),g&&y.jsxs("div",{className:"bg-amber-50 rounded-xl p-3 space-y-1",children:[y.jsxs("b",{children:[vh[g.status]," ",g.outlet>=0?"A"+(g.outlet+1):""]}),y.jsxs("p",{children:["Laufzeit ",Ba(g.duration)," s"]}),y.jsxs("p",{children:["Spitze ",Ba(g.peak)," m/s"]}),g.outlet>=0&&y.jsxs("p",{children:["Austritt ",Ba(g.final)," m/s"]})]})]})]}),A&&y.jsx("p",{role:"alert",className:"text-red-700",children:A}),y.jsxs("div",{className:"border-t pt-4 space-y-3",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[y.jsxs("h3",{className:"font-bold",children:["Testreihe · ",E.length," / ",U]}),E.length<U?y.jsx("button",{className:md,disabled:!w,onClick:G,children:M?"Pausieren":E.length?"Test fortsetzen":"Testreihe starten"}):y.jsx("b",{className:"text-green-800",children:"Abgeschlossen"})]}),y.jsx("progress",{className:"w-full accent-violet-600",value:E.length,max:U}),y.jsx("p",{className:"text-xs text-slate-600",children:"100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät."}),y.jsx(rC,{runs:E,entries:B,exits:O})]})]}):M?y.jsxs("div",{className:"rounded-xl bg-violet-50 p-3 text-sm",children:["Druckteiltest im Hintergrund · ",E.length," / ",U," · ",y.jsx("button",{className:"underline",onClick:G,children:"Pausieren"})]}):null}function aC({parts:t,active:e,selected:n,select:i}){var x;const r=ve.useMemo(()=>t.filter(S=>S.mesh&&!S.pending&&S.graph),[t]),[s,a]=ve.useState([]),[o,l]=ve.useState(!1),c=S=>D0+"-"+S.id+"-"+S.graph.ports.map(E=>E.role).join(""),f=r.find(S=>!s.includes(c(S))),u=e&&n?n:(f==null?void 0:f.id)||((x=r[0])==null?void 0:x.id)||"r4",d=r.find(S=>S.id===u),h=d||L0[u]?u:"r4",m=ve.useMemo(()=>d?BR(d):vS(h),[d,h]),v=d?c(d):D0+"-"+h,g=!!d&&!o&&!s.includes(v);ve.useEffect(()=>{e&&!n&&i(h)},[e,n,h,i]);const p=y.jsx(sC,{model:m,active:e,automatic:g,cacheKey:v,halt:()=>l(!0),done:()=>a(S=>S.includes(v)?S:[...S,v])},v);return e?y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[y.jsxs("div",{className:"flex gap-3 items-center justify-between flex-wrap",children:[y.jsx("h2",{className:"text-xl font-bold",children:"Physik · Bauteiltest"}),y.jsxs("select",{"aria-label":"Bauteil testen",value:h,onChange:S=>i(S.target.value),className:"border rounded-xl px-3 py-2 max-w-full",children:[r.length>0&&y.jsx("optgroup",{label:"Druckteile",children:r.map(S=>y.jsx("option",{value:S.id,children:S.name},S.id))}),y.jsx("optgroup",{label:"Standardteile",children:Object.entries(L0).map(([S,E])=>y.jsx("option",{value:S,children:E},S))})]})]}),y.jsxs("p",{className:"text-sm text-slate-600",children:[d?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."," Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil."]}),p,t.length>r.length&&y.jsx("p",{className:"text-xs",children:"Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt."})]}):g?p:null}function oC({parts:t,save:e,remove:n,test:i,update:r,simulate:s}){const[a,o]=ve.useState(""),[l,c]=ve.useState(!1),[f,u]=ve.useState("");async function d(h){if(l)return;c(!0);const m=[];for(const v of h)try{const g=await eC(v||await QR(a));await Co(g.id,g.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.")}),e(g),v||o("")}catch(g){m.push((v?v.name+" – ":"")+(g instanceof TypeError||g.name==="TimeoutError"?"Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen.":g.message))}u(m.join(`
`)),c(!1)}return y.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-3 text-sm",children:[y.jsx("h3",{className:"font-bold text-base",children:"Eigene Druckteile"}),y.jsxs("form",{className:"flex flex-wrap gap-2",onSubmit:h=>{h.preventDefault(),d([null])},children:[y.jsx("input",{type:"url","aria-label":"Direkter Dateilink",placeholder:"https://…/teil.3mf",className:"border rounded-xl px-3 py-2 flex-1 min-w-0",value:a,required:!0,disabled:l,onChange:h=>o(h.target.value)}),y.jsx("button",{disabled:l||!a.trim(),className:"rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2",children:"Link importieren"}),y.jsxs("label",{className:"cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring",children:["Dateien auswählen",y.jsx("input",{type:"file",accept:".stl,.3mf",multiple:!0,disabled:l,className:"sr-only",onChange:h=>{const m=Array.from(h.target.files);h.target.value="",m.length&&d(m)}})]})]}),y.jsx("p",{className:"text-xs text-slate-500",children:"STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert"}),l&&y.jsx("p",{role:"status",children:"Teile werden eingelesen …"}),f&&y.jsx("p",{role:"alert",className:"text-red-700 whitespace-pre-line",children:f}),y.jsx("ul",{className:"divide-y","aria-live":"polite",children:t.map(h=>{var m;return y.jsxs("li",{className:"flex flex-wrap items-center gap-3 py-3",children:[y.jsx("strong",{className:"flex-1 break-all",children:h.name}),h.restoreFailed?y.jsx("span",{children:"Datei fehlt · Bitte neu importieren"}):h.dims&&!h.mesh?y.jsx("span",{children:"Analyse läuft …"}):h.pending?y.jsx("span",{className:"text-amber-800",children:"Anschlüsse unklar"}):y.jsx("button",{className:"rounded-full bg-violet-700 text-white px-3 py-2 font-bold",onClick:()=>i(h.id),children:"Einbauen"}),h.graph&&h.mesh&&!h.pending&&y.jsx("button",{className:"rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold",onClick:()=>s(h.id),children:"Physik testen"}),y.jsx("button",{disabled:l,className:"text-slate-600 underline",onClick:()=>{n(h.id),Co(h.id,null).catch(()=>{})},children:"Entfernen"}),h.mesh&&((m=h.graph)==null?void 0:m.ports.length)>0&&y.jsxs("details",{className:"basis-full text-xs",children:[y.jsx("summary",{className:"cursor-pointer text-violet-800",children:"Anschlüsse prüfen"}),y.jsx("p",{className:"my-2",children:"Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich."}),h.graph.ports.map(v=>y.jsxs("label",{className:"flex justify-between py-1",children:[["Rechts","Unten","Links","Oben"][v.dir]," · ",v.xy.join(" / ")," · Ebene ",v.level,y.jsxs("select",{className:"border rounded p-1",value:v.role||"off",onChange:g=>r(_S(h,h.graph.ports.map(p=>p.id===v.id?{...p,role:g.target.value}:p))),children:[y.jsx("option",{value:"off",children:"Unbenutzt"}),y.jsx("option",{value:"in",children:"Einlauf"}),y.jsx("option",{value:"out",children:"Auslauf"})]})]},v.id)),y.jsx("button",{className:"text-violet-800 underline",onClick:()=>r(kp(h)),children:"Automatisch erkennen"})]})]},h.id)})}),t.some(h=>h.pending)&&y.jsx("p",{className:"text-xs text-slate-600",children:"Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen."})]})}function lC({rows:t,inv:e,limits:n,onStock:i,onLimits:r,plan:s}){function a(o,l,c){var d;const f=o.inv,u={stock:"Bestand",min:"Minimum",max:"Maximum"}[l];return y.jsx("input",{type:"number",min:"0","aria-label":u+" "+o.name,className:"w-full border rounded-lg p-1 text-center text-sm",placeholder:String(c),value:l==="stock"?e[f]??0:((d=n[f])==null?void 0:d[l])??"",onChange:h=>{const m=h.target.value===""?void 0:Number(h.target.value);l==="stock"?i({...e,[f]:m??0}):r({...n,[f]:{...n[f],[l]:m}})}})}return y.jsxs(y.Fragment,{children:[y.jsx("h3",{className:"font-bold",children:"Welche Teile sollen in die Bahn?"}),y.jsxs("p",{className:"text-sm text-slate-600 my-2",children:["Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus. Leere Felder lassen den ganzen Bestand zu. ",s.supports?"Die Stützsteine sind nach Format in der Stückliste aufgeschlüsselt.":"Die Stützen sind geschätzt.","Die Regeln gelten für neu berechnete Bahnen."]}),y.jsx("button",{className:"text-sm text-sky-700 mb-3",onClick:()=>r({}),children:"Alle Mengenvorgaben löschen"}),y.jsxs("div",{className:"grid gap-x-2 gap-y-3 items-center text-xs",style:{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"},children:[y.jsx("b",{children:"Bauteil"}),y.jsx("b",{children:"Bestand"}),y.jsx("b",{children:"Min."}),y.jsx("b",{children:"Max."}),y.jsx("b",{children:"Plan"}),t.map(o=>{var f,u;const l=o.inv,c=l==="bricks"?s.bricks:l==="kugeln"?1:l==="tunnel"?s.tun:((f=s.used)==null?void 0:f[l])||0;return y.jsxs(wh.Fragment,{children:[y.jsxs("div",{className:"break-words",children:[y.jsx("span",{style:{color:o.color},children:"● "}),o.name," ",!l.startsWith("print_")&&o.size,((u=n[l])==null?void 0:u.min)>0&&y.jsx("strong",{className:"block text-violet-700",children:"Pflicht"})]}),a(o,"stock",0),a(o,"min",0),a(o,"max",l==="bricks"?"≈":e[l]||0),y.jsx("strong",{className:"text-center",children:s.ok?c:"–"})]},l)})]}),s.error&&y.jsx("p",{role:"alert",className:"mt-4 text-red-700",children:s.error})]})}const U0=200,k0=100,cC=["start","end"],uC=Object.keys(mr),dC={o:0,ost:0,e:0,east:0,0:0,s:1,süd:1,sued:1,south:1,1:1,w:2,west:2,2:2,n:3,nord:3,north:3,3:3},MS=t=>{const e=Sf.find(n=>n.inv===t);return e?e.name:t},_h=t=>typeof t=="number"&&Number.isFinite(t),ES=(t,e)=>!!t&&!!e&&Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6,gd=t=>String(t).split(/[\s,]+/).filter(Boolean);function fC(t){const e=[],n=[],i={id:"",name:"",desc:"",set:"",start:null,sequence:[],tunnels:[]};let r=null;const s=(c,f)=>{for(const u of gd(c)){const d=u.match(/^([A-Za-z0-9]+)(?:\*(\d+))?$/);if(!d){e.push(`Zeile ${f}: „${u}“ ist kein gültiges Teilstück (Beispiel: s8 oder c4r*2).`);continue}const h=d[2]?Number(d[2]):1;if(h<1||h>99){e.push(`Zeile ${f}: „${u}“ – die Anzahl nach * muss zwischen 1 und 99 liegen.`);continue}for(let m=0;m<h;m++)i.sequence.push(d[1])}},a=(c,f)=>{for(const u of gd(c)){const d=Number(u);if(!Number.isInteger(d)||d<1){e.push(`Zeile ${f}: „${u}“ ist kein Tunnel-Index (gezählt ab Teil 1).`);continue}i.tunnels.push(d-1)}},o=(c,f)=>{const u=gd(c);if(u.length!==4){e.push(`Zeile ${f}: „start:“ braucht vier Werte (Spalte Reihe Richtung Start-Ebene), z. B. „start: 0 0 ost 7“.`);return}const d=Number(u[0]),h=Number(u[1]),m=Number(u[3]),v=dC[u[2].toLowerCase()];if(!Number.isInteger(d)||!Number.isInteger(h)){e.push(`Zeile ${f}: Spalte und Reihe müssen ganze Zahlen sein.`);return}if(v==null){e.push(`Zeile ${f}: Richtung „${u[2]}“ ist unbekannt (o/ost, s/süd, w/west, n/nord oder 0–3).`);return}if(!Number.isInteger(m)||m<0){e.push(`Zeile ${f}: Die Start-Ebene muss eine ganze Zahl ab 0 sein.`);return}i.start=[d,h,v,m]};String(t||"").split(/\r?\n/).forEach((c,f)=>{const u=f+1,d=c.replace(/#.*$/,"").trim();if(!d)return;const h=d.match(/^([^\s:]+)\s*:\s*(.*)$/);if(h){const m=h[1].toLowerCase(),v=h[2].trim();r=null,m==="id"?i.id=v:m==="name"?i.name=v:m==="desc"||m==="beschreibung"?i.desc=v:m==="set"?i.set=v:m==="start"?(o(v,u),r="start"):m==="teile"||m==="strecke"||m==="sequenz"?(r="teile",s(v,u)):m==="tunnel"||m==="tunnels"?(r="tunnel",a(v,u)):e.push(`Zeile ${u}: unbekannter Schlüssel „${h[1]}“ (erlaubt: id, name, beschreibung, set, start, teile, tunnel).`);return}r==="teile"?s(d,u):r==="tunnel"?a(d,u):r==="start"?o(d,u):e.push(`Zeile ${u}: „${d}“ steht ohne Schlüssel da – erwartet wird z. B. „teile: …“.`)}),i.id||e.push("Es fehlt die Kennung („id: …“)."),i.name||e.push("Es fehlt der Anzeigename („name: …“)."),i.set||e.push(`Es fehlt das Set („set: …“, bekannt: ${Object.keys(tn).join(", ")}).`),i.start||e.push("Es fehlt die Startposition („start: Spalte Reihe Richtung Ebene“)."),i.sequence.length||e.push("Es fehlt die Teilefolge („teile: start … end“)."),i.desc||n.push("Ohne Beschreibung („beschreibung: …“) bleibt die Modellkarte leer.");const l=wS(i);return{ok:!e.length&&l.ok,model:i,trace:l,errors:[...e,...l.errors],warnings:[...n,...l.warnings]}}function wS(t){const e=[],n=[],i={ok:!1,errors:e,warnings:n,pieces:[],used:{},maxFlat:0,maxFlatRun:0,crossings:0,travel:0,drops:0},r=Array.isArray(t&&t.sequence)?t.sequence:[],s=t&&tn[t.set];s||e.push(`Das Set „${t&&t.set}“ ist unbekannt.`);const a=s?s.inv:{},o=t&&t.start,l=Array.isArray(o)&&o.length===4&&o.every(_h)&&Number.isInteger(o[3])&&o[3]>=0;if(l||e.push("Die Startposition fehlt oder ist unvollständig (Spalte, Reihe, Richtung, Start-Ebene)."),!r.length)return e.push("Die Teilefolge ist leer."),i;const c=[...new Set(r.filter(N=>!mr[N]))];for(const N of c)e.push(`Unbekanntes Teil „${N}“ (bekannt: ${uC.join(", ")}).`);if(c.length||(r[0]!=="start"&&e.push(`Die Folge muss mit dem Startstück beginnen, Teil 1 ist aber „${r[0]}“.`),r[r.length-1]!=="end"&&e.push(`Die Folge muss mit dem Zielstück enden, das letzte Teil ist aber „${r[r.length-1]}“.`),r.forEach((N,R)=>{cC.includes(N)&&!(N==="start"&&R===0||N==="end"&&R===r.length-1)&&e.push(`Teil ${R+1}: „${N}“ darf nur als erstes (start) bzw. letztes (end) Teil stehen.`)}),e.length||!l))return i;const f=new Map,u={},d=[];let h=o[0]+k0,m=o[1]+k0,v=o[2],g=o[3];const p=g;let x=0,S=0,E=0,b=0,M=0,_=null;for(let N=0;N<r.length;N++){const R=r[N],D=mr[R],B=jr(D,h,m,v,g,f,U0,U0);if(!B){const O=g-D.drop<0?`sie rutscht unter Ebene 0 (Ebene ${g}, Rutsche senkt um 1)`:"sie kollidiert mit einem anderen Teil oder verlässt das Raster";return e.push(`Teil ${N+1} (${D.name}, „${R}“): passt nicht – ${O}. Vorherige Teile: ${r.slice(0,N).join(" ")}`),{...i,pieces:d,used:u}}N>0&&!ES(en([0,.5],v,[h,m]),_)&&e.push(`Teil ${N+1} (${D.name}): Der Laufkanal schließt nicht an Teil ${N} an – dort endet der Kanal nicht am Einstieg dieses Teils.`),N<r.length-1&&!D.exit&&e.push(`Teil ${N+1} (${D.name}): hat keinen Ausgang, die Folge kann nicht weitergehen.`);for(const O of B.cells){let U=f.get(O);U||f.set(O,U=new Set);for(const H of B.levels)U.add(H)}if(u[D.inv||"terminal"]=(u[D.inv||"terminal"]||0)+1,d.push({k:R,ox:h,oy:m,dir:v,level:g,drop:D.drop,len:D.len,crossing:B.crossing,def:D,cells:B.cells.map(O=>O.split(",").map(Number))}),b+=B.crossing,S=Math.max(S,x),x=D.drop?0:x+D.len,D.drop&&E++,M+=D.len,g-=D.drop,D.exit){const O=en([D.exit[0],D.exit[1]],v,[h,m]),U=xp(v,D.exit[2]);_=en([0,.5],U,O),h=O[0],m=O[1],v=U}else _=null}g!==0&&e.push(g>0?`Die Bahn endet auf Ebene ${g} statt auf 0: Bei Start-Ebene ${p} fehlen ${g} Rutsche(n).`:`Die Bahn rutscht unter Ebene 0 (Ende auf Ebene ${g}).`),p===0&&n.push("Start-Ebene 0: Ohne Gefälle rollt die Kugel nicht von selbst."),p>20&&n.push(`Höchster Turm: ${p} Bausteine (rund ${Math.round(p*1.9)} cm) – baut ihn an eine Wand und mit breiten Stützen.`);for(const N of Object.keys(u)){const R=u[N],D=a[N]||0;R>D&&e.push(`Bestand: ${R}× ${MS(N)} nötig, im Set „${t.set}“ sind nur ${D}.`)}const w=Math.max(S,x);w>40?n.push(`${Math.round(w)} Noppen ohne Gefälle am Stück (rund ${Math.round(w*1.6)} cm): Die Kugel wird dort sehr langsam, besser eine zusätzliche Rutsche einbauen.`):w>24&&n.push(`${Math.round(w)} Noppen ohne Gefälle am Stück: Die Kugel wird dort sichtbar langsamer.`);const P=Array.isArray(t.tunnels)?t.tunnels:[],A=new Set;for(const N of P){if(!Number.isInteger(N)||N<0||N>=d.length){e.push(`Tunnel-Index ${N+1}: Es gibt nur ${d.length} Teile.`);continue}if(A.has(N)){n.push(`Tunnel-Index ${N+1} ist doppelt angegeben.`);continue}A.add(N);const R=d[N];R.def.tun||e.push(`Tunnel-Index ${N+1} (${R.def.name}): Auf dieses Teil passt kein Tunneldach – nur mittlere/lange Bahnen und Rutschen.`)}return A.size>(a.tunnel||0)&&e.push(`Bestand: ${A.size} Tunneldächer eingeplant, im Set „${t.set}“ sind nur ${a.tunnel||0}.`),A.size>0&&A.size<2&&d.length>20&&n.push("Nur ein Tunneldach auf dieser langen Bahn – es gäbe mehr Spannung."),{ok:!e.length,errors:e,warnings:n,pieces:d,used:u,startLevel:p,maxFlat:S,maxFlatRun:w,crossings:b,travel:M,drops:E,occupancy:f}}function hC(t,e){const n=[],i=[],r=u=>({ok:!n.length,errors:n,warnings:i,...u});if(!t||!t.ok)return n.push(t&&t.error||"Der Plan ist unvollständig."),r({});const s=t.pieces||[];if(!s.length)return n.push("Der Plan enthält keine Teile."),r({});s[0].k!=="start"&&n.push(`Der Plan beginnt mit „${s[0].k}“ statt mit dem Startstück.`),s[s.length-1].k!=="end"&&n.push(`Der Plan endet mit „${s[s.length-1].k}“ statt mit dem Zielstück.`);let a=t.startLevel;for(let u=0;u<s.length;u++){const d=s[u],h=mr[d.k];if(!h){n.push(`Teil ${u+1}: unbekanntes Teil „${d.k}“.`);continue}d.level!==a&&n.push(`Teil ${u+1} (${h.name}): liegt auf Ebene ${d.level}, erwartet war ${a}.`),d.drop!==h.drop&&n.push(`Teil ${u+1} (${h.name}): Gefälle ${d.drop} passt nicht zum Katalog (${h.drop}).`),(!_h(d.ox)||!_h(d.oy))&&n.push(`Teil ${u+1} (${h.name}): Position fehlt.`),a-=d.drop;const m=s[u+1];m&&(d.exitPt?ES(d.exitPt,m.entry)||n.push(`Teil ${u+1} → ${u+2}: Der Laufkanal hat eine Lücke (Ausgang trifft den Einstieg nicht).`):n.push(`Teil ${u+1} (${h.name}): Ausgang fehlt, obwohl Teil ${u+2} folgt.`),Math.abs(d.level-m.level)>1&&n.push(`Teil ${u+1} → ${u+2}: Ebenensprung von ${d.level} auf ${m.level}.`))}a!==0&&n.push(`Der Plan endet auf Ebene ${a} statt auf 0.`);const o=t.profile||[];(!o.length||o[o.length-1][1]!==0)&&n.push("Das Höhenprofil endet nicht auf Ebene 0.");for(let u=1;u<o.length;u++)if(o[u][1]>o[u-1][1]){n.push("Das Höhenprofil steigt an – die Kugel müsste bergauf.");break}const l=t.bbox||[0,0,0,0];l[2]>0&&l[3]>0||n.push("Die Bounding-Box der Bahn ist leer.");for(const u of s)if(u.bx<l[0]-1e-6||u.by<l[1]-1e-6||u.bx+u.bw>l[0]+l[2]+1e-6||u.by+u.bh>l[1]+l[3]+1e-6){n.push(`Teil „${u.k}“ liegt außerhalb der Bounding-Box.`);break}const c=t.stats||{};if(c.trackUsed!==s.length-2&&n.push(`Statistik: ${c.trackUsed} Bahnelemente gezählt, ${s.length-2} im Plan.`),c.crossings!==s.filter(u=>u.crossing).length&&n.push("Statistik: Die Zahl der Über-/Unterführungen passt nicht zum Plan."),t.travel>0||n.push("Die Kugel hätte keine Strecke zu rollen."),!Array.isArray(t.towers))n.push("Die Stütztürme fehlen im Plan.");else for(const u of t.towers)u.h>0||n.push("Ein Stützturm hat die Höhe 0."),Array.isArray(u.cell)||n.push("Ein Stützturm hat keine Position.");const f=e||(t.set&&tn[t.set]?tn[t.set].inv:null);if(f){for(const u of Object.keys(t.used||{}))(t.used[u]||0)>(f[u]||0)&&n.push(`Bestand: ${t.used[u]}× ${MS(u)} im Plan, nur ${f[u]||0} im Set.`);(t.tun||0)>(f.tunnel||0)&&n.push(`Bestand: ${t.tun} Tunneldächer, nur ${f.tunnel||0} im Set.`)}return t.maxFlat>40?i.push(`Lange Flachstrecke (${Math.round(t.maxFlat)} Noppen) – die Kugel wird dort sehr langsam.`):t.maxFlat>24&&i.push(`Flachstrecke von ${Math.round(t.maxFlat)} Noppen – die Kugel wird dort langsamer.`),r({})}const pC=[`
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
`],mC=[{id:"erste-runde",name:"Erste Runde",desc:"Kleine Treppen-Bahn für den Anfang: zwei Rutschen, vier Kurven, ganz ohne Kreuzungen.",set:"mini45",start:[0,0,0,2],sequence:["start","s2","c2r","r2","c2l","s2","c2r","r2","c2l","end"],tunnels:[]},{id:"schlangenweg",name:"Schlangenweg",desc:"Schlängelt sich über drei Ebenen, mit großer Kehre und weiten Kurven.",set:"basis123",start:[0,0,0,3],sequence:["start","s4","c4r","r4","c4l","s2","w6","r4","c4l","s2","r2","c2r","s2","end"],tunnels:[3,7]},{id:"wilde-achterbahn",name:"Wilde Achterbahn",desc:"Vier Ebenen, Wenderutsche und mehrere Über-/Unterführungen – hier kreuzt sich die Bahn selbst!",set:"maxi213",start:[0,0,0,4],sequence:["start","s8","cr4r","s4","wr6","r4","c4r","s2","cr4l","s2","end"],tunnels:[1]},{id:"tunnel-strecke",name:"Tunnel-Strecke",desc:"Lange Geraden, drei Tunnel und ein Kreuzungs-Teil: Zum Schluss fährt die Kugel unter der Start-Geraden hindurch!",set:"maxi213",start:[0,0,0,3],sequence:["start","s8","x2","r4","c4r","s4","r2","c2r","s4","r4","c2r","s2","s8","c2l","s2","end"],tunnels:[1,5,9]},{id:"mega-wirbel",name:"Mega-Wirbel",desc:"Fünf Ebenen spiralförmig ineinander: Die Bahn windet sich um sich selbst nach unten.",set:"mega585",start:[0,0,0,5],sequence:["start","s8","c4r","r4","c4r","r4","c4r","r4","c4r","r2","c2r","r2","c2l","s2","end"],tunnels:[1]}];function gC(){return pC.map((t,e)=>{const n=fC(t),i={...n.model,parsed:n};return n.ok||(i.id=i.id||"bahn-"+(e+1),i.name=i.name||"Bahn "+(e+1),i.desc=i.desc||"Diese Bahn konnte nicht gelesen werden.",i.set=tn[i.set]?i.set:"mega585"),i})}const xC=[...mC,...gC()];function vC(t){if(t.parsed&&!t.parsed.ok)return{error:"Bahn-Notation: "+t.parsed.errors.join(" ")};const e=tn[t.set];if(!e)return{error:"Modell „"+t.name+"“: Das Set „"+t.set+"“ ist unbekannt."};const n=e.inv,i=wS(t);if(!i.ok)return{error:"Modell „"+t.name+"“: "+i.errors.join(" ")};const r=c_(u_(t.id)),s=d_({pieces:i.pieces,used:i.used,occ:i.occupancy,maxFlat:i.maxFlat,startLevel:i.startLevel},n,r,t.tunnels);s.name=t.name;const a=s.bbox[0],o=s.bbox[1],l=f=>[f[0]-a,f[1]-o];for(const f of s.pieces)f.ox-=a,f.oy-=o,f.entry=l(f.entry),f.exitPt&&(f.exitPt=l(f.exitPt)),f.chan=f.chan.map(l),f.path=f.path.map(u=>u.line?{line:[l(u.line[0]),l(u.line[1])]}:{arc:{c:l(u.arc.c),r:u.arc.r,a0:u.arc.a0,a1:u.arc.a1}}),f.cells=f.cells.map(l),f.bx-=a,f.by-=o;for(const f of s.towers)f.cell=l(f.cell);s.bbox=[0,0,s.bbox[2],s.bbox[3]];const c=hC(s,n);return c.ok?(s.checks={ok:c.ok,errors:c.errors,warnings:c.warnings},s.isModel=!0,s.modelId=t.id,s.modelDesc=t.desc,s.set=t.set,s):{error:"Modell „"+t.name+"“ ist nicht baubar: "+c.errors.join(" ")}}const Gt=ci/lt,wr=Un/lt,nc=Gt,F0=.24,O0=.17,ic=mh/(2*lt),B0=.9,Ja=Gt-.04,Po=new K(0,0,1),bS=(t,e,n)=>Math.max(e,Math.min(n,t));function _C(t){const e=[],n=[0];let i=0;const r=(o,l)=>{if(e.length){const c=e[e.length-1],f=Math.hypot(o-c[0],l-c[1]);if(f<1e-6)return;i+=f}e.push([o,l]),n.push(i)};for(const o of t.path||[])if(o.line){const l=o.line[0],c=o.line[1],f=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(1,Math.ceil(f/.4));for(let d=e.length?1:0;d<=u;d++)r(l[0]+(c[0]-l[0])*d/u,l[1]+(c[1]-l[1])*d/u)}else if(o.arc){const{c:l,r:c,a0:f,a1:u}=o.arc,d=Math.abs(u-f),h=Math.max(4,Math.ceil(d/5)),m=Math.PI/180;for(let v=e.length?1:0;v<=h;v++){const g=(f+(u-f)*v/h)*m;r(l[0]+Math.cos(g)*c,l[1]+Math.sin(g)*c)}}const s=t.level*Gt+wr,a=e.map((o,l)=>{const c=i>0?n[l]/i:0;return{p:new K(o[0],o[1],s-t.drop*c*Gt),t:null}});for(let o=0;o<a.length;o++){const l=a[Math.max(0,o-1)],c=a[Math.min(a.length-1,o+1)];a[o].t=c.p.clone().sub(l.p).normalize()}return{pts:a,total:i}}function SC(){return gS().map(([t,e])=>[t/lt,e/lt])}function yC(t,e){const n=[],i=[],r=t.length,s=e.length;for(let l=0;l<r;l++){const c=t[l],f=new K().crossVectors(Po,c.t).normalize();for(let u=0;u<s;u++){const d=c.p.clone().addScaledVector(f,e[u][0]).addScaledVector(Po,e[u][1]);n.push(d.x,d.y,d.z)}}for(let l=0;l<r-1;l++)for(let c=0;c<s;c++){const f=l*s+c,u=l*s+(c+1)%s,d=(l+1)*s+(c+1)%s,h=(l+1)*s+c;i.push(f,u,d,f,d,h)}const a=e.map(l=>new He(l[0],l[1])),o=Pp.triangulateShape(a,[]);for(const l of o)i.push(l[0],l[2],l[1]),i.push((r-1)*s+l[0],(r-1)*s+l[1],(r-1)*s+l[2]);return{positions:n,indices:i}}function TS(t,e,n){const{positions:i,indices:r}=yC(t,e);if(n!=null)for(let a=0;a<i.length;a+=e.length*3)i[a+2]=n,i[a+5]=n;const s=new hn;return s.setAttribute("position",new Bt(i,3)),s.setIndex(r),s.computeVertexNormals(),s}function z0(t,e,n){const r=bS(n/(e||1),0,1)*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=t[s],l=t[s+1];return{p:o.p.clone().lerp(l.p,a),t:o.t.clone().lerp(l.t,a).normalize()}}function MC(){const t=new Js(F0,F0,O0,14);return t.translate(0,0,O0/2),t.rotateX(Math.PI/2),t}const AS=MC();function Fp(t,e,n,i,r){const s=new Mt(AS,r);s.position.set(e,n,i),s.castShadow=!0,t.add(s)}function EC(t,e,n,i){const r=new wi,s=Math.min(1.5,n/2),a=n/2+(t.shift||0),o=a-s,l=a+s,c=10,f=[];for(let x=0;x<=c;x++){const S=z0(e,n,o+(l-o)*(x/c));f.push({p:S.p.clone().addScaledVector(Po,.1),t:S.t})}const u=nc-wr-.06,d=u+1.18,h=14/lt,m=14/lt,v=[[-1,d],[1,d],[1,u],[h,u]];for(let x=0;x<=8;x++){const S=x/8*Math.PI;v.push([Math.cos(S)*h,u+Math.sin(S)*m])}v.push([-1,u]);const g=TS(f,v),p=new Mt(g,i);p.castShadow=!0,p.receiveShadow=!0,r.add(p);for(const x of[.18,.5,.82]){const S=z0(e,n,o+(l-o)*x),E=new K().crossVectors(Po,S.t).normalize();for(const b of[-.5,.5])Fp(r,S.p.x+E.x*b,S.p.y+E.y*b,S.p.z+.1+d,i)}return r}function wC(t,e,n){const i=en([3,3],e.dir,[e.ox,e.oy]),r=(e.level-e.drop)*Gt,s=new Mt(new Hn(1.8,1.8,nc),n);s.position.set(i[0],i[1],r+nc/2),s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const a of[-.45,.45])for(const o of[-.45,.45])Fp(t,i[0]+a,i[1]+o,r+nc,n)}function bC(t,e){const n=new wi,i=(t.k==="start"?t.level:0)*Gt+wr,r=t.bx+t.bw/2,s=t.by+t.bh/2,a=new Mt(new Hn(t.bw,t.bh,wr),e);if(a.position.set(r,s,i-wr/2),a.castShadow=!0,a.receiveShadow=!0,n.add(a),t.k==="start"){const o=new Mt(new Np(.88,.13,10,24),e);o.rotation.x=Math.PI/2,o.position.set(r,s,i+.42),o.castShadow=!0,n.add(o);const l=new Mt(new Js(.5,.44,.16,20),e);l.position.set(r,s,i+.26),n.add(l)}else{const o=new Mt(new Js(.88,.88,.55,24,1,!0),e);o.position.set(r,s,i+.28+.275),o.castShadow=!0,n.add(o);const l=new Mt(new Js(.88,.88,.1,24),e);l.position.set(r,s,i+.33),l.receiveShadow=!0,n.add(l)}return n}function TC(t,e){const n=new wi,i=t.width||1,r=t.cell[0]+i/2,s=t.cell[1]+i/2;for(let o=0;o<t.h;o++){const l=new Mt(new Hn(B0*i,B0*i,Ja),e);l.position.set(r,s,o*Gt+Ja/2),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const a=t.h*Gt-(Gt-Ja);for(const o of[-.22,.22])for(const l of[-.22,.22])Fp(n,r+o*i,s+l*i,a,e);return n}function AC(t){var v,g,p,x;const e=new wi,n=new Ki({color:"#008D36",roughness:.85}),i=(v=t.network)!=null&&v.plates?0:.6,[r,s,a,o]=t.bbox,l=a+2*i,c=o+2*i,f=new Mt(new Hn(l,c,.35),n);if(f.position.set(r+a/2,s+o/2,-.175),f.receiveShadow=!0,e.add(f),(g=t.network)!=null&&g.plates)for(let S=1;S<t.network.plates;S++){const E=new Mt(new Hn(.07,o,.02),new Ki({color:"#064e3b"}));E.position.set(20*S,o/2,0),e.add(E)}const u=new Set;if(t.supports||(p=t.network)!=null&&p.plates)for(const S of t.towers)for(let E=0;E<S.width;E++)for(let b=0;b<S.width;b++)u.add(S.cell[0]+E+","+(S.cell[1]+b));for(const S of t.pieces){if(S.level-S.drop>0)continue;if((x=t.network)!=null&&x.plates){for(let P=S.bx;P<S.bx+S.bw;P++)for(let A=S.by;A<S.by+S.bh;A++)u.add(P+","+A);continue}const b=S.def.blk[0],M=S.def.blk[1],_=S.def.blk[2],w=S.def.blk[3];for(let P=0;P<_;P++)for(let A=0;A<w;A++){const N=en([b+P,M+A],S.dir,[S.ox,S.oy]);u.add(N[0]+","+N[1])}}const d=[];for(let S=Math.floor(r-i);S<r+a+i;S++)for(let E=Math.floor(s-i);E<s+o+i;E++)u.has(S+","+E)||d.push([S+.5,E+.5]);const h=new V_(AS,n,d.length),m=new St;return d.forEach((S,E)=>{m.makeTranslation(S[0],S[1],0),h.setMatrixAt(E,m)}),h.castShadow=!0,h.receiveShadow=!0,e.add(h),e}function RC(t,e){const n=e||{},i=new wi,r=[],s=[],a=[];if(i.add(AC(t)),n.showTowers!==!1){const o=new Ki({color:"#F4F4F0",roughness:.7});if(t.supports)for(const l of t.supports.blocks){const c=new Mt(new Hn(l.w-.04,l.h-.04,Ja),o);c.position.set(l.x+l.w/2,l.y+l.h/2,l.z*Gt+Ja/2),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}else for(const l of t.towers)i.add(TC(l,o))}if(t.pieces.forEach((o,l)=>{var d;o.fork&&((d=t.network.edges[n.routeIndex])==null?void 0:d.outlet)===o.goals[1]&&(o={...o,...o.fork});const c=o.k==="start"||o.k==="end"?So.start:o.def.color||So[o.k],f=new Ki({color:c,roughness:.45,metalness:.02}),u=new wi;if(u.userData={index:l,mat:f},o.k==="start"||o.k==="end")u.add(bC(o,f));else if(o.def.shape==="network"){const h=new hn;h.setAttribute("position",new Nn(o.def.mesh,3)),h.computeVertexNormals();const m=new Mt(h,f);m.scale.set(1/lt,1/lt,1/lt),m.position.set(o.bx+o.def.offset[0],o.by+o.def.offset[1],(o.base||0)*Gt),u.add(m)}else{const{pts:h,total:m}=_C(o);let v;o.def.mesh?(v=new hn,v.setAttribute("position",new Nn(o.def.mesh.slice(),3)),o.def.offset&&(v.scale(1/lt,1/lt,1/lt),v.rotateZ(-o.def.forward*Math.PI/2),v.translate(o.def.offset[0],o.def.offset[1],-o.drop*Gt)),o.def.offset||v.scale(1,1,Gt),v.rotateZ(o.dir*Math.PI/2),v.translate(o.ox,o.oy,o.level*Gt),v.computeVertexNormals()):v=TS(h,SC(),t.supports&&o.drop?(o.level-o.drop)*Gt:null);const g=new Mt(v,f);if(g.castShadow=!0,g.receiveShadow=!0,u.add(g),!o.def.mesh&&(o.k==="w6"||o.k==="wr6"||o.def.shape==="w6")&&wC(u,o,f),o.def.cross)for(const x of[[1,0],[1,2]]){const S=en(x,o.dir,[o.ox,o.oy]),E=o.level*Gt+wr,b=new Mt(new Hn(1.55,.3,.05),f);b.position.set(S[0],S[1],E+.02),b.rotation.z=Math.atan2(_o[o.dir][1],_o[o.dir][0]),u.add(b)}if(o.tunnel){const x=new Ki({color:"#607D8B",roughness:.55});u.add(EC(o,h,m,x))}const p=Math.max(1,Math.floor(h.length/24));for(let x=0;x<h.length;x+=p){const S=h[x].p.clone().addScaledVector(Po,ic),E=s[s.length-1];(!E||E.x!==S.x||E.y!==S.y||E.z!==S.z)&&(s.push(S),a.push(l))}}if(o.k==="start"){const h=new K(o.bx+o.bw/2,o.by+o.bh/2,o.level*Gt+wr+ic);s.push(h,h.clone().add(new K(.9*vo[o.dir][0],.9*vo[o.dir][1],0))),a.push(l,l)}if(o.k==="end"){const h=new K(o.bx+o.bw/2,o.by+o.bh/2,wr+ic);s.push(h),a.push(l)}i.add(u),r.push(u)}),t.network){const o=t.network.edges[n.routeIndex]||t.network.edges[0],l=t.pieces.findIndex(h=>h.factory||h.def.shape==="network"),c=t.pieces[l],f=[],u=[],d=h=>a.forEach((m,v)=>{h(t.pieces[m])&&(f.push(s[v]),u.push(m))});d(h=>h.inlet===o.inlet),c.factory&&d(h=>h.factory);for(const[h,m,v]of o.path)f.push(new K(h+c.bx,m+c.by,v/lt+(c.base||0)*Gt)),u.push(l);return d(h=>{var m;return!h.factory&&(h.outlet===o.outlet||((m=h.goals)==null?void 0:m.includes(o.outlet)))}),{root:i,pieceGroups:r,marblePts:f,marbleIdx:u}}return{root:i,pieceGroups:r,marblePts:s,marbleIdx:a}}function CC(t){const e=[0];for(let i=1;i<t.length;i++)e.push(e[i-1]+t[i].distanceTo(t[i-1]));return{total:e[e.length-1]||1,cum:e,posAt(i){const r=bS(i,0,this.total);let s=1;for(;s<e.length-1&&e[s]<r;)s++;const a=e[s]-e[s-1]||1,o=(r-e[s-1])/a;return new K().lerpVectors(t[s-1],t[s],o)}}}const xd=(t,e,n)=>Math.max(e,Math.min(n,t));function PC({plan:t,routeIndex:e=0,az:n=0,el:i=28,zoom:r=1,marble:s=!0,showTowers:a=!0,upto:o,hl:l,mini:c=!1}){const f=ve.useRef(null),u=ve.useRef({}).current;ve.useEffect(()=>{const h=f.current;if(!h)return;const m=new pS({antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.shadowMap.enabled=!0,m.shadowMap.type=h_,m.outputColorSpace=En,h.appendChild(m.domElement);const v=new O_;v.background=new Qe("#F2F7FA"),v.fog=new Rp("#F2F7FA",90,220);const g=new Kn(42,1,.1,500),p=new Q_("#dfeaf5","#cbb9a4",1.05);v.add(p);const x=new hh("#fff4e0",1.5);x.position.set(18,26,12),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.near=1,x.shadow.camera.far=140;const S=34;x.shadow.camera.left=-S,x.shadow.camera.right=S,x.shadow.camera.top=S,x.shadow.camera.bottom=-S,x.shadow.bias=-4e-4,v.add(x);const E=new hh("#cfe3ff",.45);E.position.set(-14,18,-10),v.add(E);const b=new Mt(new ru(ic,24,18),new Ki({color:"#33424E",roughness:.25,metalness:.15}));b.castShadow=!0,b.visible=!1,v.add(b),Object.assign(u,{renderer:m,scene:v,camera:g,marbleMesh:b,group:null,track:null,dist:0,speed:5.5,center:null,baseDist:40});const M=()=>{const N=h.clientWidth,R=h.clientHeight||400;N&&(m.setSize(N,R),g.aspect=N/R,g.updateProjectionMatrix())},_=new ResizeObserver(M);_.observe(h),M();let w=0;const P=new bw,A=()=>{w=requestAnimationFrame(A);const N=Math.min(P.getDelta(),.05);u.track&&b.visible&&(u.dist=(u.dist+u.speed*N)%Math.max(u.builtDist||u.track.total,.001),b.position.copy(u.track.posAt(u.dist))),m.render(v,g)};return A(),()=>{cancelAnimationFrame(w),_.disconnect(),u.group&&H0(u.group),m.dispose(),h.removeChild(m.domElement),u.group=null,u.center=null}},[u]),ve.useEffect(()=>{if(!t||!t.ok||!u.scene)return;u.group&&(u.scene.remove(u.group),H0(u.group));const h=RC(t,{showTowers:a,routeIndex:e});h.root.rotation.x=-Math.PI/2,u.scene.add(h.root),u.group=h.root,u.pieceGroups=h.pieceGroups;const m=h.marblePts.map(S=>new K(S.x,S.y,S.z).applyAxisAngle(new K(1,0,0),-Math.PI/2));u.track=CC(m),u.marbleIdx=h.marbleIdx,u.dist=0,u.builtDist=u.track.total;const[v,g,p,x]=t.bbox;u.center=new K(v+p/2,t.startLevel*Gt/2,g+x/2).applyAxisAngle(new K(1,0,0),-Math.PI/2),u.baseDist=Math.max(p,x,t.startLevel*Gt)*1.55+6},[t,a,u,e]);const d=h=>{if(!u.track||!u.marbleIdx)return 1/0;if(h==null)return u.track.total;let m=0;for(let v=0;v<u.marbleIdx.length;v++)u.marbleIdx[v]<=h&&(m=u.track.cum[v]);return m};return ve.useEffect(()=>{if(!u.center||!u.camera)return;const h=u.center,m=u.baseDist*xd(r,.35,3),v=(n%(2*Math.PI)+2*Math.PI)%(2*Math.PI),g=xd(i,3,88)*Math.PI/180,p=new K(Math.sin(v)*Math.cos(g),Math.sin(g),Math.cos(v)*Math.cos(g));u.camera.position.copy(h).addScaledVector(p,m),u.camera.up.set(0,1,0),u.camera.lookAt(h)},[n,i,r,t,u]),ve.useEffect(()=>{const h=o??1/0;if(u.pieceGroups)for(const m of u.pieceGroups){const v=m.userData.index<=h,g=m.userData.mat;g.transparent=!v||l!=null,g.opacity=v?l!=null&&m.userData.index!==l?.35:1:.1,g.depthWrite=v,l!=null&&m.userData.index===l?(g.emissive=new Qe("#FF9800"),g.emissiveIntensity=.45):(g.emissive=new Qe("#000000"),g.emissiveIntensity=0),g.needsUpdate=!0}u.track&&t&&(u.builtDist=o==null?u.track.total:d(xd(h,0,t.pieces.length-1)),u.dist=0)},[o,l,t,u]),ve.useEffect(()=>{u.marbleMesh&&(u.marbleMesh.visible=!!s&&t&&t.ok&&(o==null||o>=1))},[s,t,o,u]),y.jsx("div",{ref:f,className:"w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FA]",style:c?{height:170}:{height:"min(72vh, 620px)",minHeight:320}})}function H0(t){t.traverse(e=>{e.geometry&&e.geometry.dispose&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose&&i.dispose())})}function NC({plan:t,upto:e,hl:n,mini:i}){const[r,s,a,o]=t.bbox;return y.jsxs("svg",{viewBox:[r-1,s-1,a+2,o+2].join(" "),className:"w-full",style:{maxHeight:i?150:500},role:"img","aria-label":"Bauplan in der Draufsicht",children:[y.jsx("rect",{x:r,y:s,width:a,height:o,fill:"#e2eadf"}),t.pieces.map((l,c)=>y.jsxs("g",{opacity:e!=null&&c>e?.14:1,children:[y.jsx("rect",{x:l.bx,y:l.by,width:l.bw,height:l.bh,rx:".16",stroke:"white",strokeWidth:".08",fill:n===c?"#ea580c":l.def.color||So[l.k]||"#475569"}),y.jsx("text",{x:l.bx+l.bw/2,y:l.by+l.bh/2,fontSize:".78",fontWeight:"bold",textAnchor:"middle",dominantBaseline:"central",fill:"#0f172a",stroke:"white",strokeWidth:".16",paintOrder:"stroke",children:c+1})]},c))]})}function vd(t){return y.jsx(f_,{fallback:y.jsx(NC,{...t}),children:y.jsx(PC,{...t})})}const DC=t=>{let e="",n=t+1;for(;n>0;)n--,e=String.fromCharCode(65+n%26)+e,n=Math.floor(n/26);return e},G0=t=>"Spalte "+DC(t[0])+", Reihe "+(t[1]+1),LC=["nach Osten →","nach Süden ↓","nach Westen ←","nach Norden ↑"],_d={anleitung:{label:"🏗️ Anleitung",az:.61,el:28,hint:"Schräge Ansicht wie in der Bauanleitung"},draufsicht:{label:"🗺️ Draufsicht",az:0,el:88,hint:"Von oben, wie ein Bauplan"},vogel:{label:"🦅 Vogelperspektive",az:2.2,el:55,hint:"Steil von oben schräg"},seite:{label:"👀 Seitansicht",az:Math.PI/2,el:8,hint:"Fast auf Augenhöhe"}};function IC({plan:t}){const e=t.profile,n=Math.max(2,t.startLevel),i=o=>8+o/Math.max(1,t.travel)*284,r=o=>82-o/n*70,s=e.map(o=>i(o[0])+","+r(o[1])).join(" "),a="8,84 "+s+" "+i(t.travel)+",84";return y.jsxs("svg",{viewBox:"0 0 300 92",className:"w-full h-auto",children:[y.jsx("rect",{x:0,y:0,width:300,height:92,fill:"transparent"}),y.jsx("polygon",{points:a,fill:"#66BB6A33"}),y.jsx("polyline",{points:s,fill:"none",stroke:"#43A047",strokeWidth:2.2,strokeLinejoin:"round"}),e.filter((o,l)=>l>0&&o[1]<e[l-1][1]).map((o,l)=>y.jsx("circle",{cx:i(o[0]),cy:r(o[1]),r:2.4,fill:"#2E7D32"},l)),[0,...Array(n).keys()].filter((o,l,c)=>c.indexOf(o)===l).map(o=>y.jsx("text",{x:3,y:r(o)+3,fontSize:8,fill:"#78909C",children:o},o)),y.jsxs("text",{x:8,y:10,fontSize:9,fill:"#455A64",fontWeight:"bold",children:["Höhenprofil: Start auf Ebene ",t.startLevel]}),y.jsx("text",{x:292,y:90,fontSize:9,fill:"#455A64",textAnchor:"end",children:"Ziel: Ebene 0"})]})}const Sd=({v:t,label:e})=>y.jsxs("span",{className:"whitespace-nowrap",children:[y.jsx("span",{className:"text-amber-500",children:"★".repeat(Math.round(t))}),y.jsx("span",{className:"text-slate-300",children:"★".repeat(5-Math.round(t))}),e?y.jsx("span",{className:"ml-1 text-xs text-slate-500",children:e}):null]}),Ut=({children:t,tone:e})=>y.jsx("span",{className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold "+(e||"bg-slate-100 text-slate-700"),children:t});function UC(){try{const t=localStorage.getItem("hubelino-gen-v1");if(t)return JSON.parse(t)}catch{}return null}function kC(t){try{localStorage.setItem("hubelino-gen-v1",JSON.stringify(t,(e,n)=>e==="mesh"||e==="restoreFailed"?void 0:n))}catch{}}const yd=()=>Math.random().toString(36).slice(2,8);function FC({temporary:t=!1}){var Le,Fe,L,T,j,se,ae,ge;const e=ve.useMemo(()=>t?null:UC(),[t]),[n,i]=ve.useState((e==null?void 0:e.size)||"gross"),[r,s]=ve.useState((e==null?void 0:e.style)||"gemischt"),[{counts:a,extras:o},l]=ve.useState(()=>ug(e)),c=ve.useMemo(()=>xf(a,o),[a,o]);function f(I,X){l({counts:I,extras:X}),ce(null)}const u={counts:a,extras:o,change:f},[d,h]=ve.useState((e==null?void 0:e.parts)||[]),m=ve.useMemo(()=>d.filter(I=>!I.pending&&(!I.dims||I.mesh)),[d]),v=[...Sf,...m.map(I=>I.shape==="network"?o_(I):l_(I))];ve.useEffect(()=>{let I=!0;const X=d.filter(Y=>!Y.mesh&&Y.dims&&!Y.restoreFailed);if(X.length)return Promise.all(X.map(async Y=>{try{const ue=await Co(Y.id);if(ue)return tC(Y,ue)}catch{}return{...Y,restoreFailed:!0}})).then(Y=>{I&&h(ue=>ue.map(Se=>Y.find(F=>F.id===Se.id)||Se))}),()=>{I=!1}},[d]);const[g,p]=ve.useState((e==null?void 0:e.limits)||{}),[x,S]=ve.useState(!!(e!=null&&e.multi)),E=Object.entries(a).reduce((I,[X,Y])=>{var ue;return I+Y*(((ue=tn[X])==null?void 0:ue.plates)||0)},0),[b,M]=ve.useState((e==null?void 0:e.seed)||yd()),[_,w]=ve.useState(""),[P,A]=ve.useState("plan"),[N,R]=ve.useState((e==null?void 0:e.marbleOn)!==!1),[D,B]=ve.useState((e==null?void 0:e.persp)||((e==null?void 0:e.view)==="2d"?"draufsicht":"anleitung")),[O,U]=ve.useState(null),[H,k]=ve.useState(null),[G,V]=ve.useState(1),[Q,oe]=ve.useState(null),[ne,$]=ve.useState((e==null?void 0:e.history)||[]),[le,re]=ve.useState(""),[pe,ce]=ve.useState((e==null?void 0:e.modelId)||null),[Ce,at]=ve.useState(0),[Ae,ze]=ve.useState(0),q=_d[D]||_d.anleitung,fe=O??q.az,Ge=H??q.el,ke=I=>{B(I),U(null),k(null)},nt=(I,X)=>{B(null),U(((fe+I)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)),k(Math.max(5,Math.min(88,Ge+X)))};ve.useEffect(()=>{t||kC({size:n,style:r,multi:x,counts:a,extras:o,inv:c,parts:d,limits:g,seed:b,marbleOn:N,persp:D,zoom:G,history:ne,modelId:pe})},[t,n,r,x,a,o,c,d,g,b,N,D,G,ne,pe]),ve.useEffect(()=>{if(!le)return;const I=setTimeout(()=>re(""),3e3);return()=>clearTimeout(I)},[le]);const[$e,rt]=ve.useState(!1),gt=ve.useMemo(()=>({size:n,style:r,inv:c,parts:m,limits:g,multi:x,plates:E,counts:a}),[n,r,c,m,g,x,E,a]),xt=ve.useMemo(()=>{if(d.some(I=>I.dims&&!I.mesh&&!I.restoreFailed))return{error:"Druckteile werden lokal eingelesen …"};if(d.some(I=>{var X;return(I.pending||I.restoreFailed)&&((X=g[I.id])==null?void 0:X.min)>0}))return{error:"Ein Pflichtteil ist noch nicht planbar. Prüfe den Import unter Mein Bestand."};try{return U1(n,r,c,b,{limits:g,parts:m,multi:x,plates:E,counts:a})}catch(I){return{error:"Unerwarteter Fehler: "+I.message}}},[n,r,c,d,g,b,x,E,a]),Ye=ve.useMemo(()=>xC.map(I=>{try{return{model:I,plan:vC(I)}}catch(X){return{model:I,plan:{error:"Unerwarteter Fehler: "+X.message}}}}),[]),ct=Ye.find(I=>I.model.id===pe)||null,z=ct?ct.model:null,J=ct?ct.plan:xt;ve.useEffect(()=>{ze(0),at(0)},[J]);const Be=z&&tn[z.set]?tn[z.set].inv:c;ve.useEffect(()=>{oe(null)},[J]),ve.useEffect(()=>{P==="check"&&(z||!J.ok)&&A("plan")},[P,z,J]);const Ke=I=>{!J.ok||z||($([{name:J.name,seed:b,size:n,style:r,parts:d,limits:g,inv:c,multi:x,counts:a,extras:o,verdict:I,ts:Date.now()},...ne].slice(0,30)),re(I==="ok"?"Toll! Die Bahn ist im Verlauf gespeichert, ihr könnt sie dort wieder öffnen.":"Notiert! Die Bahn ist im Verlauf gespeichert."))},me=I=>J.ok&&J.used[I]||0,ut=[{id:"plan",label:"🗺️ Bauplan"},...!z&&J.ok?[{id:"check",label:"🔬 Bahn prüfen"}]:[],{id:"physics",label:"⚙️ Physik"},{id:"models",label:"📖 Fertige Anleitungen"},{id:"steps",label:"🧱 Schritt für Schritt"},{id:"parts",label:"📋 Stückliste"},{id:"inv",label:"🧰 Mein Bestand"},{id:"hist",label:"📜 Verlauf"}];return y.jsx("div",{className:"min-h-screen bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 text-slate-800",children:y.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-6 space-y-5",children:[y.jsxs("header",{className:"flex flex-wrap items-center gap-3",children:[y.jsx("div",{className:"text-4xl",children:"🎢"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"Marvelous Marbles"}),y.jsx("p",{className:"text-sm text-slate-500",children:"Zufällige Kugelbahn-Baupläne, die genau in euer Set passen. Nie wieder ohne Anleitung bauen!"})]}),y.jsx("button",{onClick:()=>{M(yd()),re(""),ce(null)},className:"rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-5 py-2.5 shadow transition",children:"🎲 Neue Bahn"})]}),z?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-3 items-center",children:[y.jsx("div",{className:"text-3xl",children:"📖"}),y.jsxs("div",{className:"flex-1 min-w-[240px]",children:[y.jsxs("div",{className:"font-extrabold",children:["Fertige Anleitung: „",z.name,"“"]}),y.jsx("div",{className:"text-sm text-slate-500",children:z.desc}),y.jsxs("div",{className:"text-xs text-slate-400 mt-0.5",children:["Passend für: ",(Le=tn[z.set])==null?void 0:Le.label]})]}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:N,onChange:I=>R(I.target.checked)}),"🟡 Kugel"]}),y.jsx("button",{onClick:()=>A("models"),className:"rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 text-sm",children:"📖 Übersicht"}),y.jsx("button",{onClick:()=>ce(null),className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 text-sm",children:"✖ Schließen"})]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-end",children:[y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Größe"}),y.jsx("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:Object.entries(_f).map(([I,X])=>y.jsxs("button",{onClick:()=>i(I),className:"px-3.5 py-2 text-sm font-semibold "+(n===I?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:[X.emoji," ",X.label]},I))})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Stil"}),y.jsx("select",{value:r,onChange:I=>s(I.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white",children:Object.entries(C1).map(([I,X])=>y.jsx("option",{value:I,children:X},I))})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Meine Sets"}),y.jsx(yg,{...u})]}),y.jsxs("div",{children:[y.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Code der Bahn"}),y.jsxs("div",{className:"flex items-center gap-2",children:[y.jsx("input",{value:b,onChange:I=>M(I.target.value||"x"),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono w-28 bg-white"}),y.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[y.jsx("input",{type:"checkbox",checked:N,onChange:I=>R(I.target.checked)}),"🟡 Kugel"]})]})]}),(x||c.switch>0||m.some(I=>I.shape==="network"))&&y.jsxs("div",{className:"w-full flex items-center flex-wrap gap-3 border-t pt-3",children:[y.jsxs("label",{className:"font-bold text-sm flex gap-2 items-center",children:[y.jsx("input",{type:"checkbox",checked:x,onChange:I=>S(I.target.checked)}),"Mehrstöckig"]}),y.jsx("span",{className:"text-xs text-slate-600",children:"Mit einer Weiche oder einem verzweigten Druckteil als Pflichtteil. Klein, Mittel und Groß nutzen bis zu 1, 2 und 3 große Grundplatten."})]})]}),le?y.jsx("div",{className:"rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2.5",children:le}):null,y.jsx("div",{className:"flex flex-wrap gap-2",children:ut.map(I=>y.jsx("button",{onClick:()=>A(I.id),className:"rounded-full px-4 py-2 text-sm font-bold transition "+(P===I.id?"bg-slate-800 text-white shadow":"bg-white text-slate-600 hover:bg-slate-100"),children:I.label},I.id))}),P==="check"&&J.ok&&!z?y.jsx(WR,{plan:J,seed:b}):!$e&&y.jsx(aC,{active:P==="physics",parts:d,selected:_,select:w}),J.error&&P!=="physics"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-6",children:[y.jsx("div",{className:"text-3xl mb-2",children:"🤔"}),y.jsx("h2",{className:"font-bold text-lg mb-1",children:z?"Diese fertige Anleitung ist leider fehlerhaft":"Hier ist der Generator nicht losgefahren"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:J.error}),y.jsx("div",{className:"flex gap-2",children:z?y.jsx("button",{onClick:()=>{ce(null),A("models")},className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"📖 Zur Übersicht"}):y.jsxs(y.Fragment,{children:[y.jsx("button",{onClick:()=>M(yd()),className:"rounded-full bg-amber-400 hover:bg-amber-300 font-bold px-4 py-2 text-sm",children:"🎲 Neue Bahn"}),y.jsx("button",{onClick:()=>A("inv"),className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"Bestand prüfen"})]})})]}):null,P==="plan"&&J.ok&&!z&&y.jsx(k1,{settings:gt,seed:b,setSeed:M,onBusy:rt}),P==="plan"&&J.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-3",children:[y.jsxs("h2",{className:"text-xl font-extrabold",children:["„",J.name,"“"]}),J.network?y.jsxs(Ut,{children:["Einläufe ",J.network.inputs," · Ziele ",J.network.outputs]}):y.jsxs(y.Fragment,{children:[y.jsxs(Ut,{tone:"bg-emerald-100 text-emerald-700",children:[y.jsx(Sd,{v:J.stats.fun})," Spannung"]}),y.jsxs(Ut,{tone:"bg-sky-100 text-sky-700",children:["Schwierigkeit: ",y.jsx(Sd,{v:J.stats.diff})]})]}),z?y.jsxs(Ut,{tone:"bg-sky-100 text-sky-700",children:["Set: ",(Fe=tn[z.set])==null?void 0:Fe.label]}):y.jsxs(Ut,{children:["Code: ",y.jsx("span",{className:"font-mono",children:b})]})]}),y.jsxs("div",{className:"flex flex-wrap gap-2 mb-4 text-xs",children:[((L=J.network)==null?void 0:L.plates)&&y.jsxs(Ut,{children:[J.network.plates," × 20 × 28 Noppen"]}),J.stats.min>0&&y.jsxs(Ut,{children:[J.stats.min,"–",J.stats.max," Teile je Fahrt"]}),((T=J.used)==null?void 0:T.switch)>0&&y.jsxs(Ut,{children:[J.used.switch," × Weiche"]}),J.stats.structural>0&&y.jsxs(Ut,{children:[J.stats.structural," × tragendes Tunneldach"]}),y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:[J.pieces.length," Bauteile"]}),y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",J.startLevel," (",J.startLevel," Bausteine hoch)"]}),y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:[J.stats.turns," Kurven & Kehren"]}),y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:[J.stats.slides," Rutschen"]}),J.stats.crossings>0?y.jsxs(Ut,{tone:"bg-purple-100 text-purple-700",children:[J.stats.crossings,"× Über-/Unterführung!"]}):null,J.tun>0?y.jsxs(Ut,{tone:"bg-blue-100 text-blue-700",children:[J.tun," Tunnel"]}):null,y.jsx(Ut,{tone:"bg-orange-100 text-orange-800",children:J.supports?J.bricks+" Stützsteine in "+(J.supports.blocks.at(-1).z+1)+" Lagen":J.towers.length+" Stütztürme (ca. "+J.bricks+" Bausteine)"})]}),y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-4",children:[y.jsx("div",{className:"flex flex-wrap rounded-xl overflow-hidden border border-slate-200",children:Object.entries(_d).map(([I,X])=>y.jsx("button",{onClick:()=>ke(I),title:X.hint,className:"px-3.5 py-2 text-sm font-semibold border-l border-slate-200 first:border-l-0 "+(D===I?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:X.label},I))}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",title:"Ansicht drehen",children:[y.jsx("button",{onClick:()=>nt(-Math.PI/12,0),title:"Nach links drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲"}),y.jsx("button",{onClick:()=>nt(Math.PI/12,0),title:"Nach rechts drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⟳"}),y.jsx("button",{onClick:()=>nt(0,10),title:"Höher / von oben",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬆︎"}),y.jsx("button",{onClick:()=>nt(0,-10),title:"Tiefer / auf Augenhöhe",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬇︎"}),y.jsx("button",{onClick:()=>V(I=>Math.max(.4,I*.85)),title:"Näher ran",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➕"}),y.jsx("button",{onClick:()=>V(I=>Math.min(3,I*1.18)),title:"Weiter weg",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➖"})]}),y.jsx("span",{className:"text-xs text-slate-400",children:"Echte 3D-Ansicht (Three.js): Perspektive wählen oder mit den Pfeilen drehen – die Draufsicht ist eine Perspektive davon."})]}),y.jsxs("div",{children:[y.jsx(vd,{plan:J,az:fe,el:Ge,zoom:G,routeIndex:Ce,marble:N&&(!J.network||Q==null||Q>=J.pieces.length),showTowers:!0,upto:Q}),y.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[y.jsx("span",{className:"text-xs font-semibold text-slate-600 shrink-0",children:"🏗️ Baustand:"}),y.jsx("input",{type:"range",min:0,max:J.pieces.length,value:Q??J.pieces.length,onChange:I=>oe(+I.target.value),className:"w-full max-w-md accent-slate-800"}),y.jsxs("span",{className:"text-xs text-slate-500 shrink-0",children:["Schritt ",Q??J.pieces.length," von ",J.pieces.length,Q!=null&&Q<J.pieces.length?" – Rest als Schatten":""]})]})]}),y.jsxs("div",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500",children:[y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#F5C400] align-middle"})," Bahnen & Kreuzung"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#E30613] align-middle"})," Kurven"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#0061A8] align-middle"})," Kehren & Kurvenrutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#008D36] align-middle"})," Rutschen & Wenderutschen"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#607D8B] align-middle"})," Tunneldach"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#90A4AE] align-middle"})," Start/Ziel"]}),y.jsxs("span",{children:[y.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 align-middle"})," Unterkonstruktion aus weißen Steinen"]}),J.network?y.jsxs("span",{children:[J.network.factory?"Orange zeigt die Weiche.":"Violett zeigt dein Druckteil."," Die Kugel folgt einem möglichen Weg. Tempo und Ausgang sind nicht vorhergesagt."]}):y.jsx("span",{children:"Die Animation zeigt den geplanten Weg. Im Tab „Physik“ kannst du einzelne Teile prüfen."})]})]}),J.network?y.jsxs("div",{className:"rounded-2xl bg-violet-50 p-5 text-sm",children:[y.jsxs("label",{className:"block font-bold mb-2",children:["Kugelweg ansehen",y.jsx("select",{className:"ml-2 border rounded p-1",value:Ce,onChange:I=>{at(Number(I.target.value)),oe(null),R(!0)},children:J.network.edges.map((I,X)=>y.jsxs("option",{value:X,children:["Start ",I.inlet," → Ziel ",I.outlet,J.pieces.some(Y=>Y.fork&&Y.goals.includes(I.outlet))?I.via||J.network.factory&&I.outlet===2?" · rechts":" · links":""]},X))})]}),J.used.switch>0&&y.jsx("p",{className:"my-2",children:"Orange markiert Weichen. Wähle ein Ziel, um die zugehörige Stellung in 3D zu sehen. Die Simulation nutzt eine feste Kurve mit Gefälle. Bitte den echten Anschluss und das Kippen am Modell prüfen."}),J.pieces.some(I=>I.openStart)&&y.jsxs("p",{className:"my-2 font-semibold",children:["Offene Starts ",J.pieces.filter(I=>I.openStart).map(I=>I.inlet).join(", ")," beginnen auf einer kurzen Geraden. Lege die Kugel mittig auf und schiebe sie in Fahrtrichtung an."]}),J.network.plates?y.jsxs("p",{children:["Lege ",J.network.plates," große Grundplatten mit den langen Kanten aneinander. Die Fläche misst ",J.bbox[2]," × ",J.bbox[3]," Noppen. Wähle einen der markierten Starts. Prüfe die Stützen vor dem Aufbau auf passende Steinform und Stabilität."]}):y.jsxs("p",{children:["Platzbedarf mit Rand: ",J.bbox[2]," × ",J.bbox[3]," Noppen. Starte die Kugel an einer Einlaufrutsche."]}),"Die Analyse findet ",J.network.edges.length," mögliche Verbindungen. Welche die Kugel nimmt, zeigt erst der echte Versuch.",J.network.factory?"":J.network.plates?"Für den einfachen Aufbau „Mehrstöckig“ abwählen.":"Zum Ausschließen unter „Mein Bestand“ das Minimum löschen und Maximum 0 setzen."]}):y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-2",children:"Höhenprofil"}),y.jsx(IC,{plan:J}),y.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Jeder grüne Punkt ist eine Rutsche: Die Kugel fällt dabei um eine Baustein-Höhe."})]}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-3",children:"🔍 Kugel-Check"}),y.jsxs("ul",{className:"space-y-2 text-sm",children:[J.network?y.jsxs("li",{children:["Entwurf mit ",J.network.outputs," Ausläufen. Bitte prüfe die Anschlüsse, die Stützen und den Kugellauf am echten Modell."]}):y.jsxs(y.Fragment,{children:[y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Die Bahn führt stetig abwärts, von Ebene ",J.startLevel," bis Ebene 0. Die Kugel muss nie bergauf."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Alle ",J.stats.trackUsed," Bahnelemente + Start und Ziel ",z?"passen komplett in euer Set ("+(((j=tn[z.set])==null?void 0:j.label)||"")+")":"stammen aus eurem Bestand, nichts fehlt","."]})]}),y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die belegten Rasterfelder wurden bei der Planung geprüft. Den Kugellauf kannst du bei generierten Bahnen unter „Bahn prüfen“ testen."})]}),J.stats.crossings>0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"🤩"}),y.jsxs("span",{children:["Die gesamte Bahn hat ",J.stats.crossings," Überführungen. Die Anzahl je Fahrt hängt vom gewählten Weg ab."]})]}):null,J.maxFlat>24?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Längere flache Strecke (",Math.round(J.maxFlat)," Noppen ohne Gefälle): Die Kugel wird dort sichtbar langsamer. Wenn ihr mehr Schwung wollt, baut an der Stelle eine Extra-Rutsche ein."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsx("span",{children:"Die flachen Zwischenstrecken sind kurz genug, damit die Kugel gut in Schwung bleibt."})]}),(se=J.checks)!=null&&se.ok?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Automatisch nachgerechnet: Alle ",J.pieces.length," Teile schließen lückenlos aneinander an, keines kollidiert, und die Kugel kommt genau auf Ebene 0 an."]})]}):null]}),J.supports?y.jsxs("li",{children:[J.bricks," Stützsteine sind nach Format eingeplant. Den lagenweisen Aufbau findest du unter „Schritt für Schritt“."]}):Be.bricks>0&&J.bricks>Be.bricks?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"⚠️"}),y.jsxs("span",{children:["Für die Stütztürme braucht ihr ca. ",J.bricks," Bausteine, im Set sind ",Be.bricks,". Ergänzt einfach mit euren übrigen Duplo-Steinen."]})]}):Be.bricks===0?y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"ℹ️"}),y.jsxs("span",{children:["Für die ",J.towers.length," Stütztürme braucht ihr ca. ",J.bricks," Bausteine: Nutzt dafür eure vorhandenen Klemmbausteine (Duplo)."]})]}):y.jsxs("li",{className:"flex gap-2",children:[y.jsx("span",{children:"✅"}),y.jsxs("span",{children:["Stütztürme: ca. ",J.bricks," von ",Be.bricks," Bausteinen werden gebraucht."]})]})]}),z?null:y.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",children:[y.jsx("span",{className:"text-sm font-semibold mr-1",children:"Habt ihr sie gebaut? Wie war sie?"}),y.jsx("button",{onClick:()=>Ke("ok"),className:"rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2",children:"🏆 Läuft super!"}),y.jsx("button",{onClick:()=>Ke("fix"),className:"rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-4 py-2",children:"🔧 Muss umgebaut werden"})]})]}),y.jsx("div",{className:"bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed",children:J.supports?y.jsx(y.Fragment,{children:"Prüfe beim Aufbau die Verbindung der Platten, die Auflage des Druckteils und die Standfestigkeit hoher Stützen."}):y.jsxs(y.Fragment,{children:[y.jsx("b",{children:"Tipp zum Bauen:"})," Legt zuerst die Grundplatte(n) oder baut frei auf dem Tisch. Die weißen Türme im Plan zeigen, wo Stütztürme stehen (Zahl = Höhe in Bausteinen). Rutscht eine Bahn unter einer anderen hindurch, steht der Turm etwas versetzt daneben. Und: Der Plan ist ein Vorschlag, wenn etwas nicht sofort klappt, darf die Bahn ruhig leicht abweichen, Hauptsache, die Kugel rollt!"]})})]}):null,P==="models"?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"📖 Fertige Bauanleitungen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-2",children:"Feste Modelle zum Nachbauen – ganz ohne Würfeln. Wählt eine Anleitung aus, seht euch das fertige Bauwerk in der 3D-Ansicht an und baut es Schritt für Schritt nach."}),y.jsxs("p",{className:"text-xs text-slate-500 leading-relaxed",children:["Die ",y.jsx("b",{children:"offiziellen Original-Anleitungen von Hubelino"})," (PDFs zu allen Sets) findet ihr auf"," ",y.jsx("a",{href:"https://www.hubelino.de/anleitungen/",target:"_blank",rel:"noreferrer",className:"text-sky-700 underline",children:"hubelino.de/anleitungen"}),". Sie sind urheberrechtlich geschützt und werden deshalb hier verlinkt statt kopiert. Die Modelle unten sind eigene Entwürfe im Hubelino-Stil mit denselben Teile-Farben wie im Generator."]})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:Ye.map(({model:I,plan:X})=>{var Y,ue,Se,F;return y.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-col",children:[y.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[y.jsx("span",{className:"font-bold",children:I.name}),X.ok?y.jsx(Sd,{v:X.stats.diff,label:"Schwierigkeit"}):null,z&&z.id===I.id?y.jsx(Ut,{tone:"bg-emerald-100 text-emerald-700",children:"geöffnet"}):null]}),y.jsx("p",{className:"text-xs text-slate-500 mb-2",children:I.desc}),X.ok?y.jsxs(y.Fragment,{children:[y.jsx(vd,{plan:X,mini:!0,az:.61,el:32,zoom:1.15,marble:!1,showTowers:!0}),y.jsxs("div",{className:"flex flex-wrap gap-1.5 my-2 text-[11px]",children:[y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:[X.pieces.length," Bauteile"]}),y.jsxs(Ut,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",X.startLevel]}),X.stats.crossings>0?y.jsxs(Ut,{tone:"bg-purple-100 text-purple-700",children:[X.stats.crossings,"× Über-/Unterführung"]}):null,X.tun>0?y.jsxs(Ut,{tone:"bg-blue-100 text-blue-700",children:[X.tun," Tunnel"]}):null,(Y=X.checks)!=null&&Y.ok?y.jsx(Ut,{tone:"bg-emerald-100 text-emerald-700",children:"✅ geprüft"}):null]}),(Se=(ue=X.checks)==null?void 0:ue.warnings)!=null&&Se.length?y.jsxs("p",{className:"text-[11px] text-amber-600 mb-2",children:["⚠ ",X.checks.warnings[0]]}):null,y.jsxs("div",{className:"text-xs text-slate-400 mb-2",children:["Passt in: ",(F=tn[I.set])==null?void 0:F.label]}),y.jsx("button",{onClick:()=>{ce(I.id),A("plan")},className:"mt-auto rounded-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-4 py-2",children:"▶ Anleitung ansehen"})]}):y.jsxs("p",{className:"text-sm text-red-500",children:["⚠️ ",X.error]})]},I.id)})})]}):null,P==="steps"&&J.ok?y.jsxs("div",{className:"space-y-5",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-2",children:["So baut ihr die „",J.name,"“"]}),y.jsxs("ol",{className:"list-decimal ml-5 text-sm space-y-1 text-slate-600",children:[y.jsx("li",{children:"Sucht euch die Teile aus der Stückliste zusammen (Tab Stückliste)."}),y.jsx("li",{children:(ae=J.network)!=null&&ae.plates?"Baut von unten nach oben. Setzt tragende Tunneldächer vor den darauf stehenden Stützen ein. Verbindet dann die oberen Einläufe. Lasst unter den Brücken Platz für die unteren Rinnen.":J.network?"Baut die Ausläufe mit Zielen. Setzt das Druckteil dazwischen und stützt die Einlaufrutschen ab.":"Baut zuerst alle Stütztürme. Steckt dann die Bahnelemente der Reihe nach, vom Start zum Ziel."}),y.jsx("li",{children:"Die Positionsangabe zeigt, wo das Teil liegt: Spalte = Buchstabe (von links), Reihe = Zahl (von oben). Klickt eine Schritt-Karte an, dann zeigt die 3D-Ansicht oben das Teil orange hervorgehoben und die bisher gebaute Bahn."}),!J.network&&y.jsx("li",{children:"Zuletzt Tunneldächer aufstecken, Kugel aufs Startstück, los geht's!"})]})]}),J.supports&&y.jsx(x1,{plan:J}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[y.jsxs("h3",{className:"font-bold",children:["3D-Ansicht – Schritt ",Math.min(Ae,J.pieces.length-1)+1," von ",J.pieces.length]}),y.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:[y.jsx("button",{onClick:()=>ze(I=>Math.max(0,I-1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲ Zurück"}),y.jsx("button",{onClick:()=>ze(I=>Math.min(J.pieces.length-1,I+1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"Weiter ⟳"})]})]}),y.jsx(vd,{plan:J,upto:Math.min(Ae,J.pieces.length-1),hl:Math.min(Ae,J.pieces.length-1),az:.61,el:30,zoom:1,marble:!1,showTowers:!0}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Orange: das Teil aus dem gewählten Schritt. Halbtransparent: Rest der Bahn, der noch fehlt."})]}),!J.supports&&y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Phase 1: Stütztürme (",J.towers.length," Stück, ca. ",J.bricks," Bausteine)"]}),y.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:J.towers.map((I,X)=>y.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm",children:[y.jsxs("span",{className:"font-bold text-amber-700",children:[X+1,"."]}),y.jsxs("span",{children:["Turm aus ",y.jsx("b",{children:I.h})," Bausteinen bei ",y.jsx("b",{children:G0(I.cell)})]}),I.shifted?y.jsx("span",{className:"text-xs text-red-500 font-semibold",children:"⚠ läuft Bahn drunter: versetzen"}):null]},X))}),y.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Tipp: Türme aus 2×2 oder 2×4 Steinen, oben eine flache Auflagefläche. Bei langen Bahnen mittig einen Extra-Stein, wenn etwas wackelt."})]}),y.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:J.pieces.map((I,X)=>{var ie,de;const Y=X+1,ue=I.k==="start"||I.k==="end"?So.start:I.def.color||So[I.k],Se=I.k==="start",F=I.k==="end";return y.jsxs("div",{onClick:()=>ze(X),className:"bg-white rounded-2xl shadow p-4 cursor-pointer transition "+(Ae===X?"ring-2 ring-orange-400":"hover:shadow-md"),children:[y.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[y.jsx("span",{className:"w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0",children:Y}),y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm shrink-0",style:{background:ue}}),y.jsxs("span",{className:"font-bold text-sm",children:[I.label&&I.label+" · ",Se?"Startstück auf den höchsten Turm":F?"Zielstück: Kugel fängt hier":"1× "+I.def.name+" ("+I.def.size+")"]})]}),y.jsxs("div",{className:"text-xs text-slate-600 space-y-0.5",children:[y.jsxs("div",{children:["📍 Position",(ie=J.network)!=null&&ie.plates?" (links oben)":"",": ",y.jsx("b",{children:G0((de=J.network)!=null&&de.plates?[I.bx,I.by]:[I.ox,I.oy])})]}),F?null:y.jsxs("div",{children:["🧭 Ausrichtung: ",y.jsx("b",{children:LC[I.dir]})]}),y.jsxs("div",{children:["📶 Ebene: ",y.jsx("b",{children:I.base&&!I.factory?"Druckteil auf Ebene "+I.base:I.drop?I.level+" → "+(I.level-I.drop):""+I.level})]}),I.fork&&y.jsxs("div",{children:["Links zu Ziel ",I.goals[0]," · rechts zu Ziel ",I.goals[1]]}),I.tunnel?y.jsxs("div",{className:"text-blue-700 font-semibold",children:[I.bearing?"Tragendes Dach":"Tunneldach",I.shift?" · aus der Mitte "+Math.abs(I.shift)+" Noppen "+(I.shift>0?"in":"gegen")+" Fahrtrichtung":" · mittig"]}):null]})]},X)})})]}):null,P==="parts"&&J.ok?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsxs("h3",{className:"font-bold mb-3",children:["Stückliste für die „",J.name,"“"]}),z?y.jsxs("p",{className:"text-xs text-slate-500 mb-2",children:["Das Modell passt komplett in: ",y.jsx("b",{children:(ge=tn[z.set])==null?void 0:ge.label})]}):null,y.jsxs("table",{className:"w-full text-sm",children:[y.jsx("thead",{children:y.jsxs("tr",{className:"text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100",children:[y.jsx("th",{className:"py-2",children:"Teil"}),y.jsx("th",{className:"py-2",children:"Größe"}),y.jsx("th",{className:"py-2 text-center",children:"gebraucht"}),y.jsx("th",{className:"py-2 text-center",children:z?"im Set":"im Bestand"}),y.jsx("th",{className:"py-2"})]})}),y.jsx("tbody",{children:(z?Sf:v).map(I=>{const X=I.inv==="bricks",Y=I.inv==="kugeln",ue=X?J.bricks:Y?1:I.inv==="tunnel"?J.tun:me(I.inv),Se=X&&J.supports?Math.min(Be.bricks,Object.values(J.supports.stock).reduce((de,_e)=>de+_e,0)-J.supports.stock.tiles):Be[I.inv]||0;if(!(ue>0||!X&&!Y))return null;const ie=X&&Se===0||Se>=ue;return y.jsxs("tr",{className:"border-b border-slate-50",children:[y.jsxs("td",{className:"py-2 flex items-center gap-2",children:[y.jsx("span",{className:"w-3.5 h-3.5 rounded-sm border border-slate-300",style:{background:I.color}}),I.name]}),y.jsx("td",{className:"py-2 text-slate-500",children:I.size}),y.jsx("td",{className:"py-2 text-center font-bold",children:X?"ca. "+ue:ue}),y.jsx("td",{className:"py-2 text-center text-slate-500",children:Se===0?X?"0 (Duplo ergänzen)":"0":Se}),y.jsx("td",{className:"py-2 text-center",children:ie?"✅":"⚠️"})]},I.inv)})})]}),J.supports&&y.jsx(g1,{supports:J.supports}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Legt alle Teile bereit, bevor ihr anfangt: Dann geht das Bauen viel schneller. Die Kugeln sind natürlich nur zum Spielen, nicht zum Verbauen. 😉"})]}):null,P==="inv"?y.jsxs("div",{className:"space-y-4",children:[y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Was habt ihr zu Hause?"}),y.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Wählt alle vorhandenen Sets aus. Mit Plus und Minus stellt ihr die Anzahl pro Set ein. Eigene Druckteile werden separat gezählt."}),y.jsx(yg,{...u,inline:!0})]}),y.jsx(oC,{simulate:I=>{w(I),A("physics")},parts:d,update:I=>{h(X=>X.map(Y=>Y.id===I.id?I:Y)),ce(null)},test:I=>{p(X=>({...X,[I]:{min:1,max:1}})),ce(null),A("plan")},save:I=>{h(X=>[...X,I]),w(I.id),f(a,{...o,[I.id]:1}),ce(null)},remove:I=>{const X={...o},Y={...g};delete X[I],delete Y[I],h(d.filter(ue=>ue.id!==I)),f(a,X),p(Y),ce(null)}}),y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx(lC,{rows:v,inv:c,limits:g,plan:xt,onStock:I=>{f(a,i_(a,I,o))},onLimits:I=>{p(I),ce(null)}}),y.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Hinweis: Die Set-Vorlagen sind die Kugelbahn-Sets von hubelino.de, Stückzahlen aus den Set-Inhaltsangaben des Herstellers. Die kurze, mittlere und lange Bahn entspricht dabei der 4er-, 8er- und 16er-Bahn. Weichen stehen in „Mehrstöckig“ zur Verfügung. Originaltrichter, Katapulte, Schwingen, Wippen und Kugelpumpen sind noch nicht integriert. Wenn euer Set anders aussieht (z.B. das neuere pi-System mit anderen Bahnelementen), stellt die Zahlen einfach um. Bei Bausteinen zählt: Jeder Klemmbaustein zählt, auch Duplo von anderen Marken."})]})]}):null,P==="hist"?y.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[y.jsx("h3",{className:"font-bold mb-1",children:"Eure gebauten Bahnen"}),y.jsx("p",{className:"text-sm text-slate-600 mb-4",children:"Nach dem Bauen könnt ihr im Bauplan-Tab bewerten, dann landet die Bahn hier. Der Code benötigt denselben Bestand und dieselben Vorgaben."}),ne.length===0?y.jsx("p",{className:"text-sm text-slate-400",children:"Noch nichts gebaut. Los geht's mit „Neue Bahn“! 🎲"}):y.jsx("div",{className:"space-y-2",children:ne.map((I,X)=>{var Y;return y.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 px-4 py-3",children:[y.jsx("span",{className:"text-lg",children:I.verdict==="ok"?"🏆":"🔧"}),y.jsxs("div",{className:"flex-1 min-w-[140px]",children:[y.jsxs("div",{className:"font-bold text-sm",children:["„",I.name,"“"]}),y.jsxs("div",{className:"text-xs text-slate-400",children:[((Y=_f[I.size])==null?void 0:Y.label)||I.size," · Code ",y.jsx("span",{className:"font-mono",children:I.seed})," · ",new Date(I.ts).toLocaleDateString("de-DE")]})]}),y.jsx("button",{onClick:()=>{I.inv&&(h(I.parts||[]),l(ug(I)),p(I.limits||{})),S(!!I.multi),i(I.size),s(I.style||"gemischt"),M(I.seed),ce(null),A("plan")},className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3.5 py-2",children:"Nochmal bauen"})]},X)})})]}):null,y.jsx("footer",{className:"text-center text-xs text-slate-400 pt-2 pb-6",children:"Inoffizielles Fan-Tool für Kugelbahn-Fans. Hubelino ist eine Marke der Hubelino GmbH, dieses Tool steht in keiner Verbindung dazu. Alle Pläne sind Vorschläge: Stütztürme immer so bauen, dass nichts kippen kann."})]})})}class OC extends wh.Component{constructor(){super(...arguments);Ho(this,"state",{failed:!1,temporary:!1})}static getDerivedStateFromError(){return{failed:!0}}render(){const{failed:n,temporary:i}=this.state;return n?y.jsxs("main",{role:"alert",className:"p-6 max-w-xl mx-auto",children:[y.jsx("h1",{className:"text-xl font-bold",children:"Der Generator konnte nicht starten."}),y.jsx("p",{className:"my-3",children:"Lade die Seite erneut oder teste den Generator ohne deine gespeicherten Einstellungen."}),y.jsx("button",{className:"underline mr-4",onClick:()=>location.reload(),children:"Neu laden"}),!i&&y.jsx("button",{className:"underline",onClick:()=>this.setState({failed:!1,temporary:!0}),children:"Temporär starten"})]}):y.jsxs(y.Fragment,{children:[i&&y.jsx("p",{className:"p-3 bg-amber-100",children:"Temporäre Sitzung. Einstellungen werden nicht gespeichert. Lade die Seite neu, um deinen bisherigen Bestand zu öffnen."}),y.jsx(FC,{temporary:i})]})}}t_(document.getElementById("root")).render(y.jsx(OC,{}));
