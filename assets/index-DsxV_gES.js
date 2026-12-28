(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();function oS(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var M0={exports:{}},Dc={},E0={exports:{}},Je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ao=Symbol.for("react.element"),lS=Symbol.for("react.portal"),cS=Symbol.for("react.fragment"),uS=Symbol.for("react.strict_mode"),dS=Symbol.for("react.profiler"),fS=Symbol.for("react.provider"),hS=Symbol.for("react.context"),pS=Symbol.for("react.forward_ref"),mS=Symbol.for("react.suspense"),gS=Symbol.for("react.memo"),xS=Symbol.for("react.lazy"),Bp=Symbol.iterator;function _S(t){return t===null||typeof t!="object"?null:(t=Bp&&t[Bp]||t["@@iterator"],typeof t=="function"?t:null)}var w0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b0=Object.assign,T0={};function da(t,e,n){this.props=t,this.context=e,this.refs=T0,this.updater=n||w0}da.prototype.isReactComponent={};da.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};da.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function A0(){}A0.prototype=da.prototype;function lh(t,e,n){this.props=t,this.context=e,this.refs=T0,this.updater=n||w0}var ch=lh.prototype=new A0;ch.constructor=lh;b0(ch,da.prototype);ch.isPureReactComponent=!0;var zp=Array.isArray,R0=Object.prototype.hasOwnProperty,uh={current:null},C0={key:!0,ref:!0,__self:!0,__source:!0};function P0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)R0.call(e,i)&&!C0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Ao,type:t,key:s,ref:a,props:r,_owner:uh.current}}function vS(t,e){return{$$typeof:Ao,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function dh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ao}function SS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Hp=/\/+/g;function eu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?SS(""+t.key):e.toString(36)}function Cl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Ao:case lS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+eu(a,0):i,zp(r)?(n="",t!=null&&(n=t.replace(Hp,"$&/")+"/"),Cl(r,e,n,"",function(c){return c})):r!=null&&(dh(r)&&(r=vS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Hp,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",zp(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+eu(s,o);a+=Cl(s,e,n,l,r)}else if(l=_S(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+eu(s,o++),a+=Cl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function ko(t,e,n){if(t==null)return t;var i=[],r=0;return Cl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function yS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var vn={current:null},Pl={transition:null},MS={ReactCurrentDispatcher:vn,ReactCurrentBatchConfig:Pl,ReactCurrentOwner:uh};function N0(){throw Error("act(...) is not supported in production builds of React.")}Je.Children={map:ko,forEach:function(t,e,n){ko(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ko(t,function(){e++}),e},toArray:function(t){return ko(t,function(e){return e})||[]},only:function(t){if(!dh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Je.Component=da;Je.Fragment=cS;Je.Profiler=dS;Je.PureComponent=lh;Je.StrictMode=uS;Je.Suspense=mS;Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=MS;Je.act=N0;Je.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=b0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=uh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)R0.call(e,l)&&!C0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Ao,type:t.type,key:r,ref:s,props:i,_owner:a}};Je.createContext=function(t){return t={$$typeof:hS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:fS,_context:t},t.Consumer=t};Je.createElement=P0;Je.createFactory=function(t){var e=P0.bind(null,t);return e.type=t,e};Je.createRef=function(){return{current:null}};Je.forwardRef=function(t){return{$$typeof:pS,render:t}};Je.isValidElement=dh;Je.lazy=function(t){return{$$typeof:xS,_payload:{_status:-1,_result:t},_init:yS}};Je.memo=function(t,e){return{$$typeof:gS,type:t,compare:e===void 0?null:e}};Je.startTransition=function(t){var e=Pl.transition;Pl.transition={};try{t()}finally{Pl.transition=e}};Je.unstable_act=N0;Je.useCallback=function(t,e){return vn.current.useCallback(t,e)};Je.useContext=function(t){return vn.current.useContext(t)};Je.useDebugValue=function(){};Je.useDeferredValue=function(t){return vn.current.useDeferredValue(t)};Je.useEffect=function(t,e){return vn.current.useEffect(t,e)};Je.useId=function(){return vn.current.useId()};Je.useImperativeHandle=function(t,e,n){return vn.current.useImperativeHandle(t,e,n)};Je.useInsertionEffect=function(t,e){return vn.current.useInsertionEffect(t,e)};Je.useLayoutEffect=function(t,e){return vn.current.useLayoutEffect(t,e)};Je.useMemo=function(t,e){return vn.current.useMemo(t,e)};Je.useReducer=function(t,e,n){return vn.current.useReducer(t,e,n)};Je.useRef=function(t){return vn.current.useRef(t)};Je.useState=function(t){return vn.current.useState(t)};Je.useSyncExternalStore=function(t,e,n){return vn.current.useSyncExternalStore(t,e,n)};Je.useTransition=function(){return vn.current.useTransition()};Je.version="18.3.1";E0.exports=Je;var me=E0.exports;const ES=oS(me);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wS=me,bS=Symbol.for("react.element"),TS=Symbol.for("react.fragment"),AS=Object.prototype.hasOwnProperty,RS=wS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,CS={key:!0,ref:!0,__self:!0,__source:!0};function D0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)AS.call(e,i)&&!CS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:bS,type:t,key:s,ref:a,props:r,_owner:RS.current}}Dc.Fragment=TS;Dc.jsx=D0;Dc.jsxs=D0;M0.exports=Dc;var M=M0.exports,L0={exports:{}},Gn={},I0={exports:{}},U0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(B,V){var W=B.length;B.push(V);e:for(;0<W;){var $=W-1>>>1,te=B[$];if(0<r(te,V))B[$]=V,B[W]=te,W=$;else break e}}function n(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var V=B[0],W=B.pop();if(W!==V){B[0]=W;e:for(var $=0,te=B.length,re=te>>>1;$<re;){var X=2*($+1)-1,se=B[X],ie=X+1,he=B[ie];if(0>r(se,W))ie<te&&0>r(he,se)?(B[$]=he,B[ie]=W,$=ie):(B[$]=se,B[X]=W,$=X);else if(ie<te&&0>r(he,W))B[$]=he,B[ie]=W,$=ie;else break e}}return V}function r(B,V){var W=B.sortIndex-V.sortIndex;return W!==0?W:B.id-V.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],d=1,u=null,f=3,h=!1,m=!1,S=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(B){for(var V=n(c);V!==null;){if(V.callback===null)i(c);else if(V.startTime<=B)i(c),V.sortIndex=V.expirationTime,e(l,V);else break;V=n(c)}}function y(B){if(S=!1,_(B),!m)if(n(l)!==null)m=!0,F(b);else{var V=n(c);V!==null&&z(y,V.startTime-B)}}function b(B,V){m=!1,S&&(S=!1,p(E),E=-1),h=!0;var W=f;try{for(_(V),u=n(l);u!==null&&(!(u.expirationTime>V)||B&&!N());){var $=u.callback;if(typeof $=="function"){u.callback=null,f=u.priorityLevel;var te=$(u.expirationTime<=V);V=t.unstable_now(),typeof te=="function"?u.callback=te:u===n(l)&&i(l),_(V)}else i(l);u=n(l)}if(u!==null)var re=!0;else{var X=n(c);X!==null&&z(y,X.startTime-V),re=!1}return re}finally{u=null,f=W,h=!1}}var w=!1,v=null,E=-1,P=5,A=-1;function N(){return!(t.unstable_now()-A<P)}function C(){if(v!==null){var B=t.unstable_now();A=B;var V=!0;try{V=v(!0,B)}finally{V?I():(w=!1,v=null)}}else w=!1}var I;if(typeof x=="function")I=function(){x(C)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,H=O.port2;O.port1.onmessage=C,I=function(){H.postMessage(null)}}else I=function(){g(C,0)};function F(B){v=B,w||(w=!0,I())}function z(B,V){E=g(function(){B(t.unstable_now())},V)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_continueExecution=function(){m||h||(m=!0,F(b))},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(B){switch(f){case 1:case 2:case 3:var V=3;break;default:V=f}var W=f;f=V;try{return B()}finally{f=W}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(B,V){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var W=f;f=B;try{return V()}finally{f=W}},t.unstable_scheduleCallback=function(B,V,W){var $=t.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?$+W:$):W=$,B){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=W+te,B={id:d++,callback:V,priorityLevel:B,startTime:W,expirationTime:te,sortIndex:-1},W>$?(B.sortIndex=W,e(c,B),n(l)===null&&B===n(c)&&(S?(p(E),E=-1):S=!0,z(y,W-$))):(B.sortIndex=te,e(l,B),m||h||(m=!0,F(b))),B},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(B){var V=f;return function(){var W=f;f=V;try{return B.apply(this,arguments)}finally{f=W}}}})(U0);I0.exports=U0;var PS=I0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var NS=me,zn=PS;function de(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var F0=new Set,Za={};function ls(t,e){Js(t,e),Js(t+"Capture",e)}function Js(t,e){for(Za[t]=e,t=0;t<e.length;t++)F0.add(e[t])}var $i=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dd=Object.prototype.hasOwnProperty,DS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Gp={},Vp={};function LS(t){return dd.call(Vp,t)?!0:dd.call(Gp,t)?!1:DS.test(t)?Vp[t]=!0:(Gp[t]=!0,!1)}function IS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function US(t,e,n,i){if(e===null||typeof e>"u"||IS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Sn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var rn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){rn[t]=new Sn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];rn[e]=new Sn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){rn[t]=new Sn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){rn[t]=new Sn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){rn[t]=new Sn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){rn[t]=new Sn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){rn[t]=new Sn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){rn[t]=new Sn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){rn[t]=new Sn(t,5,!1,t.toLowerCase(),null,!1,!1)});var fh=/[\-:]([a-z])/g;function hh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(fh,hh);rn[e]=new Sn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(fh,hh);rn[e]=new Sn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(fh,hh);rn[e]=new Sn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){rn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!1,!1)});rn.xlinkHref=new Sn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){rn[t]=new Sn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ph(t,e,n,i){var r=rn.hasOwnProperty(e)?rn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(US(e,n,r,i)&&(n=null),i||r===null?LS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Qi=NS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Oo=Symbol.for("react.element"),Rs=Symbol.for("react.portal"),Cs=Symbol.for("react.fragment"),mh=Symbol.for("react.strict_mode"),fd=Symbol.for("react.profiler"),k0=Symbol.for("react.provider"),O0=Symbol.for("react.context"),gh=Symbol.for("react.forward_ref"),hd=Symbol.for("react.suspense"),pd=Symbol.for("react.suspense_list"),xh=Symbol.for("react.memo"),ar=Symbol.for("react.lazy"),B0=Symbol.for("react.offscreen"),Wp=Symbol.iterator;function xa(t){return t===null||typeof t!="object"?null:(t=Wp&&t[Wp]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Object.assign,tu;function Da(t){if(tu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);tu=e&&e[1]||""}return`
`+tu+t}var nu=!1;function iu(t,e){if(!t||nu)return"";nu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{nu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Da(t):""}function FS(t){switch(t.tag){case 5:return Da(t.type);case 16:return Da("Lazy");case 13:return Da("Suspense");case 19:return Da("SuspenseList");case 0:case 2:case 15:return t=iu(t.type,!1),t;case 11:return t=iu(t.type.render,!1),t;case 1:return t=iu(t.type,!0),t;default:return""}}function md(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Cs:return"Fragment";case Rs:return"Portal";case fd:return"Profiler";case mh:return"StrictMode";case hd:return"Suspense";case pd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case O0:return(t.displayName||"Context")+".Consumer";case k0:return(t._context.displayName||"Context")+".Provider";case gh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xh:return e=t.displayName||null,e!==null?e:md(t.type)||"Memo";case ar:e=t._payload,t=t._init;try{return md(t(e))}catch{}}return null}function kS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return md(e);case 8:return e===mh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function wr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function z0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function OS(t){var e=z0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Bo(t){t._valueTracker||(t._valueTracker=OS(t))}function H0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=z0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Jl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gd(t,e){var n=e.checked;return Nt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function jp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=wr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function G0(t,e){e=e.checked,e!=null&&ph(t,"checked",e,!1)}function xd(t,e){G0(t,e);var n=wr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?_d(t,e.type,n):e.hasOwnProperty("defaultValue")&&_d(t,e.type,wr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Xp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function _d(t,e,n){(e!=="number"||Jl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var La=Array.isArray;function Gs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+wr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function vd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(de(91));return Nt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Kp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(de(92));if(La(n)){if(1<n.length)throw Error(de(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:wr(n)}}function V0(t,e){var n=wr(e.value),i=wr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function $p(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function W0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Sd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?W0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var zo,j0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(zo=zo||document.createElement("div"),zo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=zo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ja(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var za={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},BS=["Webkit","ms","Moz","O"];Object.keys(za).forEach(function(t){BS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),za[e]=za[t]})});function X0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||za.hasOwnProperty(t)&&za[t]?(""+e).trim():e+"px"}function K0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=X0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var zS=Nt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function yd(t,e){if(e){if(zS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(de(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(de(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(de(61))}if(e.style!=null&&typeof e.style!="object")throw Error(de(62))}}function Md(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ed=null;function _h(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var wd=null,Vs=null,Ws=null;function Yp(t){if(t=Po(t)){if(typeof wd!="function")throw Error(de(280));var e=t.stateNode;e&&(e=kc(e),wd(t.stateNode,t.type,e))}}function $0(t){Vs?Ws?Ws.push(t):Ws=[t]:Vs=t}function Y0(){if(Vs){var t=Vs,e=Ws;if(Ws=Vs=null,Yp(t),e)for(t=0;t<e.length;t++)Yp(e[t])}}function q0(t,e){return t(e)}function Z0(){}var ru=!1;function J0(t,e,n){if(ru)return t(e,n);ru=!0;try{return q0(t,e,n)}finally{ru=!1,(Vs!==null||Ws!==null)&&(Z0(),Y0())}}function Qa(t,e){var n=t.stateNode;if(n===null)return null;var i=kc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(de(231,e,typeof n));return n}var bd=!1;if($i)try{var _a={};Object.defineProperty(_a,"passive",{get:function(){bd=!0}}),window.addEventListener("test",_a,_a),window.removeEventListener("test",_a,_a)}catch{bd=!1}function HS(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var Ha=!1,Ql=null,ec=!1,Td=null,GS={onError:function(t){Ha=!0,Ql=t}};function VS(t,e,n,i,r,s,a,o,l){Ha=!1,Ql=null,HS.apply(GS,arguments)}function WS(t,e,n,i,r,s,a,o,l){if(VS.apply(this,arguments),Ha){if(Ha){var c=Ql;Ha=!1,Ql=null}else throw Error(de(198));ec||(ec=!0,Td=c)}}function cs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Q0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function qp(t){if(cs(t)!==t)throw Error(de(188))}function jS(t){var e=t.alternate;if(!e){if(e=cs(t),e===null)throw Error(de(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return qp(r),t;if(s===i)return qp(r),e;s=s.sibling}throw Error(de(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(de(189))}}if(n.alternate!==i)throw Error(de(190))}if(n.tag!==3)throw Error(de(188));return n.stateNode.current===n?t:e}function ex(t){return t=jS(t),t!==null?tx(t):null}function tx(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=tx(t);if(e!==null)return e;t=t.sibling}return null}var nx=zn.unstable_scheduleCallback,Zp=zn.unstable_cancelCallback,XS=zn.unstable_shouldYield,KS=zn.unstable_requestPaint,Ut=zn.unstable_now,$S=zn.unstable_getCurrentPriorityLevel,vh=zn.unstable_ImmediatePriority,ix=zn.unstable_UserBlockingPriority,tc=zn.unstable_NormalPriority,YS=zn.unstable_LowPriority,rx=zn.unstable_IdlePriority,Lc=null,bi=null;function qS(t){if(bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Lc,t,void 0,(t.current.flags&128)===128)}catch{}}var ui=Math.clz32?Math.clz32:QS,ZS=Math.log,JS=Math.LN2;function QS(t){return t>>>=0,t===0?32:31-(ZS(t)/JS|0)|0}var Ho=64,Go=4194304;function Ia(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function nc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Ia(o):(s&=a,s!==0&&(i=Ia(s)))}else a=n&~r,a!==0?i=Ia(a):s!==0&&(i=Ia(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-ui(e),r=1<<n,i|=t[n],e&=~r;return i}function ey(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ty(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-ui(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=ey(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Ad(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function sx(){var t=Ho;return Ho<<=1,!(Ho&4194240)&&(Ho=64),t}function su(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ro(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ui(e),t[e]=n}function ny(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-ui(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Sh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-ui(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ht=0;function ax(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var ox,yh,lx,cx,ux,Rd=!1,Vo=[],pr=null,mr=null,gr=null,eo=new Map,to=new Map,lr=[],iy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jp(t,e){switch(t){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":eo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":to.delete(e.pointerId)}}function va(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Po(e),e!==null&&yh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function ry(t,e,n,i,r){switch(e){case"focusin":return pr=va(pr,t,e,n,i,r),!0;case"dragenter":return mr=va(mr,t,e,n,i,r),!0;case"mouseover":return gr=va(gr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return eo.set(s,va(eo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,to.set(s,va(to.get(s)||null,t,e,n,i,r)),!0}return!1}function dx(t){var e=Wr(t.target);if(e!==null){var n=cs(e);if(n!==null){if(e=n.tag,e===13){if(e=Q0(n),e!==null){t.blockedOn=e,ux(t.priority,function(){lx(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Cd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ed=i,n.target.dispatchEvent(i),Ed=null}else return e=Po(n),e!==null&&yh(e),t.blockedOn=n,!1;e.shift()}return!0}function Qp(t,e,n){Nl(t)&&n.delete(e)}function sy(){Rd=!1,pr!==null&&Nl(pr)&&(pr=null),mr!==null&&Nl(mr)&&(mr=null),gr!==null&&Nl(gr)&&(gr=null),eo.forEach(Qp),to.forEach(Qp)}function Sa(t,e){t.blockedOn===e&&(t.blockedOn=null,Rd||(Rd=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,sy)))}function no(t){function e(r){return Sa(r,t)}if(0<Vo.length){Sa(Vo[0],t);for(var n=1;n<Vo.length;n++){var i=Vo[n];i.blockedOn===t&&(i.blockedOn=null)}}for(pr!==null&&Sa(pr,t),mr!==null&&Sa(mr,t),gr!==null&&Sa(gr,t),eo.forEach(e),to.forEach(e),n=0;n<lr.length;n++)i=lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<lr.length&&(n=lr[0],n.blockedOn===null);)dx(n),n.blockedOn===null&&lr.shift()}var js=Qi.ReactCurrentBatchConfig,ic=!0;function ay(t,e,n,i){var r=ht,s=js.transition;js.transition=null;try{ht=1,Mh(t,e,n,i)}finally{ht=r,js.transition=s}}function oy(t,e,n,i){var r=ht,s=js.transition;js.transition=null;try{ht=4,Mh(t,e,n,i)}finally{ht=r,js.transition=s}}function Mh(t,e,n,i){if(ic){var r=Cd(t,e,n,i);if(r===null)mu(t,e,i,rc,n),Jp(t,i);else if(ry(r,t,e,n,i))i.stopPropagation();else if(Jp(t,i),e&4&&-1<iy.indexOf(t)){for(;r!==null;){var s=Po(r);if(s!==null&&ox(s),s=Cd(t,e,n,i),s===null&&mu(t,e,i,rc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else mu(t,e,i,null,n)}}var rc=null;function Cd(t,e,n,i){if(rc=null,t=_h(i),t=Wr(t),t!==null)if(e=cs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Q0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return rc=t,null}function fx(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($S()){case vh:return 1;case ix:return 4;case tc:case YS:return 16;case rx:return 536870912;default:return 16}default:return 16}}var fr=null,Eh=null,Dl=null;function hx(){if(Dl)return Dl;var t,e=Eh,n=e.length,i,r="value"in fr?fr.value:fr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Dl=r.slice(t,1<i?1-i:void 0)}function Ll(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Wo(){return!0}function em(){return!1}function Vn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Wo:em,this.isPropagationStopped=em,this}return Nt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Wo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Wo)},persist:function(){},isPersistent:Wo}),e}var fa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},wh=Vn(fa),Co=Nt({},fa,{view:0,detail:0}),ly=Vn(Co),au,ou,ya,Ic=Nt({},Co,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:bh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ya&&(ya&&t.type==="mousemove"?(au=t.screenX-ya.screenX,ou=t.screenY-ya.screenY):ou=au=0,ya=t),au)},movementY:function(t){return"movementY"in t?t.movementY:ou}}),tm=Vn(Ic),cy=Nt({},Ic,{dataTransfer:0}),uy=Vn(cy),dy=Nt({},Co,{relatedTarget:0}),lu=Vn(dy),fy=Nt({},fa,{animationName:0,elapsedTime:0,pseudoElement:0}),hy=Vn(fy),py=Nt({},fa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),my=Vn(py),gy=Nt({},fa,{data:0}),nm=Vn(gy),xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_y={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Sy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=vy[t])?!!e[t]:!1}function bh(){return Sy}var yy=Nt({},Co,{key:function(t){if(t.key){var e=xy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ll(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?_y[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:bh,charCode:function(t){return t.type==="keypress"?Ll(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ll(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),My=Vn(yy),Ey=Nt({},Ic,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),im=Vn(Ey),wy=Nt({},Co,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:bh}),by=Vn(wy),Ty=Nt({},fa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ay=Vn(Ty),Ry=Nt({},Ic,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Cy=Vn(Ry),Py=[9,13,27,32],Th=$i&&"CompositionEvent"in window,Ga=null;$i&&"documentMode"in document&&(Ga=document.documentMode);var Ny=$i&&"TextEvent"in window&&!Ga,px=$i&&(!Th||Ga&&8<Ga&&11>=Ga),rm=" ",sm=!1;function mx(t,e){switch(t){case"keyup":return Py.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function gx(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ps=!1;function Dy(t,e){switch(t){case"compositionend":return gx(e);case"keypress":return e.which!==32?null:(sm=!0,rm);case"textInput":return t=e.data,t===rm&&sm?null:t;default:return null}}function Ly(t,e){if(Ps)return t==="compositionend"||!Th&&mx(t,e)?(t=hx(),Dl=Eh=fr=null,Ps=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return px&&e.locale!=="ko"?null:e.data;default:return null}}var Iy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function am(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Iy[t.type]:e==="textarea"}function xx(t,e,n,i){$0(i),e=sc(e,"onChange"),0<e.length&&(n=new wh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Va=null,io=null;function Uy(t){Rx(t,0)}function Uc(t){var e=Ls(t);if(H0(e))return t}function Fy(t,e){if(t==="change")return e}var _x=!1;if($i){var cu;if($i){var uu="oninput"in document;if(!uu){var om=document.createElement("div");om.setAttribute("oninput","return;"),uu=typeof om.oninput=="function"}cu=uu}else cu=!1;_x=cu&&(!document.documentMode||9<document.documentMode)}function lm(){Va&&(Va.detachEvent("onpropertychange",vx),io=Va=null)}function vx(t){if(t.propertyName==="value"&&Uc(io)){var e=[];xx(e,io,t,_h(t)),J0(Uy,e)}}function ky(t,e,n){t==="focusin"?(lm(),Va=e,io=n,Va.attachEvent("onpropertychange",vx)):t==="focusout"&&lm()}function Oy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Uc(io)}function By(t,e){if(t==="click")return Uc(e)}function zy(t,e){if(t==="input"||t==="change")return Uc(e)}function Hy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var fi=typeof Object.is=="function"?Object.is:Hy;function ro(t,e){if(fi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!dd.call(e,r)||!fi(t[r],e[r]))return!1}return!0}function cm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function um(t,e){var n=cm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=cm(n)}}function Sx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Sx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function yx(){for(var t=window,e=Jl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Jl(t.document)}return e}function Ah(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Gy(t){var e=yx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Sx(n.ownerDocument.documentElement,n)){if(i!==null&&Ah(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=um(n,s);var a=um(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Vy=$i&&"documentMode"in document&&11>=document.documentMode,Ns=null,Pd=null,Wa=null,Nd=!1;function dm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nd||Ns==null||Ns!==Jl(i)||(i=Ns,"selectionStart"in i&&Ah(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Wa&&ro(Wa,i)||(Wa=i,i=sc(Pd,"onSelect"),0<i.length&&(e=new wh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ns)))}function jo(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ds={animationend:jo("Animation","AnimationEnd"),animationiteration:jo("Animation","AnimationIteration"),animationstart:jo("Animation","AnimationStart"),transitionend:jo("Transition","TransitionEnd")},du={},Mx={};$i&&(Mx=document.createElement("div").style,"AnimationEvent"in window||(delete Ds.animationend.animation,delete Ds.animationiteration.animation,delete Ds.animationstart.animation),"TransitionEvent"in window||delete Ds.transitionend.transition);function Fc(t){if(du[t])return du[t];if(!Ds[t])return t;var e=Ds[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Mx)return du[t]=e[n];return t}var Ex=Fc("animationend"),wx=Fc("animationiteration"),bx=Fc("animationstart"),Tx=Fc("transitionend"),Ax=new Map,fm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Cr(t,e){Ax.set(t,e),ls(e,[t])}for(var fu=0;fu<fm.length;fu++){var hu=fm[fu],Wy=hu.toLowerCase(),jy=hu[0].toUpperCase()+hu.slice(1);Cr(Wy,"on"+jy)}Cr(Ex,"onAnimationEnd");Cr(wx,"onAnimationIteration");Cr(bx,"onAnimationStart");Cr("dblclick","onDoubleClick");Cr("focusin","onFocus");Cr("focusout","onBlur");Cr(Tx,"onTransitionEnd");Js("onMouseEnter",["mouseout","mouseover"]);Js("onMouseLeave",["mouseout","mouseover"]);Js("onPointerEnter",["pointerout","pointerover"]);Js("onPointerLeave",["pointerout","pointerover"]);ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Xy=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function hm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,WS(i,e,void 0,t),t.currentTarget=null}function Rx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;hm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;hm(r,o,c),s=l}}}if(ec)throw t=Td,ec=!1,Td=null,t}function Mt(t,e){var n=e[Fd];n===void 0&&(n=e[Fd]=new Set);var i=t+"__bubble";n.has(i)||(Cx(e,t,2,!1),n.add(i))}function pu(t,e,n){var i=0;e&&(i|=4),Cx(n,t,i,e)}var Xo="_reactListening"+Math.random().toString(36).slice(2);function so(t){if(!t[Xo]){t[Xo]=!0,F0.forEach(function(n){n!=="selectionchange"&&(Xy.has(n)||pu(n,!1,t),pu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Xo]||(e[Xo]=!0,pu("selectionchange",!1,e))}}function Cx(t,e,n,i){switch(fx(e)){case 1:var r=ay;break;case 4:r=oy;break;default:r=Mh}n=r.bind(null,e,n,t),r=void 0,!bd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function mu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=Wr(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}J0(function(){var c=s,d=_h(n),u=[];e:{var f=Ax.get(t);if(f!==void 0){var h=wh,m=t;switch(t){case"keypress":if(Ll(n)===0)break e;case"keydown":case"keyup":h=My;break;case"focusin":m="focus",h=lu;break;case"focusout":m="blur",h=lu;break;case"beforeblur":case"afterblur":h=lu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=tm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=uy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=by;break;case Ex:case wx:case bx:h=hy;break;case Tx:h=Ay;break;case"scroll":h=ly;break;case"wheel":h=Cy;break;case"copy":case"cut":case"paste":h=my;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=im}var S=(e&4)!==0,g=!S&&t==="scroll",p=S?f!==null?f+"Capture":null:f;S=[];for(var x=c,_;x!==null;){_=x;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,p!==null&&(y=Qa(x,p),y!=null&&S.push(ao(x,y,_)))),g)break;x=x.return}0<S.length&&(f=new h(f,m,null,n,d),u.push({event:f,listeners:S}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==Ed&&(m=n.relatedTarget||n.fromElement)&&(Wr(m)||m[Yi]))break e;if((h||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,h?(m=n.relatedTarget||n.toElement,h=c,m=m?Wr(m):null,m!==null&&(g=cs(m),m!==g||m.tag!==5&&m.tag!==6)&&(m=null)):(h=null,m=c),h!==m)){if(S=tm,y="onMouseLeave",p="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(S=im,y="onPointerLeave",p="onPointerEnter",x="pointer"),g=h==null?f:Ls(h),_=m==null?f:Ls(m),f=new S(y,x+"leave",h,n,d),f.target=g,f.relatedTarget=_,y=null,Wr(d)===c&&(S=new S(p,x+"enter",m,n,d),S.target=_,S.relatedTarget=g,y=S),g=y,h&&m)t:{for(S=h,p=m,x=0,_=S;_;_=ds(_))x++;for(_=0,y=p;y;y=ds(y))_++;for(;0<x-_;)S=ds(S),x--;for(;0<_-x;)p=ds(p),_--;for(;x--;){if(S===p||p!==null&&S===p.alternate)break t;S=ds(S),p=ds(p)}S=null}else S=null;h!==null&&pm(u,f,h,S,!1),m!==null&&g!==null&&pm(u,g,m,S,!0)}}e:{if(f=c?Ls(c):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var b=Fy;else if(am(f))if(_x)b=zy;else{b=Oy;var w=ky}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(b=By);if(b&&(b=b(t,c))){xx(u,b,n,d);break e}w&&w(t,f,c),t==="focusout"&&(w=f._wrapperState)&&w.controlled&&f.type==="number"&&_d(f,"number",f.value)}switch(w=c?Ls(c):window,t){case"focusin":(am(w)||w.contentEditable==="true")&&(Ns=w,Pd=c,Wa=null);break;case"focusout":Wa=Pd=Ns=null;break;case"mousedown":Nd=!0;break;case"contextmenu":case"mouseup":case"dragend":Nd=!1,dm(u,n,d);break;case"selectionchange":if(Vy)break;case"keydown":case"keyup":dm(u,n,d)}var v;if(Th)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ps?mx(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(px&&n.locale!=="ko"&&(Ps||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ps&&(v=hx()):(fr=d,Eh="value"in fr?fr.value:fr.textContent,Ps=!0)),w=sc(c,E),0<w.length&&(E=new nm(E,t,null,n,d),u.push({event:E,listeners:w}),v?E.data=v:(v=gx(n),v!==null&&(E.data=v)))),(v=Ny?Dy(t,n):Ly(t,n))&&(c=sc(c,"onBeforeInput"),0<c.length&&(d=new nm("onBeforeInput","beforeinput",null,n,d),u.push({event:d,listeners:c}),d.data=v))}Rx(u,e)})}function ao(t,e,n){return{instance:t,listener:e,currentTarget:n}}function sc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Qa(t,n),s!=null&&i.unshift(ao(t,s,r)),s=Qa(t,e),s!=null&&i.push(ao(t,s,r))),t=t.return}return i}function ds(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function pm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Qa(n,s),l!=null&&a.unshift(ao(n,l,o))):r||(l=Qa(n,s),l!=null&&a.push(ao(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var Ky=/\r\n?/g,$y=/\u0000|\uFFFD/g;function mm(t){return(typeof t=="string"?t:""+t).replace(Ky,`
`).replace($y,"")}function Ko(t,e,n){if(e=mm(e),mm(t)!==e&&n)throw Error(de(425))}function ac(){}var Dd=null,Ld=null;function Id(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ud=typeof setTimeout=="function"?setTimeout:void 0,Yy=typeof clearTimeout=="function"?clearTimeout:void 0,gm=typeof Promise=="function"?Promise:void 0,qy=typeof queueMicrotask=="function"?queueMicrotask:typeof gm<"u"?function(t){return gm.resolve(null).then(t).catch(Zy)}:Ud;function Zy(t){setTimeout(function(){throw t})}function gu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),no(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);no(e)}function xr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function xm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),yi="__reactFiber$"+ha,oo="__reactProps$"+ha,Yi="__reactContainer$"+ha,Fd="__reactEvents$"+ha,Jy="__reactListeners$"+ha,Qy="__reactHandles$"+ha;function Wr(t){var e=t[yi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yi]||n[yi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=xm(t);t!==null;){if(n=t[yi])return n;t=xm(t)}return e}t=n,n=t.parentNode}return null}function Po(t){return t=t[yi]||t[Yi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ls(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(de(33))}function kc(t){return t[oo]||null}var kd=[],Is=-1;function Pr(t){return{current:t}}function wt(t){0>Is||(t.current=kd[Is],kd[Is]=null,Is--)}function _t(t,e){Is++,kd[Is]=t.current,t.current=e}var br={},fn=Pr(br),Tn=Pr(!1),Jr=br;function Qs(t,e){var n=t.type.contextTypes;if(!n)return br;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function An(t){return t=t.childContextTypes,t!=null}function oc(){wt(Tn),wt(fn)}function _m(t,e,n){if(fn.current!==br)throw Error(de(168));_t(fn,e),_t(Tn,n)}function Px(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(de(108,kS(t)||"Unknown",r));return Nt({},n,i)}function lc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||br,Jr=fn.current,_t(fn,t),_t(Tn,Tn.current),!0}function vm(t,e,n){var i=t.stateNode;if(!i)throw Error(de(169));n?(t=Px(t,e,Jr),i.__reactInternalMemoizedMergedChildContext=t,wt(Tn),wt(fn),_t(fn,t)):wt(Tn),_t(Tn,n)}var ki=null,Oc=!1,xu=!1;function Nx(t){ki===null?ki=[t]:ki.push(t)}function eM(t){Oc=!0,Nx(t)}function Nr(){if(!xu&&ki!==null){xu=!0;var t=0,e=ht;try{var n=ki;for(ht=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ki=null,Oc=!1}catch(r){throw ki!==null&&(ki=ki.slice(t+1)),nx(vh,Nr),r}finally{ht=e,xu=!1}}return null}var Us=[],Fs=0,cc=null,uc=0,jn=[],Xn=0,Qr=null,zi=1,Hi="";function Hr(t,e){Us[Fs++]=uc,Us[Fs++]=cc,cc=t,uc=e}function Dx(t,e,n){jn[Xn++]=zi,jn[Xn++]=Hi,jn[Xn++]=Qr,Qr=t;var i=zi;t=Hi;var r=32-ui(i)-1;i&=~(1<<r),n+=1;var s=32-ui(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,zi=1<<32-ui(e)+r|n<<r|i,Hi=s+t}else zi=1<<s|n<<r|i,Hi=t}function Rh(t){t.return!==null&&(Hr(t,1),Dx(t,1,0))}function Ch(t){for(;t===cc;)cc=Us[--Fs],Us[Fs]=null,uc=Us[--Fs],Us[Fs]=null;for(;t===Qr;)Qr=jn[--Xn],jn[Xn]=null,Hi=jn[--Xn],jn[Xn]=null,zi=jn[--Xn],jn[Xn]=null}var Bn=null,On=null,Tt=!1,li=null;function Lx(t,e){var n=Yn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Sm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,On=xr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,On=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Qr!==null?{id:zi,overflow:Hi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Yn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,On=null,!0):!1;default:return!1}}function Od(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Bd(t){if(Tt){var e=On;if(e){var n=e;if(!Sm(t,e)){if(Od(t))throw Error(de(418));e=xr(n.nextSibling);var i=Bn;e&&Sm(t,e)?Lx(i,n):(t.flags=t.flags&-4097|2,Tt=!1,Bn=t)}}else{if(Od(t))throw Error(de(418));t.flags=t.flags&-4097|2,Tt=!1,Bn=t}}}function ym(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function $o(t){if(t!==Bn)return!1;if(!Tt)return ym(t),Tt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Id(t.type,t.memoizedProps)),e&&(e=On)){if(Od(t))throw Ix(),Error(de(418));for(;e;)Lx(t,e),e=xr(e.nextSibling)}if(ym(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(de(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){On=xr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}On=null}}else On=Bn?xr(t.stateNode.nextSibling):null;return!0}function Ix(){for(var t=On;t;)t=xr(t.nextSibling)}function ea(){On=Bn=null,Tt=!1}function Ph(t){li===null?li=[t]:li.push(t)}var tM=Qi.ReactCurrentBatchConfig;function Ma(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(de(309));var i=n.stateNode}if(!i)throw Error(de(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(de(284));if(!n._owner)throw Error(de(290,t))}return t}function Yo(t,e){throw t=Object.prototype.toString.call(e),Error(de(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Mm(t){var e=t._init;return e(t._payload)}function Ux(t){function e(p,x){if(t){var _=p.deletions;_===null?(p.deletions=[x],p.flags|=16):_.push(x)}}function n(p,x){if(!t)return null;for(;x!==null;)e(p,x),x=x.sibling;return null}function i(p,x){for(p=new Map;x!==null;)x.key!==null?p.set(x.key,x):p.set(x.index,x),x=x.sibling;return p}function r(p,x){return p=yr(p,x),p.index=0,p.sibling=null,p}function s(p,x,_){return p.index=_,t?(_=p.alternate,_!==null?(_=_.index,_<x?(p.flags|=2,x):_):(p.flags|=2,x)):(p.flags|=1048576,x)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,x,_,y){return x===null||x.tag!==6?(x=wu(_,p.mode,y),x.return=p,x):(x=r(x,_),x.return=p,x)}function l(p,x,_,y){var b=_.type;return b===Cs?d(p,x,_.props.children,y,_.key):x!==null&&(x.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ar&&Mm(b)===x.type)?(y=r(x,_.props),y.ref=Ma(p,x,_),y.return=p,y):(y=zl(_.type,_.key,_.props,null,p.mode,y),y.ref=Ma(p,x,_),y.return=p,y)}function c(p,x,_,y){return x===null||x.tag!==4||x.stateNode.containerInfo!==_.containerInfo||x.stateNode.implementation!==_.implementation?(x=bu(_,p.mode,y),x.return=p,x):(x=r(x,_.children||[]),x.return=p,x)}function d(p,x,_,y,b){return x===null||x.tag!==7?(x=Yr(_,p.mode,y,b),x.return=p,x):(x=r(x,_),x.return=p,x)}function u(p,x,_){if(typeof x=="string"&&x!==""||typeof x=="number")return x=wu(""+x,p.mode,_),x.return=p,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Oo:return _=zl(x.type,x.key,x.props,null,p.mode,_),_.ref=Ma(p,null,x),_.return=p,_;case Rs:return x=bu(x,p.mode,_),x.return=p,x;case ar:var y=x._init;return u(p,y(x._payload),_)}if(La(x)||xa(x))return x=Yr(x,p.mode,_,null),x.return=p,x;Yo(p,x)}return null}function f(p,x,_,y){var b=x!==null?x.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return b!==null?null:o(p,x,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Oo:return _.key===b?l(p,x,_,y):null;case Rs:return _.key===b?c(p,x,_,y):null;case ar:return b=_._init,f(p,x,b(_._payload),y)}if(La(_)||xa(_))return b!==null?null:d(p,x,_,y,null);Yo(p,_)}return null}function h(p,x,_,y,b){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(_)||null,o(x,p,""+y,b);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Oo:return p=p.get(y.key===null?_:y.key)||null,l(x,p,y,b);case Rs:return p=p.get(y.key===null?_:y.key)||null,c(x,p,y,b);case ar:var w=y._init;return h(p,x,_,w(y._payload),b)}if(La(y)||xa(y))return p=p.get(_)||null,d(x,p,y,b,null);Yo(x,y)}return null}function m(p,x,_,y){for(var b=null,w=null,v=x,E=x=0,P=null;v!==null&&E<_.length;E++){v.index>E?(P=v,v=null):P=v.sibling;var A=f(p,v,_[E],y);if(A===null){v===null&&(v=P);break}t&&v&&A.alternate===null&&e(p,v),x=s(A,x,E),w===null?b=A:w.sibling=A,w=A,v=P}if(E===_.length)return n(p,v),Tt&&Hr(p,E),b;if(v===null){for(;E<_.length;E++)v=u(p,_[E],y),v!==null&&(x=s(v,x,E),w===null?b=v:w.sibling=v,w=v);return Tt&&Hr(p,E),b}for(v=i(p,v);E<_.length;E++)P=h(v,p,E,_[E],y),P!==null&&(t&&P.alternate!==null&&v.delete(P.key===null?E:P.key),x=s(P,x,E),w===null?b=P:w.sibling=P,w=P);return t&&v.forEach(function(N){return e(p,N)}),Tt&&Hr(p,E),b}function S(p,x,_,y){var b=xa(_);if(typeof b!="function")throw Error(de(150));if(_=b.call(_),_==null)throw Error(de(151));for(var w=b=null,v=x,E=x=0,P=null,A=_.next();v!==null&&!A.done;E++,A=_.next()){v.index>E?(P=v,v=null):P=v.sibling;var N=f(p,v,A.value,y);if(N===null){v===null&&(v=P);break}t&&v&&N.alternate===null&&e(p,v),x=s(N,x,E),w===null?b=N:w.sibling=N,w=N,v=P}if(A.done)return n(p,v),Tt&&Hr(p,E),b;if(v===null){for(;!A.done;E++,A=_.next())A=u(p,A.value,y),A!==null&&(x=s(A,x,E),w===null?b=A:w.sibling=A,w=A);return Tt&&Hr(p,E),b}for(v=i(p,v);!A.done;E++,A=_.next())A=h(v,p,E,A.value,y),A!==null&&(t&&A.alternate!==null&&v.delete(A.key===null?E:A.key),x=s(A,x,E),w===null?b=A:w.sibling=A,w=A);return t&&v.forEach(function(C){return e(p,C)}),Tt&&Hr(p,E),b}function g(p,x,_,y){if(typeof _=="object"&&_!==null&&_.type===Cs&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Oo:e:{for(var b=_.key,w=x;w!==null;){if(w.key===b){if(b=_.type,b===Cs){if(w.tag===7){n(p,w.sibling),x=r(w,_.props.children),x.return=p,p=x;break e}}else if(w.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ar&&Mm(b)===w.type){n(p,w.sibling),x=r(w,_.props),x.ref=Ma(p,w,_),x.return=p,p=x;break e}n(p,w);break}else e(p,w);w=w.sibling}_.type===Cs?(x=Yr(_.props.children,p.mode,y,_.key),x.return=p,p=x):(y=zl(_.type,_.key,_.props,null,p.mode,y),y.ref=Ma(p,x,_),y.return=p,p=y)}return a(p);case Rs:e:{for(w=_.key;x!==null;){if(x.key===w)if(x.tag===4&&x.stateNode.containerInfo===_.containerInfo&&x.stateNode.implementation===_.implementation){n(p,x.sibling),x=r(x,_.children||[]),x.return=p,p=x;break e}else{n(p,x);break}else e(p,x);x=x.sibling}x=bu(_,p.mode,y),x.return=p,p=x}return a(p);case ar:return w=_._init,g(p,x,w(_._payload),y)}if(La(_))return m(p,x,_,y);if(xa(_))return S(p,x,_,y);Yo(p,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,x!==null&&x.tag===6?(n(p,x.sibling),x=r(x,_),x.return=p,p=x):(n(p,x),x=wu(_,p.mode,y),x.return=p,p=x),a(p)):n(p,x)}return g}var ta=Ux(!0),Fx=Ux(!1),dc=Pr(null),fc=null,ks=null,Nh=null;function Dh(){Nh=ks=fc=null}function Lh(t){var e=dc.current;wt(dc),t._currentValue=e}function zd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Xs(t,e){fc=t,Nh=ks=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(wn=!0),t.firstContext=null)}function Zn(t){var e=t._currentValue;if(Nh!==t)if(t={context:t,memoizedValue:e,next:null},ks===null){if(fc===null)throw Error(de(308));ks=t,fc.dependencies={lanes:0,firstContext:t}}else ks=ks.next=t;return e}var jr=null;function Ih(t){jr===null?jr=[t]:jr.push(t)}function kx(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Ih(e)):(n.next=r.next,r.next=n),e.interleaved=n,qi(t,i)}function qi(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var or=!1;function Uh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ox(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ji(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function _r(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,qi(t,n)}return r=i.interleaved,r===null?(e.next=e,Ih(i)):(e.next=r.next,r.next=e),i.interleaved=e,qi(t,n)}function Il(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sh(t,n)}}function Em(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function hc(t,e,n,i){var r=t.updateQueue;or=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var u=r.baseState;a=0,d=c=l=null,o=s;do{var f=o.lane,h=o.eventTime;if((i&f)===f){d!==null&&(d=d.next={eventTime:h,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=t,S=o;switch(f=e,h=n,S.tag){case 1:if(m=S.payload,typeof m=="function"){u=m.call(h,u,f);break e}u=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=S.payload,f=typeof m=="function"?m.call(h,u,f):m,f==null)break e;u=Nt({},u,f);break e;case 2:or=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[o]:f.push(o))}else h={eventTime:h,lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=h,l=u):d=d.next=h,a|=f;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(d===null&&(l=u),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ts|=a,t.lanes=a,t.memoizedState=u}}function wm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(de(191,r));r.call(i)}}}var No={},Ti=Pr(No),lo=Pr(No),co=Pr(No);function Xr(t){if(t===No)throw Error(de(174));return t}function Fh(t,e){switch(_t(co,e),_t(lo,t),_t(Ti,No),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Sd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Sd(e,t)}wt(Ti),_t(Ti,e)}function na(){wt(Ti),wt(lo),wt(co)}function Bx(t){Xr(co.current);var e=Xr(Ti.current),n=Sd(e,t.type);e!==n&&(_t(lo,t),_t(Ti,n))}function kh(t){lo.current===t&&(wt(Ti),wt(lo))}var Rt=Pr(0);function pc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _u=[];function Oh(){for(var t=0;t<_u.length;t++)_u[t]._workInProgressVersionPrimary=null;_u.length=0}var Ul=Qi.ReactCurrentDispatcher,vu=Qi.ReactCurrentBatchConfig,es=0,Pt=null,jt=null,qt=null,mc=!1,ja=!1,uo=0,nM=0;function on(){throw Error(de(321))}function Bh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!fi(t[n],e[n]))return!1;return!0}function zh(t,e,n,i,r,s){if(es=s,Pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ul.current=t===null||t.memoizedState===null?aM:oM,t=n(i,r),ja){s=0;do{if(ja=!1,uo=0,25<=s)throw Error(de(301));s+=1,qt=jt=null,e.updateQueue=null,Ul.current=lM,t=n(i,r)}while(ja)}if(Ul.current=gc,e=jt!==null&&jt.next!==null,es=0,qt=jt=Pt=null,mc=!1,e)throw Error(de(300));return t}function Hh(){var t=uo!==0;return uo=0,t}function vi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?Pt.memoizedState=qt=t:qt=qt.next=t,qt}function Jn(){if(jt===null){var t=Pt.alternate;t=t!==null?t.memoizedState:null}else t=jt.next;var e=qt===null?Pt.memoizedState:qt.next;if(e!==null)qt=e,jt=t;else{if(t===null)throw Error(de(310));jt=t,t={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},qt===null?Pt.memoizedState=qt=t:qt=qt.next=t}return qt}function fo(t,e){return typeof e=="function"?e(t):e}function Su(t){var e=Jn(),n=e.queue;if(n===null)throw Error(de(311));n.lastRenderedReducer=t;var i=jt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var d=c.lane;if((es&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var u={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=u,a=i):l=l.next=u,Pt.lanes|=d,ts|=d}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,fi(i,e.memoizedState)||(wn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Pt.lanes|=s,ts|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function yu(t){var e=Jn(),n=e.queue;if(n===null)throw Error(de(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);fi(s,e.memoizedState)||(wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function zx(){}function Hx(t,e){var n=Pt,i=Jn(),r=e(),s=!fi(i.memoizedState,r);if(s&&(i.memoizedState=r,wn=!0),i=i.queue,Gh(Wx.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||qt!==null&&qt.memoizedState.tag&1){if(n.flags|=2048,ho(9,Vx.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(de(349));es&30||Gx(n,e,r)}return r}function Gx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Vx(t,e,n,i){e.value=n,e.getSnapshot=i,jx(e)&&Xx(t)}function Wx(t,e,n){return n(function(){jx(e)&&Xx(t)})}function jx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!fi(t,n)}catch{return!0}}function Xx(t){var e=qi(t,1);e!==null&&di(e,t,1,-1)}function bm(t){var e=vi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:fo,lastRenderedState:t},e.queue=t,t=t.dispatch=sM.bind(null,Pt,t),[e.memoizedState,t]}function ho(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Pt.updateQueue,e===null?(e={lastEffect:null,stores:null},Pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Kx(){return Jn().memoizedState}function Fl(t,e,n,i){var r=vi();Pt.flags|=t,r.memoizedState=ho(1|e,n,void 0,i===void 0?null:i)}function Bc(t,e,n,i){var r=Jn();i=i===void 0?null:i;var s=void 0;if(jt!==null){var a=jt.memoizedState;if(s=a.destroy,i!==null&&Bh(i,a.deps)){r.memoizedState=ho(e,n,s,i);return}}Pt.flags|=t,r.memoizedState=ho(1|e,n,s,i)}function Tm(t,e){return Fl(8390656,8,t,e)}function Gh(t,e){return Bc(2048,8,t,e)}function $x(t,e){return Bc(4,2,t,e)}function Yx(t,e){return Bc(4,4,t,e)}function qx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Zx(t,e,n){return n=n!=null?n.concat([t]):null,Bc(4,4,qx.bind(null,e,t),n)}function Vh(){}function Jx(t,e){var n=Jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Qx(t,e){var n=Jn();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function e_(t,e,n){return es&21?(fi(n,e)||(n=sx(),Pt.lanes|=n,ts|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=n)}function iM(t,e){var n=ht;ht=n!==0&&4>n?n:4,t(!0);var i=vu.transition;vu.transition={};try{t(!1),e()}finally{ht=n,vu.transition=i}}function t_(){return Jn().memoizedState}function rM(t,e,n){var i=Sr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},n_(t))i_(e,n);else if(n=kx(t,e,n,i),n!==null){var r=xn();di(n,t,i,r),r_(n,e,i)}}function sM(t,e,n){var i=Sr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(n_(t))i_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,fi(o,a)){var l=e.interleaved;l===null?(r.next=r,Ih(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=kx(t,e,r,i),n!==null&&(r=xn(),di(n,t,i,r),r_(n,e,i))}}function n_(t){var e=t.alternate;return t===Pt||e!==null&&e===Pt}function i_(t,e){ja=mc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function r_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Sh(t,n)}}var gc={readContext:Zn,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},aM={readContext:Zn,useCallback:function(t,e){return vi().memoizedState=[t,e===void 0?null:e],t},useContext:Zn,useEffect:Tm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Fl(4194308,4,qx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Fl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Fl(4,2,t,e)},useMemo:function(t,e){var n=vi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=vi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=rM.bind(null,Pt,t),[i.memoizedState,t]},useRef:function(t){var e=vi();return t={current:t},e.memoizedState=t},useState:bm,useDebugValue:Vh,useDeferredValue:function(t){return vi().memoizedState=t},useTransition:function(){var t=bm(!1),e=t[0];return t=iM.bind(null,t[1]),vi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Pt,r=vi();if(Tt){if(n===void 0)throw Error(de(407));n=n()}else{if(n=e(),Jt===null)throw Error(de(349));es&30||Gx(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Tm(Wx.bind(null,i,s,t),[t]),i.flags|=2048,ho(9,Vx.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=vi(),e=Jt.identifierPrefix;if(Tt){var n=Hi,i=zi;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=uo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=nM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},oM={readContext:Zn,useCallback:Jx,useContext:Zn,useEffect:Gh,useImperativeHandle:Zx,useInsertionEffect:$x,useLayoutEffect:Yx,useMemo:Qx,useReducer:Su,useRef:Kx,useState:function(){return Su(fo)},useDebugValue:Vh,useDeferredValue:function(t){var e=Jn();return e_(e,jt.memoizedState,t)},useTransition:function(){var t=Su(fo)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:zx,useSyncExternalStore:Hx,useId:t_,unstable_isNewReconciler:!1},lM={readContext:Zn,useCallback:Jx,useContext:Zn,useEffect:Gh,useImperativeHandle:Zx,useInsertionEffect:$x,useLayoutEffect:Yx,useMemo:Qx,useReducer:yu,useRef:Kx,useState:function(){return yu(fo)},useDebugValue:Vh,useDeferredValue:function(t){var e=Jn();return jt===null?e.memoizedState=t:e_(e,jt.memoizedState,t)},useTransition:function(){var t=yu(fo)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:zx,useSyncExternalStore:Hx,useId:t_,unstable_isNewReconciler:!1};function ai(t,e){if(t&&t.defaultProps){e=Nt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Hd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Nt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var zc={isMounted:function(t){return(t=t._reactInternals)?cs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=xn(),r=Sr(t),s=ji(i,r);s.payload=e,n!=null&&(s.callback=n),e=_r(t,s,r),e!==null&&(di(e,t,r,i),Il(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=xn(),r=Sr(t),s=ji(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=_r(t,s,r),e!==null&&(di(e,t,r,i),Il(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=xn(),i=Sr(t),r=ji(n,i);r.tag=2,e!=null&&(r.callback=e),e=_r(t,r,i),e!==null&&(di(e,t,i,n),Il(e,t,i))}};function Am(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!ro(n,i)||!ro(r,s):!0}function s_(t,e,n){var i=!1,r=br,s=e.contextType;return typeof s=="object"&&s!==null?s=Zn(s):(r=An(e)?Jr:fn.current,i=e.contextTypes,s=(i=i!=null)?Qs(t,r):br),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=zc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Rm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&zc.enqueueReplaceState(e,e.state,null)}function Gd(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Uh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Zn(s):(s=An(e)?Jr:fn.current,r.context=Qs(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&zc.enqueueReplaceState(r,r.state,null),hc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ia(t,e){try{var n="",i=e;do n+=FS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Vd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cM=typeof WeakMap=="function"?WeakMap:Map;function a_(t,e,n){n=ji(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){_c||(_c=!0,Qd=i),Vd(t,e)},n}function o_(t,e,n){n=ji(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Vd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Vd(t,e),typeof i!="function"&&(vr===null?vr=new Set([this]):vr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Cm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new cM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=EM.bind(null,t,e,n),e.then(t,t))}function Pm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Nm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ji(-1,1),e.tag=2,_r(n,e,1))),n.lanes|=1),t)}var uM=Qi.ReactCurrentOwner,wn=!1;function gn(t,e,n,i){e.child=t===null?Fx(e,null,n,i):ta(e,t.child,n,i)}function Dm(t,e,n,i,r){n=n.render;var s=e.ref;return Xs(e,r),i=zh(t,e,n,i,s,r),n=Hh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Zi(t,e,r)):(Tt&&n&&Rh(e),e.flags|=1,gn(t,e,i,r),e.child)}function Lm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Zh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,l_(t,e,s,i,r)):(t=zl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:ro,n(a,i)&&t.ref===e.ref)return Zi(t,e,r)}return e.flags|=1,t=yr(s,i),t.ref=e.ref,t.return=e,e.child=t}function l_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ro(s,i)&&t.ref===e.ref)if(wn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(wn=!0);else return e.lanes=t.lanes,Zi(t,e,r)}return Wd(t,e,n,i,r)}function c_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},_t(Bs,In),In|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,_t(Bs,In),In|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,_t(Bs,In),In|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,_t(Bs,In),In|=i;return gn(t,e,r,n),e.child}function u_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Wd(t,e,n,i,r){var s=An(n)?Jr:fn.current;return s=Qs(e,s),Xs(e,r),n=zh(t,e,n,i,s,r),i=Hh(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Zi(t,e,r)):(Tt&&i&&Rh(e),e.flags|=1,gn(t,e,n,r),e.child)}function Im(t,e,n,i,r){if(An(n)){var s=!0;lc(e)}else s=!1;if(Xs(e,r),e.stateNode===null)kl(t,e),s_(e,n,i),Gd(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Zn(c):(c=An(n)?Jr:fn.current,c=Qs(e,c));var d=n.getDerivedStateFromProps,u=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";u||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Rm(e,a,i,c),or=!1;var f=e.memoizedState;a.state=f,hc(e,i,a,r),l=e.memoizedState,o!==i||f!==l||Tn.current||or?(typeof d=="function"&&(Hd(e,n,d,i),l=e.memoizedState),(o=or||Am(e,n,o,i,f,l,c))?(u||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Ox(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:ai(e.type,o),a.props=c,u=e.pendingProps,f=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Zn(l):(l=An(n)?Jr:fn.current,l=Qs(e,l));var h=n.getDerivedStateFromProps;(d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==u||f!==l)&&Rm(e,a,i,l),or=!1,f=e.memoizedState,a.state=f,hc(e,i,a,r);var m=e.memoizedState;o!==u||f!==m||Tn.current||or?(typeof h=="function"&&(Hd(e,n,h,i),m=e.memoizedState),(c=or||Am(e,n,c,i,f,m,l)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return jd(t,e,n,i,s,r)}function jd(t,e,n,i,r,s){u_(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&vm(e,n,!1),Zi(t,e,s);i=e.stateNode,uM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=ta(e,t.child,null,s),e.child=ta(e,null,o,s)):gn(t,e,o,s),e.memoizedState=i.state,r&&vm(e,n,!0),e.child}function d_(t){var e=t.stateNode;e.pendingContext?_m(t,e.pendingContext,e.pendingContext!==e.context):e.context&&_m(t,e.context,!1),Fh(t,e.containerInfo)}function Um(t,e,n,i,r){return ea(),Ph(r),e.flags|=256,gn(t,e,n,i),e.child}var Xd={dehydrated:null,treeContext:null,retryLane:0};function Kd(t){return{baseLanes:t,cachePool:null,transitions:null}}function f_(t,e,n){var i=e.pendingProps,r=Rt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),_t(Rt,r&1),t===null)return Bd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Vc(a,i,0,null),t=Yr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Kd(n),e.memoizedState=Xd,t):Wh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return dM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=yr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=yr(o,s):(s=Yr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Kd(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Xd,i}return s=t.child,t=s.sibling,i=yr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Wh(t,e){return e=Vc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function qo(t,e,n,i){return i!==null&&Ph(i),ta(e,t.child,null,n),t=Wh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function dM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Mu(Error(de(422))),qo(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Vc({mode:"visible",children:i.children},r,0,null),s=Yr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ta(e,t.child,null,a),e.child.memoizedState=Kd(a),e.memoizedState=Xd,s);if(!(e.mode&1))return qo(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(de(419)),i=Mu(s,i,void 0),qo(t,e,a,i)}if(o=(a&t.childLanes)!==0,wn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,qi(t,r),di(i,t,r,-1))}return qh(),i=Mu(Error(de(421))),qo(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=wM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,On=xr(r.nextSibling),Bn=e,Tt=!0,li=null,t!==null&&(jn[Xn++]=zi,jn[Xn++]=Hi,jn[Xn++]=Qr,zi=t.id,Hi=t.overflow,Qr=e),e=Wh(e,i.children),e.flags|=4096,e)}function Fm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),zd(t.return,e,n)}function Eu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function h_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(gn(t,e,i.children,n),i=Rt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fm(t,n,e);else if(t.tag===19)Fm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(_t(Rt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&pc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Eu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&pc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Eu(e,!0,n,null,s);break;case"together":Eu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function kl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Zi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ts|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(de(153));if(e.child!==null){for(t=e.child,n=yr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=yr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function fM(t,e,n){switch(e.tag){case 3:d_(e),ea();break;case 5:Bx(e);break;case 1:An(e.type)&&lc(e);break;case 4:Fh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;_t(dc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(_t(Rt,Rt.current&1),e.flags|=128,null):n&e.child.childLanes?f_(t,e,n):(_t(Rt,Rt.current&1),t=Zi(t,e,n),t!==null?t.sibling:null);_t(Rt,Rt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return h_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),_t(Rt,Rt.current),i)break;return null;case 22:case 23:return e.lanes=0,c_(t,e,n)}return Zi(t,e,n)}var p_,$d,m_,g_;p_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};$d=function(){};m_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Xr(Ti.current);var s=null;switch(n){case"input":r=gd(t,r),i=gd(t,i),s=[];break;case"select":r=Nt({},r,{value:void 0}),i=Nt({},i,{value:void 0}),s=[];break;case"textarea":r=vd(t,r),i=vd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ac)}yd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Za.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Za.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Mt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};g_=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ea(t,e){if(!Tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function hM(t,e,n){var i=e.pendingProps;switch(Ch(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return An(e.type)&&oc(),ln(e),null;case 3:return i=e.stateNode,na(),wt(Tn),wt(fn),Oh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&($o(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,li!==null&&(nf(li),li=null))),$d(t,e),ln(e),null;case 5:kh(e);var r=Xr(co.current);if(n=e.type,t!==null&&e.stateNode!=null)m_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(de(166));return ln(e),null}if(t=Xr(Ti.current),$o(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[yi]=e,i[oo]=s,t=(e.mode&1)!==0,n){case"dialog":Mt("cancel",i),Mt("close",i);break;case"iframe":case"object":case"embed":Mt("load",i);break;case"video":case"audio":for(r=0;r<Ua.length;r++)Mt(Ua[r],i);break;case"source":Mt("error",i);break;case"img":case"image":case"link":Mt("error",i),Mt("load",i);break;case"details":Mt("toggle",i);break;case"input":jp(i,s),Mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Mt("invalid",i);break;case"textarea":Kp(i,s),Mt("invalid",i)}yd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ko(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ko(i.textContent,o,t),r=["children",""+o]):Za.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Mt("scroll",i)}switch(n){case"input":Bo(i),Xp(i,s,!0);break;case"textarea":Bo(i),$p(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ac)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=W0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[yi]=e,t[oo]=i,p_(t,e,!1,!1),e.stateNode=t;e:{switch(a=Md(n,i),n){case"dialog":Mt("cancel",t),Mt("close",t),r=i;break;case"iframe":case"object":case"embed":Mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ua.length;r++)Mt(Ua[r],t);r=i;break;case"source":Mt("error",t),r=i;break;case"img":case"image":case"link":Mt("error",t),Mt("load",t),r=i;break;case"details":Mt("toggle",t),r=i;break;case"input":jp(t,i),r=gd(t,i),Mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Nt({},i,{value:void 0}),Mt("invalid",t);break;case"textarea":Kp(t,i),r=vd(t,i),Mt("invalid",t);break;default:r=i}yd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?K0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&j0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ja(t,l):typeof l=="number"&&Ja(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Za.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Mt("scroll",t):l!=null&&ph(t,s,l,a))}switch(n){case"input":Bo(t),Xp(t,i,!1);break;case"textarea":Bo(t),$p(t);break;case"option":i.value!=null&&t.setAttribute("value",""+wr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Gs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Gs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ac)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)g_(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(de(166));if(n=Xr(co.current),Xr(Ti.current),$o(e)){if(i=e.stateNode,n=e.memoizedProps,i[yi]=e,(s=i.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:Ko(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ko(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[yi]=e,e.stateNode=i}return ln(e),null;case 13:if(wt(Rt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Tt&&On!==null&&e.mode&1&&!(e.flags&128))Ix(),ea(),e.flags|=98560,s=!1;else if(s=$o(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(de(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(de(317));s[yi]=e}else ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else li!==null&&(nf(li),li=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Rt.current&1?Xt===0&&(Xt=3):qh())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return na(),$d(t,e),t===null&&so(e.stateNode.containerInfo),ln(e),null;case 10:return Lh(e.type._context),ln(e),null;case 17:return An(e.type)&&oc(),ln(e),null;case 19:if(wt(Rt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ea(s,!1);else{if(Xt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=pc(t),a!==null){for(e.flags|=128,Ea(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return _t(Rt,Rt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Ut()>ra&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304)}else{if(!i)if(t=pc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ea(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Tt)return ln(e),null}else 2*Ut()-s.renderingStartTime>ra&&n!==1073741824&&(e.flags|=128,i=!0,Ea(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ut(),e.sibling=null,n=Rt.current,_t(Rt,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return Yh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?In&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(de(156,e.tag))}function pM(t,e){switch(Ch(e),e.tag){case 1:return An(e.type)&&oc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return na(),wt(Tn),wt(fn),Oh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return kh(e),null;case 13:if(wt(Rt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(de(340));ea()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return wt(Rt),null;case 4:return na(),null;case 10:return Lh(e.type._context),null;case 22:case 23:return Yh(),null;case 24:return null;default:return null}}var Zo=!1,dn=!1,mM=typeof WeakSet=="function"?WeakSet:Set,Ae=null;function Os(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Lt(t,e,i)}else n.current=null}function Yd(t,e,n){try{n()}catch(i){Lt(t,e,i)}}var km=!1;function gM(t,e){if(Dd=ic,t=yx(),Ah(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,d=0,u=t,f=null;t:for(;;){for(var h;u!==n||r!==0&&u.nodeType!==3||(o=a+r),u!==s||i!==0&&u.nodeType!==3||(l=a+i),u.nodeType===3&&(a+=u.nodeValue.length),(h=u.firstChild)!==null;)f=u,u=h;for(;;){if(u===t)break t;if(f===n&&++c===r&&(o=a),f===s&&++d===i&&(l=a),(h=u.nextSibling)!==null)break;u=f,f=u.parentNode}u=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ld={focusedElem:t,selectionRange:n},ic=!1,Ae=e;Ae!==null;)if(e=Ae,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ae=t;else for(;Ae!==null;){e=Ae;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var S=m.memoizedProps,g=m.memoizedState,p=e.stateNode,x=p.getSnapshotBeforeUpdate(e.elementType===e.type?S:ai(e.type,S),g);p.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(de(163))}}catch(y){Lt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ae=t;break}Ae=e.return}return m=km,km=!1,m}function Xa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Yd(e,n,s)}r=r.next}while(r!==i)}}function Hc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function qd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function x_(t){var e=t.alternate;e!==null&&(t.alternate=null,x_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[yi],delete e[oo],delete e[Fd],delete e[Jy],delete e[Qy])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function __(t){return t.tag===5||t.tag===3||t.tag===4}function Om(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||__(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ac));else if(i!==4&&(t=t.child,t!==null))for(Zd(t,e,n),t=t.sibling;t!==null;)Zd(t,e,n),t=t.sibling}function Jd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Jd(t,e,n),t=t.sibling;t!==null;)Jd(t,e,n),t=t.sibling}var Qt=null,oi=!1;function tr(t,e,n){for(n=n.child;n!==null;)v_(t,e,n),n=n.sibling}function v_(t,e,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Lc,n)}catch{}switch(n.tag){case 5:dn||Os(n,e);case 6:var i=Qt,r=oi;Qt=null,tr(t,e,n),Qt=i,oi=r,Qt!==null&&(oi?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(oi?(t=Qt,n=n.stateNode,t.nodeType===8?gu(t.parentNode,n):t.nodeType===1&&gu(t,n),no(t)):gu(Qt,n.stateNode));break;case 4:i=Qt,r=oi,Qt=n.stateNode.containerInfo,oi=!0,tr(t,e,n),Qt=i,oi=r;break;case 0:case 11:case 14:case 15:if(!dn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Yd(n,e,a),r=r.next}while(r!==i)}tr(t,e,n);break;case 1:if(!dn&&(Os(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Lt(n,e,o)}tr(t,e,n);break;case 21:tr(t,e,n);break;case 22:n.mode&1?(dn=(i=dn)||n.memoizedState!==null,tr(t,e,n),dn=i):tr(t,e,n);break;default:tr(t,e,n)}}function Bm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new mM),e.forEach(function(i){var r=bM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ti(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:Qt=o.stateNode,oi=!1;break e;case 3:Qt=o.stateNode.containerInfo,oi=!0;break e;case 4:Qt=o.stateNode.containerInfo,oi=!0;break e}o=o.return}if(Qt===null)throw Error(de(160));v_(s,a,r),Qt=null,oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Lt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)S_(e,t),e=e.sibling}function S_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ti(e,t),mi(t),i&4){try{Xa(3,t,t.return),Hc(3,t)}catch(S){Lt(t,t.return,S)}try{Xa(5,t,t.return)}catch(S){Lt(t,t.return,S)}}break;case 1:ti(e,t),mi(t),i&512&&n!==null&&Os(n,n.return);break;case 5:if(ti(e,t),mi(t),i&512&&n!==null&&Os(n,n.return),t.flags&32){var r=t.stateNode;try{Ja(r,"")}catch(S){Lt(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&G0(r,s),Md(o,a);var c=Md(o,s);for(a=0;a<l.length;a+=2){var d=l[a],u=l[a+1];d==="style"?K0(r,u):d==="dangerouslySetInnerHTML"?j0(r,u):d==="children"?Ja(r,u):ph(r,d,u,c)}switch(o){case"input":xd(r,s);break;case"textarea":V0(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Gs(r,!!s.multiple,h,!1):f!==!!s.multiple&&(s.defaultValue!=null?Gs(r,!!s.multiple,s.defaultValue,!0):Gs(r,!!s.multiple,s.multiple?[]:"",!1))}r[oo]=s}catch(S){Lt(t,t.return,S)}}break;case 6:if(ti(e,t),mi(t),i&4){if(t.stateNode===null)throw Error(de(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){Lt(t,t.return,S)}}break;case 3:if(ti(e,t),mi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{no(e.containerInfo)}catch(S){Lt(t,t.return,S)}break;case 4:ti(e,t),mi(t);break;case 13:ti(e,t),mi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Kh=Ut())),i&4&&Bm(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(dn=(c=dn)||d,ti(e,t),dn=c):ti(e,t),mi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(Ae=t,d=t.child;d!==null;){for(u=Ae=d;Ae!==null;){switch(f=Ae,h=f.child,f.tag){case 0:case 11:case 14:case 15:Xa(4,f,f.return);break;case 1:Os(f,f.return);var m=f.stateNode;if(typeof m.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(S){Lt(i,n,S)}}break;case 5:Os(f,f.return);break;case 22:if(f.memoizedState!==null){Hm(u);continue}}h!==null?(h.return=f,Ae=h):Hm(u)}d=d.sibling}e:for(d=null,u=t;;){if(u.tag===5){if(d===null){d=u;try{r=u.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=u.stateNode,l=u.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=X0("display",a))}catch(S){Lt(t,t.return,S)}}}else if(u.tag===6){if(d===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(S){Lt(t,t.return,S)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===t)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===t)break e;for(;u.sibling===null;){if(u.return===null||u.return===t)break e;d===u&&(d=null),u=u.return}d===u&&(d=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:ti(e,t),mi(t),i&4&&Bm(t);break;case 21:break;default:ti(e,t),mi(t)}}function mi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(__(n)){var i=n;break e}n=n.return}throw Error(de(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ja(r,""),i.flags&=-33);var s=Om(t);Jd(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Om(t);Zd(t,o,a);break;default:throw Error(de(161))}}catch(l){Lt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function xM(t,e,n){Ae=t,y_(t)}function y_(t,e,n){for(var i=(t.mode&1)!==0;Ae!==null;){var r=Ae,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Zo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||dn;o=Zo;var c=dn;if(Zo=a,(dn=l)&&!c)for(Ae=r;Ae!==null;)a=Ae,l=a.child,a.tag===22&&a.memoizedState!==null?Gm(r):l!==null?(l.return=a,Ae=l):Gm(r);for(;s!==null;)Ae=s,y_(s),s=s.sibling;Ae=r,Zo=o,dn=c}zm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ae=s):zm(t)}}function zm(t){for(;Ae!==null;){var e=Ae;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:dn||Hc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!dn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:ai(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&wm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}wm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var u=d.dehydrated;u!==null&&no(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(de(163))}dn||e.flags&512&&qd(e)}catch(f){Lt(e,e.return,f)}}if(e===t){Ae=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Hm(t){for(;Ae!==null;){var e=Ae;if(e===t){Ae=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ae=n;break}Ae=e.return}}function Gm(t){for(;Ae!==null;){var e=Ae;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Hc(4,e)}catch(l){Lt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Lt(e,r,l)}}var s=e.return;try{qd(e)}catch(l){Lt(e,s,l)}break;case 5:var a=e.return;try{qd(e)}catch(l){Lt(e,a,l)}}}catch(l){Lt(e,e.return,l)}if(e===t){Ae=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ae=o;break}Ae=e.return}}var _M=Math.ceil,xc=Qi.ReactCurrentDispatcher,jh=Qi.ReactCurrentOwner,qn=Qi.ReactCurrentBatchConfig,st=0,Jt=null,zt=null,nn=0,In=0,Bs=Pr(0),Xt=0,po=null,ts=0,Gc=0,Xh=0,Ka=null,En=null,Kh=0,ra=1/0,Fi=null,_c=!1,Qd=null,vr=null,Jo=!1,hr=null,vc=0,$a=0,ef=null,Ol=-1,Bl=0;function xn(){return st&6?Ut():Ol!==-1?Ol:Ol=Ut()}function Sr(t){return t.mode&1?st&2&&nn!==0?nn&-nn:tM.transition!==null?(Bl===0&&(Bl=sx()),Bl):(t=ht,t!==0||(t=window.event,t=t===void 0?16:fx(t.type)),t):1}function di(t,e,n,i){if(50<$a)throw $a=0,ef=null,Error(de(185));Ro(t,n,i),(!(st&2)||t!==Jt)&&(t===Jt&&(!(st&2)&&(Gc|=n),Xt===4&&cr(t,nn)),Rn(t,i),n===1&&st===0&&!(e.mode&1)&&(ra=Ut()+500,Oc&&Nr()))}function Rn(t,e){var n=t.callbackNode;ty(t,e);var i=nc(t,t===Jt?nn:0);if(i===0)n!==null&&Zp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Zp(n),e===1)t.tag===0?eM(Vm.bind(null,t)):Nx(Vm.bind(null,t)),qy(function(){!(st&6)&&Nr()}),n=null;else{switch(ax(i)){case 1:n=vh;break;case 4:n=ix;break;case 16:n=tc;break;case 536870912:n=rx;break;default:n=tc}n=C_(n,M_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function M_(t,e){if(Ol=-1,Bl=0,st&6)throw Error(de(327));var n=t.callbackNode;if(Ks()&&t.callbackNode!==n)return null;var i=nc(t,t===Jt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Sc(t,i);else{e=i;var r=st;st|=2;var s=w_();(Jt!==t||nn!==e)&&(Fi=null,ra=Ut()+500,$r(t,e));do try{yM();break}catch(o){E_(t,o)}while(!0);Dh(),xc.current=s,st=r,zt!==null?e=0:(Jt=null,nn=0,e=Xt)}if(e!==0){if(e===2&&(r=Ad(t),r!==0&&(i=r,e=tf(t,r))),e===1)throw n=po,$r(t,0),cr(t,i),Rn(t,Ut()),n;if(e===6)cr(t,i);else{if(r=t.current.alternate,!(i&30)&&!vM(r)&&(e=Sc(t,i),e===2&&(s=Ad(t),s!==0&&(i=s,e=tf(t,s))),e===1))throw n=po,$r(t,0),cr(t,i),Rn(t,Ut()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(de(345));case 2:Gr(t,En,Fi);break;case 3:if(cr(t,i),(i&130023424)===i&&(e=Kh+500-Ut(),10<e)){if(nc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){xn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Ud(Gr.bind(null,t,En,Fi),e);break}Gr(t,En,Fi);break;case 4:if(cr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-ui(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ut()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*_M(i/1960))-i,10<i){t.timeoutHandle=Ud(Gr.bind(null,t,En,Fi),i);break}Gr(t,En,Fi);break;case 5:Gr(t,En,Fi);break;default:throw Error(de(329))}}}return Rn(t,Ut()),t.callbackNode===n?M_.bind(null,t):null}function tf(t,e){var n=Ka;return t.current.memoizedState.isDehydrated&&($r(t,e).flags|=256),t=Sc(t,e),t!==2&&(e=En,En=n,e!==null&&nf(e)),t}function nf(t){En===null?En=t:En.push.apply(En,t)}function vM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!fi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function cr(t,e){for(e&=~Xh,e&=~Gc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ui(e),i=1<<n;t[n]=-1,e&=~i}}function Vm(t){if(st&6)throw Error(de(327));Ks();var e=nc(t,0);if(!(e&1))return Rn(t,Ut()),null;var n=Sc(t,e);if(t.tag!==0&&n===2){var i=Ad(t);i!==0&&(e=i,n=tf(t,i))}if(n===1)throw n=po,$r(t,0),cr(t,e),Rn(t,Ut()),n;if(n===6)throw Error(de(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Gr(t,En,Fi),Rn(t,Ut()),null}function $h(t,e){var n=st;st|=1;try{return t(e)}finally{st=n,st===0&&(ra=Ut()+500,Oc&&Nr())}}function ns(t){hr!==null&&hr.tag===0&&!(st&6)&&Ks();var e=st;st|=1;var n=qn.transition,i=ht;try{if(qn.transition=null,ht=1,t)return t()}finally{ht=i,qn.transition=n,st=e,!(st&6)&&Nr()}}function Yh(){In=Bs.current,wt(Bs)}function $r(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Yy(n)),zt!==null)for(n=zt.return;n!==null;){var i=n;switch(Ch(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&oc();break;case 3:na(),wt(Tn),wt(fn),Oh();break;case 5:kh(i);break;case 4:na();break;case 13:wt(Rt);break;case 19:wt(Rt);break;case 10:Lh(i.type._context);break;case 22:case 23:Yh()}n=n.return}if(Jt=t,zt=t=yr(t.current,null),nn=In=e,Xt=0,po=null,Xh=Gc=ts=0,En=Ka=null,jr!==null){for(e=0;e<jr.length;e++)if(n=jr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}jr=null}return t}function E_(t,e){do{var n=zt;try{if(Dh(),Ul.current=gc,mc){for(var i=Pt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}mc=!1}if(es=0,qt=jt=Pt=null,ja=!1,uo=0,jh.current=null,n===null||n.return===null){Xt=1,po=e,zt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=nn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=o,u=d.tag;if(!(d.mode&1)&&(u===0||u===11||u===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var h=Pm(a);if(h!==null){h.flags&=-257,Nm(h,a,o,s,e),h.mode&1&&Cm(s,c,e),e=h,l=c;var m=e.updateQueue;if(m===null){var S=new Set;S.add(l),e.updateQueue=S}else m.add(l);break e}else{if(!(e&1)){Cm(s,c,e),qh();break e}l=Error(de(426))}}else if(Tt&&o.mode&1){var g=Pm(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),Nm(g,a,o,s,e),Ph(ia(l,o));break e}}s=l=ia(l,o),Xt!==4&&(Xt=2),Ka===null?Ka=[s]:Ka.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=a_(s,l,e);Em(s,p);break e;case 1:o=l;var x=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(vr===null||!vr.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=o_(s,o,e);Em(s,y);break e}}s=s.return}while(s!==null)}T_(n)}catch(b){e=b,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function w_(){var t=xc.current;return xc.current=gc,t===null?gc:t}function qh(){(Xt===0||Xt===3||Xt===2)&&(Xt=4),Jt===null||!(ts&268435455)&&!(Gc&268435455)||cr(Jt,nn)}function Sc(t,e){var n=st;st|=2;var i=w_();(Jt!==t||nn!==e)&&(Fi=null,$r(t,e));do try{SM();break}catch(r){E_(t,r)}while(!0);if(Dh(),st=n,xc.current=i,zt!==null)throw Error(de(261));return Jt=null,nn=0,Xt}function SM(){for(;zt!==null;)b_(zt)}function yM(){for(;zt!==null&&!XS();)b_(zt)}function b_(t){var e=R_(t.alternate,t,In);t.memoizedProps=t.pendingProps,e===null?T_(t):zt=e,jh.current=null}function T_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=pM(n,e),n!==null){n.flags&=32767,zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Xt=6,zt=null;return}}else if(n=hM(n,e,In),n!==null){zt=n;return}if(e=e.sibling,e!==null){zt=e;return}zt=e=t}while(e!==null);Xt===0&&(Xt=5)}function Gr(t,e,n){var i=ht,r=qn.transition;try{qn.transition=null,ht=1,MM(t,e,n,i)}finally{qn.transition=r,ht=i}return null}function MM(t,e,n,i){do Ks();while(hr!==null);if(st&6)throw Error(de(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(de(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(ny(t,s),t===Jt&&(zt=Jt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Jo||(Jo=!0,C_(tc,function(){return Ks(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=qn.transition,qn.transition=null;var a=ht;ht=1;var o=st;st|=4,jh.current=null,gM(t,n),S_(n,t),Gy(Ld),ic=!!Dd,Ld=Dd=null,t.current=n,xM(n),KS(),st=o,ht=a,qn.transition=s}else t.current=n;if(Jo&&(Jo=!1,hr=t,vc=r),s=t.pendingLanes,s===0&&(vr=null),qS(n.stateNode),Rn(t,Ut()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(_c)throw _c=!1,t=Qd,Qd=null,t;return vc&1&&t.tag!==0&&Ks(),s=t.pendingLanes,s&1?t===ef?$a++:($a=0,ef=t):$a=0,Nr(),null}function Ks(){if(hr!==null){var t=ax(vc),e=qn.transition,n=ht;try{if(qn.transition=null,ht=16>t?16:t,hr===null)var i=!1;else{if(t=hr,hr=null,vc=0,st&6)throw Error(de(331));var r=st;for(st|=4,Ae=t.current;Ae!==null;){var s=Ae,a=s.child;if(Ae.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ae=c;Ae!==null;){var d=Ae;switch(d.tag){case 0:case 11:case 15:Xa(8,d,s)}var u=d.child;if(u!==null)u.return=d,Ae=u;else for(;Ae!==null;){d=Ae;var f=d.sibling,h=d.return;if(x_(d),d===c){Ae=null;break}if(f!==null){f.return=h,Ae=f;break}Ae=h}}}var m=s.alternate;if(m!==null){var S=m.child;if(S!==null){m.child=null;do{var g=S.sibling;S.sibling=null,S=g}while(S!==null)}}Ae=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ae=a;else e:for(;Ae!==null;){if(s=Ae,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Xa(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Ae=p;break e}Ae=s.return}}var x=t.current;for(Ae=x;Ae!==null;){a=Ae;var _=a.child;if(a.subtreeFlags&2064&&_!==null)_.return=a,Ae=_;else e:for(a=x;Ae!==null;){if(o=Ae,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Hc(9,o)}}catch(b){Lt(o,o.return,b)}if(o===a){Ae=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ae=y;break e}Ae=o.return}}if(st=r,Nr(),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Lc,t)}catch{}i=!0}return i}finally{ht=n,qn.transition=e}}return!1}function Wm(t,e,n){e=ia(n,e),e=a_(t,e,1),t=_r(t,e,1),e=xn(),t!==null&&(Ro(t,1,e),Rn(t,e))}function Lt(t,e,n){if(t.tag===3)Wm(t,t,n);else for(;e!==null;){if(e.tag===3){Wm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(vr===null||!vr.has(i))){t=ia(n,t),t=o_(e,t,1),e=_r(e,t,1),t=xn(),e!==null&&(Ro(e,1,t),Rn(e,t));break}}e=e.return}}function EM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=xn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(nn&n)===n&&(Xt===4||Xt===3&&(nn&130023424)===nn&&500>Ut()-Kh?$r(t,0):Xh|=n),Rn(t,e)}function A_(t,e){e===0&&(t.mode&1?(e=Go,Go<<=1,!(Go&130023424)&&(Go=4194304)):e=1);var n=xn();t=qi(t,e),t!==null&&(Ro(t,e,n),Rn(t,n))}function wM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),A_(t,n)}function bM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(de(314))}i!==null&&i.delete(e),A_(t,n)}var R_;R_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Tn.current)wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return wn=!1,fM(t,e,n);wn=!!(t.flags&131072)}else wn=!1,Tt&&e.flags&1048576&&Dx(e,uc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;kl(t,e),t=e.pendingProps;var r=Qs(e,fn.current);Xs(e,n),r=zh(null,e,i,t,r,n);var s=Hh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(i)?(s=!0,lc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Uh(e),r.updater=zc,e.stateNode=r,r._reactInternals=e,Gd(e,i,t,n),e=jd(null,e,i,!0,s,n)):(e.tag=0,Tt&&s&&Rh(e),gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(kl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=AM(i),t=ai(i,t),r){case 0:e=Wd(null,e,i,t,n);break e;case 1:e=Im(null,e,i,t,n);break e;case 11:e=Dm(null,e,i,t,n);break e;case 14:e=Lm(null,e,i,ai(i.type,t),n);break e}throw Error(de(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Wd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Im(t,e,i,r,n);case 3:e:{if(d_(e),t===null)throw Error(de(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ox(t,e),hc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ia(Error(de(423)),e),e=Um(t,e,i,n,r);break e}else if(i!==r){r=ia(Error(de(424)),e),e=Um(t,e,i,n,r);break e}else for(On=xr(e.stateNode.containerInfo.firstChild),Bn=e,Tt=!0,li=null,n=Fx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ea(),i===r){e=Zi(t,e,n);break e}gn(t,e,i,n)}e=e.child}return e;case 5:return Bx(e),t===null&&Bd(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Id(i,r)?a=null:s!==null&&Id(i,s)&&(e.flags|=32),u_(t,e),gn(t,e,a,n),e.child;case 6:return t===null&&Bd(e),null;case 13:return f_(t,e,n);case 4:return Fh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ta(e,null,i,n):gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),Dm(t,e,i,r,n);case 7:return gn(t,e,e.pendingProps,n),e.child;case 8:return gn(t,e,e.pendingProps.children,n),e.child;case 12:return gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,_t(dc,i._currentValue),i._currentValue=a,s!==null)if(fi(s.value,a)){if(s.children===r.children&&!Tn.current){e=Zi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ji(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),zd(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(de(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),zd(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Xs(e,n),r=Zn(r),i=i(r),e.flags|=1,gn(t,e,i,n),e.child;case 14:return i=e.type,r=ai(i,e.pendingProps),r=ai(i.type,r),Lm(t,e,i,r,n);case 15:return l_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:ai(i,r),kl(t,e),e.tag=1,An(i)?(t=!0,lc(e)):t=!1,Xs(e,n),s_(e,i,r),Gd(e,i,r,n),jd(null,e,i,!0,t,n);case 19:return h_(t,e,n);case 22:return c_(t,e,n)}throw Error(de(156,e.tag))};function C_(t,e){return nx(t,e)}function TM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,e,n,i){return new TM(t,e,n,i)}function Zh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function AM(t){if(typeof t=="function")return Zh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===gh)return 11;if(t===xh)return 14}return 2}function yr(t,e){var n=t.alternate;return n===null?(n=Yn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function zl(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Zh(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Cs:return Yr(n.children,r,s,e);case mh:a=8,r|=8;break;case fd:return t=Yn(12,n,e,r|2),t.elementType=fd,t.lanes=s,t;case hd:return t=Yn(13,n,e,r),t.elementType=hd,t.lanes=s,t;case pd:return t=Yn(19,n,e,r),t.elementType=pd,t.lanes=s,t;case B0:return Vc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case k0:a=10;break e;case O0:a=9;break e;case gh:a=11;break e;case xh:a=14;break e;case ar:a=16,i=null;break e}throw Error(de(130,t==null?t:typeof t,""))}return e=Yn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Yr(t,e,n,i){return t=Yn(7,t,i,e),t.lanes=n,t}function Vc(t,e,n,i){return t=Yn(22,t,i,e),t.elementType=B0,t.lanes=n,t.stateNode={isHidden:!1},t}function wu(t,e,n){return t=Yn(6,t,null,e),t.lanes=n,t}function bu(t,e,n){return e=Yn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function RM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=su(0),this.expirationTimes=su(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=su(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Jh(t,e,n,i,r,s,a,o,l){return t=new RM(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Yn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Uh(s),t}function CM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function P_(t){if(!t)return br;t=t._reactInternals;e:{if(cs(t)!==t||t.tag!==1)throw Error(de(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(de(171))}if(t.tag===1){var n=t.type;if(An(n))return Px(t,n,e)}return e}function N_(t,e,n,i,r,s,a,o,l){return t=Jh(n,i,!0,t,r,s,a,o,l),t.context=P_(null),n=t.current,i=xn(),r=Sr(n),s=ji(i,r),s.callback=e??null,_r(n,s,r),t.current.lanes=r,Ro(t,r,i),Rn(t,i),t}function Wc(t,e,n,i){var r=e.current,s=xn(),a=Sr(r);return n=P_(n),e.context===null?e.context=n:e.pendingContext=n,e=ji(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=_r(r,e,a),t!==null&&(di(t,r,a,s),Il(t,r,a)),a}function yc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function jm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Qh(t,e){jm(t,e),(t=t.alternate)&&jm(t,e)}function PM(){return null}var D_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ep(t){this._internalRoot=t}jc.prototype.render=ep.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(de(409));Wc(t,e,null,null)};jc.prototype.unmount=ep.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ns(function(){Wc(null,t,null,null)}),e[Yi]=null}};function jc(t){this._internalRoot=t}jc.prototype.unstable_scheduleHydration=function(t){if(t){var e=cx();t={blockedOn:null,target:t,priority:e};for(var n=0;n<lr.length&&e!==0&&e<lr[n].priority;n++);lr.splice(n,0,t),n===0&&dx(t)}};function tp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Xc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Xm(){}function NM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=yc(a);s.call(c)}}var a=N_(e,i,t,0,null,!1,!1,"",Xm);return t._reactRootContainer=a,t[Yi]=a.current,so(t.nodeType===8?t.parentNode:t),ns(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=yc(l);o.call(c)}}var l=Jh(t,0,!1,null,null,!1,!1,"",Xm);return t._reactRootContainer=l,t[Yi]=l.current,so(t.nodeType===8?t.parentNode:t),ns(function(){Wc(e,l,n,i)}),l}function Kc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=yc(a);o.call(l)}}Wc(e,a,t,r)}else a=NM(n,e,t,r,i);return yc(a)}ox=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ia(e.pendingLanes);n!==0&&(Sh(e,n|1),Rn(e,Ut()),!(st&6)&&(ra=Ut()+500,Nr()))}break;case 13:ns(function(){var i=qi(t,1);if(i!==null){var r=xn();di(i,t,1,r)}}),Qh(t,1)}};yh=function(t){if(t.tag===13){var e=qi(t,134217728);if(e!==null){var n=xn();di(e,t,134217728,n)}Qh(t,134217728)}};lx=function(t){if(t.tag===13){var e=Sr(t),n=qi(t,e);if(n!==null){var i=xn();di(n,t,e,i)}Qh(t,e)}};cx=function(){return ht};ux=function(t,e){var n=ht;try{return ht=t,e()}finally{ht=n}};wd=function(t,e,n){switch(e){case"input":if(xd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=kc(i);if(!r)throw Error(de(90));H0(i),xd(i,r)}}}break;case"textarea":V0(t,n);break;case"select":e=n.value,e!=null&&Gs(t,!!n.multiple,e,!1)}};q0=$h;Z0=ns;var DM={usingClientEntryPoint:!1,Events:[Po,Ls,kc,$0,Y0,$h]},wa={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},LM={bundleType:wa.bundleType,version:wa.version,rendererPackageName:wa.rendererPackageName,rendererConfig:wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qi.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ex(t),t===null?null:t.stateNode},findFiberByHostInstance:wa.findFiberByHostInstance||PM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qo.isDisabled&&Qo.supportsFiber)try{Lc=Qo.inject(LM),bi=Qo}catch{}}Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=DM;Gn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!tp(e))throw Error(de(200));return CM(t,e,null,n)};Gn.createRoot=function(t,e){if(!tp(t))throw Error(de(299));var n=!1,i="",r=D_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Jh(t,1,!1,null,null,n,!1,i,r),t[Yi]=e.current,so(t.nodeType===8?t.parentNode:t),new ep(e)};Gn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(de(188)):(t=Object.keys(t).join(","),Error(de(268,t)));return t=ex(e),t=t===null?null:t.stateNode,t};Gn.flushSync=function(t){return ns(t)};Gn.hydrate=function(t,e,n){if(!Xc(e))throw Error(de(200));return Kc(null,t,e,!0,n)};Gn.hydrateRoot=function(t,e,n){if(!tp(t))throw Error(de(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=D_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=N_(e,null,t,1,n??null,r,!1,s,a),t[Yi]=e.current,so(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new jc(e)};Gn.render=function(t,e,n){if(!Xc(e))throw Error(de(200));return Kc(null,t,e,!1,n)};Gn.unmountComponentAtNode=function(t){if(!Xc(t))throw Error(de(40));return t._reactRootContainer?(ns(function(){Kc(null,null,t,!1,function(){t._reactRootContainer=null,t[Yi]=null})}),!0):!1};Gn.unstable_batchedUpdates=$h;Gn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Xc(n))throw Error(de(200));if(t==null||t._reactInternals===void 0)throw Error(de(38));return Kc(t,e,n,!1,i)};Gn.version="18.3.1-next-f1338f8080-20240426";function L_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(L_)}catch(t){console.error(t)}}L_(),L0.exports=Gn;var IM=L0.exports,I_,Km=IM;I_=Km.createRoot,Km.hydrateRoot;const UM={start:{name:"Startstück",size:"2×2",blk:[0,0,2,2],exit:[2,0,0],drop:0,len:0,path:[{line:[[1,1],[2,.5]]}]},end:{name:"Zielstück",size:"2×2",blk:[0,0,2,2],exit:null,drop:0,len:1,path:[{line:[[0,.5],[1,1]]}]},s2:{name:"Kurze Bahn",size:"2×2",inv:"s2",w:1.2,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,path:[{line:[[0,.5],[2,.5]]}]},s4:{name:"Mittlere Bahn",size:"4×2",inv:"s4",w:1.5,blk:[0,0,4,2],exit:[4,0,0],drop:0,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},s8:{name:"Lange Bahn",size:"8×2",inv:"s8",w:1.3,blk:[0,0,8,2],exit:[8,0,0],drop:0,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},c2r:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,0,2,2],exit:[1,2,1],drop:0,len:2.2,path:[{arc:{c:[0,1],r:.5,a0:270,a1:360}},{line:[[.5,1],[.5,2]]}]},c2l:{name:"Kurve",size:"2×2",inv:"c2",w:2.4,blk:[0,-1,2,2],exit:[1,-1,3],drop:0,len:2.2,path:[{line:[[0,.5],[1,.5]]},{arc:{c:[1,0],r:.5,a0:90,a1:0}},{line:[[1.5,0],[1.5,-1]]}]},c4r:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,0,4,4],exit:[3,4,1],drop:0,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},c4l:{name:"Große Kurve",size:"4×4",inv:"c4",w:2.8,blk:[0,-3,4,4],exit:[3,-3,3],drop:0,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},w6:{name:"Kehre",size:"6×6",inv:"w6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:0,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]},x2:{name:"Kreuzung",size:"2×2",inv:"x2",w:1.6,blk:[0,0,2,2],exit:[2,0,0],drop:0,len:2,cross:1,path:[{line:[[0,.5],[2,.5]]}]},r2:{name:"Kurze Rutsche",size:"2×2",inv:"r2",w:1.8,blk:[0,0,2,2],exit:[2,0,0],drop:1,len:2,path:[{line:[[0,.5],[2,.5]]}]},r4:{name:"Mittlere Rutsche",size:"4×2",inv:"r4",w:2.4,blk:[0,0,4,2],exit:[4,0,0],drop:1,len:4,tun:1,path:[{line:[[0,.5],[4,.5]]}]},r8:{name:"Lange Rutsche",size:"8×2",inv:"r8",w:2.2,blk:[0,0,8,2],exit:[8,0,0],drop:1,len:8,tun:1,path:[{line:[[0,.5],[8,.5]]}]},cr4r:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,0,4,4],exit:[3,4,1],drop:1,len:4.5,path:[{line:[[0,.5],[.5,.5]]},{arc:{c:[.5,2.5],r:2,a0:270,a1:360}},{line:[[2.5,2.5],[2.5,4]]}]},cr4l:{name:"Kurvenrutsche",size:"4×4",inv:"cr4",w:2.6,blk:[0,-3,4,4],exit:[3,-3,3],drop:1,len:4.5,path:[{line:[[0,.5],[1.5,.5]]},{arc:{c:[1.5,-1.5],r:2,a0:90,a1:0}},{line:[[3.5,-1.5],[3.5,-3]]}]},wr6:{name:"Wenderutsche",size:"6×6",inv:"wr6",w:2,blk:[0,0,6,6],exit:[0,6,2],drop:1,len:9,path:[{line:[[0,.5],[3,.5]]},{arc:{c:[3,3],r:2.5,a0:270,a1:450}},{line:[[3,5.5],[0,5.5]]}]}},FM={s2:"#F5C400",s4:"#F5C400",s8:"#F5C400",c2r:"#E30613",c2l:"#E30613",c4r:"#E30613",c4l:"#E30613",w6:"#0061A8",x2:"#F5C400",r2:"#008D36",r4:"#008D36",r8:"#008D36",cr4r:"#0061A8",cr4l:"#0061A8",wr6:"#008D36",start:"#90A4AE",end:"#90A4AE"},kM={klein:{label:"Klein",emoji:"🐭",level:3,target:16,grid:14},mittel:{label:"Mittel",emoji:"🦊",level:5,target:30,grid:22},gross:{label:"Groß",emoji:"🐲",level:7,target:48,grid:30}},OM={gemischt:"Gemischt",kurvenreich:"Kurvenreich",rasant:"Rasant"},BM={mini45:{short:"Mini",parts:45,plates:1,label:"Baukasten mini (45 Teile)",desc:"45 Teile: 21 Bahnelemente, 21 Bausteine, 1 Grundplatte, 2 Kugeln",inv:{s2:2,s4:2,s8:0,c2:6,c4:2,w6:0,x2:0,r2:3,r4:2,r8:0,cr4:0,wr6:0,tunnel:2,terminal:2,bricks:21,kugeln:2}},basis123:{short:"Basis",parts:123,plates:2,label:"Baukasten basis (123 Teile)",desc:"123 Teile: 50 Bahnelemente, 67 Bausteine, 2 Grundplatten, 4 Kugeln",inv:{s2:8,s4:2,s8:3,c2:6,c4:7,w6:5,x2:1,r2:3,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:67,kugeln:4}},maxi213:{short:"Maxi",parts:213,plates:1,label:"Baukasten maxi (213 Teile)",desc:"213 Teile: 90 Bahnelemente, 118 Bausteine, 1 Grundplatte, 4 Kugeln",inv:{s2:12,s4:8,s8:4,c2:12,c4:8,w6:5,x2:1,r2:4,r4:8,r8:0,cr4:8,wr6:8,tunnel:8,terminal:4,bricks:118,kugeln:4}},mega585:{short:"Mega",parts:585,plates:2,label:"Baukasten mega (585 Teile)",desc:"585 Teile: 162 Bahnelemente, 377 Bausteine, 18 Sonderbauteile, 2 Grundplatten, 26 Kugeln",inv:{s2:19,s4:14,s8:12,c2:26,c4:13,w6:6,x2:1,r2:17,r4:14,r8:0,cr4:18,wr6:2,tunnel:16,terminal:4,bricks:377,kugeln:26}},bahnelemente55:{short:"Bahnelemente 55",parts:55,plates:0,label:"55-teiliges Bahnelemente Set",desc:"55 Teile: 51 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:8,s4:2,s8:4,c2:6,c4:8,w6:5,x2:1,r2:2,r4:8,r8:0,cr4:0,wr6:0,tunnel:4,terminal:3,bricks:0,kugeln:4}},bahnelemente128:{short:"Bahnelemente 128",parts:128,plates:0,label:"128-teiliges Bahnelemente Set",desc:"128 Teile: 124 Bahnelemente, 4 Kugeln (ohne Bausteine und Grundplatte)",inv:{s2:12,s4:8,s8:8,c2:16,c4:12,w6:8,x2:2,r2:10,r4:12,r8:0,cr4:16,wr6:8,tunnel:8,terminal:4,bricks:0,kugeln:4}},"xxl-sammlung":{short:"Sammlung XXL",parts:0,plates:0,label:"Sammlung XXL (4× mega + 2× Bahnelemente 128)",desc:"Empfehlung für die Riesigen Bahnen: 4× Baukasten mega und 2× Bahnelemente-Set 128 = 792 Bahnelemente, rund 3200 Bausteine für die hohen Stütztürme, 24 Start-/Zielstücke, 80 Tunneldächer, 112 Kugeln. Kein offizielles Set, sondern die Sammlung, für die die Riesigen Bahnen gerechnet sind. Für die Grundfläche (bis 56 x 6 Noppen) braucht ihr mehrere große Grundplatten (24 x 24 Noppen) nebeneinander – Grundplatten sind in keinem Set enthalten.",official:!1,inv:{s2:100,s4:72,s8:64,c2:136,c4:76,w6:40,x2:8,r2:88,r4:80,r8:0,cr4:104,wr6:24,tunnel:80,terminal:24,bricks:3200,kugeln:112}}},zM=[{inv:"s2",name:"Kurze Bahn",size:"2×2",color:"#F5C400"},{inv:"s4",name:"Mittlere Bahn",size:"4×2",color:"#F5C400"},{inv:"s8",name:"Lange Bahn",size:"8×2",color:"#F5C400"},{inv:"c2",name:"Kurve",size:"2×2",color:"#E30613"},{inv:"c4",name:"Große Kurve",size:"4×4",color:"#E30613"},{inv:"w6",name:"Kehre (180°)",size:"6×6",color:"#0061A8"},{inv:"x2",name:"Kreuzung",size:"2×2",color:"#F5C400"},{inv:"r2",name:"Kurze Rutsche",size:"2×2",color:"#008D36"},{inv:"r4",name:"Mittlere Rutsche",size:"4×2",color:"#008D36"},{inv:"r8",name:"Lange Rutsche",size:"8×2",color:"#008D36"},{inv:"cr4",name:"Kurvenrutsche",size:"4×4",color:"#0061A8"},{inv:"wr6",name:"Wenderutsche (180°)",size:"6×6",color:"#008D36"},{inv:"tunnel",name:"Tunneldach",size:"3×2",color:"#607D8B"},{inv:"terminal",name:"Start-/Zielstück",size:"2×2",color:"#90A4AE"},{inv:"bricks",name:"Bausteine (für Stütztürme)",size:"-",color:"#F4F4F0"},{inv:"kugeln",name:"Kugeln",size:"-",color:"#CFD8DC"}],Nn={pieces:UM,colors:FM,sizes:kM,styles:OM,presets:BM,partRows:zM},np=Nn.presets,Mc=Object.keys(np),U_=[...new Set(Object.values(np).flatMap(t=>Object.keys(t.inv)))];function rf(t,e={}){const n={...e};for(const i of U_){const r=Mc.reduce((s,a)=>s+(t[a]||0)*(np[a].inv[i]||0),0);n[i]=Math.max(0,r+(e[i]||0))}return n}function F_(t,e,n={}){const i=rf(t),r=rf(t,n),s={...n};for(const[a,o]of Object.entries(e)){if(r[a]===o)continue;const l=o-(i[a]||0);l===0?delete s[a]:s[a]=l}return s}function $m(t){const e=(t==null?void 0:t.presetId)??(t!=null&&t.inv?"custom":"maxi213"),n=(t==null?void 0:t.counts)??(Mc.includes(e)?{[e]:1}:{});return{counts:n,extras:(t==null?void 0:t.extras)??F_(n,(t==null?void 0:t.inv)||{})}}const Ym=U_,qm=[[1,0],[0,1],[-1,0],[0,-1]],Un=([t,e],n,i)=>[t+qm[n][0]*i,e+qm[n][1]*i],sa=t=>(t+2)%4;function sf(t,e,n,i,r,s){var P;const a=e.blk[2],o=((P=e.exit)==null?void 0:P[2])||0,l=(i+o)%4,c=o?Un(Un(n,i,a-1),l,a-1):Un(n,i,a),d=o?Un(Un(n,i,a/2),l,a/2-1):Un(n,i,a/2),u=o||i%2===0?a:2,f=o||i%2?a:2,{inlet:h,outlet:m}=s,S=h?c:n,g=h?n:c,p=h?sa(l):i,x=h?sa(i):l,_=x===(p+1)%4,y=p*90+(_?-90:90),b=o?[{arc:{c:Un(S,x,a-1),r:a-1,a0:y,a1:p*90}}]:[{line:[S,g]}],[w,v]=Un(S,(p+3)%4,1);return{k:h&&o?t.slice(0,-1)+(_?"r":"l"):t,dir:p,next:x,entry:S,exitPt:g,path:b,ox:w,oy:v,bx:d[0]-u/2,by:d[1]-f/2,bw:u,bh:f,level:r+(h?e.drop:0),drop:e.drop,len:e.len,inlet:h,outlet:m,label:h?"Einlauf "+h:"Auslauf "+m}}function HM({part:t,inputs:e,outputs:n,edges:i,hub:r,cap:s,need:a,limits:o,defs:l,rng:c,style:d,grid:u,plates:f}){const h=I=>({error:I}),m=e.length+n.length;if(s("terminal")<m)return h("Mehrstöckig braucht "+m+" Start- und Zielstücke. Bitte Bestand und Höchstmenge prüfen.");if(!f)return h("Mehrstöckig braucht mindestens eine große Grundplatte (20 × 28 Noppen).");const S=Math.min(f,u<20?1:u<30?2:3),g=S*20,p=28;if(r.bw+8>g||r.bh+8>p)return h("Für das Druckteil fehlen freie Ränder. Bitte eine größere Bahn wählen.");const x=S===3?2:1,_=g/2-Math.floor(r.bw/2),y=p/2-Math.floor(r.bh/2);Object.assign(r,{ox:_,oy:y,bx:_,by:y,base:x,level:r.level+x});const b=VM(r);if(b.length<1)return h("Keine tragende 2×2-Fläche an der Unterseite erkannt. Bitte den einfachen Aufbau verwenden.");const w=[...n.map((I,O)=>({p:I,outlet:O+1})),...e.map((I,O)=>({p:I,inlet:O+1}))],v=d==="rasant",E=d==="kurvenreich",P=["s2","s4","s8","c2l","c2r","c4l","c4r","x2"],A=["r2","r4","r8","cr4l","cr4r"];let N,C=-1;for(let I=0;I<48||!N&&I<110;I++){let V=function(le,ye){ye>0&&(F.push({cell:le,h:ye,width:2}),z+=ye)},W=function(le,ye){const{bx:Be,by:Qe,bw:Ge,bh:St,level:Ke,drop:Ht,entry:at,exitPt:kt,dir:pt,next:At}=le,Ye=le.def=l[le.k],Ie=Ye.inv||"terminal";if(Be<0||Qe<0||Be+Ge>g||Qe+St>p||Ke<Ht||(O[Ie]||0)>=s(Ie))return;const L=[],bt=new Set;for(let tt=Be;tt<Be+Ge;tt++)for(let Ce=Qe;Ce<Qe+St;Ce++){if(!ye&&tt>=_&&tt<_+r.bw&&Ce>=y&&Ce<y+r.bh)return;const Fe=Ce*g+tt,D=H[Fe];if(D){const T=pt%2?Ce-Qe:tt-Be;if(le.k!=="s8"||T<2||T>=6||Ke-D.level<3||D.crossing||D.dir%2===pt%2||D.next!==D.dir||D.k==="end"||D.k==="start")return;bt.add(D)}L.push([Fe,D])}const it=F.length,ot=z,xe=(tt,Ce)=>V(tt.map(Fe=>Fe-1),Ce);if(xe(Un(at,pt,1),Ke),(Ye.blk[2]>=8||pt!==At&&Ye.blk[2]>=4)&&xe(Un(kt,sa(At),1),Ke-Ht),z>s("bricks")){z=ot,F.length=it;return}le.crossing=bt.size;for(const[tt]of L)H[tt]=le;return O[Ie]=(O[Ie]||0)+1,()=>{for(const[tt,Ce]of L)H[tt]=Ce;--O[Ie]===0&&delete O[Ie],F.length=it,z=ot}};const O={[t.id]:1},H=new Array(g*p),F=[];let z=0,B=!0;for(const le of b)V(le,x);const $=w.map(le=>({...le,path:[],pos:[_+le.p.xy[0],y+le.p.xy[1]],dir:le.p.dir,z:le.p.level+x}));for(const le of $){for(const ye of c()<.5?["s4","s2"]:["s2","s4"]){const Be=sf(ye,l[ye],le.pos,le.dir,le.z,le);if(W(Be,!0)){le.path.push(Be),le.pos=le.inlet?Be.entry:Be.exitPt;break}}if(!le.path.length){B=!1;break}}if(!B)continue;const te=Math.max(4,S*5-Math.floor(I/10));for(const le of $){let St=function(Ke,Ht,at,kt){if(--Ge<0)return!1;const pt=kt===ye?[le.inlet?"start":"end"]:Qe.has(kt)?A:P,At=[];for(const Ye of pt){const Ie=l[Ye],L=Ie.inv||"terminal";if((O[L]||0)>=s(L))continue;const bt=sf(Ye,Ie,Ke,Ht,at,le),it=Ye.startsWith("c"),ot=(it?E?.21:v?-.12:.12:0)+(Ye==="s8"&&le.inlet?.24:0)+(Ye==="x2"?.06:0)+(Ie.blk[2]===4&&it?-.17:0);At.push({q:bt,s:c()+ot+((O[L]||0)<a(L)?3:0)})}At.sort((Ye,Ie)=>Ie.s-Ye.s);for(const{q:Ye}of At){const Ie=W(Ye,!1);if(Ie){if(le.path.push(Ye),kt===ye||St(le.inlet?Ye.entry:Ye.exitPt,le.inlet?sa(Ye.dir):Ye.next,at+(le.inlet?Ye.drop:-Ye.drop),kt+1))return!0;if(le.path.pop(),Ie(),Ge<0)break}}return!1};const ye=Math.max(4,te-(le.inlet?3:0)),Be=le.inlet?Math.min(ye-2,S+(v?2:0)):le.z;if(Be>ye-1){B=!1;break}const Qe=new Set;for(let Ke=0;Ke<Be;Ke++)Qe.add(le.inlet?ye-1-Math.round(Ke*(ye-2)/(Be-.7)):1+Math.floor((Ke+.4)*(ye-1)/Be));let Ge=180;if(!St(le.pos,le.dir,le.z,1)){B=!1;break}}if(!B)continue;const re=[...$.filter(le=>le.outlet).flatMap(le=>le.path),r,...$.filter(le=>le.inlet).flatMap(le=>le.path.reverse())],X=re.reduce((le,ye)=>le+(ye.crossing||0),0),se=(O.c2||0)+(O.c4||0)+(O.cr4||0),ie=re.filter(le=>le.def.tun),he=Math.min(s("tunnel"),ie.length,Math.max(a("tunnel"),Math.floor(re.length/6))),pe={...O,bricks:z,tunnel:he,kugeln:1};if(Object.keys(o).some(le=>(pe[le]||0)<a(le)||(pe[le]||0)>s(le)))continue;const Re=re.length+Math.min(X,6)*3+se*(E?.3:.06)+z/200;if(!(Re<=C)){for(let le=0;le<he;le++)ie[Math.floor(le*ie.length/he)].tunnel=!0;C=Re,N={ok:!0,network:{feet:b.length,inputs:e.length,outputs:n.length,edges:i,plates:S},pieces:re,used:O,towers:F,bricks:z,startLevel:Math.max(...re.map(le=>le.level)),bbox:[0,0,g,p],name:t.name+" · Mehrstöckig",tun:he,stats:{turns:se,slides:re.filter(le=>le!==r&&le.drop).length,crossings:X,trackUsed:re.length-m}}}}return N&&!a("bricks")&&GM(N),N||h("Kein mehrstöckiger Plan passt. Prüfe Stützen, Pflichtmengen und Grundplatten oder wähle eine andere Größe.")}function GM(t){var n;const e=t.pieces;for(let i=0;i<e.length;i++){const r=e[i];if(!r.outlet||r.k!=="s8"||r.level===0)continue;let s=i+1;for(;["s2","s4","s8"].includes((n=e[s])==null?void 0:n.k);)s++;const a=e[s];if((a==null?void 0:a.k)!=="r4"||s-i<3)continue;const o=e.slice(i,s+1),l=h=>Un(h.entry,h.dir,1).map(m=>m-1),c=o.flatMap(h=>h.k==="s8"?[l(h),Un(h.exitPt,sa(h.dir),1).map(m=>m-1)]:[l(h)]);t.towers=t.towers.filter(h=>!c.some(([m,S])=>h.cell[0]===m&&h.cell[1]===S));let d=r.entry,u=r.level;const f=[a,...o.slice(1,-1),r];for(const[h,m]of f.entries()){const S=sf(m.k,m.def,d,r.dir,u,r);S.def=m.def,S.tunnel=m.tunnel,u&&(t.towers.push({cell:l(S),h:u,width:2}),S.k==="s8"&&t.towers.push({cell:Un(S.exitPt,sa(S.dir),1).map(g=>g-1),h:u,width:2})),e[i+h]=S,d=S.exitPt,u-=S.drop}i=s}t.bricks=t.towers.reduce((i,r)=>i+r.h,0)}function VM(t){const{mesh:e,offset:n}=t.def,{bw:i,bh:r}=t,s=new Set;for(let l=0;l<e.length;l+=3){if(e[l+2]>1)continue;const c=Math.floor(e[l]/16+n[0]),d=Math.floor(e[l+1]/16+n[1]);c>=0&&c<i&&d>=0&&d<r&&s.add(d*i+c)}const a=[];for(let l=1;l<=r-3;l++)for(let c=1;c<=i-3;c++)[0,1,i,i+1].every(d=>s.has(l*i+c+d))&&a.push([c,l]);const o=[];for(;o.length<4&&a.length;){const l=([d,u])=>Math.min(...(o.length?o:[[i/2-1,r/2-1]]).map(([f,h])=>(d-f)**2+(u-h)**2));a.sort((d,u)=>l(u)-l(d));const c=a.shift();o.every(([d,u])=>Math.abs(d-c[0])>=2||Math.abs(u-c[1])>=2)&&o.push(c)}return o.map(([l,c])=>[t.bx+l,t.by+c])}const Zm=[[1,0],[0,1],[-1,0],[0,-1]],Kr=([t,e],n,i)=>[t+Zm[n][0]*i,e+Zm[n][1]*i];function k_(t){const{w:e,h:n}=t.graph;return{inv:t.id,name:t.name,color:"#9333ea",size:e+"×"+n,shape:"network",blk:[0,0,e,n],drop:t.drop,len:0,mesh:t.mesh,offset:[(e-t.dims[0]/16)/2,(n-t.dims[1]/16)/2]}}function Tu(t,e,n,i,r,s){var g;const a=e.blk[2],o=((g=e.exit)==null?void 0:g[2])||0,l=Kr(n,i,a/2),c=(i+o)%4,d=Kr(l,c,a/2),[u,f]=Kr(n,(i+3)%4,1),h=i%2?2:a,m=i%2?a:2,S=o?[{arc:{c:Kr(n,c,1),r:1,a0:i*90+(o===1?-90:90),a1:i*90}}]:[{line:[n,d]}];return{k:t,def:e,dir:i,ox:u,oy:f,level:r,bx:l[0]-h/2,by:l[1]-m/2,bw:h,bh:m,len:e.len,drop:e.drop,label:s,entry:n,exitPt:d,path:S,next:c}}function Jm(t,e,n,i,r,s,a,o){const l=A=>({error:A}),c=A=>{var N;return Math.min(e[A]??0,((N=n[A])==null?void 0:N.max)??1/0)},d=A=>{var N;return((N=n[A])==null?void 0:N.min)??0},{w:u,h:f,ports:h,routes:m}=t.graph,S=h.filter(A=>A.role==="in"),g=h.filter(A=>A.role==="out");if(!t.mesh||t.pending)return l("Druckteil noch nicht verfügbar. Bitte den Import prüfen.");for(const[A,N]of Object.entries(n))if(![N.min??0,N.max??0].every(C=>Number.isSafeInteger(C)&&C>=0)||d(A)>c(A))return l("Bitte prüfe Mindestmenge, Höchstmenge und Bestand.");if(c(t.id)<1||c("terminal")<g.length||c("kugeln")<1)return l("Für dieses Teil werden "+g.length+" Ziele und eine Kugel benötigt.");const p=Math.max(i,u+8),x=Math.max(i,f+8),_=Math.floor((p-u)/2),y=Math.floor((x-f)/2),b=k_(t),w=Math.max(...S.map(A=>A.level))+1,v={k:t.id,def:b,dir:0,ox:_,oy:y,bx:_,by:y,bw:u,bh:f,level:w-1,drop:t.drop,len:0,path:[],label:"Druckteil"},E=A=>[_+A.xy[0],y+A.xy[1]],P=m.filter(A=>h[A.from].role==="in"&&h[A.to].role==="out").map(A=>({...A,inlet:S.findIndex(N=>N.id===A.from)+1,outlet:g.findIndex(N=>N.id===A.to)+1}));if(a!=null&&a.multi)return HM({part:t,inputs:S,outputs:g,edges:P,hub:v,cap:c,need:d,limits:n,defs:r,rng:s,style:o,grid:i,plates:a.plates});for(let A=0;A<160;A++){let H=function($,te=!1){const{bx:re,by:X,bw:se,bh:ie}=$,he=$.def.inv||"terminal";if((I[he]||0)>=c(he)||re<0||X<0||re+se>p||X+ie>x)return!1;const pe=[];for(let Re=re;Re<re+se;Re++)for(let le=X;le<X+ie;le++){const ye=Re+","+le;if(O.has(ye)||!te&&Re>=_&&Re<_+u&&le>=y&&le<y+f)return!1;pe.push(ye)}return pe.forEach(Re=>O.add(Re)),I[he]=(I[he]||0)+1,N.push($),!0},F=function($,te,re){const X=$.map(se=>({k:se,score:s()+((I[r[se].inv]||0)<d(r[se].inv)?2:0)})).sort((se,ie)=>ie.score-se.score);for(const{k:se}of X){const ie=te(se,r[se]);if(H(ie,re))return ie}};const N=[],C=[],I={[t.id]:1},O=new Set;let z=!0;for(const[$,te]of g.entries()){let re=E(te),X=te.dir,se=te.level;const ie=Math.max(1,se)+(A>100?0:Math.floor(s()*(i<20?2:4)));for(let he=0;he<ie;he++){const pe=se?["r2","r4","r8"]:["s2","s4","s8"];he>0&&!se&&pe.push("c2l","c2r");const Re=F(pe,(le,ye)=>Tu(le,ye,re,X,se,"Auslauf "+($+1)),he===0);if(!Re){z=!1;break}Re.outlet=$+1,se&&C.push({cell:Kr(re,X,1).map(le=>le-1),h:se,width:2}),re=Re.exitPt,X=Re.next,se-=Re.drop}if(!z||se||!H(Tu("end",r.end,re,X,0,"Ziel "+($+1)))){z=!1;break}N.at(-1).outlet=$+1}if(!z)continue;N.push(v);for(const[$,te]of S.entries()){const re=E(te),X=F(["r2","r4","r8"],(se,ie)=>Tu(se,ie,Kr(re,te.dir,ie.len),(te.dir+2)%4,te.level+1,"Einlauf "+($+1)),!0);if(!X){z=!1;break}X.inlet=$+1;for(const se of X.len===2?[1]:[1,X.len-1]){const ie=Kr(re,te.dir,se);(te.level||se===X.len-1)&&C.push({cell:ie.map(he=>he-1),h:te.level+(se===X.len-1?1:0),width:2})}}if(!z)continue;let B=0;for(const $ of N)$.def.tun&&B<d("tunnel")&&($.tunnel=!0,B++);const V=C.reduce(($,te)=>$+te.h,0),W={...I,bricks:V,kugeln:1,tunnel:B};if(!Object.keys(n).some($=>(W[$]||0)<d($)||(W[$]||0)>c($)))return{ok:!0,network:{inputs:S.length,outputs:g.length,edges:P},pieces:N,used:I,towers:C,bricks:V,startLevel:w,bbox:[0,0,p,x],name:t.name+" · "+g.length+" Ziele",tun:B,stats:{turns:I.c2||0,slides:N.filter($=>$!==v&&$.drop).length,crossings:0,trackUsed:N.length-g.length}}}return l("Keine passende Verzweigung gefunden. Prüfe Rutschen, Geraden, Ziele und Pflichtteile oder wähle eine größere Bahn.")}const WM={straight:"Gerade",c2l:"Links 2×2",c2r:"Rechts 2×2",c4l:"Links 4×4",c4r:"Rechts 4×4",w6:"Kehre 6×6"};function O_({id:t,name:e,shape:n,length:i,drop:r,extra:s,mesh:a,channel:o}){if(o)return{...o,inv:t,name:e,color:"#9333ea",shape:n,mesh:a,size:o.blk.slice(2).join("×"),w:1.6,tun:!1,drop:r,extra:s};if(!/^print_[a-z0-9_-]+$/i.test(t)||!e.trim()||!Object.hasOwn(WM,n))throw Error("Druckteil braucht eine Kennung, einen Namen und eine gültige Form.");const l=(d,u,f)=>Number.isInteger(d)&&d>=u&&d<=f;if(!l(i,2,24)||!l(r,0,3)||!l(s,0,6))throw Error("Länge 2–24 Noppen, Gefälle 0–3 und Freiraum 0–6 Ebenen wählen.");const c=n==="straight"?{blk:[0,0,i,2],exit:[i,0,0],len:i,path:[{line:[[0,.5],[i,.5]]}]}:Nn.pieces[n];return{...c,inv:t,name:e.trim(),color:"#9333ea",shape:n,mesh:a,size:c.blk.slice(2).join("×")+(r?" ↓"+r:""),w:1.6,tun:!1,drop:r,extra:s}}function jM(t,{parts:e=[],limits:n={}},i){var d,u;const r=e.map(O_),s={...Nn.pieces};for(const f of r){if(s[f.inv])throw Error("Doppelte Druckteil-Kennung.");s[f.inv]=f}for(const f of Object.keys(s))s[f]=KM(f,s[f]);const a={},o={};let l=0,c=0;for(const{inv:f,name:h}of[...Nn.partRows,...r]){const m=t[f]??0,{min:S=0,max:g=m}=n[f]||{};if(![m,S,g].every(x=>Number.isSafeInteger(x)&&x>=0))throw Error(h+" braucht ganze Stückzahlen ab null.");if(a[f]=Math.min(m,g),S>a[f])throw Error(h+" benötigt mindestens "+S+". Verfügbar und erlaubt sind "+a[f]+".");S&&(o[f]=S);const p=((d=Object.values(s).find(x=>x.inv===f))==null?void 0:d.drop)||0;l+=S*p,c+=a[f]*p}if(a.terminal<2||o.terminal>2)throw Error("Genau zwei Start-/Zielstücke müssen erlaubt sein.");if(!a.kugeln||o.kugeln>1)throw Error("Die Planung verwendet genau eine Kugel.");if(l>i)throw Error("Die Pflichtteile brauchen "+l+" Ebenen. Wähle eine größere Bahn oder weniger Gefälle.");if(o.tunnel>Object.values(s).filter(f=>f.tun).reduce((f,h)=>f+a[h.inv],0))throw Error("Zu wenige passende Bahnteile für die Tunneldächer.");return{defs:s,custom:r,inv:a,min:o,availableDrop:c,requiredDrop:l,brickCap:((u=n.bricks)==null?void 0:u.max)===void 0&&!o.bricks?1/0:a.bricks}}function XM(t,{min:e,brickCap:n}){const i={...t.used,tunnel:t.tun,bricks:t.bricks,kugeln:1};return t.bricks<=n&&Object.entries(e).every(([r,s])=>(i[r]||0)>=s)}function KM(t,e){var s;const n=e.blk[2],i=(s=e.exit)==null?void 0:s[2],r={...e,centered:!0};if(e.offset){const a=structuredClone(e.path);a[0].line[0]=[0,1];const[o,l]=e.exit;return a.at(-1).line[1]=[o+[0,-1,0,1][i],l+[1,0,-1,0][i]],{...r,path:a}}if(i===1||i===3){const a=i===3;return{...r,blk:[0,a?2-n:0,n,n],exit:a?[n-2,2-n,3]:[n,n,1],path:[{arc:{c:[0,a?2-n:n],r:n-1,a0:a?90:-90,a1:0}}]}}return i===2?{...r,path:[{line:[[0,1],[3,1]]},{arc:{c:[3,3],r:2,a0:-90,a1:90}},{line:[[3,5],[0,5]]}]}:{...r,path:[{line:[[t==="start"?1:0,1],[t==="end"?1:n,1]]}]}}const mo=[[1,0],[0,1],[-1,0],[0,-1]],go=[[0,1],[-1,0],[0,-1],[1,0]],en=(t,e,n)=>[n[0]+t[0]*mo[e][0]+t[1]*go[e][0],n[1]+t[0]*mo[e][1]+t[1]*go[e][1]],Qm=(t,e)=>{const n=Math.PI/180;return[t.c[0]+Math.cos(e*n)*t.r,t.c[1]+Math.sin(e*n)*t.r]},ip=(t,e)=>(t+e+4)%4,$M=(t,e)=>Math.abs(t[0]-e[0])+Math.abs(t[1]-e[1]);function B_(t){return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function z_(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}const af=(t,e)=>e[Math.floor(t()*e.length)],YM=(t,e)=>{for(let n=t.length-1;n>0;n--){const i=Math.floor(e()*(n+1)),r=t[n];t[n]=t[i],t[i]=r}},qr=Nn.pieces,Ec=Nn.colors,of=Nn.sizes,qM=Nn.styles,tn=Nn.presets,lf=Nn.partRows,cf=["s2","s4","s8","c2r","c2l","c4r","c4l","w6","x2","r2","r4","r8","cr4r","cr4l","wr6"],uf=t=>t.drop?"slide":t.exit&&t.exit[2]?"turn":"straight",ZM=["Turbo","Blitz","Raketen","Achter","Schlangen","Kometen","Donner","Piraten","Drachen","Wirbel","Galaxie","Flink"],JM=["loop","schuss","schlange","sturzflug","kurve","sprint","tornado","sprung","wirbel","flitzer","rutsche","achterbahn"];function Vr(t,e,n,i,r,s,a,o){const l=mo[i],c=go[i],d=t.blk[0],u=t.blk[1],f=t.blk[2],h=t.blk[3];if(r-t.drop<0)return null;const m=[];for(let p=0;p<f;p++)for(let x=0;x<h;x++){const _=[e+(d+p)*l[0]+(u+x)*c[0],n+(d+p)*l[1]+(u+x)*c[1]],y=_[0]+l[0]+c[0],b=_[1]+l[1]+c[1];if(Math.min(_[0],y)<0||Math.max(_[0],y)>a||Math.min(_[1],b)<0||Math.max(_[1],b)>o)return null;m.push(Math.min(_[0],y)+","+Math.min(_[1],b))}const S=Array.from({length:1+t.drop+(t.extra||0)},(p,x)=>r-t.drop+x);let g=0;for(const p of m){const x=s.get(p);if(!x)continue;let _=!1,y=!1;for(const b of x){for(const w of S){const v=Math.abs(b-w);if(v<2){y=!0;break}v>=2&&(_=!0)}if(y)break}if(y)return null;_&&(g=1)}return{cells:m,levels:S,crossing:g}}const QM=(t,e,n,i,r)=>t===0?i-e:t===1?r-n:t===2?e:n;function eE(t,e,n,i,r,s,a){const o=(a==null?void 0:a.defs)||Nn.pieces,l=a?cf.concat(a.custom.map(H=>H.inv)):cf,c=(a==null?void 0:a.min)||{},d=e.grid,u=e.grid,f=new Map,h={},m=[];let S=0,g=0,p=0,x=r,_=0,y=0,b="start",w="start",v=0;const E=Math.max(5,Math.min(22,Math.round(s*3.2/r))),P=[];for(let H=0;H<r;H++)P.push(E-2+Math.floor(t()*5));const A=2+Math.floor(t()*5),N=Math.max(8,Math.floor(s*.35)),C=(H,F)=>{const z=o[H];for(const B of F.cells){let V=f.get(B);V||f.set(B,V=new Set);for(const W of F.levels)V.add(W)}if(h[z.inv||"terminal"]=(h[z.inv||"terminal"]||0)+1,m.push({k:H,ox:S,oy:g,dir:p,level:x,drop:z.drop,len:z.len,crossing:F.crossing,def:z}),b=H,w=uf(z),y=Math.max(y,_),_=z.drop?0:_+z.len,z.drop&&v++,x-=z.drop,z.exit){const B=en([z.exit[0],z.exit[1]],p,[S,g]);S=B[0],g=B[1],p=ip(p,z.exit[2])}return!0};let I=!1;for(let H=0;H<30&&!I;H++){S=3+Math.floor(t()*(d-6)),g=3+Math.floor(t()*(u-6)),p=Math.floor(t()*4);const F=Vr(o.start,S,g,p,x,f,d,u);if(!F)continue;const z=en([2,0],p,[S,g]);Vr(o.s2,z[0],z[1],p,x,f,d,u)&&(C("start",F),I=!0)}if(!I)return null;let O=0;for(;;){if(O++,O>240)return null;const H=m.length;if(x===0&&_>=A){if(H<N)return null;const re=(h.terminal||0)<(i.terminal||0)?Vr(o.end,S,g,p,0,f,d,u):null;if(re)return C("end",re),{pieces:m,used:h,occ:f,maxFlat:y,startLevel:r};if(H>=s)return null}if(x===0&&_>=A+8||H>=s+10)return null;const F=[],z=x>0?Math.max(2,P[Math.min(v,r-1)]):2,B=Math.max(.05,Math.min(1,QM(p,S,g,d,u)/10));for(const re of l){const X=o[re];if(x===0&&X.drop||(h[X.inv]||0)>=(i[X.inv]||0))continue;if(Vr(X,S,g,p,x,f,d,u)){let ie=X.w;(h[X.inv]||0)<c[X.inv]&&(ie*=50),X.tun&&c.tunnel&&(ie*=2);const he=uf(X);if(b===re?ie*=.3:o[b]&&o[b].inv===X.inv&&(ie*=.6),w==="straight"&&he==="straight"&&(ie*=.4),w==="turn"&&he==="turn"&&(ie*=.5),n==="kurvenreich"&&he==="turn"&&(ie*=1.7),n==="rasant"&&he==="slide"&&(ie*=1.5),x>0){const pe=_/z;he==="slide"?ie*=.06+pe*pe*7:(ie*=Math.max(.03,1-pe*.9),pe>1.4&&(ie*=.05),_>20&&(ie*=.01))}else ie*=.85;F.push({k:re,w:Math.max(ie*B,.001)})}}if(!F.length){if(x===0){const re=(h.terminal||0)<(i.terminal||0)?Vr(o.end,S,g,p,0,f,d,u):null;if(re)return C("end",re),{pieces:m,used:h,occ:f,maxFlat:y,startLevel:r}}return null}let V=0;for(const re of F)V+=re.w;let W=t()*V,$=F[0].k;for(const re of F)if(W-=re.w,W<=0){$=re.k;break}const te=Vr(o[$],S,g,p,x,f,d,u);if(!te)return null;C($,te)}}function H_(t,e,n,i,r=0){const s=t.pieces,a=t.used,o=t.occ,l=t.maxFlat,c=t.startLevel;let d=0;if(i)for(const C of i)s[C]&&s[C].def.tun&&(s[C].tunnel=!0,d++);else{const C=s.map((O,H)=>H).filter(O=>s[O].def.tun);YM(C,n);const I=Math.min(e.tunnel||0,Math.max(r,1+Math.floor(s.length/10)));for(const O of C){if(d>=I)break;s[O].tunnel=!0,d++}}const u=[];let f=null;for(const C of s)if(C.k!=="end"&&C.level>0&&((!f||$M([C.ox,C.oy],f)>=3)&&(u.push({cell:[C.ox,C.oy],h:C.level}),f=[C.ox,C.oy]),C.len>=8)){const I=en([C.def.blk[0]+C.def.blk[2]-1,C.def.blk[1]],C.dir,[C.ox,C.oy]);u.push({cell:I,h:C.level})}for(const C of u){const I=o.get(C.cell[0]+","+C.cell[1]);C.shifted=I?[...I].some(O=>O<=C.h-2):!1}const h=Math.round(u.reduce((C,I)=>C+I.h,0)*1.15);let m=0;for(const C of s){const I=C.def,O=I.centered?1:.5;if(C.entry=en([0,O],C.dir,[C.ox,C.oy]),C.path=(I.path||[]).map(re=>re.line?{line:[en(re.line[0],C.dir,[C.ox,C.oy]),en(re.line[1],C.dir,[C.ox,C.oy])]}:{arc:{c:en(re.arc.c,C.dir,[C.ox,C.oy]),r:re.arc.r,a0:re.arc.a0+C.dir*90,a1:re.arc.a1+C.dir*90}}),C.k==="start")C.exitPt=en([2,O],C.dir,[C.ox,C.oy]);else if(C.k==="end")C.exitPt=null;else{const re=en([I.exit[0],I.exit[1]],C.dir,[C.ox,C.oy]),X=ip(C.dir,I.exit[2]);C.exitPt=en([0,O],X,re)}C.chan=[];for(const re of C.path)C.chan.push(re.line?re.line[0]:Qm(re.arc,re.arc.a0));const H=C.path[C.path.length-1];H&&C.chan.push(H.line?H.line[1]:Qm(H.arc,H.arc.a1)),C.chan.length||(C.chan=[C.entry]),C.t0=m,m+=C.len;const F=I.blk[0],z=I.blk[1],B=I.blk[2],V=I.blk[3],W=[[F,z],[F+B,z],[F,z+V],[F+B,z+V]].map(re=>en(re,C.dir,[C.ox,C.oy])),$=W.map(re=>re[0]),te=W.map(re=>re[1]);C.bx=Math.min(...$),C.by=Math.min(...te),C.bw=Math.max(...$)-C.bx,C.bh=Math.max(...te)-C.by}let S=1e9,g=1e9,p=-1e9,x=-1e9;for(const C of s)S=Math.min(S,C.bx),g=Math.min(g,C.by),p=Math.max(p,C.bx+C.bw),x=Math.max(x,C.by+C.bh);const _=[[0,c]];let y=c;for(const C of s){if(C.k==="end")break;_.push([C.t0+C.len,y]),y-=C.drop,_.push([C.t0+C.len,y])}const b=s.filter(C=>C.k!=="start"&&C.k!=="end").length,w=s.filter(C=>uf(C.def)==="turn").length,v=s.filter(C=>C.drop).length,E=s.reduce((C,I)=>C+I.crossing,0),P=Math.max(1,Math.min(5,Math.round((2+E*.6+d*.3+w*.05+v*.12+(c-2)*.25)*2)/2)),A=Math.max(1,Math.min(5,Math.round(1+b/14+E*.4))),N=af(n,ZM)+"-"+af(n,JM);return{ok:!0,pieces:s,towers:u,bricks:h,tun:d,profile:_,travel:m,bbox:[S,g,p-S,x-g],startLevel:c,maxFlat:l,used:a,stats:{trackUsed:b,turns:w,slides:v,crossings:E,fun:P,diff:A},name:N}}function tE(t,e,n,i,r={}){var x;const s=B_(z_(i)),a=of[t],o=((x=r.parts)==null?void 0:x.filter(_=>_.shape==="network"))||[],l=o.find(_=>{var y,b;return((b=(y=r.limits)==null?void 0:y[_.id])==null?void 0:b.min)>0});if(r.multi&&!l)return{error:"Setze bei einem Druckteil mit Verzweigungen das Minimum auf 1."};if(!l&&o.length&&s()<.4){const _=af(s,o),y=Jm(_,n,r.limits||{},a.grid,qr,s,r,e);if(y.ok)return y}if(l)return Jm(l,n,r.limits,a.grid,qr,s,r,e);r.parts&&(r={...r,parts:r.parts.filter(_=>_.shape!=="network")});let c;try{c=jM(n,r,a.level)}catch(_){return{error:_.message}}const{inv:d,min:u,custom:f,availableDrop:h,requiredDrop:m}=c,S=[...new Set([...cf.map(_=>qr[_].inv),...f.map(_=>_.inv)])].reduce((_,y)=>_+d[y],0),g=Math.min(a.level,h),p=Math.min(a.target,Math.max(8,S-2));if((d.terminal||0)<2||g<1||S<6)return{error:"Mit diesem Bestand kann ich keine Bahn planen: Es fehlen Start-/Zielstücke oder Rutschen. Passe unten im Tab 'Mein Bestand' an."};for(let _=0;_<250;_++){const y=f.some(w=>w.drop>1)?g-_%(g-Math.max(1,m)+1):g,b=eE(s,a,e,d,y,p+Math.floor(s()*7)-3,c);if(b){const w=H_(b,d,s,void 0,u.tunnel);if(XM(w,c))return w}}return{error:"kein Erfolg"}}function nE(t,e,n,i,r){for(const s of[i,i+"-b",i+"-c",i+"-d",i+"-e"]){const a=tE(t,e,n,s,r);if(a.ok||a.error!=="kein Erfolg")return a}return{error:"In 1.250 Versuchen wurde keine vollständige Bahn mit diesen Vorgaben gefunden. Ändere die Größe, die Mengen oder den Bahncode."}}function eg({counts:t,extras:e,change:n,inline:i=!1}){const r=me.useRef(null);me.useEffect(()=>{if(i)return;const u=f=>{var h;(h=r.current)!=null&&h.contains(f.target)||(r.current.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[i]);const s=Mc.filter(u=>t[u]),a=Ym.some(u=>e[u]),o=s.map(u=>(t[u]>1?t[u]+"× ":"")+tn[u].short),l=s.reduce((u,f)=>u+t[f]*tn[f].plates,0);function c(u,f){const h={...t};f?h[u]=f:delete h[u],n(h,e)}const d=M.jsxs("fieldset",{className:"space-y-1 text-sm",children:[M.jsx("legend",{className:"sr-only",children:"Meine Sets"}),Mc.map(u=>{const f=tn[u],h=t[u]||0;return M.jsxs("div",{className:"flex items-center gap-1 p-2 rounded-lg "+(h?"bg-sky-50":"hover:bg-slate-50"),children:[M.jsxs("label",{className:"flex items-center gap-2 flex-1 cursor-pointer",children:[M.jsx("input",{type:"checkbox",className:"w-4 h-4 shrink-0",checked:!!h,onChange:()=>c(u,h?0:1)}),M.jsxs("span",{children:[M.jsx("b",{children:f.short}),M.jsx("span",{className:"block text-xs text-slate-600",children:f.official===!1?"Vorlage mit 3.200 Bausteinen":f.parts+" Teile · "+f.plates+" Grundplatte"+(f.plates===1?"":"n")})]})]}),M.jsx("button",{"aria-label":f.short+" entfernen",className:"rounded-full bg-white border w-8 h-8 disabled:opacity-40",disabled:!h,onClick:()=>c(u,h-1),children:"−"}),M.jsx("b",{className:"min-w-6 text-center",children:h}),M.jsx("button",{"aria-label":f.short+" hinzufügen",className:"rounded-full bg-white border w-8 h-8",onClick:()=>c(u,h+1),children:"+"})]},u)}),s.length>0&&M.jsxs("p",{className:"pt-2 font-semibold",children:[o.join(" + "),!s.includes("xxl-sammlung")&&" · "+l+" Grundplatte"+(l===1?"":"n")]}),a&&M.jsxs("div",{className:"text-xs text-slate-600 pt-1",children:["Manuelle Abweichungen werden mitgerechnet."," ",M.jsx("button",{className:"underline text-sky-800",onClick:()=>n(t,Object.fromEntries(Object.entries(e).filter(([u])=>!Ym.includes(u)))),children:"Manuelle Korrekturen zurücksetzen"})]})]});return i?d:M.jsxs("details",{className:"relative",ref:r,onKeyDown:u=>{u.key==="Escape"&&(r.current.open=!1,r.current.querySelector("summary").focus())},children:[M.jsx("summary",{className:"cursor-pointer rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white max-w-[260px] break-words",children:o.length?o.join(" + ")+(a?" · angepasst":""):a?"Eigener Bestand":"Sets auswählen"}),M.jsxs("div",{className:"fixed inset-x-3 bottom-3 sm:absolute sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 sm:w-80 mt-2 z-50 bg-white shadow-xl border rounded-2xl p-3 max-h-[75vh] overflow-auto",children:[d,M.jsx("button",{className:"w-full mt-3 rounded-full bg-slate-800 text-white py-2 text-sm font-bold",onClick:()=>{r.current.open=!1},children:"Fertig"})]})]})}function iE({settings:t,seed:e,setSeed:n,onBusy:i}){const[r,s]=me.useState(null),a=me.useRef(null);function o(){var c;(c=a.current)==null||c.terminate(),a.current=null,i(!1)}me.useEffect(()=>(s(c=>(c==null?void 0:c.settings)===t&&c.current===e?c:null),o),[t,e]);function l(){const c={settings:t,current:e,original:e};s({...c,busy:!0,rows:[]}),i(!0);function d(u){o(),s({...c,message:u,rows:[]})}try{const u=a.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-BgVcN2GR.js",import.meta.url),{type:"module"});u.onerror=()=>{a.current===u&&d("Die Simulation konnte nicht gestartet werden.")},u.onmessage=({data:f})=>{if(a.current===u&&(f.type==="progress"&&s({...c,busy:!0,...f.progress}),f.type==="error"&&d(f.message),f.type==="selection")){o();const{winner:h,rows:m}=f.result,S=h??e,g=h?h===e?"Die bisherige Bahn bleibt die beste Wahl.":"Bahn "+h+" wurde übernommen.":"Keine Variante hat von jedem Start aus ein Ziel erreicht. Die bisherige Bahn bleibt erhalten.";s({...c,rows:m,current:S,winner:h,message:g}),n(S)}},u.postMessage({type:"optimize",input:{...t,seed:e}})}catch(u){d(u.message)}}return M.jsxs("section",{className:"bg-white shadow rounded-2xl p-4 space-y-3 text-sm",children:[M.jsxs("div",{className:"flex flex-wrap gap-3 items-center",children:[M.jsxs("div",{className:"flex-1 min-w-[220px]",children:[M.jsx("h2",{className:"font-bold text-base",children:"Mit Physik optimieren"}),M.jsx("p",{className:"text-slate-600",children:"Vergleicht diese Bahn mit bis zu zwei Varianten und übernimmt die beste automatisch. Fünf Geschwindigkeiten je Start. Große Druckteile können mehrere Minuten dauern."})]}),r!=null&&r.busy?M.jsx("button",{className:"bg-slate-100 font-bold rounded-full px-4 py-2",onClick:()=>{o(),s(null)},children:"Suche abbrechen"}):M.jsx("button",{className:"bg-sky-700 hover:bg-sky-800 text-white font-bold rounded-full px-4 py-2",onClick:l,children:"Beste Bahn suchen"})]}),(r==null?void 0:r.busy)&&M.jsxs("div",{role:"status",children:[r.total?M.jsxs(M.Fragment,{children:[M.jsxs("b",{children:["Bahn ",r.code," · ",r.done," von ",r.total," Läufen"]}),M.jsx("progress",{className:"block w-full",value:r.done,max:r.total})]}):"Erzeuge Varianten …",M.jsx("p",{className:"text-xs",children:"Ein Tabwechsel oder geänderte Vorgaben beenden die Suche."})]}),(r==null?void 0:r.message)&&M.jsxs("div",{role:"status",className:"flex flex-wrap items-center gap-3",children:[M.jsx("b",{children:r.message}),r.current!==r.original&&M.jsxs("button",{className:"text-sky-800 underline",onClick:()=>n(r.original),children:["Zurück zu ",r.original]})]}),!!(r!=null&&r.rows.length)&&M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"overflow-auto",children:M.jsxs("table",{className:"w-full text-center whitespace-nowrap",children:[M.jsx("thead",{children:M.jsx("tr",{children:["Bahncode","Im Ziel","Offen","Fehler","Treffer je Start","Erreichte Ziele"].map(c=>M.jsx("th",{className:"p-2",children:c},c))})}),M.jsx("tbody",{children:r.rows.map(c=>M.jsxs("tr",{className:c.code===r.winner?"bg-sky-100 font-bold":"border-t",children:[M.jsxs("td",{className:"p-2",children:[c.code,c.code===r.original?" (Ausgangsbahn)":""]}),M.jsxs("td",{children:[c.passed,"/",c.total," · ",Math.round(100*c.passed/c.total)," %"]}),M.jsx("td",{children:c.open}),M.jsx("td",{children:c.failed}),M.jsxs("td",{children:[c.hits.join(" · "),c.hits.includes(0)?" (ausgeschieden)":""]}),M.jsx("td",{children:c.goals})]},c.code))})]})}),M.jsx("p",{className:"text-xs text-slate-600",children:"Jeder Start braucht mindestens einen Treffer. Es zählen zuerst die meisten Treffer, dann der schwächste Start, weniger Fehler und mehr erreichte Ziele. Nach 20 Sekunden bleibt ein Lauf offen. Die Simulation ist eine Näherung."})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rp="188",$s={ROTATE:0,DOLLY:1,PAN:2},zs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rE=0,tg=1,sE=2,Hl=1,G_=2,Fa=3,is=0,Cn=1,Mi=2,Ys=0,Ya=1,ng=2,ig=3,rg=4,aE=5,Ts=100,oE=101,lE=102,cE=103,uE=104,dE=200,fE=201,hE=202,pE=203,V_=204,W_=205,mE=206,gE=207,xE=208,_E=209,vE=210,SE=211,yE=212,ME=213,EE=214,df=0,ff=1,hf=2,xo=3,pf=4,mf=5,gf=6,xf=7,j_=0,wE=1,bE=2,Xi=0,X_=1,K_=2,$_=3,Y_=4,q_=5,Z_=6,J_=7,Q_=300,Tr=301,rs=302,Gl=303,Vl=304,_f=1e3,Gi=1001,vf=1002,It=1003,Au=1004,sg=1005,bn=1006,TE=1007,aa=1008,kn=1009,ev=1010,tv=1011,_o=1012,sp=1013,Ri=1014,$n=1015,Ci=1016,ap=1017,op=1018,oa=1020,nv=35902,iv=35899,rv=1021,sv=1022,Ei=1023,Ji=1026,Bi=1027,lp=1028,cp=1029,ss=1030,up=1031,dp=1033,Wl=33776,jl=33777,Xl=33778,Kl=33779,Sf=35840,yf=35841,Mf=35842,Ef=35843,wf=36196,bf=37492,Tf=37496,Af=37488,Rf=37489,wc=37490,Cf=37491,Pf=37808,Nf=37809,Df=37810,Lf=37811,If=37812,Uf=37813,Ff=37814,kf=37815,Of=37816,Bf=37817,zf=37818,Hf=37819,Gf=37820,Vf=37821,Wf=36492,jf=36494,Xf=36495,Kf=36283,$f=36284,bc=36285,Yf=36286,AE=3200,qf=0,RE=1,ur="",Mn="srgb",Tc="srgb-linear",Ac="linear",dt="srgb",Ru=7680,CE=519,PE=512,NE=513,DE=514,av=515,LE=516,IE=517,ov=518,lv=519,UE=35044,ag="300 es",ci=2e3,vo=2001;function FE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Rc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function kE(){const t=Rc("canvas");return t.style.display="block",t}const og={};function lg(...t){const e="THREE."+t.shift();console.log(e,...t)}function cv(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function He(...t){t=cv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function ct(...t){t=cv(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Vi(...t){const e=t.join(" ");e in og||(og[e]=!0,He(...t))}function OE(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const BE={[df]:df,[hf]:gf,[pf]:pf,[xo]:mf,[ff]:ff,[gf]:hf,[xf]:xf,[mf]:xo};class Dr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$l=Math.PI/180,Zf=180/Math.PI;function Do(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function zE(t,e){return(t%e+e)%e}function Cu(t,e,n){return(1-n)*t+n*e}function Jf(t){return Math.pow(2,Math.floor(Math.log2(t)))}function fp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function HE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=fp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function GE(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;const n=fp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const VE={DEG2RAD:$l},wp=class wp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wp.prototype.isVector2=!0;let ke=wp;class Ar{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],u=i[r+3],f=s[a+0],h=s[a+1],m=s[a+2],S=s[a+3];if(u!==S||l!==f||c!==h||d!==m){let g=l*f+c*h+d*m+u*S;g<0&&(f=-f,h=-h,m=-m,S=-S,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),_=Math.sin(x);p=Math.sin(p*x)/_,o=Math.sin(o*x)/_,l=l*p+f*o,c=c*p+h*o,d=d*p+m*o,u=u*p+S*o}else{l=l*p+f*o,c=c*p+h*o,d=d*p+m*o,u=u*p+S*o;const x=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=x,c*=x,d*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],u=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[n]=o*m+d*u+l*h-c*f,e[n+1]=l*m+d*f+c*u-o*h,e[n+2]=c*m+d*h+o*f-l*u,e[n+3]=d*m-o*u-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),u=o(s/2),f=l(i/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"YXZ":this._x=f*d*u+c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"ZXY":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u-f*h*m;break;case"ZYX":this._x=f*d*u-c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u+f*h*m;break;case"YZX":this._x=f*d*u+c*h*m,this._y=c*h*u+f*d*m,this._z=c*d*m-f*h*u,this._w=c*d*u-f*h*m;break;case"XZY":this._x=f*d*u-c*h*m,this._y=c*h*u-f*d*m,this._z=c*d*m+f*h*u,this._w=c*d*u+f*h*m;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],d=n[6],u=n[10],f=i+o+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(i>o&&i>u){const h=2*Math.sqrt(1+i-o-u);this._w=(d-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>u){const h=2*Math.sqrt(1+o-i-u);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+u-i-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bp=class bp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(cg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(cg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*d,this.y=i+l*d+o*c-s*u,this.z=r+l*u+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pu.copy(this).projectOnVector(e),this.sub(Pu)}reflect(e){return this.sub(Pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bp.prototype.isVector3=!0;let j=bp;const Pu=new j,cg=new Ar,Tp=class Tp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],f=i[2],h=i[5],m=i[8],S=r[0],g=r[3],p=r[6],x=r[1],_=r[4],y=r[7],b=r[2],w=r[5],v=r[8];return s[0]=a*S+o*x+l*b,s[3]=a*g+o*_+l*w,s[6]=a*p+o*y+l*v,s[1]=c*S+d*x+u*b,s[4]=c*g+d*_+u*w,s[7]=c*p+d*y+u*v,s[2]=f*S+h*x+m*b,s[5]=f*g+h*_+m*w,s[8]=f*p+h*y+m*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*a*d-n*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,f=o*l-d*s,h=c*s-a*l,m=n*u+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/m;return e[0]=u*S,e[1]=(r*c-d*i)*S,e[2]=(o*i-r*a)*S,e[3]=f*S,e[4]=(d*n-r*l)*S,e[5]=(r*s-o*n)*S,e[6]=h*S,e[7]=(i*l-c*n)*S,e[8]=(a*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nu.makeScale(e,n)),this}rotate(e){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nu.makeRotation(-e)),this}translate(e,n){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tp.prototype.isMatrix3=!0;let Ve=Tp;const Nu=new Ve,ug=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dg=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WE(){const t={enabled:!0,workingColorSpace:Tc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===dt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(r.r=qs(r.r),r.g=qs(r.g),r.b=qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ur?Ac:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Tc]:{primaries:e,whitePoint:i,transfer:Ac,toXYZ:ug,fromXYZ:dg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:ug,fromXYZ:dg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),t}const nt=WE();function Ki(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fs;class jE{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=Rc("canvas")),fs.width=e.width,fs.height=e.height;const r=fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Rc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ki(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ki(n[i]/255)*255):n[i]=Ki(n[i]);return{data:n,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let XE=0;class hp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XE++}),this.uuid=Do(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Du(r[a].image)):s.push(Du(r[a]))}else s=Du(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Du(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?jE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let KE=0;const Lu=new j;class _n extends Dr{constructor(e=_n.DEFAULT_IMAGE,n=_n.DEFAULT_MAPPING,i=Gi,r=Gi,s=bn,a=aa,o=Ei,l=kn,c=_n.DEFAULT_ANISOTROPY,d=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KE++}),this.uuid=Do(),this.name="",this.source=new hp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){He(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Q_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _f:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case vf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _f:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case vf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Q_;_n.DEFAULT_ANISOTROPY=1;const Ap=class Ap{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const n=Ze(e.w,-1,1);this.w=2*Math.acos(n);const i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],f=l[1],h=l[5],m=l[9],S=l[2],g=l[6],p=l[10];if(Math.abs(d-f)<.01&&Math.abs(u-S)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+S)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(h+1)/2,b=(p+1)/2,w=(d+f)/4,v=(u+S)/4,E=(m+g)/4;return _>y&&_>b?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=v/i):y>b?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=E/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=v/s,r=E/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-m)*(g-m)+(u-S)*(u-S)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(u-S)/x,this.z=(f-d)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ap.prototype.isVector4=!0;let Et=Ap;class $E extends Dr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new _n({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){const o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new hp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ai extends $E{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class uv extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class YE extends _n{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=It,this.minFilter=It,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Nc=class Nc{constructor(e,n,i,r,s,a,o,l,c,d,u,f,h,m,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,d,u,f,h,m,S,g)}set(e,n,i,r,s,a,o,l,c,d,u,f,h,m,S,g){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=f,p[3]=h,p[7]=m,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/hs.setFromMatrixColumn(e,0).length(),s=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=a*d,h=a*u,m=o*d,S=o*u;n[0]=l*d,n[4]=-l*u,n[8]=c,n[1]=h+m*c,n[5]=f-S*c,n[9]=-o*l,n[2]=S-f*c,n[6]=m+h*c,n[10]=a*l}else if(e.order==="YXZ"){const f=l*d,h=l*u,m=c*d,S=c*u;n[0]=f+S*o,n[4]=m*o-h,n[8]=a*c,n[1]=a*u,n[5]=a*d,n[9]=-o,n[2]=h*o-m,n[6]=S+f*o,n[10]=a*l}else if(e.order==="ZXY"){const f=l*d,h=l*u,m=c*d,S=c*u;n[0]=f-S*o,n[4]=-a*u,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*d,n[9]=S-f*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const f=a*d,h=a*u,m=o*d,S=o*u;n[0]=l*d,n[4]=m*c-h,n[8]=f*c+S,n[1]=l*u,n[5]=S*c+f,n[9]=h*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,m=o*l,S=o*c;n[0]=l*d,n[4]=S-f*u,n[8]=m*u+h,n[1]=u,n[5]=a*d,n[9]=-o*d,n[2]=-c*d,n[6]=h*u+m,n[10]=f-S*u}else if(e.order==="XZY"){const f=a*l,h=a*c,m=o*l,S=o*c;n[0]=l*d,n[4]=-u,n[8]=c*d,n[1]=f*u+S,n[5]=a*d,n[9]=h*u-m,n[2]=m*u-h,n[6]=o*d,n[10]=S*u+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qE,e,ZE)}lookAt(e,n,i){const r=this.elements;return Dn.subVectors(e,n),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),nr.crossVectors(i,Dn),nr.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),nr.crossVectors(i,Dn)),nr.normalize(),el.crossVectors(Dn,nr),r[0]=nr.x,r[4]=el.x,r[8]=Dn.x,r[1]=nr.y,r[5]=el.y,r[9]=Dn.y,r[2]=nr.z,r[6]=el.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],f=i[9],h=i[13],m=i[2],S=i[6],g=i[10],p=i[14],x=i[3],_=i[7],y=i[11],b=i[15],w=r[0],v=r[4],E=r[8],P=r[12],A=r[1],N=r[5],C=r[9],I=r[13],O=r[2],H=r[6],F=r[10],z=r[14],B=r[3],V=r[7],W=r[11],$=r[15];return s[0]=a*w+o*A+l*O+c*B,s[4]=a*v+o*N+l*H+c*V,s[8]=a*E+o*C+l*F+c*W,s[12]=a*P+o*I+l*z+c*$,s[1]=d*w+u*A+f*O+h*B,s[5]=d*v+u*N+f*H+h*V,s[9]=d*E+u*C+f*F+h*W,s[13]=d*P+u*I+f*z+h*$,s[2]=m*w+S*A+g*O+p*B,s[6]=m*v+S*N+g*H+p*V,s[10]=m*E+S*C+g*F+p*W,s[14]=m*P+S*I+g*z+p*$,s[3]=x*w+_*A+y*O+b*B,s[7]=x*v+_*N+y*H+b*V,s[11]=x*E+_*C+y*F+b*W,s[15]=x*P+_*I+y*z+b*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],f=e[10],h=e[14],m=e[3],S=e[7],g=e[11],p=e[15],x=l*h-c*f,_=o*h-c*u,y=o*f-l*u,b=a*h-c*d,w=a*f-l*d,v=a*u-o*d;return n*(S*x-g*_+p*y)-i*(m*x-g*b+p*w)+r*(m*_-S*b+p*v)-s*(m*y-S*w+g*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(a*d-o*c)-i*(s*d-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],f=e[10],h=e[11],m=e[12],S=e[13],g=e[14],p=e[15],x=n*o-i*a,_=n*l-r*a,y=n*c-s*a,b=i*l-r*o,w=i*c-s*o,v=r*c-s*l,E=d*S-u*m,P=d*g-f*m,A=d*p-h*m,N=u*g-f*S,C=u*p-h*S,I=f*p-h*g,O=x*I-_*C+y*N+b*A-w*P+v*E;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/O;return e[0]=(o*I-l*C+c*N)*H,e[1]=(r*C-i*I-s*N)*H,e[2]=(S*v-g*w+p*b)*H,e[3]=(f*w-u*v-h*b)*H,e[4]=(l*A-a*I-c*P)*H,e[5]=(n*I-r*A+s*P)*H,e[6]=(g*y-m*v-p*_)*H,e[7]=(d*v-f*y+h*_)*H,e[8]=(a*C-o*A+c*E)*H,e[9]=(i*A-n*C-s*E)*H,e[10]=(m*w-S*y+p*x)*H,e[11]=(u*y-d*w-h*x)*H,e[12]=(o*P-a*N-l*E)*H,e[13]=(n*N-i*P+r*E)*H,e[14]=(S*_-m*b-g*x)*H,e[15]=(d*b-u*_+f*x)*H,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,d=a+a,u=o+o,f=s*c,h=s*d,m=s*u,S=a*d,g=a*u,p=o*u,x=l*c,_=l*d,y=l*u,b=i.x,w=i.y,v=i.z;return r[0]=(1-(S+p))*b,r[1]=(h+y)*b,r[2]=(m-_)*b,r[3]=0,r[4]=(h-y)*w,r[5]=(1-(f+p))*w,r[6]=(g+x)*w,r[7]=0,r[8]=(m+_)*v,r[9]=(g-x)*v,r[10]=(1-(f+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=hs.set(r[0],r[1],r[2]).length();const o=hs.set(r[4],r[5],r[6]).length(),l=hs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ni.copy(this);const c=1/a,d=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=d,ni.elements[5]*=d,ni.elements[6]*=d,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,n.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=ci,l=!1){const c=this.elements,d=2*s/(n-e),u=2*s/(i-r),f=(n+e)/(n-e),h=(i+r)/(i-r);let m,S;if(l)m=s/(a-s),S=a*s/(a-s);else if(o===ci)m=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===vo)m=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=ci,l=!1){const c=this.elements,d=2/(n-e),u=2/(i-r),f=-(n+e)/(n-e),h=-(i+r)/(i-r);let m,S;if(l)m=1/(a-s),S=a/(a-s);else if(o===ci)m=-2/(a-s),S=-(a+s)/(a-s);else if(o===vo)m=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Nc.prototype.isMatrix4=!0;let gt=Nc;const hs=new j,ni=new gt,qE=new j(0,0,0),ZE=new j(1,1,1),nr=new j,el=new j,Dn=new j,fg=new gt,hg=new Ar;class Rr{constructor(e=0,n=0,i=0,r=Rr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],u=r[2],f=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return fg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return hg.setFromEuler(this),this.setFromQuaternion(hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rr.DEFAULT_ORDER="XYZ";class dv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let JE=0;const pg=new j,ps=new Ar,Pi=new gt,tl=new j,ba=new j,QE=new j,e1=new Ar,mg=new j(1,0,0),gg=new j(0,1,0),xg=new j(0,0,1),_g={type:"added"},t1={type:"removed"},ms={type:"childadded",child:null},Iu={type:"childremoved",child:null};let Uu=!0,Fu=!0;class Hn extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:JE++}),this.uuid=Do(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();const e=new j,n=new Rr,i=new Ar,r=new j(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ve}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Uu,this.matrixWorldAutoUpdate=Fu,this.matrixWorldNeedsUpdate=!1,this.layers=new dv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(mg,e)}rotateY(e){return this.rotateOnAxis(gg,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,n){return pg.copy(e).applyQuaternion(this.quaternion),this.position.add(pg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(mg,e)}translateY(e){return this.translateOnAxis(gg,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?tl.copy(e):tl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ba,tl,this.up):Pi.lookAt(tl,ba,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Pi),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_g),ms.child=e,this.dispatchEvent(ms),ms.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(t1),Iu.child=e,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_g),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,QE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fu=e}}Hn.DEFAULT_UP=new j(0,1,0);class wi extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n1={type:"move"};class ku{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const g=n.getJointPose(S,i),p=this._getHandJoint(c,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=d.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new wi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Ou(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class $e{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=zE(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Ou(a,s,e+1/3),this.g=Ou(a,s,e),this.b=Ou(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=Mn){function i(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Mn){const i=fv[e.toLowerCase()];return i!==void 0?this.setHex(i,n):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return nt.workingToColorSpace(un.copy(this),e),Math.round(Ze(un.r*255,0,255))*65536+Math.round(Ze(un.g*255,0,255))*256+Math.round(Ze(un.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Mn){nt.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==Mn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+n,ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ii),e.getHSL(Fr),ii.s===0&&(ii.h=Fr.h),Fr.s===0&&(Fr.h=ii.h);const i=Cu(ii.h,Fr.h,n),r=Cu(ii.s,Fr.s,n),s=Cu(ii.l,Fr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new $e;$e.NAMES=fv;class pp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=n,this.far=i}clone(){return new pp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hv extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rr,this.environmentIntensity=1,this.environmentRotation=new Rr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ri=new j,Ni=new j,Bu=new j,Di=new j,gs=new j,xs=new j,vg=new j,zu=new j,Hu=new j,Gu=new j,Vu=new Et,Wu=new Et,ju=new Et;class dr{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ri.subVectors(e,n),r.cross(ri);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ri.subVectors(r,n),Ni.subVectors(i,n),Bu.subVectors(e,n);const a=ri.dot(ri),o=ri.dot(Ni),l=ri.dot(Bu),c=Ni.dot(Ni),d=Ni.dot(Bu),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const f=1/u,h=(c*l-o*d)*f,m=(a*d-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Vu.setScalar(0),Wu.setScalar(0),ju.setScalar(0),Vu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,i),ju.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vu,s.x),a.addScaledVector(Wu,s.y),a.addScaledVector(ju,s.z),a}static isFrontFacing(e,n,i,r){return ri.subVectors(i,n),Ni.subVectors(e,n),ri.cross(Ni).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ri.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return dr.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return dr.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return dr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;gs.subVectors(r,i),xs.subVectors(s,i),zu.subVectors(e,i);const l=gs.dot(zu),c=xs.dot(zu);if(l<=0&&c<=0)return n.copy(i);Hu.subVectors(e,r);const d=gs.dot(Hu),u=xs.dot(Hu);if(d>=0&&u<=d)return n.copy(r);const f=l*u-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),n.copy(i).addScaledVector(gs,a);Gu.subVectors(e,s);const h=gs.dot(Gu),m=xs.dot(Gu);if(m>=0&&h<=m)return n.copy(s);const S=h*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(xs,o);const g=d*m-h*u;if(g<=0&&u-d>=0&&h-m>=0)return vg.subVectors(s,r),o=(u-d)/(u-d+(h-m)),n.copy(r).addScaledVector(vg,o);const p=1/(g+S+f);return a=S*p,o=f*p,n.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class us{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(si.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(si.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=si.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(s,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nl.copy(i.boundingBox)),nl.applyMatrix4(e.matrixWorld),this.union(nl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),il.subVectors(this.max,Ta),_s.subVectors(e.a,Ta),vs.subVectors(e.b,Ta),Ss.subVectors(e.c,Ta),!Xu(i1,_s,vs,Ss,il)))return!1;ir.subVectors(vs,_s),rr.subVectors(Ss,vs),kr.subVectors(_s,Ss);let n=[0,-ir.z,ir.y,0,-rr.z,rr.y,0,-kr.z,kr.y,ir.z,0,-ir.x,rr.z,0,-rr.x,kr.z,0,-kr.x,-ir.y,ir.x,0,-rr.y,rr.x,0,-kr.y,kr.x,0];return Xu(n,_s,vs,Ss,il)?(rl.crossVectors(ir,rr),n=[rl.x,rl.y,rl.z],Xu(n,_s,vs,Ss,il)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new j,new j,new j,new j,new j,new j,new j,new j],si=new j,nl=new us,_s=new j,vs=new j,Ss=new j,ir=new j,rr=new j,kr=new j,Ta=new j,il=new j,rl=new j,Or=new j,i1=[1,0,0,0,1,0,0,0,1];function Xu(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Or.fromArray(t,s);const o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=n.dot(Or),d=i.dot(Or);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Bt=new j,sl=new ke;let r1=0;class Pn extends Dr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=UE,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?fp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)sl.fromBufferAttribute(this,n),sl.applyMatrix3(e),this.setXY(n,sl.x,sl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):HE(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):GE(e,this.array)}}class pv extends Pn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class mv extends Pn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ft extends Pn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const s1=new us,Aa=new j,Ku=new j;class Lo{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):s1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);const n=Aa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(Ku)),this.expandByPoint(Aa.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let a1=0;const Wn=new gt,$u=new Hn,ys=new j,Ln=new us,Ra=new us,gi=new j,al=new j,ol=new j;class hn extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Do(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FE(e)?mv:pv)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,n,i){return Wn.makeTranslation(e,n,i),this.applyMatrix4(Wn),this}scale(e,n,i){return Wn.makeScale(e,n,i),this.applyMatrix4(Wn),this}lookAt(e){return $u.lookAt(e),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Ln.setFromBufferAttribute(s),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,Ln.min),ol.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const i=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(al.addVectors(Ln.min,Ra.min),ol.addVectors(Ln.max,Ra.max),Ln.expandByPoint(al),Ln.expandByPoint(ol)):(Ln.expandByPoint(Ra.min),Ln.expandByPoint(Ra.max))}Ln.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)gi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(gi));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)gi.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(e,c),gi.add(ys)),r=Math.max(r,i.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new j,l[P]=new j;const d=new j,u=new j,f=new j,h=new ke,m=new ke,S=new ke,g=new j,p=new j;function x(P,A,N){c[P]=c[A]=c[N]=1,d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,A),f.fromBufferAttribute(i,N),h.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),S.fromBufferAttribute(s,N),u.sub(d),f.sub(d),m.sub(h),S.sub(h);const C=1/(m.x*S.y-S.x*m.y);isFinite(C)&&(g.copy(u).multiplyScalar(S.y).addScaledVector(f,-m.y).multiplyScalar(C),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-S.x).multiplyScalar(C),o[P].add(g),o[A].add(g),o[N].add(g),l[P].add(p),l[A].add(p),l[N].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,A=_.length;P<A;++P){const N=_[P],C=N.start,I=N.count;for(let O=C,H=Math.min(e.count,C+I);O<H;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new j,b=new j,w=new j,v=new j;function E(P){w.fromBufferAttribute(r,P),v.copy(w);const A=o[P];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),b.crossVectors(v,A);const C=b.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,A=i.count;P<A;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Pn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,d=new j,u=new j;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,S),a.fromBufferAttribute(n,g),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=n.count;f<h;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),d.subVectors(a,s),u.subVectors(r,s),d.cross(u),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)gi.fromBufferAttribute(e,n),gi.normalize(),e.setXYZ(n,gi.x,gi.y,gi.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,f=new c.constructor(l.length*d);let h=0,m=0;for(let S=0,g=l.length;S<g;S++){o.isInterleavedBufferAttribute?h=l[S]*o.data.stride+o.offset:h=l[S]*d;for(let p=0;p<d;p++)f[m++]=c[h++]}return new Pn(f,d,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new hn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,u=c.length;d<u;d++){const f=c[d],h=e(f,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,f=c.length;u<f;u++){const h=c[u];d.push(h.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let f=0,h=u.length;f<h;f++)d.push(u[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yu=new j,o1=new j,l1=new Ve;class Oi{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Yu.subVectors(i,n).cross(o1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Yu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||l1.getNormalMatrix(e),r=this.coplanarPoint(Yu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let c1=0;class Io extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Do(),this.name="",this.type="Material",this.blending=Ya,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=V_,this.blendDst=W_,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=CE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ru,this.stencilZFail=Ru,this.stencilZPass=Ru,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){He(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new j,qu=new j,ll=new j,cl=new j;class gv{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ii.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,n),Ii.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){qu.copy(e).add(n).multiplyScalar(.5),ll.copy(n).sub(e).normalize(),cl.copy(this.origin).sub(qu);const s=e.distanceTo(n)*.5,a=-this.direction.dot(ll),o=cl.dot(this.direction),l=-cl.dot(ll),c=cl.lengthSq(),d=Math.abs(1-a*a);let u,f,h,m;if(d>0)if(u=a*l-o,f=a*o-l,m=s*d,u>=0)if(f>=-m)if(f<=m){const S=1/d;u*=S,f*=S,h=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),h=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),h=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(qu).addScaledVector(ll,f),h}intersectSphere(e,n){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);const i=Ii.dot(this.direction),r=Ii.dot(Ii)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=n.x-a.x,S=n.y-a.y,g=n.z-a.z,p=i.x-a.x,x=i.y-a.y,_=i.z-a.z,y=Math.abs(l),b=Math.abs(c),w=Math.abs(d);let v,E,P,A,N,C,I,O,H,F,z,B;if(y>=b&&y>=w?(P=l,C=u,H=m,B=p,l>=0?(v=c,E=d,A=f,N=h,I=S,O=g,F=x,z=_):(v=d,E=c,A=h,N=f,I=g,O=S,F=_,z=x)):b>=w?(P=c,C=f,H=S,B=x,c>=0?(v=d,E=l,A=h,N=u,I=g,O=m,F=_,z=p):(v=l,E=d,A=u,N=h,I=m,O=g,F=p,z=_)):(P=d,C=h,H=g,B=_,d>=0?(v=l,E=c,A=u,N=f,I=m,O=S,F=p,z=x):(v=c,E=l,A=f,N=u,I=S,O=m,F=x,z=p)),P===0)return null;const V=v/P,W=E/P,$=1/P,te=A-V*C,re=N-W*C,X=I-V*H,se=O-W*H,ie=F-V*B,he=z-W*B,pe=ie*se-he*X,Re=te*he-re*ie,le=X*re-se*te;if(r){if(pe<0||Re<0||le<0)return null}else if((pe<0||Re<0||le<0)&&(pe>0||Re>0||le>0))return null;const ye=pe+Re+le;if(ye===0)return null;const Be=$*(pe*C+Re*H+le*B);return(ye>0?Be<0:Be>0)?null:this.at(Be/ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class u1 extends Io{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.combine=j_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sg=new gt,Br=new gv,ul=new Lo,yg=new j,dl=new j,fl=new j,hl=new j,Mg=new j,Eg=new j,wg=new j,pl=new ke,ml=new ke,gl=new ke,Zu=new Et,xl=new Et,bg=new j,_l=new j;class vt extends Hn{constructor(e=new hn,n=new u1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){const r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);const l=this.morphTargetInfluences;if(a&&l){xl.setScalar(0);for(let c=0,d=a.length;c<d;c++){const u=l[c];u!==0&&(Zu.fromBufferAttribute(a[c],n),o?xl.addScaledVector(Zu,u):xl.addScaledVector(Zu.sub(i),u))}i.add(xl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(ul.containsPoint(Br.origin)===!1&&(Br.intersectSphere(ul,yg)===null||Br.origin.distanceToSquared(yg)>(e.far-e.near)**2))&&(Sg.copy(s).invert(),Br.copy(e.ray).applyMatrix4(Sg),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=f.length;m<S;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),_=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=x,b=_;y<b;y+=3){const w=o.getX(y),v=o.getX(y+1),E=o.getX(y+2);r=vl(this,p,e,i,c,d,u,w,v,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),S=Math.min(o.count,h.start+h.count);for(let g=m,p=S;g<p;g+=3){const x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);r=vl(this,a,e,i,c,d,u,x,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=f.length;m<S;m++){const g=f[m],p=a[g.materialIndex],x=Math.max(g.start,h.start),_=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=x,b=_;y<b;y+=3){const w=y,v=y+1,E=y+2;r=vl(this,p,e,i,c,d,u,w,v,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const m=Math.max(0,h.start),S=Math.min(l.count,h.start+h.count);for(let g=m,p=S;g<p;g+=3){const x=g,_=g+1,y=g+2;r=vl(this,a,e,i,c,d,u,x,_,y),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function d1(t,e,n,i,r,s,a,o){let l;if(e.side===Cn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===is,o),l===null)return null;_l.copy(o),_l.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(_l);return c<n.near||c>n.far?null:{distance:c,point:_l.clone(),object:t}}function vl(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,dl),t.getVertexAttribute("position",l,fl),t.getVertexAttribute("position",c,hl);const d=d1(t,e,n,i,dl,fl,hl,bg);if(d){const u=new j;dr.getBarycoord(bg,dl,fl,hl,u),r&&(t.getVertexAttribute("uv",o,pl),t.getVertexAttribute("uv",l,ml),t.getVertexAttribute("uv",c,gl),d.uv=new ke().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),s&&(t.getVertexAttribute("uv1",o,pl),t.getVertexAttribute("uv1",l,ml),t.getVertexAttribute("uv1",c,gl),d.uv1=new ke().addScaledVector(pl,u.x).addScaledVector(ml,u.y).addScaledVector(gl,u.z)),a&&(t.getVertexAttribute("normal",o,Mg),t.getVertexAttribute("normal",l,Eg),t.getVertexAttribute("normal",c,wg),d.normal=new j().addScaledVector(Mg,u.x).addScaledVector(Eg,u.y).addScaledVector(wg,u.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new j,materialIndex:0};dr.getNormal(dl,fl,hl,f.normal),d.face=f,d.barycoord=u}return d}class xv extends _n{constructor(e=null,n=1,i=1,r,s,a,o,l,c=It,d=It,u,f){super(null,a,o,l,c,d,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tg extends Pn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new gt,Ag=new gt,Sl=[],Rg=new us,f1=new gt,Ca=new vt,Pa=new Lo;class h1 extends vt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Tg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,f1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ms),Rg.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Rg)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ms),Pa.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(Pa)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pa.copy(this.boundingSphere),Pa.applyMatrix4(i),e.ray.intersectsSphere(Pa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),Ag.multiplyMatrices(i,Ms),Ca.matrixWorld=Ag,Ca.raycast(e,Sl);for(let a=0,o=Sl.length;a<o;a++){const l=Sl[a];l.instanceId=s,l.object=this,n.push(l)}Sl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Tg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new xv(new Float32Array(r*this.count),r,this.count,lp,$n));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const zr=new Lo,p1=new ke(.5,.5),yl=new j;class So{constructor(e=new Oi,n=new Oi,i=new Oi,r=new Oi,s=new Oi,a=new Oi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ci,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],d=s[4],u=s[5],f=s[6],h=s[7],m=s[8],S=s[9],g=s[10],p=s[11],x=s[12],_=s[13],y=s[14],b=s[15];if(r[0].setComponents(c-a,h-d,p-m,b-x).normalize(),r[1].setComponents(c+a,h+d,p+m,b+x).normalize(),r[2].setComponents(c+o,h+u,p+S,b+_).normalize(),r[3].setComponents(c-o,h-u,p-S,b-_).normalize(),i)r[4].setComponents(l,f,g,y).normalize(),r[5].setComponents(c-l,h-f,p-g,b-y).normalize();else if(r[4].setComponents(c-l,h-f,p-g,b-y).normalize(),n===ci)r[5].setComponents(c+l,h+f,p+g,b+y).normalize();else if(n===vo)r[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){zr.center.set(0,0,0);const n=p1.distanceTo(e.center);return zr.radius=.7071067811865476+n,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(yl.x=r.normal.x>0?e.max.x:e.min.x,yl.y=r.normal.y>0?e.max.y:e.min.y,yl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Cg=new gt;class mp{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Cg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new So),i[r].setFromProjectionMatrix(Cg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new So),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new mp().copy(this)}}class _v extends _n{constructor(e=[],n=Tr,i,r,s,a,o,l,c,d){super(e,n,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends _n{constructor(e,n,i=Ri,r,s,a,o=It,l=It,c,d=Ji,u=1){if(d!==Ji&&d!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:u};super(f,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class vv extends la{constructor(e,n=Ri,i=Tr,r,s,a=It,o=It,l,c=Ji){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sv extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hi extends hn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],u=[];let f=0,h=0;m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(u,2));function m(S,g,p,x,_,y,b,w,v,E,P){const A=y/v,N=b/E,C=y/2,I=b/2,O=w/2,H=v+1,F=E+1;let z=0,B=0;const V=new j;for(let W=0;W<F;W++){const $=W*N-I;for(let te=0;te<H;te++){const re=te*A-C;V[S]=re*x,V[g]=$*_,V[p]=O,c.push(V.x,V.y,V.z),V[S]=0,V[g]=0,V[p]=w>0?1:-1,d.push(V.x,V.y,V.z),u.push(te/v),u.push(1-W/E),z+=1}}for(let W=0;W<E;W++)for(let $=0;$<v;$++){const te=f+$+H*W,re=f+$+H*(W+1),X=f+($+1)+H*(W+1),se=f+($+1)+H*W;l.push(te,re,se),l.push(re,X,se),B+=6}o.addGroup(h,B,P),h+=B,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Zs extends hn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],f=[],h=[];let m=0;const S=[],g=i/2;let p=0;x(),a===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(h,2));function x(){const y=new j,b=new j;let w=0;const v=(n-e)/i;for(let E=0;E<=s;E++){const P=[],A=E/s,N=A*(n-e)+e;for(let C=0;C<=r;C++){const I=C/r,O=I*l+o,H=Math.sin(O),F=Math.cos(O);b.x=N*H,b.y=-A*i+g,b.z=N*F,u.push(b.x,b.y,b.z),y.set(H,v,F).normalize(),f.push(y.x,y.y,y.z),h.push(I,1-A),P.push(m++)}S.push(P)}for(let E=0;E<r;E++)for(let P=0;P<s;P++){const A=S[P][E],N=S[P+1][E],C=S[P+1][E+1],I=S[P][E+1];(e>0||P!==0)&&(d.push(A,N,I),w+=3),(n>0||P!==s-1)&&(d.push(N,C,I),w+=3)}c.addGroup(p,w,0),p+=w}function _(y){const b=m,w=new ke,v=new j;let E=0;const P=y===!0?e:n,A=y===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,g*A,0),f.push(0,A,0),h.push(.5,.5),m++;const N=m;for(let C=0;C<=r;C++){const O=C/r*l+o,H=Math.cos(O),F=Math.sin(O);v.x=P*F,v.y=g*A,v.z=P*H,u.push(v.x,v.y,v.z),f.push(0,A,0),w.x=H*.5+.5,w.y=F*.5*A+.5,h.push(w.x,w.y),m++}for(let C=0;C<r;C++){const I=b+C,O=N+C;y===!0?d.push(O,O+1,I):d.push(O+1,O,I),E+=3}c.addGroup(p,E,y===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}function m1(t,e,n=2){const i=e&&e.length,r=i?e[0]*n:t.length;let s=yv(t,0,r,n,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=S1(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let d=o,u=l;for(let f=n;f<r;f+=n){const h=t[f],m=t[f+1];h<o&&(o=h),m<l&&(l=m),h>d&&(d=h),m>u&&(u=m)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return yo(s,a,n,o,l,c,0),a}function yv(t,e,n,i,r){let s;if(r===N1(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Pg(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Pg(a/i|0,t[a],t[a+1],s);return s&&ca(s,s.next)&&(Eo(s),s=s.next),s}function as(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(ca(n,n.next)||Ct(n.prev,n,n.next)===0)){if(Eo(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function yo(t,e,n,i,r,s,a){if(!t)return;!a&&s&&b1(t,i,r,s);let o=t;for(;t.prev!==t.next;){const l=t.prev,c=t.next;if(s?x1(t,i,r,s):g1(t)){e.push(l.i,t.i,c.i),Eo(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=_1(as(t),e),yo(t,e,n,i,r,s,2)):a===2&&v1(t,e,n,i,r,s):yo(as(t),e,n,i,r,s,1);break}}}function g1(t){const e=t.prev,n=t,i=t.next;if(Ct(e,n,i)>=0)return!1;const r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,d=Math.min(r,s,a),u=Math.min(o,l,c),f=Math.max(r,s,a),h=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=d&&m.x<=f&&m.y>=u&&m.y<=h&&ka(r,o,s,l,a,c,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function x1(t,e,n,i){const r=t.prev,s=t,a=t.next;if(Ct(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,d=r.y,u=s.y,f=a.y,h=Math.min(o,l,c),m=Math.min(d,u,f),S=Math.max(o,l,c),g=Math.max(d,u,f),p=Qf(h,m,e,n,i),x=Qf(S,g,e,n,i);let _=t.prevZ,y=t.nextZ;for(;_&&_.z>=p&&y&&y.z<=x;){if(_.x>=h&&_.x<=S&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ka(o,d,l,u,c,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=S&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ka(o,d,l,u,c,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=S&&_.y>=m&&_.y<=g&&_!==r&&_!==a&&ka(o,d,l,u,c,f,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=h&&y.x<=S&&y.y>=m&&y.y<=g&&y!==r&&y!==a&&ka(o,d,l,u,c,f,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _1(t,e){let n=t;do{const i=n.prev,r=n.next.next;!ca(i,r)&&Ev(i,n,n.next,r)&&Mo(i,r)&&Mo(r,i)&&(e.push(i.i,n.i,r.i),Eo(n),Eo(n.next),n=t=r),n=n.next}while(n!==t);return as(n)}function v1(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&R1(a,o)){let l=wv(a,o);a=as(a,a.next),l=as(l,l.next),yo(a,e,n,i,r,s,0),yo(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function S1(t,e,n,i){const r=[];for(let s=0,a=e.length;s<a;s++){const o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=yv(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(A1(c))}r.sort(y1);for(let s=0;s<r.length;s++)n=M1(r[s],n);return n}function y1(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){const i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function M1(t,e){const n=E1(t,e);if(!n)return e;const i=wv(n,t);return as(i,i.next),as(n,n.next)}function E1(t,e){let n=e;const i=t.x,r=t.y;let s=-1/0,a;if(ca(t,n))return n;do{if(ca(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let d=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Mv(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){const u=Math.abs(r-n.y)/(i-n.x);Mo(n,t)&&(u<d||u===d&&(n.x>a.x||n.x===a.x&&w1(a,n)))&&(a=n,d=u)}n=n.next}while(n!==o);return a}function w1(t,e){return Ct(t.prev,t,e.prev)<0&&Ct(e.next,t,t.next)<0}function b1(t,e,n,i){let r=t;do r.z===0&&(r.z=Qf(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,T1(r)}function T1(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function Qf(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function A1(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Mv(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ka(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Mv(t,e,n,i,r,s,a,o)}function R1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!C1(t,e)&&(Mo(t,e)&&Mo(e,t)&&P1(t,e)&&(Ct(t.prev,t,e.prev)||Ct(t,e.prev,e))||ca(t,e)&&Ct(t.prev,t,t.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ca(t,e){return t.x===e.x&&t.y===e.y}function Ev(t,e,n,i){const r=El(Ct(t,e,n)),s=El(Ct(t,e,i)),a=El(Ct(n,i,t)),o=El(Ct(n,i,e));return!!(r!==s&&a!==o||r===0&&Ml(t,n,e)||s===0&&Ml(t,i,e)||a===0&&Ml(n,t,i)||o===0&&Ml(n,e,i))}function Ml(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function El(t){return t>0?1:t<0?-1:0}function C1(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Ev(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Mo(t,e){return Ct(t.prev,t,t.next)<0?Ct(t,e,t.next)>=0&&Ct(t,t.prev,e)>=0:Ct(t,e,t.prev)<0||Ct(t,t.next,e)<0}function P1(t,e){let n=t,i=!1;const r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function wv(t,e){const n=eh(t.i,t.x,t.y),i=eh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Pg(t,e,n,i){const r=eh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Eo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function eh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N1(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}class D1{static triangulate(e,n,i=2){return m1(e,n,i)}}class gp{static area(e){const n=e.length;let i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return gp.area(e)<0}static triangulateShape(e,n){const i=[],r=[],s=[];Ng(e),Dg(i,e);let a=e.length;n.forEach(Ng);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Dg(i,n[l]);const o=D1.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Ng(t){const e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Dg(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class $c extends hn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,u=e/o,f=n/l,h=[],m=[],S=[],g=[];for(let p=0;p<d;p++){const x=p*f-a;for(let _=0;_<c;_++){const y=_*u-s;m.push(y,-x,0),S.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const _=x+c*p,y=x+c*(p+1),b=x+1+c*(p+1),w=x+1+c*p;h.push(_,y,w),h.push(y,b,w)}this.setIndex(h),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(S,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yc extends hn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const d=[],u=new j,f=new j,h=[],m=[],S=[],g=[];for(let p=0;p<=i;p++){const x=[],_=p/i,y=a+_*o,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b);let v=0;p===0&&a===0?v=.5/n:p===i&&l===Math.PI&&(v=-.5/n);for(let E=0;E<=n;E++){const P=E/n,A=r+P*s;u.x=-w*Math.cos(A),u.y=b,u.z=w*Math.sin(A),m.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),g.push(P+v,1-_),x.push(c++)}d.push(x)}for(let p=0;p<i;p++)for(let x=0;x<n;x++){const _=d[p][x+1],y=d[p][x],b=d[p+1][x],w=d[p+1][x+1];(p!==0||a>0)&&h.push(_,y,w),(p!==i-1||l<Math.PI)&&h.push(y,b,w)}this.setIndex(h),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(S,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xp extends hn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],d=[],u=[],f=new j,h=new j,m=new j;for(let S=0;S<=i;S++){const g=a+S/i*o;for(let p=0;p<=r;p++){const x=p/r*s;h.x=(e+n*Math.cos(g))*Math.cos(x),h.y=(e+n*Math.cos(g))*Math.sin(x),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(h,f).normalize(),d.push(m.x,m.y,m.z),u.push(p/r),u.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=r;g++){const p=(r+1)*S+g-1,x=(r+1)*(S-1)+g-1,_=(r+1)*(S-1)+g,y=(r+1)*S+g;l.push(p,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ua(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Lg(r))r.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Lg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){const e={};for(let n=0;n<t.length;n++){const i=ua(t[n]);for(const r in i)e[r]=i[r]}return e}function Lg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function L1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function bv(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const I1={clone:ua,merge:mn};var U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class os extends Io{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=L1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new gt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class k1 extends os{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mr extends Io{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qf,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class O1 extends Io{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class B1 extends Io{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ig={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Ug(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Ug(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Ug(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class z1{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=c.length;u<f;u+=2){const h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const H1=new z1;class _p{constructor(e){this.manager=e!==void 0?e:H1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}_p.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class G1 extends Error{constructor(e,n){super(e),this.response=n}}class V1 extends _p{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ig.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Ui[e]!==void 0){Ui[e].push({onLoad:n,onProgress:i,onError:r});return}Ui[e]=[],Ui[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&He("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Ui[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),h=f?parseInt(f):0,m=h!==0;let S=0;const g=new ReadableStream({start(p){x();function x(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{S+=y.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:S,total:h});for(let w=0,v=d.length;w<v;w++){const E=d[w];E.onProgress&&E.onProgress(b)}p.enqueue(y),x()}},_=>{p.error(_)})}}});return new Response(g)}else throw new G1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,h=new TextDecoder(f);return c.arrayBuffer().then(m=>h.decode(m))}}}).then(c=>{Ig.add(`file:${e}`,c);const d=Ui[e];delete Ui[e];for(let u=0,f=d.length;u<f;u++){const h=d[u];h.onLoad&&h.onLoad(c)}}).catch(c=>{const d=Ui[e];if(d===void 0)throw this.manager.itemError(e),c;delete Ui[e];for(let u=0,f=d.length;u<f;u++){const h=d[u];h.onError&&h.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Tv extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Av extends Tv{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Ju=new gt,Fg=new j,kg=new j;class W1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Fg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fg),kg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(kg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ju,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===vo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const wl=new j,bl=new Ar,xi=new j;class Rv extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wl,bl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,bl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){const r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(wl,bl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wl,bl,xi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const sr=new j,Og=new ke,Bg=new ke;class Kn extends Rv{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Zf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zf*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,n){return this.getViewBounds(e,Og,Bg),n.subVectors(Bg,Og)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan($l*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Cv extends Rv{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class j1 extends W1{constructor(){super(new Cv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class th extends Tv{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new j1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Es=-90,ws=1;class vp extends Hn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Es,ws,e,n);r.layers=this.layers,this.add(r);const s=new Kn(Es,ws,e,n);s.layers=this.layers,this.add(s);const a=new Kn(Es,ws,e,n);a.layers=this.layers,this.add(a);const o=new Kn(Es,ws,e,n);o.layers=this.layers,this.add(o);const l=new Kn(Es,ws,e,n);l.layers=this.layers,this.add(l);const c=new Kn(Es,ws,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(u,f,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class X1 extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class K1{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,He("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}class zg{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class $1 extends Dr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Hg(t,e,n,i){const r=Y1(i);switch(n){case rv:return t*e;case lp:return t*e/r.components*r.byteLength;case cp:return t*e/r.components*r.byteLength;case ss:return t*e*2/r.components*r.byteLength;case up:return t*e*2/r.components*r.byteLength;case sv:return t*e*3/r.components*r.byteLength;case Ei:return t*e*4/r.components*r.byteLength;case dp:return t*e*4/r.components*r.byteLength;case Wl:case jl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Xl:case Kl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case yf:case Ef:return Math.max(t,16)*Math.max(e,8)/4;case Sf:case Mf:return Math.max(t,8)*Math.max(e,8)/2;case wf:case bf:case Af:case Rf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Tf:case wc:case Cf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Df:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case If:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case kf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Of:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Bf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case zf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Gf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Vf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wf:case jf:case Xf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Kf:case $f:return Math.ceil(t/4)*Math.ceil(e/4)*8;case bc:case Yf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Y1(t){switch(t){case kn:case ev:return{byteLength:1,components:1};case _o:case tv:case Ci:return{byteLength:2,components:1};case ap:case op:return{byteLength:2,components:4};case Ri:case sp:case $n:return{byteLength:4,components:1};case nv:case iv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rp}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pv(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function q1(t){const e=new WeakMap;function n(l,c){const d=l.array,u=l.usage,f=d.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)m=t.HALF_FLOAT;else if(d instanceof Uint16Array)m=t.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=t.SHORT;else if(d instanceof Uint32Array)m=t.UNSIGNED_INT;else if(d instanceof Int32Array)m=t.INT;else if(d instanceof Int8Array)m=t.BYTE;else if(d instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,d){const u=c.array,f=c.updateRanges;if(t.bindBuffer(d,l),f.length===0)t.bufferSubData(d,0,u);else{f.sort(r);let h=0;for(let m=1;m<f.length;m++){const S=f[h],g=f[m];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++h,f[h]=g)}f.length=h+1;for(let m=0,S=f.length;m<S;m++){const g=f[m];t.bufferSubData(d,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,n(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:s,remove:a,update:o}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,Q1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ew=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iw=`#ifdef USE_AOMAP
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
#endif`,rw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sw=`#ifdef USE_BATCHING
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
#endif`,aw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ow=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uw=`#ifdef USE_IRIDESCENCE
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
#endif`,dw=`#ifdef USE_BUMPMAP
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
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sw=`#define PI 3.141592653589793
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
} // validated`,yw=`vec3 transformedNormal = objectNormal;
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
#endif`,Mw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ew=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ww=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Aw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rw=`#ifdef USE_ENVMAP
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
#endif`,Cw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dw=`#ifdef USE_ENVMAP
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
#endif`,Lw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kw=`#ifdef USE_GRADIENTMAP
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
}`,Ow=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gw=`#ifdef USE_ANISOTROPY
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
#endif`,Vw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ww=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kw=`PhysicalMaterial material;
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
#endif`,$w=`uniform sampler2D dfgLUT;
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
}`,Yw=`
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
#endif`,qw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ab=`#if defined( USE_POINTS_UV )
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
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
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
#endif`,db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fb=`#ifdef USE_MORPHTARGETS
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
#endif`,hb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vb=`#ifdef USE_NORMALMAP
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
#endif`,Sb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ib=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ub=`float getShadowMask() {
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
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,Ob=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,zb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,jb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`uniform float backgroundBlurriness;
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
}`,eT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nT=`#include <common>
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
}`,iT=`#if DEPTH_PACKING == 3200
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
}`,rT=`#define DISTANCE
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
}`,sT=`#define DISTANCE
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
}`,aT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lT=`uniform float scale;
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
}`,cT=`uniform vec3 diffuse;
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
}`,uT=`#include <common>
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
}`,dT=`uniform vec3 diffuse;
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
}`,fT=`#define LAMBERT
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
}`,hT=`#define LAMBERT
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
}`,pT=`#define MATCAP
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
}`,mT=`#define MATCAP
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
}`,gT=`#define NORMAL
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
}`,xT=`#define NORMAL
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
}`,_T=`#define PHONG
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
}`,vT=`#define PHONG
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
}`,ST=`#define STANDARD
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
}`,yT=`#define STANDARD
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
}`,MT=`#define TOON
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
}`,ET=`#define TOON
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
}`,wT=`uniform float size;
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
}`,bT=`uniform vec3 diffuse;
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
}`,TT=`#include <common>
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
}`,AT=`uniform vec3 color;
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
}`,RT=`uniform float rotation;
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
}`,CT=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Z1,alphahash_pars_fragment:J1,alphamap_fragment:Q1,alphamap_pars_fragment:ew,alphatest_fragment:tw,alphatest_pars_fragment:nw,aomap_fragment:iw,aomap_pars_fragment:rw,batching_pars_vertex:sw,batching_vertex:aw,begin_vertex:ow,beginnormal_vertex:lw,bsdfs:cw,iridescence_fragment:uw,bumpmap_pars_fragment:dw,clipping_planes_fragment:fw,clipping_planes_pars_fragment:hw,clipping_planes_pars_vertex:pw,clipping_planes_vertex:mw,color_fragment:gw,color_pars_fragment:xw,color_pars_vertex:_w,color_vertex:vw,common:Sw,defaultnormal_vertex:yw,displacementmap_pars_vertex:Mw,displacementmap_vertex:Ew,emissivemap_fragment:ww,emissivemap_pars_fragment:bw,colorspace_fragment:Tw,colorspace_pars_fragment:Aw,envmap_fragment:Rw,envmap_common_pars_fragment:Cw,envmap_pars_fragment:Pw,envmap_pars_vertex:Nw,envmap_physical_pars_fragment:Gw,envmap_vertex:Dw,fog_vertex:Lw,fog_pars_vertex:Iw,fog_fragment:Uw,fog_pars_fragment:Fw,gradientmap_pars_fragment:kw,lightmap_pars_fragment:Ow,lights_lambert_fragment:Bw,lights_lambert_pars_fragment:zw,lights_pars_begin:Hw,lights_toon_fragment:Vw,lights_toon_pars_fragment:Ww,lights_phong_fragment:jw,lights_phong_pars_fragment:Xw,lights_physical_fragment:Kw,lights_physical_pars_fragment:$w,lights_fragment_begin:Yw,lights_fragment_maps:qw,lights_fragment_end:Zw,lightprobes_pars_fragment:Jw,logdepthbuf_fragment:Qw,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:rb,map_particle_fragment:sb,map_particle_pars_fragment:ab,metalnessmap_fragment:ob,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:db,morphtarget_pars_vertex:fb,morphtarget_vertex:hb,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:xb,normal_vertex:_b,normalmap_pars_fragment:vb,clearcoat_normal_fragment_begin:Sb,clearcoat_normal_fragment_maps:yb,clearcoat_pars_fragment:Mb,iridescence_pars_fragment:Eb,opaque_fragment:wb,packing:bb,premultiplied_alpha_fragment:Tb,project_vertex:Ab,dithering_fragment:Rb,dithering_pars_fragment:Cb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:Nb,shadowmap_pars_fragment:Db,shadowmap_pars_vertex:Lb,shadowmap_vertex:Ib,shadowmask_pars_fragment:Ub,skinbase_vertex:Fb,skinning_pars_vertex:kb,skinning_vertex:Ob,skinnormal_vertex:Bb,specularmap_fragment:zb,specularmap_pars_fragment:Hb,tonemapping_fragment:Gb,tonemapping_pars_fragment:Vb,transmission_fragment:Wb,transmission_pars_fragment:jb,uv_pars_fragment:Xb,uv_pars_vertex:Kb,uv_vertex:$b,worldpos_vertex:Yb,background_vert:qb,background_frag:Zb,backgroundCube_vert:Jb,backgroundCube_frag:Qb,cube_vert:eT,cube_frag:tT,depth_vert:nT,depth_frag:iT,distance_vert:rT,distance_frag:sT,equirect_vert:aT,equirect_frag:oT,linedashed_vert:lT,linedashed_frag:cT,meshbasic_vert:uT,meshbasic_frag:dT,meshlambert_vert:fT,meshlambert_frag:hT,meshmatcap_vert:pT,meshmatcap_frag:mT,meshnormal_vert:gT,meshnormal_frag:xT,meshphong_vert:_T,meshphong_frag:vT,meshphysical_vert:ST,meshphysical_frag:yT,meshtoon_vert:MT,meshtoon_frag:ET,points_vert:wT,points_frag:bT,shadow_vert:TT,shadow_frag:AT,sprite_vert:RT,sprite_frag:CT};class Sp extends Ai{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _v(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),s=new os({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:Ys});s.uniforms.tEquirect.value=n;const a=new vt(r,s),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=bn),new vp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}class Nv{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new vp(1,10,null),this._boxMesh=new vt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Tr||e.mapping===rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Cc(t,e,n){return new Sp(t,{minFilter:aa,generateMipmaps:e,type:Ci,colorSpace:Tc,depthBuffer:n})}function pa(t,e,n){return new os({name:t,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:n,side:Cn,blending:Ys,depthTest:!1,depthWrite:!1})}function Gg(t){return pa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vg(t){return pa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const PT=256,Wg=256,NT=512;class DT{constructor(e){this._cubeMapGenerator=new Nv(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){const r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(Jf(6/s),16),PT),o=Math.min(2*a,Wg),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Cc(a,!1,!1),i.texture.minFilter=bn);const u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=LT());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(d*d),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const n=e.image,r=e.mapping===Tr||e.mapping===rs?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max(Jf(r),Wg),NT);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function LT(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Si={basic:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:mn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:mn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:mn([we.points,we.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:mn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:mn([we.common,we.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:mn([we.sprite,we.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:mn([we.common,we.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:mn([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Si.physical={uniforms:mn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Tl={r:0,b:0,g:0},IT=new gt,Dv=new Ve;Dv.set(-1,0,0,0,1,0,0,0,1);function UT(t,e,n,i,r,s){const a=new $e(0);let o=r===!0?0:1,l,c,d=null,u=0,f=null,h=new WeakMap,m=null;function S(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){const v=w.mapping;(v===Tr||v===rs||v===Gl||v===Vl)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(b):w=e.get(w)}return w}function g(b){const w=b.background;let v=h.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},h.set(b,v));const E=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==E){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new DT(t)),v.renderTarget=m.fromTexture(w,E,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=E}return v.renderTarget.texture}function p(b){let w=!1;const v=S(b);v===null?_(a,o):v&&v.isColor&&(_(v,1),w=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(b,w){const v=S(w);v&&v.isCubeTexture?(c===void 0&&(c=new vt(new hi(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:ua(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(IT.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dv),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==dt,(d!==v||u!==v.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new vt(new $c(2,2),new os({name:"BackgroundMaterial",uniforms:ua(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,f=t.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function _(b,w){b.getRGB(Tl,bv(t)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,w,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,_(a,o)},render:p,addToRenderList:x,dispose:y}}function FT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(N,C,I,O,H){let F=!1;const z=u(N,O,I,C);s!==z&&(s=z,c(s.object)),F=h(N,O,I,H),F&&m(N,O,I,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(N,C,I,O),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function d(N){return t.deleteVertexArray(N)}function u(N,C,I,O){const H=O.wireframe===!0;let F=i[C.id];F===void 0&&(F={},i[C.id]=F);const z=N.isInstancedMesh===!0?N.id:0;let B=F[z];B===void 0&&(B={},F[z]=B);let V=B[I.id];V===void 0&&(V={},B[I.id]=V);let W=V[H];return W===void 0&&(W=f(l()),V[H]=W),W}function f(N){const C=[],I=[],O=[];for(let H=0;H<n;H++)C[H]=0,I[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:O,object:N,attributes:{},index:null}}function h(N,C,I,O){const H=s.attributes,F=C.attributes;let z=0;const B=I.getAttributes();for(const V in B)if(B[V].location>=0){const $=H[V];let te=F[V];if(te===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),$===void 0||$.attribute!==te||te&&$.data!==te.data)return!0;z++}return s.attributesNum!==z||s.index!==O}function m(N,C,I,O){const H={},F=C.attributes;let z=0;const B=I.getAttributes();for(const V in B)if(B[V].location>=0){let $=F[V];$===void 0&&(V==="instanceMatrix"&&N.instanceMatrix&&($=N.instanceMatrix),V==="instanceColor"&&N.instanceColor&&($=N.instanceColor));const te={};te.attribute=$,$&&$.data&&(te.data=$.data),H[V]=te,z++}s.attributes=H,s.attributesNum=z,s.index=O}function S(){const N=s.newAttributes;for(let C=0,I=N.length;C<I;C++)N[C]=0}function g(N){p(N,0)}function p(N,C){const I=s.newAttributes,O=s.enabledAttributes,H=s.attributeDivisors;I[N]=1,O[N]===0&&(t.enableVertexAttribArray(N),O[N]=1),H[N]!==C&&(t.vertexAttribDivisor(N,C),H[N]=C)}function x(){const N=s.newAttributes,C=s.enabledAttributes;for(let I=0,O=C.length;I<O;I++)C[I]!==N[I]&&(t.disableVertexAttribArray(I),C[I]=0)}function _(N,C,I,O,H,F,z){z===!0?t.vertexAttribIPointer(N,C,I,H,F):t.vertexAttribPointer(N,C,I,O,H,F)}function y(N,C,I,O){S();const H=O.attributes,F=I.getAttributes(),z=C.defaultAttributeValues;for(const B in F){const V=F[B];if(V.location>=0){let W=H[B];if(W===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),W!==void 0){const $=W.normalized,te=W.itemSize,re=e.get(W);if(re===void 0)continue;const X=re.buffer,se=re.type,ie=re.bytesPerElement,he=se===t.INT||se===t.UNSIGNED_INT||W.gpuType===sp;if(W.isInterleavedBufferAttribute){const pe=W.data,Re=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,le=W.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)p(V.location+ye,pe.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ye=0;ye<V.locationSize;ye++)g(V.location+ye);t.bindBuffer(t.ARRAY_BUFFER,X);for(let ye=0;ye<V.locationSize;ye++)_(V.location+ye,te/V.locationSize,se,$,Re*ie,(le+te/V.locationSize*ye)*ie,he)}else{if(W.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe,W.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let pe=0;pe<V.locationSize;pe++)g(V.location+pe);t.bindBuffer(t.ARRAY_BUFFER,X);for(let pe=0;pe<V.locationSize;pe++)_(V.location+pe,te/V.locationSize,se,$,te*ie,te/V.locationSize*pe*ie,he)}}else if(z!==void 0){const $=z[B];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(V.location,$);break;case 3:t.vertexAttrib3fv(V.location,$);break;case 4:t.vertexAttrib4fv(V.location,$);break;default:t.vertexAttrib1fv(V.location,$)}}}}x()}function b(){P();for(const N in i){const C=i[N];for(const I in C){const O=C[I];for(const H in O){const F=O[H];for(const z in F)d(F[z].object),delete F[z];delete O[H]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;const C=i[N.id];for(const I in C){const O=C[I];for(const H in O){const F=O[H];for(const z in F)d(F[z].object),delete F[z];delete O[H]}}delete i[N.id]}function v(N){for(const C in i){const I=i[C];for(const O in I){const H=I[O];if(H[N.id]===void 0)continue;const F=H[N.id];for(const z in F)d(F[z].object),delete F[z];delete H[N.id]}}}function E(N){for(const C in i){const I=i[C],O=N.isInstancedMesh===!0?N.id:0,H=I[O];if(H!==void 0){for(const F in H){const z=H[F];for(const B in z)d(z[B].object),delete z[B];delete H[F]}delete I[O],Object.keys(I).length===0&&delete i[C]}}}function P(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:x}}function kT(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let h=0;h<d;h++)f+=c[h];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function OT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ei&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==kn&&v!==$n&&!E&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(He("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),m=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:b,samples:w}}function BT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Oi,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||i!==0||r;return r=f,i=u.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){n=d(u,f,0)},this.setState=function(u,f,h){const m=u.clippingPlanes,S=u.clipIntersection,g=u.clipShadows,p=t.get(u);if(!r||m===null||m.length===0||s&&!g)s?d(null):c();else{const x=s?0:i,_=x*4;let y=p.clippingState||null;l.value=y,y=d(m,f,_,h);for(let b=0;b!==_;++b)y[b]=n[b];p.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,f,h,m){const S=u!==null?u.length:0;let g=null;if(S!==0){if(g=l.value,m!==!0||g===null){const p=h+S*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=h;_!==S;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}const jg=256,zT=3,HT=20,Lv=256,Iv=16,GT=3,VT=new j,WT=new $e;class Pc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Nv(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=VT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(WT));const g=new vp(i,r,d);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(jg,Jf(e))}_fromTexture(e,n){e.mapping===Tr||e.mapping===rs?this._setSize(e.image.length===0?jg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Cc(e,!1,!1),i=Math.log2(e)-zT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=jT(),this._integrationMaterial=XT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Iv);for(let a=0;a<=i;a++){const o=Pc.lodToRoughness(a,i);if(a>i-GT)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Lv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=KT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}}function jT(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lv}u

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
	`)}function XT(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Iv}},`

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
	`)}function KT(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HT}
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
	`)}function $T(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Gl||h===Vl)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const S=new Sp(m.height);return S.fromEquirectangularTexture(t,f),e.set(f,S),f.addEventListener("dispose",c),o(S.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Gl||h===Vl,S=h===Tr||h===rs;if(m||S){let g=n.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Pc(t)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||S&&x&&l(x)?(i===null&&(i=new Pc(t)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",d),g.texture):null}}}return f}function o(f,h){return h===Gl?f.mapping=Tr:h===Vl&&(f.mapping=rs),f}function l(f){let h=0;const m=6;for(let S=0;S<m;S++)f[S]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function d(f){const h=f.target;h.removeEventListener("dispose",d);const m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function YT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Vi("WebGLRenderer: "+i+" extension not supported."),r}}}function qT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const S=s.get(m);S&&(e.remove(S),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function c(m,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++),S}function d(m){const S=m.attributes;for(const g in S)e.update(S[g],t.ARRAY_BUFFER)}function u(m){const S=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const x=S!==null?S.count:g.count-1,_=g.count>=65535?mv:pv,y=new _(Math.ceil(x/3)*6,1),b=y.array;if(S!==null){const v=S.array;p=S.version;for(let E=0,P=0;E<x;E+=3){const A=v[E+0],N=v[E+1],C=v[E+2];b[P++]=A,b[P++]=N,b[P++]=N,b[P++]=C,b[P++]=C,b[P++]=A}}else{p=g.version;for(let v=0,E=0;v<x;v+=3){const P=v+0,A=v+1,N=v+2;b[E++]=P,b[E++]=A,b[E++]=A,b[E++]=N,b[E++]=N,b[E++]=P}}y.version=p;const w=s.get(m);w&&e.remove(w),s.set(m,y)}function f(m){const S=s.get(m);if(S){const g=m.index;g!==null&&S.version<g.version&&u(m)}else u(m);return s.get(m)}function h(){for(const m in r){const S=r[m].deref();S!==void 0&&l(S)}}return{get:c,update:d,getWireframeAttribute:f,dispose:h}}function ZT(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,f){t.drawElements(i,f,s,u*a),n.update(f,i,1)}function c(u,f,h){h!==0&&(t.drawElementsInstanced(i,f,s,u*a,h),n.update(f,i,h))}function d(u,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,h);let S=0;for(let g=0;g<h;g++)S+=f[g];n.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function JT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function QT(t,e,n){const i=new WeakMap,r=new Et;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;h===!0&&(_=1),m===!0&&(_=2),S===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*b*4*u),v=new uv(w,y,b,u);v.type=$n,v.needsUpdate=!0;const E=_*4;for(let A=0;A<u;A++){const N=g[A],C=p[A],I=x[A],O=y*b*4*A;for(let H=0;H<N.count;H++){const F=H*E;h===!0&&(r.fromBufferAttribute(N,H),w[O+F+0]=r.x,w[O+F+1]=r.y,w[O+F+2]=r.z,w[O+F+3]=0),m===!0&&(r.fromBufferAttribute(C,H),w[O+F+4]=r.x,w[O+F+5]=r.y,w[O+F+6]=r.z,w[O+F+7]=0),S===!0&&(r.fromBufferAttribute(I,H),w[O+F+8]=r.x,w[O+F+9]=r.y,w[O+F+10]=r.z,w[O+F+11]=I.itemSize===4?r.w:1)}}f={count:u,texture:v,size:new ke(y,b)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let h=0;for(let S=0;S<c.length;S++)h+=c[S];const m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",m),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function e2(t,e,n,i,r){let s=new WeakMap;function a(c){const d=r.render.frame,u=c.geometry,f=e.get(c,u);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return f}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const t2={[X_]:"LINEAR_TONE_MAPPING",[K_]:"REINHARD_TONE_MAPPING",[$_]:"CINEON_TONE_MAPPING",[Y_]:"ACES_FILMIC_TONE_MAPPING",[Z_]:"AGX_TONE_MAPPING",[J_]:"NEUTRAL_TONE_MAPPING",[q_]:"CUSTOM_TONE_MAPPING"};function n2(t,e,n,i,r,s){const a=new Ai(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new hn;d.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ft([0,2,0,0,2,0],2));const u=new k1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vt(d,u),h=new Cv(-1,1,1,-1,0,1);let m=null,S=null,g=!1,p,x=null,_=[],y=!1,b=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let E=0;E<_.length;E++){const P=_[E];P.setSize&&P.setSize(w,v)}},this.setEffects=function(w){_=w,y=_.length>0&&_[0].isRenderPass===!0;const v=a.width,E=a.height;_.length>0&&o===null&&(o=new Ai(v,E,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(v,E,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));const P=r===!0&&_.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new la(v,E),s===!0&&(c.format=Bi,c.type=oa)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<_.length;A++){const N=_[A];N.setSize&&N.setSize(v,E),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===Xi&&_.length===0)return!1;if(x=v,v!==null){const E=v.width,P=v.height;(a.width!==E||a.height!==P)&&this.setSize(E,P)}return y===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=p,g=!0;const v=performance.now(),E=(v-b)/1e3;b=v;let P=a,A=o;for(let N=0;N<_.length;N++){const C=_[N];C.enabled!==!1&&(C.render(w,A,P,E),C.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(m!==w.outputColorSpace||S!==w.toneMapping){m=w.outputColorSpace,S=w.toneMapping,u.defines={},nt.getTransfer(m)===dt&&(u.defines.SRGB_TRANSFER="");const N=t2[S];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(x),w.render(f,h),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),u.dispose()}}const Uv=new _n,Fv=new la(1,1),kv=new vv(1),Ov=new uv,Bv=new YE,zv=new _v,Xg=[],Kg=[],$g=new Float32Array(16),Yg=new Float32Array(9),qg=new Float32Array(4);function ma(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Xg[r];if(s===void 0&&(s=new Float32Array(r),Xg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Kt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function $t(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function qc(t,e){let n=Kg[e];n===void 0&&(n=new Int32Array(e),Kg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function i2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function r2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2fv(this.addr,e),$t(n,e)}}function s2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Kt(n,e))return;t.uniform3fv(this.addr,e),$t(n,e)}}function a2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4fv(this.addr,e),$t(n,e)}}function o2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),$t(n,e)}else{if(Kt(n,i))return;qg.set(i),t.uniformMatrix2fv(this.addr,!1,qg),$t(n,i)}}function l2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),$t(n,e)}else{if(Kt(n,i))return;Yg.set(i),t.uniformMatrix3fv(this.addr,!1,Yg),$t(n,i)}}function c2(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Kt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),$t(n,e)}else{if(Kt(n,i))return;$g.set(i),t.uniformMatrix4fv(this.addr,!1,$g),$t(n,i)}}function u2(t,e){const n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function d2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2iv(this.addr,e),$t(n,e)}}function f2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3iv(this.addr,e),$t(n,e)}}function h2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4iv(this.addr,e),$t(n,e)}}function p2(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function m2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Kt(n,e))return;t.uniform2uiv(this.addr,e),$t(n,e)}}function g2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Kt(n,e))return;t.uniform3uiv(this.addr,e),$t(n,e)}}function x2(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Kt(n,e))return;t.uniform4uiv(this.addr,e),$t(n,e)}}function Zc(t){return t.version===0&&(t.compareFunction=lv,t.needsUpdate=!0),t}function _2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Zc(Fv):s=Uv,n.setTexture2D(e||s,r)}function v2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Bv,r)}function S2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Zc(kv):s=zv,n.setTextureCube(e||s,r)}function y2(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ov,r)}function M2(t){switch(t){case 5126:return i2;case 35664:return r2;case 35665:return s2;case 35666:return a2;case 35674:return o2;case 35675:return l2;case 35676:return c2;case 5124:case 35670:return u2;case 35667:case 35671:return d2;case 35668:case 35672:return f2;case 35669:case 35673:return h2;case 5125:return p2;case 36294:return m2;case 36295:return g2;case 36296:return x2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return y2}}function E2(t,e){t.uniform1fv(this.addr,e)}function w2(t,e){const n=ma(e,this.size,2);t.uniform2fv(this.addr,n)}function b2(t,e){const n=ma(e,this.size,3);t.uniform3fv(this.addr,n)}function T2(t,e){const n=ma(e,this.size,4);t.uniform4fv(this.addr,n)}function A2(t,e){const n=ma(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function R2(t,e){const n=ma(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function C2(t,e){const n=ma(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function P2(t,e){t.uniform1iv(this.addr,e)}function N2(t,e){t.uniform2iv(this.addr,e)}function D2(t,e){t.uniform3iv(this.addr,e)}function L2(t,e){t.uniform4iv(this.addr,e)}function I2(t,e){t.uniform1uiv(this.addr,e)}function U2(t,e){t.uniform2uiv(this.addr,e)}function F2(t,e){t.uniform3uiv(this.addr,e)}function k2(t,e){t.uniform4uiv(this.addr,e)}function O2(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),$t(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Zc(Fv):a=Uv;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function B2(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),$t(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Bv,s[a])}function z2(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),$t(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Zc(kv):a=zv;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function H2(t,e,n){const i=this.cache,r=e.length,s=qc(n,r);Kt(i,s)||(t.uniform1iv(this.addr,s),$t(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ov,s[a])}function G2(t){switch(t){case 5126:return E2;case 35664:return w2;case 35665:return b2;case 35666:return T2;case 35674:return A2;case 35675:return R2;case 35676:return C2;case 5124:case 35670:return P2;case 35667:case 35671:return N2;case 35668:case 35672:return D2;case 35669:case 35673:return L2;case 5125:return I2;case 36294:return U2;case 36295:return F2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return B2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return H2}}class V2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=M2(n.type)}}class W2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=G2(n.type)}}class j2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Qu=/(\w+)(\])?(\[|\.)?/g;function Zg(t,e){t.seq.push(e),t.map[e.id]=e}function X2(t,e,n){const i=t.name,r=i.length;for(Qu.lastIndex=0;;){const s=Qu.exec(i),a=Qu.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Zg(n,c===void 0?new V2(o,t,e):new W2(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new j2(o),Zg(n,u)),n=u}}}class Yl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);X2(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Jg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const K2=37297;let $2=0;function Y2(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Qg=new Ve;function q2(t){nt._getMatrix(Qg,nt.workingColorSpace,t);const e=`mat3( ${Qg.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Ac:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function e0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Y2(t.getShaderSource(e),o)}else return s}function Z2(t,e){const n=q2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J2={[X_]:"Linear",[K_]:"Reinhard",[$_]:"Cineon",[Y_]:"ACESFilmic",[Z_]:"AgX",[J_]:"Neutral",[q_]:"Custom"};function Q2(t,e){const n=J2[e];return n===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Al=new j;function eA(){nt.getLuminanceCoefficients(Al);const t=Al.x.toFixed(4),e=Al.y.toFixed(4),n=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function nA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function iA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Oa(t){return t!==""}function t0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function n0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rA=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(t){return t.replace(rA,sA)}function sA(t,e){const n=Xe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(n)}const aA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(t){return t.replace(aA,oA)}function oA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function r0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const lA={[Hl]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function cA(t){return lA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const uA={[rs]:"ENVMAP_MODE_REFRACTION"};function dA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":uA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const fA={[j_]:"ENVMAP_BLENDING_MULTIPLY",[wE]:"ENVMAP_BLENDING_MIX",[bE]:"ENVMAP_BLENDING_ADD"};function hA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":fA[t.combine]||"ENVMAP_BLENDING_NONE"}function pA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=cA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=dA(n),u=hA(n),f=tA(n),h=nA(s),m=r.createProgram();let S,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Oa).join(`
`),g.length>0&&(g+=`
`)):(S=[r0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),g=[r0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xi?"#define TONE_MAPPING":"",n.toneMapping!==Xi?Xe.tonemapping_pars_fragment:"",n.toneMapping!==Xi?Q2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Z2("linearToOutputTexel",n.outputColorSpace),eA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Oa).join(`
`)),a=nh(a),a=t0(a,n),a=n0(a,n),o=nh(o),o=t0(o,n),o=n0(o,n),a=i0(a),o=i0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",n.glslVersion===ag?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ag?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=p+S+a,_=p+g+o,y=Jg(r,r.VERTEX_SHADER,x),b=Jg(r,r.FRAGMENT_SHADER,_);r.attachShader(m,y),r.attachShader(m,b),n.index0AttributeName!==void 0?r.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(A){if(t.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",C=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(b)||"",O=N.trim(),H=C.trim(),F=I.trim();let z=!0,B=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,m,y,b);else{const V=e0(r,y,"vertex"),W=e0(r,b,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+V+`
`+W)}else O!==""?He("WebGLProgram: Program Info Log:",O):(H===""||F==="")&&(B=!1);B&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:H,prefix:S},fragmentShader:{log:F,prefix:g}})}r.deleteShader(y),r.deleteShader(b),v=new Yl(r,m),E=iA(r,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let P=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,K2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=$2++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}let mA=0;class gA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new xA(e),n.set(e,i)),i}}class xA{constructor(e){this.id=mA++,this.code=e,this.usedTimes=0}}function _A(t){return t===ss||t===wc||t===bc}function vA(t,e,n,i,r,s){const a=new dv,o=new gA,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,E,P,A,N,C){const I=A.fog,O=N.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||H,F),B=f[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&He("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const W=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$=W!==void 0?W.length:0;let te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let re,X,se,ie;if(B){const Ee=Si[B];re=Ee.vertexShader,X=Ee.fragmentShader}else{re=v.vertexShader,X=v.fragmentShader;const Ee=o.getVertexShaderStage(v),je=o.getFragmentShaderStage(v);o.update(v,Ee,je),se=Ee.id,ie=je.id}const he=t.getRenderTarget(),pe=t.state.buffers.depth.getReversed(),Re=N.isInstancedMesh===!0,le=N.isBatchedMesh===!0,ye=!!v.map,Be=!!v.matcap,Qe=!!z,Ge=Qe&&z.isPMREMTexture===!0,St=!!v.aoMap,Ke=!!v.lightMap,Ht=!!v.bumpMap&&v.wireframe===!1,at=!!v.normalMap,kt=!!v.displacementMap,pt=!!v.emissiveMap,At=!!v.metalnessMap,Ye=!!v.roughnessMap,Ie=v.anisotropy>0,L=v.clearcoat>0,bt=v.diffuseRoughness>0,it=v.dispersion>0,ot=v.retroreflectivity>0,xe=v.iridescence>0,tt=v.sheen>0,Ce=v.transmission>0,Fe=Ie&&!!v.anisotropyMap,D=L&&!!v.clearcoatMap,T=L&&!!v.clearcoatNormalMap,K=L&&!!v.clearcoatRoughnessMap,oe=bt&&!!v.diffuseRoughnessMap,U=xe&&!!v.iridescenceMap,Z=xe&&!!v.iridescenceThicknessMap,ae=tt&&!!v.sheenColorMap,J=tt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,fe=!!v.specularColorMap,Te=!!v.specularIntensityMap,k=Ce&&!!v.transmissionMap,ne=Ce&&!!v.thicknessMap,ce=!!v.gradientMap,ge=!!v.alphaMap,Se=v.alphaTest>0,Me=!!v.alphaHash,Oe=!!v.extensions;let ue=Xi;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(ue=t.toneMapping);const We=Ge?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Le={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:re,fragmentShader:X,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:le,batchingColor:le&&N._colorsTexture!==null,instancing:Re,instancingColor:Re&&N.instanceColor!==null,instancingMorph:Re&&N.morphTexture!==null,outputColorSpace:he===null?t.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ye,matcap:Be,envMap:Qe,envMapMode:Qe&&z.mapping,envMapPMREM:Ge,envMapMaxLod:Ge?We.length-1:null,envMapSize:Ge?We[0].width:null,aoMap:St,lightMap:Ke,bumpMap:Ht,normalMap:at,displacementMap:kt,emissiveMap:pt,normalMapObjectSpace:at&&v.normalMapType===RE,normalMapTangentSpace:at&&v.normalMapType===qf,packedNormalMap:at&&v.normalMapType===qf&&_A(v.normalMap.format),metalnessMap:At,roughnessMap:Ye,anisotropy:Ie,anisotropyMap:Fe,clearcoat:L,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:bt,diffuseRoughnessMap:oe,dispersion:it,retroreflection:ot,iridescence:xe,iridescenceMap:U,iridescenceThicknessMap:Z,sheen:tt,sheenColorMap:ae,sheenRoughnessMap:J,specularMap:ee,specularColorMap:fe,specularIntensityMap:Te,transmission:Ce,transmissionMap:k,thicknessMap:ne,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Ya&&v.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Me,combine:v.combine,mapUv:ye&&h(v.map.channel),aoMapUv:St&&h(v.aoMap.channel),lightMapUv:Ke&&h(v.lightMap.channel),bumpMapUv:Ht&&h(v.bumpMap.channel),normalMapUv:at&&h(v.normalMap.channel),displacementMapUv:kt&&h(v.displacementMap.channel),emissiveMapUv:pt&&h(v.emissiveMap.channel),metalnessMapUv:At&&h(v.metalnessMap.channel),roughnessMapUv:Ye&&h(v.roughnessMap.channel),anisotropyMapUv:Fe&&h(v.anisotropyMap.channel),clearcoatMapUv:D&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:U&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(v.sheenRoughnessMap.channel),specularMapUv:ee&&h(v.specularMap.channel),specularColorMapUv:fe&&h(v.specularColorMap.channel),specularIntensityMapUv:Te&&h(v.specularIntensityMap.channel),transmissionMapUv:k&&h(v.transmissionMap.channel),thicknessMapUv:ne&&h(v.thicknessMap.channel),alphaMapUv:ge&&h(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(at||Ie),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(ye||ge),fog:!!I,useFog:v.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&at===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:ye&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:pt&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mi,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Oe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&v.extensions.multiDraw===!0||le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function S(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)E.push(P),E.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(E,v),p(E,v)),E.push(v.customProgramCacheKey),E.join()}function g(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function p(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const E=f[v.type];let P;if(E){const A=Si[E];P=I1.clone(A.uniforms)}else P=v.uniforms;return P}function _(v,E){let P=d.get(E);return P!==void 0?++P.usedTimes:(P=new pA(t,E,v,r),c.push(P),d.set(E,P)),P}function y(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:w}}function SA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function yA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function s0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function a0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,S,g,p){let x=t[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:S,renderOrder:f.renderOrder,z:g,group:p},t[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=m,x.materialVariant=a(f),x.groupOrder=S,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function l(f,h,m,S,g,p,x){x.reversedDepth===!0&&(g=-g);const _=o(f,h,m,S,g,p);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):n.push(_)}function c(f,h,m,S,g,p){const x=o(f,h,m,S,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):n.unshift(x)}function d(f,h){n.length>1&&n.sort(f||yA),i.length>1&&i.sort(h||s0),r.length>1&&r.sort(h||s0)}function u(){for(let f=e,h=t.length;f<h;f++){const m=t[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function MA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new a0,t.set(i,[a])):r>=s.length?(a=new a0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function EA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new j,color:new $e};break;case"SpotLight":n={position:new j,direction:new j,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new $e,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":n={color:new $e,position:new j,halfWidth:new j,halfHeight:new j};break}return t[e.id]=n,n}}}function wA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let bA=0;function TA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function AA(t){const e=new EA,n=wA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new gt,a=new gt;function o(c){let d=0,u=0,f=0,h=0,m=0,S=0,g=0,p=0,x=0,_=0,y=0,b=0,w=0,v=0,E=0,P=0;c.sort(TA);for(let N=0,C=c.length;N<C;N++){const I=c[N],O=I.color,H=I.intensity,F=I.distance;let z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ss?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=O.r*H,u+=O.g*H,f+=O.b*H;else if(I.isSunLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,W=n.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=z;const $=V.getViewportCount();for(let te=0;te<$;te++)i.sunShadowMatrix[S+te]=V.getMatrix(te),i.sunShadowCascade[S+te]=V._cascadeData[te];S+=$,m++}i.sun[h]=B,h++}else if(I.isDirectionalLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const V=I.shadow,W=n.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=I.shadow.matrix,b++}i.directional[g]=B,g++}else if(I.isSpotLight){const B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(O).multiplyScalar(H),B.distance=F,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[x]=B;const V=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,V.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[x]=V.matrix,I.castShadow){const W=n.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=z,v++}x++}else if(I.isRectAreaLight){const B=e.get(I);B.color.copy(O).multiplyScalar(H),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[_]=B,_++}else if(I.isPointLight){const B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){const V=I.shadow,W=n.get(I);W.shadowIntensity=V.intensity,W.shadowBias=V.bias,W.shadowNormalBias=V.normalBias,W.shadowRadius=V.radius,W.shadowMapSize=V.mapSize,W.shadowCameraNear=V.camera.near,W.shadowCameraFar=V.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=z,i.pointShadowMatrix[p]=I.shadow.matrix,w++}i.point[p]=B,p++}else if(I.isHemisphereLight){const B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(H),B.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[y]=B,y++}}_>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=f;const A=i.hash;(A.sunLength!==h||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==v||A.numSpotMaps!==E)&&(i.sun.length=h,i.directional.length=g,i.spot.length=x,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,A.sunLength=h,A.directionalLength=g,A.pointLength=p,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=v,A.numSpotMaps=E,i.version=bA++)}function l(c,d){let u=0,f=0,h=0,m=0,S=0,g=0;const p=d.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){const y=c[x];if(y.isSunLight){const b=i.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),u++}else if(y.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),f++}else if(y.isSpotLight){const b=i.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(p),m++}else if(y.isRectAreaLight){const b=i.rectArea[S];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),a.identity(),s.copy(y.matrixWorld),s.premultiply(p),a.extractRotation(s),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){const b=i.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function o0(t){const e=new AA(t),n=[],i=[],r=[];function s(u){d.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(n,u)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new o0(t),e.set(r,[o])):s>=a.length?(o=new o0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const CA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PA=`uniform sampler2D shadow_pass;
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
}`,NA=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],DA=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],l0=new gt,Na=new j,ed=new j;function LA(t,e,n){let i=new So;const r=new ke,s=new ke,a=new Et,o=new O1,l=new B1,c={},d=n.maxTextureSize,u={[is]:Cn,[Cn]:is,[Mi]:Mi},f=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:CA,fragmentShader:PA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new Pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new vt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let p=this.type;this.render=function(w,v,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===G_&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hl);const P=t.getRenderTarget(),A=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),C=t.state;C.setBlending(Ys),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const I=p!==this.type;I&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=w.length;O<H;O++){const F=w[O],z=F.shadow;if(z===void 0){He("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const B=z.getFrameExtents();r.multiply(B),s.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/B.x),r.x=s.x*B.x,z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/B.y),r.y=s.y*B.y,z.mapSize.y=s.y));const V=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fa){if(F.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ai(r.x,r.y,{format:ss,type:Ci,minFilter:bn,magFilter:bn,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new la(r.x,r.y,$n),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Ji,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It}else F.isPointLight?(z.map=new Sp(r.x),z.map.depthTexture=new vv(r.x,Ri)):(z.map=new Ai(r.x,r.y),z.map.depthTexture=new la(r.x,r.y,Ri)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Ji,this.type===Hl?(z.map.depthTexture.compareFunction=V?ov:av,z.map.depthTexture.minFilter=bn,z.map.depthTexture.magFilter=bn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=It,z.map.depthTexture.magFilter=It);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const W=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,E);const $=z.camera.layers.mask&4294967294?z.camera.layers:E.layers;for(let te=0;te<W;te++){const re=z.getCamera(te);if(F.isPointLight){const X=z.camera,se=z.matrix,ie=F.distance||X.far;ie!==X.far&&(X.far=ie,X.updateProjectionMatrix()),Na.setFromMatrixPosition(F.matrixWorld),X.position.copy(Na),ed.copy(X.position),ed.add(NA[te]),X.up.copy(DA[te]),X.lookAt(ed),X.updateMatrixWorld(),se.makeTranslation(-Na.x,-Na.y,-Na.z),l0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),z._frustum.setFromProjectionMatrix(l0,X.coordinateSystem,X.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,te),t.clear();else{te===0&&(t.setRenderTarget(z.map),t.clear());const X=z.getViewport(te);a.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),C.viewport(a)}i=z.getFrustum(te),y(v,E,re,F,$,this.type)}z.isPointLightShadow!==!0&&this.type===Fa&&x(z,E),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(P,A,N)};function x(w,v){const E=e.update(S);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ai(r.x,r.y,{format:ss,type:Ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(v,null,E,f,S,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(v,null,E,h,S,null)}function _(w,v,E,P){let A=null;const N=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=E.isPointLight===!0?l:o,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const C=A.uuid,I=v.uuid;let O=c[C];O===void 0&&(O={},c[C]=O);let H=O[I];H===void 0&&(H=A.clone(),O[I]=H,v.addEventListener("dispose",b)),A=H}if(A.visible=v.visible,A.wireframe=v.wireframe,P===Fa?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const C=t.properties.get(A);C.light=E}return A}function y(w,v,E,P,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Fa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const O=e.update(w),H=w.material;if(Array.isArray(H)){const F=O.groups;for(let z=0,B=F.length;z<B;z++){const V=F[z],W=H[V.materialIndex];if(W&&W.visible){const $=_(w,W,P,N);w.onBeforeShadow(t,w,v,E,O,$,V),t.renderBufferDirect(E,null,O,$,w,V),w.onAfterShadow(t,w,v,E,O,$,V)}}}else if(H.visible){const F=_(w,H,P,N);w.onBeforeShadow(t,w,v,E,O,F,null),t.renderBufferDirect(E,null,O,F,w,null),w.onAfterShadow(t,w,v,E,O,F,null)}}const I=w.children;for(let O=0,H=I.length;O<H;O++)y(I[O],v,E,P,A,N)}function b(w){w.target.removeEventListener("dispose",b);for(const E in c){const P=c[E],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function IA(t,e){function n(){let k=!1;const ne=new Et;let ce=null;const ge=new Et(0,0,0,0);return{setMask:function(Se){ce!==Se&&!k&&(t.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){k=Se},setClear:function(Se,Me,Oe,ue,We){We===!0&&(Se*=ue,Me*=ue,Oe*=ue),ne.set(Se,Me,Oe,ue),ge.equals(ne)===!1&&(t.clearColor(Se,Me,Oe,ue),ge.copy(ne))},reset:function(){k=!1,ce=null,ge.set(-1,0,0,0)}}}function i(){let k=!1,ne=!1,ce=null,ge=null,Se=null;return{setReversed:function(Me){if(ne!==Me){const Oe=e.get("EXT_clip_control");Me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;const ue=Se;Se=null,this.setClear(ue)}},getReversed:function(){return ne},setTest:function(Me){Me?pe(t.DEPTH_TEST):Re(t.DEPTH_TEST)},setMask:function(Me){ce!==Me&&!k&&(t.depthMask(Me),ce=Me)},setFunc:function(Me){if(ne&&(Me=BE[Me]),ge!==Me){switch(Me){case df:t.depthFunc(t.NEVER);break;case ff:t.depthFunc(t.ALWAYS);break;case hf:t.depthFunc(t.LESS);break;case xo:t.depthFunc(t.LEQUAL);break;case pf:t.depthFunc(t.EQUAL);break;case mf:t.depthFunc(t.GEQUAL);break;case gf:t.depthFunc(t.GREATER);break;case xf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ge=Me}},setLocked:function(Me){k=Me},setClear:function(Me){Se!==Me&&(Se=Me,ne&&(Me=1-Me),t.clearDepth(Me))},reset:function(){k=!1,ce=null,ge=null,Se=null,ne=!1}}}function r(){let k=!1,ne=null,ce=null,ge=null,Se=null,Me=null,Oe=null,ue=null,We=null;return{setTest:function(Le){k||(Le?pe(t.STENCIL_TEST):Re(t.STENCIL_TEST))},setMask:function(Le){ne!==Le&&!k&&(t.stencilMask(Le),ne=Le)},setFunc:function(Le,Ee,je){(ce!==Le||ge!==Ee||Se!==je)&&(t.stencilFunc(Le,Ee,je),ce=Le,ge=Ee,Se=je)},setOp:function(Le,Ee,je){(Me!==Le||Oe!==Ee||ue!==je)&&(t.stencilOp(Le,Ee,je),Me=Le,Oe=Ee,ue=je)},setLocked:function(Le){k=Le},setClear:function(Le){We!==Le&&(t.clearStencil(Le),We=Le)},reset:function(){k=!1,ne=null,ce=null,ge=null,Se=null,Me=null,Oe=null,ue=null,We=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let d={},u={},f={},h=new WeakMap,m=[],S=null,g=!1,p=null,x=null,_=null,y=null,b=null,w=null,v=null,E=new $e(0,0,0),P=0,A=!1,N=null,C=null,I=null,O=null,H=null;const F=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,B=0;const V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=B>=2);let W=null,$={};const te=t.getParameter(t.SCISSOR_BOX),re=t.getParameter(t.VIEWPORT),X=new Et().fromArray(te),se=new Et().fromArray(re);function ie(k,ne,ce,ge){const Se=new Uint8Array(4),Me=t.createTexture();t.bindTexture(k,Me),t.texParameteri(k,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(k,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<ce;Oe++)k===t.TEXTURE_3D||k===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,ge,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(ne+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return Me}const he={};he[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),he[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),he[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(t.DEPTH_TEST),a.setFunc(xo),at(!1),kt(tg),pe(t.CULL_FACE),Ke(Ys);function pe(k){d[k]!==!0&&(t.enable(k),d[k]=!0)}function Re(k){d[k]!==!1&&(t.disable(k),d[k]=!1)}function le(k,ne){return k===t.FRAMEBUFFER?f[t.DRAW_FRAMEBUFFER]===ne&&f[t.READ_FRAMEBUFFER]===ne?!1:(t.bindFramebuffer(t.FRAMEBUFFER,ne),f[t.DRAW_FRAMEBUFFER]=ne,f[t.READ_FRAMEBUFFER]=ne,!0):f[k]===ne?!1:(t.bindFramebuffer(k,ne),f[k]=ne,!0)}function ye(k){return k===t.FRAMEBUFFER&&(k=t.DRAW_FRAMEBUFFER),f[k]||null}function Be(k,ne){let ce=m,ge=!1;if(k){ce=h.get(ne),ce===void 0&&(ce=[],h.set(ne,ce));const Se=k.textures;if(ce.length!==Se.length||ce[0]!==t.COLOR_ATTACHMENT0){for(let Me=0,Oe=Se.length;Me<Oe;Me++)ce[Me]=t.COLOR_ATTACHMENT0+Me;ce.length=Se.length,ge=!0}}else ce[0]!==t.BACK&&(ce[0]=t.BACK,ge=!0);ge&&t.drawBuffers(ce)}function Qe(k){return S!==k?(t.useProgram(k),S=k,!0):!1}const Ge={[Ts]:t.FUNC_ADD,[oE]:t.FUNC_SUBTRACT,[lE]:t.FUNC_REVERSE_SUBTRACT};Ge[cE]=t.MIN,Ge[uE]=t.MAX;const St={[dE]:t.ZERO,[fE]:t.ONE,[hE]:t.SRC_COLOR,[V_]:t.SRC_ALPHA,[vE]:t.SRC_ALPHA_SATURATE,[xE]:t.DST_COLOR,[mE]:t.DST_ALPHA,[pE]:t.ONE_MINUS_SRC_COLOR,[W_]:t.ONE_MINUS_SRC_ALPHA,[_E]:t.ONE_MINUS_DST_COLOR,[gE]:t.ONE_MINUS_DST_ALPHA,[SE]:t.CONSTANT_COLOR,[yE]:t.ONE_MINUS_CONSTANT_COLOR,[ME]:t.CONSTANT_ALPHA,[EE]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(k,ne,ce,ge,Se,Me,Oe,ue,We,Le){if(k===Ys){g===!0&&(Re(t.BLEND),g=!1);return}if(g===!1&&(pe(t.BLEND),g=!0),k!==aE){if(k!==p||Le!==A){if((x!==Ts||b!==Ts)&&(t.blendEquation(t.FUNC_ADD),x=Ts,b=Ts),Le)switch(k){case Ya:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ng:t.blendFunc(t.ONE,t.ONE);break;case ig:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case rg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:ct("WebGLState: Invalid blending: ",k);break}else switch(k){case Ya:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ng:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ig:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rg:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",k);break}_=null,y=null,w=null,v=null,E.set(0,0,0),P=0,p=k,A=Le}return}Se=Se||ne,Me=Me||ce,Oe=Oe||ge,(ne!==x||Se!==b)&&(t.blendEquationSeparate(Ge[ne],Ge[Se]),x=ne,b=Se),(ce!==_||ge!==y||Me!==w||Oe!==v)&&(t.blendFuncSeparate(St[ce],St[ge],St[Me],St[Oe]),_=ce,y=ge,w=Me,v=Oe),(ue.equals(E)===!1||We!==P)&&(t.blendColor(ue.r,ue.g,ue.b,We),E.copy(ue),P=We),p=k,A=!1}function Ht(k,ne){k.side===Mi?Re(t.CULL_FACE):pe(t.CULL_FACE);let ce=k.side===Cn;ne&&(ce=!ce),at(ce),k.blending===Ya&&k.transparent===!1?Ke(Ys):Ke(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);const ge=k.stencilWrite;o.setTest(ge),ge&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),At(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?pe(t.SAMPLE_ALPHA_TO_COVERAGE):Re(t.SAMPLE_ALPHA_TO_COVERAGE)}function at(k){N!==k&&(k?t.frontFace(t.CW):t.frontFace(t.CCW),N=k)}function kt(k){k!==rE?(pe(t.CULL_FACE),k!==C&&(k===tg?t.cullFace(t.BACK):k===sE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Re(t.CULL_FACE),C=k}function pt(k){k!==I&&(z&&t.lineWidth(k),I=k)}function At(k,ne,ce){k?(pe(t.POLYGON_OFFSET_FILL),(O!==ne||H!==ce)&&(O=ne,H=ce,a.getReversed()&&(ne=-ne,ce=-ce),t.polygonOffset(ne,ce))):Re(t.POLYGON_OFFSET_FILL)}function Ye(k){k?pe(t.SCISSOR_TEST):Re(t.SCISSOR_TEST)}function Ie(k){k===void 0&&(k=t.TEXTURE0+F-1),W!==k&&(t.activeTexture(k),W=k)}function L(k,ne,ce){ce===void 0&&(W===null?ce=t.TEXTURE0+F-1:ce=W);let ge=$[ce];ge===void 0&&(ge={type:void 0,texture:void 0},$[ce]=ge),(ge.type!==k||ge.texture!==ne)&&(W!==ce&&(t.activeTexture(ce),W=ce),t.bindTexture(k,ne||he[k]),ge.type=k,ge.texture=ne)}function bt(){const k=$[W];k!==void 0&&k.type!==void 0&&(t.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function it(){try{t.compressedTexImage2D(...arguments)}catch(k){ct("WebGLState:",k)}}function ot(){try{t.compressedTexImage3D(...arguments)}catch(k){ct("WebGLState:",k)}}function xe(){try{t.texSubImage2D(...arguments)}catch(k){ct("WebGLState:",k)}}function tt(){try{t.texSubImage3D(...arguments)}catch(k){ct("WebGLState:",k)}}function Ce(){try{t.compressedTexSubImage2D(...arguments)}catch(k){ct("WebGLState:",k)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(k){ct("WebGLState:",k)}}function D(){try{t.texStorage2D(...arguments)}catch(k){ct("WebGLState:",k)}}function T(){try{t.texStorage3D(...arguments)}catch(k){ct("WebGLState:",k)}}function K(){try{t.texImage2D(...arguments)}catch(k){ct("WebGLState:",k)}}function oe(){try{t.texImage3D(...arguments)}catch(k){ct("WebGLState:",k)}}function U(k){return u[k]!==void 0?u[k]:t.getParameter(k)}function Z(k,ne){u[k]!==ne&&(t.pixelStorei(k,ne),u[k]=ne)}function ae(k){X.equals(k)===!1&&(t.scissor(k.x,k.y,k.z,k.w),X.copy(k))}function J(k){se.equals(k)===!1&&(t.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function ee(k,ne){let ce=c.get(ne);ce===void 0&&(ce=new WeakMap,c.set(ne,ce));let ge=ce.get(k);ge===void 0&&(ge=t.getUniformBlockIndex(ne,k.name),t.uniformBlockBinding(ne,ge,ge),ce.set(k,ge))}function fe(k,ne,ce){const Se=c.get(ne).get(k);l[Se]!==ce&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Te(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},u={},W=null,$={},f={},l={},h=new WeakMap,m=[],S=null,g=!1,p=null,x=null,_=null,y=null,b=null,w=null,v=null,E=new $e(0,0,0),P=0,A=!1,N=null,C=null,I=null,O=null,H=null,X.set(0,0,t.canvas.width,t.canvas.height),se.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:pe,disable:Re,bindFramebuffer:le,getBoundFramebuffer:ye,drawBuffers:Be,useProgram:Qe,setBlending:Ke,setMaterial:Ht,setFlipSided:at,setCullFace:kt,setLineWidth:pt,setPolygonOffset:At,setScissorTest:Ye,activeTexture:Ie,bindTexture:L,unbindTexture:bt,compressedTexImage2D:it,compressedTexImage3D:ot,texImage2D:K,texImage3D:oe,pixelStorei:Z,getParameter:U,updateUBOMapping:ee,uniformBlockBinding:fe,texStorage2D:D,texStorage3D:T,texSubImage2D:xe,texSubImage3D:tt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Fe,scissor:ae,viewport:J,reset:Te}}function UA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,d=new WeakMap,u=new Set;let f;const h=new WeakMap,m=new Set,S=new FinalizationRegistry(D=>m.delete(D));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,T){return g?new OffscreenCanvas(D,T):Rc("canvas")}function x(D,T,K){let oe=1;const U=Fe(D);if((U.width>K||U.height>K)&&(oe=K/Math.max(U.width,U.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Z=Math.floor(oe*U.width),ae=Math.floor(oe*U.height);f===void 0&&(f=p(Z,ae));const J=T?p(Z,ae):f;return J.width=Z,J.height=ae,J.getContext("2d").drawImage(D,0,0,Z,ae),He("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+Z+"x"+ae+")."),J}else return"data"in D&&He("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),D;return D}function _(D){return D.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){t.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(D,T,K,oe,U,Z=!1){if(D!==null){if(t[D]!==void 0)return t[D];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ae;oe&&(ae=e.get("EXT_texture_norm16"),ae||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===t.RED&&(K===t.FLOAT&&(J=t.R32F),K===t.HALF_FLOAT&&(J=t.R16F),K===t.UNSIGNED_BYTE&&(J=t.R8),K===t.UNSIGNED_SHORT&&ae&&(J=ae.R16_EXT),K===t.SHORT&&ae&&(J=ae.R16_SNORM_EXT)),T===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.R8UI),K===t.UNSIGNED_SHORT&&(J=t.R16UI),K===t.UNSIGNED_INT&&(J=t.R32UI),K===t.BYTE&&(J=t.R8I),K===t.SHORT&&(J=t.R16I),K===t.INT&&(J=t.R32I)),T===t.RG&&(K===t.FLOAT&&(J=t.RG32F),K===t.HALF_FLOAT&&(J=t.RG16F),K===t.UNSIGNED_BYTE&&(J=t.RG8),K===t.UNSIGNED_SHORT&&ae&&(J=ae.RG16_EXT),K===t.SHORT&&ae&&(J=ae.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RG8UI),K===t.UNSIGNED_SHORT&&(J=t.RG16UI),K===t.UNSIGNED_INT&&(J=t.RG32UI),K===t.BYTE&&(J=t.RG8I),K===t.SHORT&&(J=t.RG16I),K===t.INT&&(J=t.RG32I)),T===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RGB8UI),K===t.UNSIGNED_SHORT&&(J=t.RGB16UI),K===t.UNSIGNED_INT&&(J=t.RGB32UI),K===t.BYTE&&(J=t.RGB8I),K===t.SHORT&&(J=t.RGB16I),K===t.INT&&(J=t.RGB32I)),T===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),K===t.UNSIGNED_INT&&(J=t.RGBA32UI),K===t.BYTE&&(J=t.RGBA8I),K===t.SHORT&&(J=t.RGBA16I),K===t.INT&&(J=t.RGBA32I)),T===t.RGB&&(K===t.UNSIGNED_SHORT&&ae&&(J=ae.RGB16_EXT),K===t.SHORT&&ae&&(J=ae.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),T===t.RGBA){const ee=Z?Ac:nt.getTransfer(U);K===t.FLOAT&&(J=t.RGBA32F),K===t.HALF_FLOAT&&(J=t.RGBA16F),K===t.UNSIGNED_BYTE&&(J=ee===dt?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&ae&&(J=ae.RGBA16_EXT),K===t.SHORT&&ae&&(J=ae.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(D,T){let K;return D?T===null||T===Ri||T===oa?K=t.DEPTH24_STENCIL8:T===$n?K=t.DEPTH32F_STENCIL8:T===_o&&(K=t.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ri||T===oa?K=t.DEPTH_COMPONENT24:T===$n?K=t.DEPTH_COMPONENT32F:T===_o&&(K=t.DEPTH_COMPONENT16),K}function E(D,T){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==It&&D.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function P(D){const T=new WeakRef(D);i.get(D).__ref=T,m.add(T),S.register(D,T,T)}function A(D){const T=i.get(D).__ref;T!==void 0&&(m.delete(T),S.unregister(T))}function N(D){I(D.target)}function C(D){O(D.target)}function I(D){D.removeEventListener("dispose",N),A(D),F(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&u.delete(D)}function O(D){D.removeEventListener("dispose",C),A(D),B(D)}function H(){for(const D of m){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):I(T))}m.clear(),u.clear()}function F(D){const T=i.get(D);if(T.__webglInit===void 0)return;const K=D.source,oe=h.get(K);if(oe){const U=oe[T.__cacheKey];U.usedTimes--,U.usedTimes===0&&z(D),Object.keys(oe).length===0&&h.delete(K)}i.remove(D)}function z(D){const T=i.get(D);t.deleteTexture(T.__webglTexture);const K=D.source,oe=h.get(K);delete oe[T.__cacheKey],a.memory.textures--}function B(D){const T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=D.depthTexture;if(K&&K.renderTarget===D&&I(K),D.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(T.__webglFramebuffer[U]))for(let Z=0;Z<T.__webglFramebuffer[U].length;Z++)t.deleteFramebuffer(T.__webglFramebuffer[U][Z]);else t.deleteFramebuffer(T.__webglFramebuffer[U]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[U])}else{if(Array.isArray(T.__webglFramebuffer))for(let U=0;U<T.__webglFramebuffer.length;U++)t.deleteFramebuffer(T.__webglFramebuffer[U]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let U=0;U<T.__webglColorRenderbuffer.length;U++)T.__webglColorRenderbuffer[U]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[U]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const oe=D.textures;for(let U=0,Z=oe.length;U<Z;U++){const ae=i.get(oe[U]);ae.__webglTexture&&(t.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(oe[U])}i.remove(D)}let V=0;function W(){V=0}function $(){return V}function te(D){V=D}function re(){const D=V;return D>=r.maxTextures&&He("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,D}function X(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function se(D,T){const K=i.get(D);if(D.isVideoTexture&&tt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){const oe=D.image;if(oe===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(K,D,T);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+T)}function ie(D,T){const K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ke(K,D,T);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+T)}function he(D,T){const K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){Ke(K,D,T);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+T)}function pe(D,T){const K=i.get(D);if(D.version>0&&K.__version!==D.version){Ht(K,D,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+T)}const Re={[_f]:t.REPEAT,[Gi]:t.CLAMP_TO_EDGE,[vf]:t.MIRRORED_REPEAT},le={[It]:t.NEAREST,[Au]:t.NEAREST_MIPMAP_NEAREST,[sg]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[TE]:t.LINEAR_MIPMAP_NEAREST,[aa]:t.LINEAR_MIPMAP_LINEAR},ye={[PE]:t.NEVER,[lv]:t.ALWAYS,[NE]:t.LESS,[av]:t.LEQUAL,[DE]:t.EQUAL,[ov]:t.GEQUAL,[LE]:t.GREATER,[IE]:t.NOTEQUAL};function Be(D,T){let K=T.magFilter,oe=T.minFilter;if(T.type===$n&&T.format!==Ji&&T.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((K!==It||oe!==It&&oe!==Au)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=It,oe=oe!==It&&oe!==bn&&T.mipmaps.length>0?Au:It),t.texParameteri(D,t.TEXTURE_WRAP_S,Re[T.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,Re[T.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,Re[T.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,le[K]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,le[oe]),T.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===It||T.minFilter!==sg&&T.minFilter!==aa||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Qe(D,T){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",N),P(T));const oe=T.source;let U=h.get(oe);U===void 0&&(U={},h.set(oe,U));const Z=X(T);if(Z!==D.__cacheKey){U[Z]===void 0&&(U[Z]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,K=!0),U[Z].usedTimes++;const ae=U[D.__cacheKey];ae!==void 0&&(U[D.__cacheKey].usedTimes--,ae.usedTimes===0&&z(T)),D.__cacheKey=Z,D.__webglTexture=U[Z].texture}return K}function Ge(D,T,K){return Math.floor(Math.floor(D/K)/T)}function St(D,T,K,oe){const Z=D.updateRanges;if(Z.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,K,oe,T.data);else{Z.sort((Te,k)=>Te.start-k.start);let ae=0;for(let Te=1;Te<Z.length;Te++){const k=Z[ae],ne=Z[Te],ce=k.start+k.count,ge=Ge(ne.start,T.width,4),Se=Ge(k.start,T.width,4);ne.start<=ce+1&&ge===Se&&Ge(ne.start+ne.count-1,T.width,4)===ge?k.count=Math.max(k.count,ne.start+ne.count-k.start):(++ae,Z[ae]=ne)}Z.length=ae+1;const J=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),fe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Te=0,k=Z.length;Te<k;Te++){const ne=Z[Te],ce=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),Se=ce%T.width,Me=Math.floor(ce/T.width),Oe=ge,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(t.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(t.TEXTURE_2D,0,Se,Me,Oe,ue,K,oe,T.data)}D.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,J),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe)}}function Ke(D,T,K){let oe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=t.TEXTURE_3D);const U=Qe(D,T),Z=T.source;n.bindTexture(oe,D.__webglTexture,t.TEXTURE0+K);const ae=i.get(Z);if(Z.version!==ae.__version||U===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ue=nt.getPrimaries(nt.workingColorSpace),We=T.colorSpace===ur?null:nt.getPrimaries(T.colorSpace),Le=T.colorSpace===ur||ue===We?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=x(T.image,!1,r.maxTextureSize);ee=Ce(T,ee);const fe=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let k=w(T.internalFormat,fe,Te,T.normalized,T.colorSpace,T.isVideoTexture);Be(oe,T);let ne;const ce=T.mipmaps,ge=T.isVideoTexture!==!0,Se=ae.__version===void 0||U===!0,Me=Z.dataReady,Oe=E(T,ee);if(T.isDepthTexture)k=v(T.format===Bi,T.type),Se&&(ge?n.texStorage2D(t.TEXTURE_2D,1,k,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,k,ee.width,ee.height,0,fe,Te,null));else if(T.isDataTexture)if(ce.length>0){ge&&Se&&n.texStorage2D(t.TEXTURE_2D,Oe,k,ce[0].width,ce[0].height);for(let ue=0,We=ce.length;ue<We;ue++)ne=ce[ue],ge?Me&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Te,ne.data):n.texImage2D(t.TEXTURE_2D,ue,k,ne.width,ne.height,0,fe,Te,ne.data);T.generateMipmaps=!1}else ge?(Se&&n.texStorage2D(t.TEXTURE_2D,Oe,k,ee.width,ee.height),Me&&St(T,ee,fe,Te)):n.texImage2D(t.TEXTURE_2D,0,k,ee.width,ee.height,0,fe,Te,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,k,ce[0].width,ce[0].height,ee.depth);for(let ue=0,We=ce.length;ue<We;ue++)if(ne=ce[ue],T.format!==Ei)if(fe!==null)if(ge){if(Me)if(T.layerUpdates.size>0){const Le=Hg(ne.width,ne.height,T.format,T.type);for(const Ee of T.layerUpdates){const je=ne.data.subarray(Ee*Le/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Le/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,Ee,ne.width,ne.height,1,fe,je)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ee.depth,fe,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,k,ne.width,ne.height,ee.depth,0,ne.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Me&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ne.width,ne.height,ee.depth,fe,Te,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,k,ne.width,ne.height,ee.depth,0,fe,Te,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Se&&n.texStorage2D(t.TEXTURE_2D,Oe,k,ce[0].width,ce[0].height);for(let ue=0,We=ce.length;ue<We;ue++)ne=ce[ue],T.format!==Ei?fe!==null?ge?Me&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,k,ne.width,ne.height,0,ne.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Me&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ne.width,ne.height,fe,Te,ne.data):n.texImage2D(t.TEXTURE_2D,ue,k,ne.width,ne.height,0,fe,Te,ne.data)}else if(T.isDataArrayTexture)if(ge){if(Se&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,k,ee.width,ee.height,ee.depth),Me)if(T.layerUpdates.size>0){const ue=Hg(ee.width,ee.height,T.format,T.type);for(const We of T.layerUpdates){const Le=ee.data.subarray(We*ue/ee.data.BYTES_PER_ELEMENT,(We+1)*ue/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,We,ee.width,ee.height,1,fe,Te,Le)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Te,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,k,ee.width,ee.height,ee.depth,0,fe,Te,ee.data);else if(T.isData3DTexture)ge?(Se&&n.texStorage3D(t.TEXTURE_3D,Oe,k,ee.width,ee.height,ee.depth),Me&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Te,ee.data)):n.texImage3D(t.TEXTURE_3D,0,k,ee.width,ee.height,ee.depth,0,fe,Te,ee.data);else if(T.isFramebufferTexture){if(Se)if(ge)n.texStorage2D(t.TEXTURE_2D,Oe,k,ee.width,ee.height);else{let ue=ee.width,We=ee.height;for(let Le=0;Le<Oe;Le++)n.texImage2D(t.TEXTURE_2D,Le,k,ue,We,0,fe,Te,null),ue>>=1,We>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){const ue=t.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ue){ue.appendChild(ee),u.add(T),ue.onpaint=je=>{const Ot=je.changedElements;for(const Qn of u)Ot.includes(Qn.image)&&(Qn.needsUpdate=!0)},ue.requestPaint();return}let We;try{We=ue.getElementImageDefaultSize(ee)}catch(je){if(je.name!=="InvalidStateError")throw je;ue.requestPaint();return}const Le=Math.ceil(We.width),Ee=Math.ceil(We.height);if(Le===0||Ee===0)return;(Se||D.__width!==Le||D.__height!==Ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Le,Ee,0,t.RGBA,t.UNSIGNED_BYTE,null),D.__width=Le,D.__height=Ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,ee,{width:Le,height:Ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ge&&Se){const ue=Fe(ce[0]);n.texStorage2D(t.TEXTURE_2D,Oe,k,ue.width,ue.height)}for(let ue=0,We=ce.length;ue<We;ue++)ne=ce[ue],ge?Me&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,fe,Te,ne):n.texImage2D(t.TEXTURE_2D,ue,k,fe,Te,ne);T.generateMipmaps=!1}else if(ge){if(Se){const ue=Fe(ee);n.texStorage2D(t.TEXTURE_2D,Oe,k,ue.width,ue.height)}Me&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,Te,ee)}else n.texImage2D(t.TEXTURE_2D,0,k,fe,Te,ee);_(T)&&T.mipmapsAutoUpdate===!0&&y(oe),ae.__version=Z.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Ht(D,T,K){if(T.image.length!==6)return;const oe=Qe(D,T),U=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+K);const Z=i.get(U);if(U.version!==Z.__version||oe===!0){n.activeTexture(t.TEXTURE0+K);const ae=nt.getPrimaries(nt.workingColorSpace),J=T.colorSpace===ur?null:nt.getPrimaries(T.colorSpace),ee=T.colorSpace===ur||ae===J?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const fe=T.isCompressedTexture||T.image[0].isCompressedTexture,Te=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Ee=0;Ee<6;Ee++)!fe&&!Te?k[Ee]=x(T.image[Ee],!0,r.maxCubemapSize):k[Ee]=Te?T.image[Ee].image:T.image[Ee],k[Ee]=Ce(T,k[Ee]);const ne=k[0],ce=s.convert(T.format,T.colorSpace),ge=s.convert(T.type);let Se=w(T.internalFormat,ce,ge,T.normalized,T.colorSpace);const Me=T.isVideoTexture!==!0,Oe=Z.__version===void 0||oe===!0,ue=U.dataReady;let We=E(T,ne);Be(t.TEXTURE_CUBE_MAP,T);let Le;if(T.isDepthTexture){if(Se=v(T.format===Bi,T.type),Oe)if(Me)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ne.width,ne.height,0,ce,ge,null)}else if(fe){Me&&Oe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,We,Se,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){Le=k[Ee].mipmaps;for(let je=0;je<Le.length;je++){const Ot=Le[je];T.format!==Ei?ce!==null?Me?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Ot.width,Ot.height,ce,Ot.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Se,Ot.width,Ot.height,0,Ot.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,0,0,Ot.width,Ot.height,ce,ge,Ot.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je,Se,Ot.width,Ot.height,0,ce,ge,Ot.data)}}}else{if(Le=T.mipmaps,Me&&Oe){Le.length>0&&We++;const Ee=Fe(k[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,We,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Te){Me?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,k[Ee].width,k[Ee].height,ce,ge,k[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,k[Ee].width,k[Ee].height,0,ce,ge,k[Ee].data);for(let je=0;je<Le.length;je++){const Qn=Le[je].image[Ee].image;Me?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,Qn.width,Qn.height,ce,ge,Qn.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Se,Qn.width,Qn.height,0,ce,ge,Qn.data)}}else{Me?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,ge,k[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ce,ge,k[Ee]);for(let je=0;je<Le.length;je++){const Ot=Le[je];Me?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,0,0,ce,ge,Ot.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,je+1,Se,ce,ge,Ot.image[Ee])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),Z.__version=U.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function at(D,T,K,oe,U,Z){const ae=s.convert(K.format,K.colorSpace),J=s.convert(K.type),ee=w(K.internalFormat,ae,J,K.normalized,K.colorSpace),fe=i.get(T),Te=i.get(K);if(Te.__renderTarget=T,!fe.__hasExternalTextures){const k=Math.max(1,T.width>>Z),ne=Math.max(1,T.height>>Z);U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY?n.texImage3D(U,Z,ee,k,ne,T.depth,0,ae,J,null):n.texImage2D(U,Z,ee,k,ne,0,ae,J,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,oe,U,Te.__webglTexture,0,ot(T)):(U===t.TEXTURE_2D||U>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,oe,U,Te.__webglTexture,Z),n.bindFramebuffer(t.FRAMEBUFFER,null)}function kt(D,T,K){if(t.bindRenderbuffer(t.RENDERBUFFER,D),T.depthBuffer){const oe=T.depthTexture,U=oe&&oe.isDepthTexture?oe.type:null,Z=v(T.stencilBuffer,U),ae=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(T),Z,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(T),Z,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Z,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,D)}else{const oe=T.textures;for(let U=0;U<oe.length;U++){const Z=oe[U],ae=s.convert(Z.format,Z.colorSpace),J=s.convert(Z.type),ee=w(Z.internalFormat,ae,J,Z.normalized,Z.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ot(T),ee,T.width,T.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,ot(T),ee,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ee,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function pt(D,T,K){const oe=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const U=i.get(T.depthTexture);U.__renderTarget=T;const Z=oe?T.depthTexture.image[0]:T.depthTexture.image;(!U.__webglTexture||Z.width!==T.width||Z.height!==T.height)&&(Z.width=T.width,Z.height=T.height,T.depthTexture.needsUpdate=!0),oe?pe(T.depthTexture,0):se(T.depthTexture,0);const ae=U.__webglTexture,J=ot(T),ee=oe?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,fe=T.depthTexture.format===Bi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ji)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ee,ae,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,ee,ae,0);else if(T.depthTexture.format===Bi)xe(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ee,ae,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,fe,ee,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function At(D){const T=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const oe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const U=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",U)};oe.addEventListener("dispose",U),T.__depthDisposeCallback=U}T.__boundDepthTexture=oe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let oe=0;oe<6;oe++)pt(T.__webglFramebuffer[oe],D,oe);else D.texture.mipmaps.length>0?pt(T.__webglFramebuffer[0],D,0):pt(T.__webglFramebuffer,D,0);else if(K){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=t.createRenderbuffer(),kt(T.__webglDepthbuffer[oe],D,!1);else{const U=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[oe];t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,U,t.RENDERBUFFER,Z)}}else if(D.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),kt(T.__webglDepthbuffer,D,!1);else{const U=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Z),t.framebufferRenderbuffer(t.FRAMEBUFFER,U,t.RENDERBUFFER,Z)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ye(D,T,K){const oe=i.get(D);T!==void 0&&at(oe.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&At(D)}function Ie(D){const T=D.texture,K=i.get(D),oe=i.get(T);D.addEventListener("dispose",C),P(D);const U=D.textures,Z=D.isWebGLCubeRenderTarget===!0,ae=U.length>1;if(ae||(oe.__webglTexture===void 0&&(oe.__webglTexture=t.createTexture()),oe.__version=T.version,a.memory.textures++),Z){K.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){K.__webglFramebuffer[J]=[];for(let ee=0;ee<T.mipmaps.length;ee++)K.__webglFramebuffer[J][ee]=t.createFramebuffer()}else K.__webglFramebuffer[J]=t.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)K.__webglFramebuffer[J]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(ae)for(let J=0,ee=U.length;J<ee;J++){const fe=i.get(U[J]);fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let J=0;J<U.length;J++){const ee=U[J];K.__webglColorRenderbuffer[J]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[J]);const fe=s.convert(ee.format,ee.colorSpace),Te=s.convert(ee.type),k=w(ee.internalFormat,fe,Te,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),ne=ot(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,k,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+J,t.RENDERBUFFER,K.__webglColorRenderbuffer[J])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),kt(K.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Z){n.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),Be(t.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)at(K.__webglFramebuffer[J][ee],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ee);else at(K.__webglFramebuffer[J],D,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(ae){for(let J=0,ee=U.length;J<ee;J++){const fe=U[J],Te=i.get(fe);let k=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(k,Te.__webglTexture),Be(k,fe),at(K.__webglFramebuffer,D,fe,t.COLOR_ATTACHMENT0+J,k,0),_(fe)&&y(k)}n.unbindTexture()}else{let J=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(J=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(J,oe.__webglTexture),Be(J,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)at(K.__webglFramebuffer[ee],D,T,t.COLOR_ATTACHMENT0,J,ee);else at(K.__webglFramebuffer,D,T,t.COLOR_ATTACHMENT0,J,0);_(T)?y(J):T.mipmaps.length>0&&t.texParameteri(J,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}D.depthBuffer&&At(D)}function L(D){const T=D.textures;for(let K=0,oe=T.length;K<oe;K++){const U=T[K];if(_(U)&&U.mipmapsAutoUpdate===!0){const Z=b(D),ae=i.get(U).__webglTexture;n.bindTexture(Z,ae),y(Z),n.unbindTexture()}}}const bt=[];function it(D){if(D.samples>0){if(xe(D)===!1){const T=D.textures,K=D.width,oe=D.height;let U=t.COLOR_BUFFER_BIT;const Z=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ae=i.get(D),J=T.length>1;if(J)for(let fe=0;fe<T.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(U|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(U|=t.STENCIL_BUFFER_BIT)),J){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ae.__webglColorRenderbuffer[fe]);const Te=i.get(T[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Te,0)}t.blitFramebuffer(0,0,K,oe,0,0,K,oe,U,t.NEAREST),l===!0&&(bt.length=0,bt.push(t.COLOR_ATTACHMENT0+fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&bt.push(Z),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),J)for(let fe=0;fe<T.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,ae.__webglColorRenderbuffer[fe]);const Te=i.get(T[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ae.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,Te,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const T=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function ot(D){return Math.min(r.maxSamples,D.samples)}function xe(D){const T=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function tt(D){const T=a.render.frame;d.get(D)!==T&&(d.set(D,T),D.update())}function Ce(D,T){const K=D.colorSpace,oe=D.format,U=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Tc&&K!==ur&&(nt.getTransfer(K)===dt?(oe!==Ei||U!==kn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),T}function Fe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=te,this.setTexture2D=se,this.setTexture2DArray=ie,this.setTexture3D=he,this.setTextureCube=pe,this.rebindTextures=Ye,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=at,this.useMultisampledRTT=xe,this.dispose=H}function FA(t,e){function n(i,r=ur){let s;const a=nt.getTransfer(r);if(i===kn)return t.UNSIGNED_BYTE;if(i===ap)return t.UNSIGNED_SHORT_4_4_4_4;if(i===op)return t.UNSIGNED_SHORT_5_5_5_1;if(i===nv)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===iv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ev)return t.BYTE;if(i===tv)return t.SHORT;if(i===_o)return t.UNSIGNED_SHORT;if(i===sp)return t.INT;if(i===Ri)return t.UNSIGNED_INT;if(i===$n)return t.FLOAT;if(i===Ci)return t.HALF_FLOAT;if(i===rv)return t.ALPHA;if(i===sv)return t.RGB;if(i===Ei)return t.RGBA;if(i===Ji)return t.DEPTH_COMPONENT;if(i===Bi)return t.DEPTH_STENCIL;if(i===lp)return t.RED;if(i===cp)return t.RED_INTEGER;if(i===ss)return t.RG;if(i===up)return t.RG_INTEGER;if(i===dp)return t.RGBA_INTEGER;if(i===Wl||i===jl||i===Xl||i===Kl)if(a===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sf||i===yf||i===Mf||i===Ef)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ef)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wf||i===bf||i===Tf||i===Af||i===Rf||i===wc||i===Cf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wf||i===bf)return a===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Tf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Af)return s.COMPRESSED_R11_EAC;if(i===Rf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wc)return s.COMPRESSED_RG11_EAC;if(i===Cf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pf||i===Nf||i===Df||i===Lf||i===If||i===Uf||i===Ff||i===kf||i===Of||i===Bf||i===zf||i===Hf||i===Gf||i===Vf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Df)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Lf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===If)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ff)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Of)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vf)return a===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wf||i===jf||i===Xf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wf)return a===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===$f||i===bc||i===Yf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$f)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const kA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OA=`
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

}`;class BA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Sv(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new os({vertexShader:kA,fragmentShader:OA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vt(new $c(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zA extends Dr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,f=null,h=null,m=null;const S=typeof XRWebGLBinding<"u",g=new BA,p={},x=n.getContextAttributes();let _=null,y=null;const b=[],w=[],v=new ke;let E=null,P=null;const A=new Kn;A.viewport=new Et;const N=new Kn;N.viewport=new Et;const C=[A,N],I=new X1;let O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let se=b[X];return se===void 0&&(se=new ku,b[X]=se),se.getTargetRaySpace()},this.getControllerGrip=function(X){let se=b[X];return se===void 0&&(se=new ku,b[X]=se),se.getGripSpace()},this.getHand=function(X){let se=b[X];return se===void 0&&(se=new ku,b[X]=se),se.getHandSpace()};function F(X){const se=w.indexOf(X.inputSource);if(se===-1)return;const ie=b[se];ie!==void 0&&(ie.update(X.inputSource,X.frame,c||a),ie.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",B);for(let X=0;X<b.length;X++){const se=w[X];se!==null&&(w[X]=null,b[X].disconnect(se))}O=null,H=null,g.reset();for(const X in p)delete p[X];if(e.setRenderTarget(_),h=null,f=null,u=null,r=null,y=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),P!==null){const X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",z),r.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,he=null,pe=null;x.depth&&(pe=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=x.stencil?Bi:Ji,he=x.stencil?oa:Ri);const Re={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ai(f.textureWidth,f.textureHeight,{format:Ei,type:kn,depthTexture:new la(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ai(h.framebufferWidth,h.framebufferHeight,{format:Ei,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(X){for(let se=0;se<X.removed.length;se++){const ie=X.removed[se],he=w.indexOf(ie);he>=0&&(w[he]=null,b[he].disconnect(ie))}for(let se=0;se<X.added.length;se++){const ie=X.added[se];let he=w.indexOf(ie);if(he===-1){for(let Re=0;Re<b.length;Re++)if(Re>=w.length){w.push(ie),he=Re;break}else if(w[Re]===null){w[Re]=ie,he=Re;break}if(he===-1)break}const pe=b[he];pe&&pe.connect(ie)}}function V(X,se){se===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(se.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let se=X.near,ie=X.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),I.near=N.near=A.near=se,I.far=N.far=A.far=ie,(O!==I.near||H!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,H=I.far),I.layers.mask=X.layers.mask|6,A.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;const he=X.parent,pe=I.cameras;V(I,he);for(let Re=0;Re<pe.length;Re++)V(pe[Re],he);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,I,he)};function W(X,se,ie){ie===null?X.matrix.copy(se.matrixWorld):(X.matrix.copy(ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(se.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(se.projectionMatrix),X.projectionMatrixInverse.copy(se.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Zf*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(X){return p[X]};let $=null;function te(X,se){if(d=se.getViewerPose(c||a),m=se,d!==null){const ie=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let he=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,he=!0);for(let ye=0;ye<ie.length;ye++){const Be=ie[ye];let Qe=null;if(h!==null)Qe=h.getViewport(Be);else{const St=u.getViewSubImage(f,Be);Qe=St.viewport,ye===0&&(e.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),e.setRenderTarget(y))}let Ge=C[ye];Ge===void 0&&(Ge=new Kn,Ge.layers.enable(ye),Ge.viewport=new Et,C[ye]=Ge),Ge.matrix.fromArray(Be.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Be.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),ye===0&&(I.matrix.copy(Ge.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),he===!0&&I.cameras.push(Ge)}const pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){u=i.getBinding();const ye=u.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,r.renderState)}if(pe&&pe.includes("camera-access")&&S){e.state.unbindTexture(),u=i.getBinding();for(let ye=0;ye<ie.length;ye++){const Be=ie[ye].camera;if(Be){let Qe=p[Be];Qe||(Qe=new Sv,p[Be]=Qe);const Ge=u.getCameraImage(Be);Qe.sourceTexture=Ge}}}}for(let ie=0;ie<b.length;ie++){const he=w[ie],pe=b[ie];he!==null&&pe!==void 0&&pe.update(he,se,c||a)}$&&$(X,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}const re=new Pv;re.setAnimationLoop(te),this.setAnimationLoop=function(X){$=X},this.dispose=function(){}}}const HA=new gt,Hv=new Ve;Hv.set(-1,0,0,0,1,0,0,0,1);function GA(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,bv(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(g,p):p.isMeshLambertMaterial?(s(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),S(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(HA.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Hv),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=_*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function VA(t,e,n,i){let r={},s={};function a(x,_){const y=_.program;i.uniformBlockBinding(x,y,r[x.id])}function o(x,_){let y=r[x.id];y===void 0&&(m(x),y=l(x),r[x.id]=y,x.addEventListener("dispose",g));const b=_.program;i.updateUBOMapping(x,b);const w=e.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function l(x){const _=t.createBuffer(),y=x.__size,b=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,y,b),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(x){const _=r[x.id],y=x.uniforms,b=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let w=0,v=y.length;w<v;w++){const E=y[w];if(Array.isArray(E))for(let P=0,A=E.length;P<A;P++)d(E[P],w,P,b);else d(E,w,0,b)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(x,_,y,b){if(f(x,_,y,b)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let P=0;P<v.length;P++){const A=v[P],N=S(A,!0);u(A,x.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function f(x,_,y,b){const w=x.value,v=_+"_"+y;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);const E=b[v];let P=!1;for(let A=0;A<w.length;A++)h(w[A],E,A)===!0&&(P=!0);return P}return h(w,b,v)}function h(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{const b=_[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){const _=x.uniforms;let y=0;const b=16;for(let v=0,E=_.length;v<E;v++){const P=Array.isArray(_[v])?_[v]:[_[v]];for(let A=0,N=P.length;A<N;A++){const C=P[A],I=Array.isArray(C.value)?C.value:[C.value],O=Array.isArray(_[v])||Array.isArray(C.value);let H=y;for(let z=0,B=I.length;z<B;z++){const V=I[z],W=S(V,O),$=y%b,te=$%W.boundary,re=$+te;y+=te,re!==0&&b-re<W.storage&&(y+=b-re),z===0&&(H=y),y+=W.storage}const F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((y-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}const w=y%b;return w>0&&(y+=b-w),x.__size=y,x.__cache={},this}function S(x,_){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):He("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){const _=x.target;_.removeEventListener("dispose",g),t.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:p}}const WA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let _i=null;function jA(){return _i===null&&(_i=new xv(WA,16,16,ss,Ci),_i.name="DFG_LUT",_i.minFilter=bn,_i.magFilter=bn,_i.wrapS=Gi,_i.wrapT=Gi,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}class Gv{constructor(e={}){const{canvas:n=kE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:h=kn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const S=h,g=new Set([dp,up,cp]),p=new Set([kn,Ri,_o,oa,ap,op]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]};let b=null,w=null;const v=[],E=[];let P=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,C=null,I=null,O=null,H=null;this._outputColorSpace=Mn;let F=0,z=0,B=null,V=-1,W=null;const $=new Et,te=new Et;let re=null;const X=new $e(0);let se=0,ie=n.width,he=n.height,pe=1,Re=null,le=null;const ye=new Et(0,0,ie,he),Be=new Et(0,0,ie,he);let Qe=!1;const Ge=new So,St=new mp;let Ke=!1,Ht=!1;const at=new gt,kt=new j,pt=new Et,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ye=!1;function Ie(){return B===null?pe:1}let L=i;function bt(R,G){return n.getContext(R,G)}let it,ot,xe,tt,Ce,Fe,D,T,K,oe,U,Z,ae,J,ee,fe,Te,k,ne,ce,ge,Se,Me;try{const R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${rp}`),n.addEventListener("webglcontextlost",We,!1),n.addEventListener("webglcontextrestored",Le,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),L===null){const G="webgl2";if(L=bt(G,R),L===null)throw bt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(R){throw n.removeEventListener("webglcontextlost",We,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),ct("WebGLRenderer: "+R.message),R}function Oe(){it=new YT(L),it.init(),ge=new FA(L,it),ot=new OT(L,it,e,ge),xe=new IA(L,it),ot.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),I=L.createFramebuffer(),O=L.createFramebuffer(),H=L.createFramebuffer(),tt=new JT(L),Ce=new SA,Fe=new UA(L,it,xe,Ce,ot,ge,tt),D=new $T(A),T=new q1(L),Se=new FT(L,T),K=new qT(L,T,tt,Se),oe=new e2(L,K,T,Se,tt),k=new QT(L,ot,Fe),ee=new BT(Ce),U=new vA(A,D,it,ot,Se,ee),Z=new GA(A,Ce),ae=new MA,J=new RA(it),Te=new UT(A,D,xe,oe,m,l),fe=new LA(A,oe,ot),Me=new VA(L,tt,ot,xe),ne=new kT(L,it,tt),ce=new ZT(L,it,tt),tt.programs=U.programs,A.capabilities=ot,A.extensions=it,A.properties=Ce,A.renderLists=ae,A.shadowMap=fe,A.state=xe,A.info=tt}S!==kn&&(P=new n2(S,n.width,n.height,o,r,s));const ue=new zA(A,L);this.xr=ue,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(R){R===void 0||R===pe||(pe=R,this.setSize(ie,he,!1))},this.getSize=function(R){return R.set(ie,he)},this.setSize=function(R,G,Q=!0){if(ue.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=R,he=G,n.width=Math.floor(R*pe),n.height=Math.floor(G*pe),Q===!0&&(n.style.width=R+"px",n.style.height=G+"px"),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(ie*pe,he*pe).floor()},this.setDrawingBufferSize=function(R,G,Q){ie=R,he=G,pe=Q,n.width=Math.floor(R*Q),n.height=Math.floor(G*Q),P!==null&&P.setSize(n.width,n.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(S===kn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy($)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,G,Q,Y){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,G,Q,Y),xe.viewport($.copy(ye).multiplyScalar(Ie()).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,G,Q,Y){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,G,Q,Y),xe.scissor(te.copy(Be).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(R){xe.setScissorTest(Qe=R)},this.setOpaqueSort=function(R){Re=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,Q=!0){let Y=0;if(R){let q=!1;if(B!==null){const _e=B.texture.format;q=g.has(_e)}if(q){const _e=B.texture.type,Pe=p.has(_e),ve=Te.getClearColor(),be=Te.getClearAlpha(),Ue=ve.r,ze=ve.g,et=ve.b;Pe?(x[0]=Ue,x[1]=ze,x[2]=et,x[3]=be,L.clearBufferuiv(L.COLOR,0,x)):(_[0]=Ue,_[1]=ze,_[2]=et,_[3]=be,L.clearBufferiv(L.COLOR,0,_))}else Y|=L.COLOR_BUFFER_BIT}G&&(Y|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){n.removeEventListener("webglcontextlost",We,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),P!==null&&P.dispose(),Te.dispose(),ae.dispose(),J.dispose(),Fe.dispose(),Ce.dispose(),D.dispose(),oe.dispose(),K.dispose(),Se.dispose(),Me.dispose(),U.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Cp),ue.removeEventListener("sessionend",Pp),Lr.stop()};function We(R){R.preventDefault(),lg("WebGLRenderer: Context Lost."),N=!0}function Le(){lg("WebGLRenderer: Context Restored."),N=!1;const R=tt.autoReset,G=fe.enabled,Q=fe.autoUpdate,Y=fe.needsUpdate,q=fe.type;Oe(),tt.autoReset=R,fe.enabled=G,fe.autoUpdate=Q,fe.needsUpdate=Y,fe.type=q}function Ee(R){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function je(R){const G=R.target;G.removeEventListener("dispose",je),Ot(G)}function Ot(R){Qn(R),Ce.remove(R)}function Qn(R){const G=Ce.get(R).programs;G!==void 0&&(G.forEach(function(Q){U.releaseProgram(Q)}),(R.isShaderMaterial||R.isNodeMaterial)&&U.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,Q,Y,q,_e){G===null&&(G=At);const Pe=q.isMesh&&q.matrixWorld.determinantAffine()<0,ve=rS(R,G,Q,Y,q);xe.setMaterial(Y,Pe);let be=Q.index,Ue=1;if(Y.wireframe===!0){if(be=K.getWireframeAttribute(Q),be===void 0)return;Ue=2}const ze=Q.drawRange,et=Q.attributes.position;let De=ze.start*Ue,qe=(ze.start+ze.count)*Ue;_e!==null&&(De=Math.max(De,_e.start*Ue),qe=Math.min(qe,(_e.start+_e.count)*Ue)),be!==null?(De=Math.max(De,0),qe=Math.min(qe,be.count)):et!=null&&(De=Math.max(De,0),qe=Math.min(qe,et.count));const Dt=qe-De;if(Dt<0||Dt===1/0)return;Se.setup(q,Y,ve,Q,be);let xt,mt=ne;if(be!==null&&(xt=T.get(be),mt=ce,mt.setIndex(xt)),q.isMesh)Y.wireframe===!0?(xe.setLineWidth(Y.wireframeLinewidth*Ie()),mt.setMode(L.LINES)):mt.setMode(L.TRIANGLES);else if(q.isLine){let sn=Y.linewidth;sn===void 0&&(sn=1),xe.setLineWidth(sn*Ie()),q.isLineSegments?mt.setMode(L.LINES):q.isLineLoop?mt.setMode(L.LINE_LOOP):mt.setMode(L.LINE_STRIP)}else q.isPoints?mt.setMode(L.POINTS):q.isSprite&&mt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(it.get("WEBGL_multi_draw"))mt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const sn=q._multiDrawStarts,Ne=q._multiDrawCounts,pn=q._multiDrawCount,lt=be?T.get(be).bytesPerElement:1,Ir=Ce.get(Y).currentProgram.getUniforms();for(let an=0;an<pn;an++)Ir.setValue(L,"_gl_DrawID",an),mt.render(sn[an]/lt,Ne[an])}else if(q.isInstancedMesh)mt.renderInstances(De,Dt,q.count);else if(Q.isInstancedBufferGeometry){const sn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ne=Math.min(Q.instanceCount,sn);mt.renderInstances(De,Dt,Ne)}else mt.render(De,Dt)};function Rp(R,G,Q,Y){C!==null&&R.isNodeMaterial&&C.setObject(Y,R),Ke===!0&&ee.setState(R,Q,!1),R.transparent===!0&&R.side===Mi&&R.forceSinglePass===!1?(R.side=Cn,R.needsUpdate=!0,ga(R,G,Y),R.side=is,R.needsUpdate=!0,ga(R,G,Y),R.side=Mi):ga(R,G,Y)}this.compile=function(R,G,Q=null){Q===null&&(Q=R),C!==null&&C.renderStart(R,G,Q),w=J.get(Q),w.init(G),E.push(w),Q.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),R!==Q&&R.traverseVisible(function(q){q.isLight&&q.layers.test(G.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Ht=this.localClippingEnabled,Ke=ee.init(this.clippingPlanes,Ht),Ke===!0&&ee.setGlobalState(this.clippingPlanes,G),C!==null&&fe.render(w.state.shadowsArray,Q,G);const Y=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const _e=q.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){const ve=_e[Pe];Rp(ve,Q,G,q),Y.add(ve)}else Rp(_e,Q,G,q),Y.add(_e)}),w=E.pop(),C!==null&&C.renderEnd(),Y},this.compileAsync=function(R,G,Q=null){const Y=this.compile(R,G,Q);return new Promise(q=>{function _e(){if(Y.forEach(function(Pe){const be=Ce.get(Pe).currentProgram;(be===void 0||be.isReady())&&Y.delete(Pe)}),Y.size===0){q(R);return}setTimeout(_e,10)}it.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Jc=null;function nS(R){Jc&&Jc(R)}function Cp(){Lr.stop()}function Pp(){Lr.start()}const Lr=new Pv;Lr.setAnimationLoop(nS),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(R){Jc=R,ue.setAnimationLoop(R),R===null?Lr.stop():Lr.start()},ue.addEventListener("sessionstart",Cp),ue.addEventListener("sessionend",Pp),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(R,G);const Q=ue.enabled===!0&&ue.isPresenting===!0,Y=P!==null&&(B===null||Q)&&P.begin(A,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,G,B),w=J.get(R,E.length),w.init(G),w.state.textureUnits=Fe.getTextureUnits(),E.push(w),at.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?St.setFromArrayCamera(G):Ge.setFromProjectionMatrix(at,ci,G.reversedDepth),Ht=this.localClippingEnabled,Ke=ee.init(this.clippingPlanes,Ht),b=ae.get(R,v.length),b.init(),v.push(b),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Pe=A.xr.getDepthSensingMesh();Pe!==null&&Qc(Pe,G,-1/0,A.sortObjects)}Qc(R,G,0,A.sortObjects),b.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(Re,le),Ye=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Ye&&Te.addToRenderList(b,R),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&ee.beginShadows();const q=w.state.shadowsArray;if(fe.render(q,R,G),Ke===!0&&ee.endShadows(),(Y&&P.hasRenderPass())===!1){const Pe=b.opaque,ve=b.transmissive;if(w.setupLights(),G.isArrayCamera){const be=G.cameras;if(ve.length>0)for(let Ue=0,ze=be.length;Ue<ze;Ue++){const et=be[Ue];Dp(Pe,ve,R,et)}Ye&&Te.render(R);for(let Ue=0,ze=be.length;Ue<ze;Ue++){const et=be[Ue];Np(b,R,et,et.viewport)}}else ve.length>0&&Dp(Pe,ve,R,G),Ye&&Te.render(R),Np(b,R,G)}B!==null&&z===0&&(Fe.updateMultisampleRenderTarget(B),Fe.updateRenderTargetMipmap(B)),Y&&P.end(A),R.isScene===!0&&R.onAfterRender(A,R,G),Se.resetDefaultState(),V=-1,W=null,E.pop(),E.length>0?(w=E[E.length-1],Fe.setTextureUnits(w.state.textureUnits),Ke===!0&&ee.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,C!==null&&C.renderEnd()};function Qc(R,G,Q,Y){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)Q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){const Pe=G.isArrayCamera?St:Ge;if(!R.frustumCulled||R.intersectsFrustum(Pe)){Y&&pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(at);const ve=oe.update(R),be=R.material;be.visible&&b.push(R,ve,be,Q,pt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Pe=G.isArrayCamera?St:Ge;if(!R.frustumCulled||R.intersectsFrustum(Pe)){const ve=oe.update(R),be=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),pt.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),pt.copy(ve.boundingSphere.center)),pt.applyMatrix4(R.matrixWorld).applyMatrix4(at)),Array.isArray(be)){const Ue=ve.groups;for(let ze=0,et=Ue.length;ze<et;ze++){const De=Ue[ze],qe=be[De.materialIndex];qe&&qe.visible&&b.push(R,ve,qe,Q,pt.z,De,G)}}else be.visible&&b.push(R,ve,be,Q,pt.z,null,G)}}}const _e=R.children;for(let Pe=0,ve=_e.length;Pe<ve;Pe++)Qc(_e[Pe],G,Q,Y)}function Np(R,G,Q,Y){const{opaque:q,transmissive:_e,transparent:Pe}=R;w.setupLightsView(Q),Ke===!0&&ee.setGlobalState(A.clippingPlanes,Q),Y&&xe.viewport($.copy(Y)),q.length>0&&Uo(q,G,Q),_e.length>0&&Uo(_e,G,Q),Pe.length>0&&Uo(Pe,G,Q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Dp(R,G,Q,Y){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){const De=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Ai(1,1,{generateMipmaps:!0,type:De?Ci:kn,minFilter:aa,samples:Math.max(4,ot.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const _e=w.state.transmissionRenderTarget[Y.id],Pe=Y.viewport||$;_e.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);const ve=A.getRenderTarget(),be=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(X),se=A.getClearAlpha(),se<1&&A.setClearColor(16777215,.5),A.clear(),Ye&&Te.render(Q);const ze=A.toneMapping;A.toneMapping=Xi;const et=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),Ke===!0&&ee.setGlobalState(A.clippingPlanes,Y),Uo(R,Q,Y),Fe.updateMultisampleRenderTarget(_e),Fe.updateRenderTargetMipmap(_e),it.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let qe=0,Dt=G.length;qe<Dt;qe++){const xt=G[qe],{object:mt,geometry:sn,material:Ne,group:pn}=xt;if(Ne.side===Mi&&mt.layers.test(Y.layers)){const lt=Ne.side;Ne.side=Cn,Ne.needsUpdate=!0,Lp(mt,Q,Y,sn,Ne,pn),Ne.side=lt,Ne.needsUpdate=!0,De=!0}}De===!0&&(Fe.updateMultisampleRenderTarget(_e),Fe.updateRenderTargetMipmap(_e))}A.setRenderTarget(ve,be,Ue),A.setClearColor(X,se),et!==void 0&&(Y.viewport=et),A.toneMapping=ze}function Uo(R,G,Q){const Y=G.isScene===!0?G.overrideMaterial:null;for(let q=0,_e=R.length;q<_e;q++){const Pe=R[q],{object:ve,geometry:be,group:Ue}=Pe;let ze=Pe.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),ve.layers.test(Q.layers)&&Lp(ve,G,Q,be,ze,Ue)}}function Lp(R,G,Q,Y,q,_e){C!==null&&q.isNodeMaterial&&C.setObject(R,q),R.onBeforeRender(A,G,Q,Y,q,_e),R.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(A,G,Q,Y,R,_e),q.transparent===!0&&q.side===Mi&&q.forceSinglePass===!1?(q.side=Cn,q.needsUpdate=!0,A.renderBufferDirect(Q,G,Y,q,R,_e),q.side=is,q.needsUpdate=!0,A.renderBufferDirect(Q,G,Y,q,R,_e),q.side=Mi):A.renderBufferDirect(Q,G,Y,q,R,_e),R.onAfterRender(A,G,Q,Y,q,_e)}function Ip(R){let G=0;for(const Q of R)Q.texture!==null&&G++;return G}function ga(R,G,Q){G.isScene!==!0&&(G=At);const Y=Ce.get(R),q=w.state.lights,_e=w.state.shadowsArray,Pe=q.state.version,ve=U.getParameters(R,q.state,_e,G,Q,w.state.lightProbeGridArray),be=U.getProgramCacheKey(ve);let Ue=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,Y.fog=G.fog;const ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=D.get(R.envMap||Y.environment,ze),Y.envMapRotation=Y.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Ue===void 0&&(R.addEventListener("dispose",je),Ue=new Map,Y.programs=Ue,Y.programVariants=new Map);let et=Ue.get(be);if(et!==void 0){if(Y.currentProgram===et&&Y.lightsStateVersion===Pe)return Fp(R,ve),et}else ve.uniforms=U.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,Q,ve),R.onBeforeCompile(ve,A),et=U.acquireProgram(ve,be),Ue.set(be,et),Y.uniforms=ve.uniforms;const De=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(De.clippingPlanes=ee.uniform),Fp(R,ve),Y.needsLights=aS(R),Y.lightsStateVersion=Pe,Y.needsLights&&(De.ambientLightColor.value=q.state.ambient,De.sunLights.value=q.state.sun,De.sunLightShadows.value=q.state.sunShadow,De.directionalLights.value=q.state.directional,De.directionalLightShadows.value=q.state.directionalShadow,De.spotLights.value=q.state.spot,De.spotLightShadows.value=q.state.spotShadow,De.rectAreaLights.value=q.state.rectArea,De.ltc_1.value=q.state.rectAreaLTC1,De.ltc_2.value=q.state.rectAreaLTC2,De.pointLights.value=q.state.point,De.pointLightShadows.value=q.state.pointShadow,De.hemisphereLights.value=q.state.hemi,De.sunShadowMatrix.value=q.state.sunShadowMatrix,De.sunShadowCascade.value=q.state.sunShadowCascade,De.directionalShadowMatrix.value=q.state.directionalShadowMatrix,De.spotLightMatrix.value=q.state.spotLightMatrix,De.spotLightMap.value=q.state.spotLightMap,De.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.numLightProbeGrids=Ip(w.state.lightProbeGridArray),Y.currentProgram=et,Y.uniformsList=null,et}function iS(R,G,Q,Y,q){const _e=Ce.get(R),Pe=_e.currentProgram.id+","+Y+","+q;let ve=_e.programVariants.get(Pe);return ve===void 0?(ve=ga(R,G,Q),_e.programVariants.set(Pe,ve)):(_e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=Y,_e.toneMapping=q),ve}function Up(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=Yl.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function Fp(R,G){const Q=Ce.get(R);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function rS(R,G,Q,Y,q){G.isScene!==!0&&(G=At),Fe.resetTextureUnits();const _e=G.fog,Pe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?G.environment:null,ve=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:nt.workingColorSpace,be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ue=D.get(Y.envMap||Pe,be),ze=Y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,et=!!Q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),De=!!Q.morphAttributes.position,qe=!!Q.morphAttributes.normal,Dt=!!Q.morphAttributes.color;let xt=Xi;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xt=A.toneMapping);const mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,sn=mt!==void 0?mt.length:0,Ne=Ce.get(Y),pn=w.state.lights;if(Ke===!0&&(Ht===!0||R!==W)){const yt=R===W&&Y.id===V;ee.setState(Y,R,yt)}let lt=!1,Ir=!1;Y.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==pn.state.version||q.isBatchedMesh&&Ne.batching===!1||!q.isBatchedMesh&&Ne.batching===!0||q.isBatchedMesh&&Ne.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ne.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ne.instancing===!1||!q.isInstancedMesh&&Ne.instancing===!0||q.isSkinnedMesh&&Ne.skinning===!1||!q.isSkinnedMesh&&Ne.skinning===!0||q.isInstancedMesh&&Ne.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ne.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ne.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ne.instancingMorph===!1&&q.morphTexture!==null||Ne.envMap!==Ue||Y.fog===!0&&Ne.fog!==_e||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ee.numPlanes||Ne.numIntersection!==ee.numIntersection)||Ne.vertexAlphas!==ze||Ne.vertexTangents!==et||Ne.morphTargets!==De||Ne.morphNormals!==qe||Ne.morphColors!==Dt||Ne.morphTargetsCount!==sn||Ne.numLightProbeGrids!==Ip(w.state.lightProbeGridArray)?lt=!0:(Ne.outputColorSpace!==ve||Ne.toneMapping!==xt)&&(Ir=!0):(lt=!0,Ne.__version=Y.version);let an=Ne.currentProgram;(lt===!0||Ir===!0)&&(an=Ir===!0?iS(Y,G,q,ve,xt):ga(Y,G,q),C&&Y.isNodeMaterial&&C.onUpdateProgram(Y,an,Ne));let Fo=!1,er=!1,Ur=!1;const rt=an.getUniforms(),Yt=Ne.uniforms;if(xe.useProgram(an.program)&&(Fo=!0,er=!0,Ur=!0),Y.id!==V&&(V=Y.id,er=!0),Fo||W!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),rt.setValue(L,"projectionMatrix",R.projectionMatrix),rt.setValue(L,"viewMatrix",R.matrixWorldInverse);const Gt=rt.map.cameraPosition;Gt!==void 0&&Gt.setValue(L,kt.setFromMatrixPosition(R.matrixWorld)),ot.logarithmicDepthBuffer&&rt.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&rt.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,er=!0,Ur=!0)}if(Ne.needsLights&&(pn.state.sunShadowMap.length>0&&rt.setValue(L,"sunShadowMap",pn.state.sunShadowMap,Fe),pn.state.directionalShadowMap.length>0&&rt.setValue(L,"directionalShadowMap",pn.state.directionalShadowMap,Fe),pn.state.spotShadowMap.length>0&&rt.setValue(L,"spotShadowMap",pn.state.spotShadowMap,Fe),pn.state.pointShadowMap.length>0&&rt.setValue(L,"pointShadowMap",pn.state.pointShadowMap,Fe)),q.isSkinnedMesh){rt.setOptional(L,q,"bindMatrix"),rt.setOptional(L,q,"bindMatrixInverse");const yt=q.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),rt.setValue(L,"boneTexture",yt.boneTexture,Fe))}q.isBatchedMesh&&(rt.setOptional(L,q,"batchingTexture"),rt.setValue(L,"batchingTexture",q._matricesTexture,Fe),rt.setOptional(L,q,"batchingIdTexture"),rt.setValue(L,"batchingIdTexture",q._indirectTexture,Fe),rt.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&rt.setValue(L,"batchingColorTexture",q._colorsTexture,Fe));const ei=Q.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&k.update(q,Q,an),(er||Ne.receiveShadow!==q.receiveShadow)&&(Ne.receiveShadow=q.receiveShadow,rt.setValue(L,"receiveShadow",q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&G.environment!==null&&(Yt.envMapIntensity.value=G.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=jA()),er){if(rt.setValue(L,"toneMappingExposure",A.toneMappingExposure),Ne.needsLights&&sS(Yt,Ur),_e&&Y.fog===!0&&Z.refreshFogUniforms(Yt,_e),Z.refreshMaterialUniforms(Yt,Y,pe,he,w.state.transmissionRenderTarget[R.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const yt=y;let Gt=0;for(const pi of w.state.lightProbeGridArray)pi.texture!==null&&(yt.textures[Gt]=pi.texture,yt.min[Gt]=pi.boundingBox.min,yt.max[Gt]=pi.boundingBox.max,yt.resolution[Gt]=pi.resolution,yt.intensity[Gt]=pi.intensity,Gt++);for(const pi in yt)yt[pi].length=Gt;Yt.probesSH.value=yt.textures,Yt.probesMin.value=yt.min,Yt.probesMax.value=yt.max,Yt.probesResolution.value=yt.resolution,Yt.probesIntensity.value=yt.intensity}Yl.upload(L,Up(Ne),Yt,Fe)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Yl.upload(L,Up(Ne),Yt,Fe),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&rt.setValue(L,"center",q.center),rt.setValue(L,"modelViewMatrix",q.modelViewMatrix),rt.setValue(L,"normalMatrix",q.normalMatrix),rt.setValue(L,"modelMatrix",q.matrixWorld),Y.uniformsGroups!==void 0){const yt=Y.uniformsGroups;for(let Gt=0,pi=yt.length;Gt<pi;Gt++){const Op=yt[Gt];Me.update(Op,an),Me.bind(Op,an)}}return an}function sS(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function aS(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,G,Q){const Y=Ce.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=G,Ce.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:Q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const Q=Ce.get(R);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,Q=0){B=R,F=G,z=Q;let Y=null,q=!1,_e=!1;if(R){const ve=Ce.get(R);if(ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(L.FRAMEBUFFER,ve.__webglFramebuffer),$.copy(R.viewport),te.copy(R.scissor),re=R.scissorTest,xe.viewport($),xe.scissor(te),xe.setScissorTest(re),V=-1;return}else if(ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(R);else if(ve.__hasExternalTextures)Fe.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ze=R.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(R)}}const be=R.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(_e=!0);const Ue=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ue[G])?Y=Ue[G][Q]:Y=Ue[G],q=!0):R.samples>0&&Fe.useMultisampledRTT(R)===!1?Y=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(Ue)?Y=Ue[Q]:Y=Ue,$.copy(R.viewport),te.copy(R.scissor),re=R.scissorTest}else $.copy(ye).multiplyScalar(pe).round(),te.copy(Be).multiplyScalar(pe).round(),re=Qe;if(Q!==0&&(Y=I),xe.bindFramebuffer(L.FRAMEBUFFER,Y)&&xe.drawBuffers(R,Y),xe.viewport($),xe.scissor(te),xe.setScissorTest(re),q){const ve=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,ve.__webglTexture,Q)}else if(_e){const ve=G;for(let be=0;be<R.textures.length;be++){const Ue=Ce.get(R.textures[be]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+be,Ue.__webglTexture,Q,ve)}}else if(R!==null&&Q!==0){const ve=Ce.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,Q)}V=-1};function kp(R){const G=Ce.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=ot.textureFormatReadable(R.format),G.__typeReadable=ot.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,Q,Y,q,_e,Pe,ve=0){if(!(R&&R.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be){const Ue=xe.getBoundFramebuffer(L.READ_FRAMEBUFFER);xe.bindFramebuffer(L.READ_FRAMEBUFFER,be);try{const ze=R.textures[ve],et=ze.format,De=ze.type;R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);const qe=kp(ze);if(qe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-Y&&Q>=0&&Q<=R.height-q&&L.readPixels(G,Q,Y,q,ge.convert(et),ge.convert(De),_e)}finally{xe.bindFramebuffer(L.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(R,G,Q,Y,q,_e,Pe,ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pe!==void 0&&(be=be[Pe]),Array.isArray(be)&&(be=be[0]),be)if(G>=0&&G<=R.width-Y&&Q>=0&&Q<=R.height-q){const Ue=xe.getBoundFramebuffer(L.READ_FRAMEBUFFER);xe.bindFramebuffer(L.READ_FRAMEBUFFER,be);const ze=R.textures[ve],et=ze.format,De=ze.type;R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ve);const qe=kp(ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,_e.byteLength,L.STREAM_READ),L.readPixels(G,Q,Y,q,ge.convert(et),ge.convert(De),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(L.READ_FRAMEBUFFER,Ue);const xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await OE(L,xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,_e),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Dt),L.deleteSync(xt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,Q=0){const Y=Math.pow(2,-Q),q=Math.floor(R.image.width*Y),_e=Math.floor(R.image.height*Y),Pe=G!==null?G.x:0,ve=G!==null?G.y:0;Fe.setTexture2D(R,0),xe.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,Q,0,0,Pe,ve,q,_e),xe.unbindTexture()},this.copyTextureToTexture=function(R,G,Q=null,Y=null,q=0,_e=0){let Pe,ve,be,Ue,ze,et,De,qe,Dt;const xt=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(Q!==null)Pe=Q.max.x-Q.min.x,ve=Q.max.y-Q.min.y,be=Q.isBox3?Q.max.z-Q.min.z:1,Ue=Q.min.x,ze=Q.min.y,et=Q.isBox3?Q.min.z:0;else{const rt=Math.pow(2,-q);Pe=Math.floor(R.width*rt),ve=Math.floor(R.height*rt),R.isDataArrayTexture?be=xt.depth:R.isData3DTexture?be=Math.floor(xt.depth*rt):be=1,Ue=0,ze=0,et=0}Y!==null?(De=Y.x,qe=Y.y,Dt=Y.z):(De=0,qe=0,Dt=0);const mt=ge.convert(G.format),sn=ge.convert(G.type);let Ne;G.isData3DTexture?(Fe.setTexture3D(G,0),Ne=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Fe.setTexture2DArray(G,0),Ne=L.TEXTURE_2D_ARRAY):(Fe.setTexture2D(G,0),Ne=L.TEXTURE_2D),xe.activeTexture(L.TEXTURE0),xe.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);const pn=xe.getParameter(L.UNPACK_ROW_LENGTH),lt=xe.getParameter(L.UNPACK_IMAGE_HEIGHT),Ir=xe.getParameter(L.UNPACK_SKIP_PIXELS),an=xe.getParameter(L.UNPACK_SKIP_ROWS),Fo=xe.getParameter(L.UNPACK_SKIP_IMAGES);xe.pixelStorei(L.UNPACK_ROW_LENGTH,xt.width),xe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xt.height),xe.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),xe.pixelStorei(L.UNPACK_SKIP_ROWS,ze),xe.pixelStorei(L.UNPACK_SKIP_IMAGES,et);const er=R.isDataArrayTexture||R.isData3DTexture,Ur=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const rt=Ce.get(R),Yt=Ce.get(G),ei=Ce.get(rt.__renderTarget),yt=Ce.get(Yt.__renderTarget);xe.bindFramebuffer(L.READ_FRAMEBUFFER,ei.__webglFramebuffer),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Gt=0;Gt<be;Gt++)er&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,q,et+Gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ce.get(G).__webglTexture,_e,Dt+Gt)),L.blitFramebuffer(Ue,ze,Ue+Pe,ze+ve,De,qe,De+Pe,qe+ve,L.DEPTH_BUFFER_BIT,L.NEAREST);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Ce.has(R)){const rt=Ce.get(R),Yt=Ce.get(G);xe.bindFramebuffer(L.READ_FRAMEBUFFER,O),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let ei=0;ei<be;ei++)er?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.__webglTexture,q,et+ei):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rt.__webglTexture,q),Ur?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,_e,Dt+ei):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,_e),q!==0?L.blitFramebuffer(Ue,ze,Ue+Pe,ze+ve,De,qe,De+Pe,qe+ve,L.COLOR_BUFFER_BIT,L.NEAREST):Ur?L.copyTexSubImage3D(Ne,_e,De,qe,Dt+ei,Ue,ze,Pe,ve):L.copyTexSubImage2D(Ne,_e,De,qe,Ue,ze,Pe,ve);xe.bindFramebuffer(L.READ_FRAMEBUFFER,null),xe.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ur?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Ne,_e,De,qe,Dt,Pe,ve,be,mt,sn,xt.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,_e,De,qe,Dt,xt.width,xt.height,be,mt,xt.data):L.texSubImage3D(Ne,_e,De,qe,Dt,Pe,ve,be,mt,sn,xt):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,_e,De,qe,Pe,ve,mt,sn,xt.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,_e,De,qe,xt.width,xt.height,mt,xt.data):L.texSubImage2D(L.TEXTURE_2D,_e,De,qe,Pe,ve,mt,sn,xt);xe.pixelStorei(L.UNPACK_ROW_LENGTH,pn),xe.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt),xe.pixelStorei(L.UNPACK_SKIP_PIXELS,Ir),xe.pixelStorei(L.UNPACK_SKIP_ROWS,an),xe.pixelStorei(L.UNPACK_SKIP_IMAGES,Fo),_e===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&L.generateMipmap(Ne),xe.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&Fe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Fe.setTextureCube(R,0):R.isData3DTexture?Fe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Fe.setTexture2DArray(R,0):Fe.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){F=0,z=0,B=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}const c0={type:"change"},yp={type:"start"},Vv={type:"end"},Rl=new gv,u0=new Oi,XA=Math.cos(70*VE.DEG2RAD),Vt=new j,yn=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},td=1e-6;class KA extends $1{constructor(e,n=null){super(e,n),this.state=ut.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$s.ROTATE,MIDDLE:$s.DOLLY,RIGHT:$s.PAN},this.touches={ONE:zs.ROTATE,TWO:zs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new Ar,this._lastTargetPosition=new j,this._quat=new Ar().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zg,this._sphericalDelta=new zg,this._scale=1,this._panOffset=new j,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new j,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YA.bind(this),this._onPointerDown=$A.bind(this),this._onPointerUp=qA.bind(this),this._onContextMenu=iR.bind(this),this._onMouseWheel=QA.bind(this),this._onKeyDown=eR.bind(this),this._onTouchStart=tR.bind(this),this._onTouchMove=nR.bind(this),this._onMouseDown=ZA.bind(this),this._onMouseMove=JA.bind(this),this._interceptControlDown=rR.bind(this),this._interceptControlUp=sR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ut.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(c0),this.update(),this.state=ut.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Vt.copy(n).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=yn:i>Math.PI&&(i-=yn),r<-Math.PI?r+=yn:r>Math.PI&&(r-=yn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Vt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new j(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new j(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Rl.origin.copy(this.object.position),Rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rl.direction))<XA?this.object.lookAt(this.target):(u0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rl.intersectPlane(u0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>td||8*(1-this._lastQuaternion.dot(this.object.quaternion))>td||this._lastTargetPosition.distanceToSquared(this.target)>td?(this.dispatchEvent(c0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?yn/60*this.autoRotateSpeed*e:yn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Vt.setFromMatrixColumn(n,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,n){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(n,1):(Vt.setFromMatrixColumn(n,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Vt.copy(r).sub(this.target);let s=Vt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/n.clientHeight),this._rotateUp(yn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new ke,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function $A(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function YA(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function qA(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vv),this.state=ut.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function ZA(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ut.DOLLY;break;case $s.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ut.ROTATE}break;case $s.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(yp)}function JA(t){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function QA(t){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(t.preventDefault(),this.dispatchEvent(yp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Vv))}function eR(t){this.enabled!==!1&&this._handleKeyDown(t)}function tR(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case zs.ROTATE:if(this.enableRotate===!1){this.state=ut.NONE;break}this._handleTouchStartRotate(t),this.state=ut.TOUCH_ROTATE;break;case zs.PAN:if(this.enablePan===!1){this.state=ut.NONE;break}this._handleTouchStartPan(t),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case zs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ut.TOUCH_DOLLY_PAN;break;case zs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(yp)}function nR(t){switch(this._trackPointer(t),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ut.NONE}}function iR(t){this.enabled!==!1&&t.preventDefault()}function rR(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sR(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ft=16,Wi=19.2,ih=24.5,Fn=6,qa=13,rh=[[1,0],[0,1],[-1,0],[0,-1]],aR=1/240,d0="physics-1";function oR(t){const{w:e,h:n,ports:i}=t.graph,r=i.filter(s=>s.role!=="off").map(s=>({dir:s.dir,role:s.role,x:s.xy[0]*ft+(t.dims[0]-e*ft)/2,y:s.xy[1]*ft+(t.dims[1]-n*ft)/2,z:s.z}));return{mesh:t.mesh,dims:t.dims,sockets:r}}function Wv(){const t=[[-16,-Fn],[16,-Fn],[16,Wi-Fn]];for(let e=0;e<=32;e++){const n=e*Math.PI/32;t.push([qa*Math.cos(n),qa*(1-Math.sin(n))])}return t.push([-16,Wi-Fn]),t}function jv({model:t,inlet:e,trace:n,playing:i,rate:r,reset:s,onFinish:a,failed:o}){const l=me.useRef(null),c=me.useRef({});return me.useEffect(()=>{const d=l.current,u=new hv,f=new Kn(38,1,.1,1e4),h=new Gv({antialias:!0});h.setPixelRatio(Math.min(2,devicePixelRatio)),h.setClearColor(15857145),d.appendChild(h.domElement);const m=new KA(f,h.domElement);f.up.set(0,0,1),m.screenSpacePanning=!1,m.enablePan=!!t.groups;const[S,g,p]=t.dims,x=Math.hypot(S,g,p),_=new j(S/2,g/2,p/2);m.target.copy(_),f.position.copy(_).add(new j(.55,-1.05,1.14).multiplyScalar(x)),m.update();const y=new th(16775146,2.1);y.position.set(-2,-4,8),u.add(y,new Av(16777215,11322605,1.9));const b=new hn;b.setAttribute("position",new Pn(t.mesh,3)),b.computeVertexNormals();const w=(t.groups||[{color:7557578}]).map(({color:O,start:H,count:F},z)=>(t.groups&&b.addGroup(H,F,z),new Mr({color:O,side:Mi,roughness:.65}))),v=new vt(b,t.groups?w:w[0]);u.add(v);const E=new vt(new Yc(ih/2,36,24),new Mr({color:16756224,emissive:7942912,roughness:.3}));u.add(E);const P=[];let A=0,N=0;for(const O of t.sockets){const H=document.createElement("span"),F=O.role==="in";H.textContent=F?(t.groups?"S":"E")+ ++A:(t.groups?"Z":"A")+ ++N,H.className="absolute pointer-events-none rounded-full text-white font-bold text-xs px-2 py-1",H.style.background=F?"#065f46":"#1d4ed8",d.appendChild(H);const[z,B]=rh[O.dir];P.push([H,new j(O.x+z*14,O.y+B*14,O.z+10)])}function C(){h.render(u,f);for(const[O,H]of P){const F=H.clone().project(f);O.style.left=(F.x+1)*50+"%",O.style.top=(1-F.y)*50+"%",O.style.transform="translate(-50%,-50%)"}}m.addEventListener("change",C);const I=new ResizeObserver(()=>{!d.clientWidth||!d.clientHeight||(h.setSize(d.clientWidth,d.clientHeight),f.aspect=d.clientWidth/d.clientHeight,f.updateProjectionMatrix(),C())});return I.observe(d),c.current={ball:E,draw:C,materials:w,frame:0},()=>{I.disconnect(),m.dispose(),h.dispose(),b.dispose(),w.forEach(O=>O.dispose()),E.material.dispose(),E.geometry.dispose(),d.replaceChildren()}},[t]),me.useEffect(()=>{const d=c.current;d.frame=0,d.materials.forEach((f,h)=>f.emissive.setHex(h===o?12131356:0));const u=t.sockets.filter(f=>f.role==="in")[e];n!=null&&n.length?d.ball.position.fromArray(n):d.ball.position.set(u.x,u.y,u.z+ih/2),d.draw()},[n,t,s,e,o]),me.useEffect(()=>{if(!i||!(n!=null&&n.length))return;const d=c.current;let u=performance.now(),f;function h(m){d.frame+=Math.min(.08,(m-u)/1e3)*r/aR,u=m;const S=Math.min(Math.floor(d.frame),n.length/3-1);d.ball.position.fromArray(n,S*3),d.draw(),S*3+3<n.length?f=requestAnimationFrame(h):a()}return f=requestAnimationFrame(h),()=>cancelAnimationFrame(f)},[i,r,n,s,t,a]),M.jsx("div",{ref:l,className:"relative overflow-hidden rounded-xl w-full",style:{height:"clamp(280px,44vh,540px)"}})}const f0=Object.fromEntries(["s2","s4","s8","r2","r4","r8","c2r","c2l","c4r","c4l","cr4r","cr4l","w6","wr6","tunnel","x2"].map(t=>{const e=Nn.pieces[t];return[t,e?e.name+" "+e.size+(t.endsWith("l")?" links":t.endsWith("r")?" rechts":""):"Gerade mit Tunneldach"]}));function Xv(t,e=t==="tunnel",n){const i=n||Nn.pieces[t==="tunnel"?"s4":t],r=i.blk[2]*ft,s=i.drop*Wi,a=t.startsWith("c"),o=t.endsWith("l"),l=t==="w6"||t==="wr6",c=a||l?r:32,d=[],u=[],f=(m,S,g,p,x)=>u.push({x:m,y:S,z:g,dir:p,role:x}),h=(m,S,g,p)=>d.push(...m,...S,...g,...m,...g,...p);if(t==="x2"){const m=(S,g)=>{const p=Math.min(Math.abs(S-16),Math.abs(g-16),qa);return[S,g,Fn+qa-Math.sqrt(qa**2-p**2)]};for(let S=0;S<32;S++)for(let g=0;g<32;g++)h(m(S,g),m(S+1,g),m(S+1,g+1),m(S,g+1));f(0,16,Fn,2,"in"),f(32,16,Fn,0,"out"),f(16,0,Fn,3,"out"),f(16,32,Fn,1,"out")}else{let _=function(y,b,w,v){let E=y.map(x(b));for(let P=1;P<=v;P++){const A=y.map(x(b+(w-b)*P/v));for(let N=0;N<E.length;N++){const C=(N+1)%E.length;h(E[N],E[C],A[C],A[N])}E=A}};const m=a?Math.PI/2:l?Math.PI:0,S=l?r/2-16:r-16,g=l?r/2:0,p=m?g*2+S*m:r,x=y=>{const b=y*p,w=Math.min(m,Math.max(0,(b-g)/S)),v=m?Math.min(b,g)+S*Math.sin(w)-Math.max(0,b-g-S*m):b,E=16+S*(1-Math.cos(w)),P=o?-1:1,A=Fn+s*(1-y*y*(3-2*y));return([N,C])=>[v-N*Math.sin(w),(o?c-E:E)+P*N*Math.cos(w),A+C]};if(_(Wv(),0,1,Math.ceil(p/1.5)),e){const y=[[-16,32],[16,32],[16,13]];for(let b=0;b<=24;b++)y.push([14*Math.cos(b*Math.PI/24),13+14*Math.sin(b*Math.PI/24)]);y.push([-16,13]),_(y,.5-24/p,.5+24/p,32)}f(...x(0)([0,0]),2,"in"),f(...x(1)([0,0]),l?2:a?o?3:1:0,"out")}return{mesh:new Float32Array(d),dims:[r,c,e?38+s:Wi+s],sockets:u}}const bs=[.2,.35,.5,.65,.8];function lR(t){var g;const[e,n,i,r]=t.bbox,s=[],a=[],o=[],l=[],c=[];let d=0,u=0,f;for(const[p,x]of t.pieces.entries()){const _=x.def,y=_.shape==="network",b=y?(x.base||0)*Wi:(x.level-x.drop)*Wi,[w,v]=rh[x.dir],E=(F,z,B)=>({x:(F[0]-e)*ft,y:(F[1]-n)*ft,z:B,dir:z,index:p});if(y)f=p;else{const F=E(x.entry,x.dir,x.level*Wi+Fn);if(c[p]=F,x.k==="start"||x.inlet&&!t.network.plates){const z=x.k==="start"?14:0;o.push({...F,x:F.x+w*z,y:F.y+v*z,role:"in",dir:(x.dir+2)%4})}x.k==="end"&&l.push({...F,x:F.x+w*16,y:F.y+v*16,role:"out"})}let P,A,N,C=x.dir;if(_.offset){if(!((g=_.mesh)!=null&&g.length))throw Error("Druckmodell fehlt. Bitte erneut importieren.");P=_.mesh,C=(C-(_.forward||0)+4)%4,A=(x.ox-e+w*_.offset[0]-v*_.offset[1])*ft,N=(x.oy-n+v*_.offset[0]+w*_.offset[1])*ft}else{const F=_.shape||x.k,z=Xv(F,!!x.tunnel,_);P=z.mesh,A=(x.entry[0]-e)*ft+v*z.sockets[0].y,N=(x.entry[1]-n)*ft-w*z.sockets[0].y}const[I,O]=rh[C],H=new Float32Array(P.length);for(let F=0;F<P.length;F+=3)H[F]=A+I*P[F]-O*P[F+1],H[F+1]=N+O*P[F]+I*P[F+1],H[F+2]=b+P[F+2],u=Math.max(u,H[F+2]);s.push({start:d/3,count:H.length/3,color:_.color||Nn.colors[x.k]||"#64748b",name:_.name}),a.push(H),d+=H.length}const h=new Float32Array(d);let m=0;for(const p of a)h.set(p,m),m+=p.length;const S=o.map((p,x)=>l.flatMap((_,y)=>{if(!t.network)return[{goal:y,gates:c.slice(1)}];if(!t.network.edges.some(A=>A.inlet===x+1&&A.outlet===y+1))return[];const b=c.filter((A,N)=>t.pieces[N].inlet===x+1),w=t.pieces[b.at(-1).index],[v,E]=w.exitPt,P={x:(v-e)*ft,y:(E-n)*ft,z:(w.level-w.drop)*Wi+Fn,dir:w.next,index:f};return[{goal:y,gates:[...b.slice(1),P,...c.filter((A,N)=>t.pieces[N].outlet===y+1)]}]}));return{mesh:h,dims:[i*ft,r*ft,u],groups:s,sockets:[...o,...l],routes:S}}const cR={lost:"Bahn verlassen",timeout:"Nach 20 s noch unterwegs",stuck:"Stecken geblieben",blocked:"Start blockiert",offroute:"Übergang verpasst"},As="rounded-full font-bold text-sm px-4 py-2 disabled:opacity-50 bg-slate-100 hover:bg-slate-200",uR=As+" !bg-sky-700 text-white hover:!bg-sky-800",nd=t=>t.toFixed(2).replace(".",",")+" m/s",h0=t=>t.status==="exit"?"Ziel "+(t.outlet+1):cR[t.status];function dR({plan:t,seed:e}){const[n,i]=me.useState(null);return me.useEffect(()=>{try{i({plan:t,model:lR(t)})}catch(r){i({plan:t,error:r.message})}},[t]),(n==null?void 0:n.plan)!==t?M.jsx("p",{children:"Baue das Physikmodell …"}):n.error?M.jsx("p",{role:"alert",children:n.error}):M.jsx(fR,{model:n.model,name:t.name,seed:e})}function fR({model:t,name:e,seed:n}){const i=me.useRef(),[r,s]=me.useState(""),[a,o]=me.useState(0),[l,c]=me.useState(!1),[d,u]=me.useState(0),[f,h]=me.useState(.35),[m,S]=me.useState([]),[g,p]=me.useState(0),[x,_]=me.useState(!1),[y,b]=me.useState(1),[w,v]=me.useState(0),E=t.routes.map((F,z)=>z),P=m[g],A=m.filter(F=>F.status==="exit").length;me.useEffect(()=>()=>{var F;return(F=i.current)==null?void 0:F.terminate()},[]);function N(){var F;(F=i.current)==null||F.terminate(),i.current=null,c(!1)}function C(F){p(F),v(z=>z+1),_(!0)}function I(F){const z=F?E.flatMap(W=>bs.map($=>({inlet:W,speed:$}))):[{inlet:d,speed:f}];s(""),S([]),p(0),_(!1),o(z.length),c(!0);const B=i.current=new Worker(new URL("/marvelous-marbles/assets/physics.worker-BgVcN2GR.js",import.meta.url),{type:"module"});function V(W){N(),s(W)}B.onerror=()=>V("Die Simulation konnte nicht ausgeführt werden."),B.onmessage=({data:W})=>{if(i.current===B){if(W.type==="error")return V(W.message);W.type==="shot"&&(S($=>[...$,W.result]),F||C(0)),z.length?B.postMessage({type:"shot",...z.shift()}):N()}},B.postMessage({type:"init",model:t})}const O=m.filter(F=>F.status==="timeout").length,H=(P==null?void 0:P.last)??t.sockets[(P==null?void 0:P.inlet)??d].index;return M.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[M.jsxs("h2",{className:"text-xl font-extrabold",children:["Bahnprüfung · ",e," ",M.jsxs("small",{className:"text-slate-500",children:["#",n]})]}),M.jsxs("div",{className:"flex flex-wrap gap-3 items-center text-sm",children:[M.jsxs("label",{children:["Start ",M.jsx("select",{className:"rounded border p-2",value:d,disabled:l,onChange:F=>u(+F.target.value),children:E.map(F=>M.jsxs("option",{value:F,children:["S",F+1]},F))})]}),M.jsxs("label",{children:["Tempo ",M.jsx("select",{className:"rounded border p-2",value:f,disabled:l,onChange:F=>h(+F.target.value),children:bs.map(F=>M.jsx("option",{value:F,children:nd(F)},F))})]}),M.jsx("button",{className:As,disabled:l,onClick:()=>I(!1),children:"Einzellauf"}),l?M.jsx("button",{className:As,onClick:N,children:"Abbrechen"}):M.jsxs("button",{className:uR,onClick:()=>I(!0),children:["Alle Starts prüfen · ",E.length*bs.length," Läufe"]})]}),M.jsx("p",{className:"text-sm text-slate-600",children:"Die Testreihe prüft je Start fünf Anschubgeschwindigkeiten. Ein Lauf zählt, wenn die Kugel alle Übergänge eines Wegs der Reihe nach passiert und die Zielmitte erreicht."}),r&&M.jsx("p",{role:"alert",children:r}),a>0&&M.jsxs("div",{className:"rounded-xl p-3 "+(A===a?"bg-emerald-50":l?"bg-sky-50":"bg-amber-50"),"aria-live":"polite",children:[M.jsxs("b",{children:[l?"Prüfung läuft":m.length<a?"Unvollständig":A===a?"Alle Läufe im Ziel":O+A===m.length?"Ausgang offen":"Prüfung mit Ausfällen"," · ",m.length," von ",a," berechnet"]}),l&&M.jsx("progress",{className:"block w-full my-2",value:m.length,max:a}),m.length>0&&M.jsxs("div",{children:[A," von ",m.length," im Ziel (",Math.round(100*A/m.length)," %) · ",O," offen · ",m.length-O-A," fehlgeschlagen · Erreichte Ziele ",new Set(m.filter(F=>F.status==="exit").map(F=>F.outlet)).size," von ",t.sockets.length-E.length]})]}),M.jsx(jv,{model:t,inlet:(P==null?void 0:P.inlet)??d,trace:P==null?void 0:P.trace,playing:x,rate:y,reset:w,failed:P&&P.status!=="exit"?H:null,onFinish:()=>_(!1)}),P&&M.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-sm",children:[M.jsxs("b",{children:["S",P.inlet+1," · ",nd(P.speed)," · ",h0(P)," · ",P.duration.toFixed(2)," s"]}),P.status!=="exit"&&M.jsxs("span",{className:"text-red-700",children:["Zuletzt erreicht · Teil ",H+1," (",t.groups[H].name,")"]}),!!P.trace.length&&M.jsxs(M.Fragment,{children:[M.jsx("button",{className:As,onClick:()=>C(g),children:"Von vorn"}),M.jsx("button",{className:As,onClick:()=>_(!x),children:x?"Pause":"Abspielen"}),M.jsx("button",{className:As,onClick:()=>b(y===1?.25:1),children:y===1?"Zeitlupe":"Normaltempo"})]})]}),m.length>0&&M.jsxs("div",{className:"overflow-auto",children:[M.jsx("h3",{className:"font-bold mb-2",children:"Lauf zur Wiedergabe auswählen"}),M.jsxs("table",{className:"text-sm w-full",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"Start"}),(a===1?[m[0].speed]:bs).map(F=>M.jsx("th",{children:nd(F)},F))]})}),M.jsx("tbody",{children:(a===1?[m[0].inlet]:E).map(F=>M.jsxs("tr",{children:[M.jsxs("th",{children:["S",F+1]}),(a===1?[0]:bs.map((z,B)=>F*bs.length+B)).map(z=>{const B=m[z];return M.jsx("td",{className:"text-center p-1",children:B?M.jsx("button",{onClick:()=>C(z),className:"w-full rounded-lg p-2 "+(B.status==="exit"?"bg-emerald-100 text-emerald-900":"bg-amber-100 text-amber-900")+(g===z?" ring-2 ring-slate-700":""),children:h0(B)}):"–"},z)})]},F))})]})]}),M.jsx("p",{className:"text-xs text-slate-500",children:"Modelltest mit einer 24,5-mm-Kugel. Standardrinnen, Start und Ziel sind angenähert. Importierte Modelle mit erkannten Anschlüssen verwenden die Druckgeometrie. Stütztürme, Drucktoleranzen und die Rückhaltung im Ziel werden nicht geprüft. Ein Zeitlimit lässt den Ausgang offen."})]})}function hR(t,e,n,i){const r=e*8,s=n*8,a=Array.from({length:r*s},()=>[]),o=(e*16-i[0])/2,l=(n*16-i[1])/2;let c=25e6;for(let d=0;d<t.length;d+=9){const u=t[d]+o,f=t[d+1]+l,h=t[d+2],m=t[d+3]-t[d],S=t[d+4]-t[d+1],g=t[d+6]-t[d],p=t[d+7]-t[d+1],x=m*p-S*g;if(Math.abs(x)<1e-8)continue;const _=Math.max(0,Math.ceil((u+Math.min(0,m,g)-1)/2)),y=Math.min(r-1,(u+Math.max(0,m,g)-1)/2),b=Math.max(0,Math.ceil((f+Math.min(0,S,p)-1)/2)),w=Math.min(s-1,(f+Math.max(0,S,p)-1)/2);if(c-=Math.max(0,Math.floor(w)-b+1)*Math.max(0,Math.floor(y)-_+1),c<0)throw Error("Zu viele überlagerte Dreiecke für die lokale Auswertung.");for(let v=b;v<=w;v++)for(let E=_;E<=y;E++){const P=E*2+1-u,A=v*2+1-f,N=(P*p-A*g)/x,C=(A*m-P*S)/x;N>=-1e-6&&C>=-1e-6&&N+C<=1.000001&&a[v*r+E].push(h+N*(t[d+5]-h)+C*(t[d+8]-h))}}for(const d of a){d.sort((f,h)=>f-h);let u=0;for(const f of d)(!u||f-d[u-1]>.01)&&(d[u++]=f);if(d.length=u,u>100)throw Error("Zu viele Schichten im Modell.")}return(d,u)=>d>=0&&u>=0&&d<e*16&&u<n*16?a[Math.floor(u/2)*r+Math.floor(d/2)]:[]}const Hs=[[1,0],[0,1],[-1,0],[0,-1]],wo=([t,e],n,i)=>[t+Hs[n][0]*i,e+Hs[n][1]*i],sh=19.2,Zr=11.5;function pR(t,e,n){const i=[];for(let r=0;r<4;r++){const s=r%2?e:n,a=r%2?n:e;for(let o=1;o<s;o++)for(let l=0;l<a/2;l++){const c=[[e-l,o],[o,n-l],[l,o],[o,l]][r],d=(f,h=0)=>t(...wo(wo(c.map(m=>16*m),r,-f),(r+1)%4,h)),u=d(3);for(let f=u.length-1;f>=0;f--){const h=u[f],m=Math.max(0,Math.round((h-6)/sh));if(u[f+1]-h<2*Zr||Math.abs(h-6-m*sh)>7||![3,7].every(g=>{const p=d(g).find(x=>Math.abs(x-h)<4);return p!==void 0&&[-12,12].every(x=>d(g,x).some(_=>_>p+1.6&&_<p+20))}))continue;let S=!0;for(let g=-1;g>=-16*l;g-=2)for(const p of[-11,0,11])d(g,p).some(x=>x>h-4&&x<h+21)&&(S=!1);S&&!i.some(g=>g.dir===r&&g.level===m&&g.xy[r%2?0:1]===o)&&i.push({xy:c,dir:r,level:m,z:h})}}}return i}function mR(t,e,n){const i=e*8,r=n*8,s=[];for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){const l=Zr**2-4*(a*a+o*o);l>0&&s.push([2*a,2*o,Math.sqrt(l)])}return Array.from({length:i*r},(a,o)=>{const l=o%i*2+1,c=Math.floor(o/i)*2+1,d=t(l,c);if(!d.length)return[];const u=[];for(const[m,S,g]of s){const p=t(l+m,c+S);for(let x=0;x<p.length;x++)u.push([p[x]-g,p[x]+g])}u.sort((m,S)=>m[0]-S[0]);const f=[];let h=-1/0;for(const[m,S]of u)m>h+.3&&h>=Zr&&d.some(g=>g<=h-Zr+.1&&g>=h-34)&&f.push({x:l,y:c,i:o,top:h,ceiling:m}),h=Math.max(h,S);return f.push({x:l,y:c,i:o,top:h,ceiling:1/0}),f})}function gR(t,e,n,i){function r(l){const[c,d]=wo(l.xy.map(f=>f*16),l.dir,-3),u=[];for(const f of[-1,1])for(const h of[-1,1]){const m=t[Math.floor((d+h)/2)*e+Math.floor((c+f)/2)];for(const S of m||[])Math.abs(S.top-l.z-Zr)<5&&u.push(S)}return u}const s=r(n),a=new Map(s.map(l=>[l,null])),o=new Map(s.map(l=>[l,l.top]));for(let l=0;l<s.length;l++){const c=s[l];for(const d of[1,-1,e,-e,e+1,e-1,1-e,-1-e])for(const u of t[c.i+d]||[])a.has(u)||Math.abs(c.x-u.x)>2||u.top>c.top+1.15||u.top>o.get(c)+3.5||u.top>n.z+Zr+3.2||c.top>u.ceiling+1||c.top-u.top>2*Zr||(o.set(u,Math.min(o.get(c),u.top)),a.set(u,c),s.push(u))}return i.flatMap(l=>{let c=r(l).find(u=>a.has(u));if(!c)return[];const d=[];for(;c;)d.push([c.x/16,c.y/16,Math.round(c.top*10)/10]),c=a.get(c);return[{from:n.id,to:l.id,path:d.reverse()}]})}function xR(t,e){const[n,i]=e.map(u=>Math.round(u/16));if(n<2||i<2||n>24||i>24||Math.abs(n*16-e[0])>2||Math.abs(i*16-e[1])>2)return null;const r=hR(t,n,i,e),s=pR(r,n,i).map((u,f)=>({...u,id:f}));if(s.length<2||s.length>32)return{w:n,h:i,ports:[],routes:[]};const a=mR(r,n,i),o=s.flatMap(u=>gR(a,n*8,u,s.filter(f=>f!==u&&f.level<=u.level))),l=new Set(o.flatMap(u=>[u.from,u.to]));if(!l.size)return{w:n,h:i,ports:[],routes:[]};const c=s.filter(u=>l.has(u.id)),d=new Map(c.map((u,f)=>[u.id,f]));return{w:n,h:i,ports:c.map((u,f)=>({...u,id:f})),routes:o.map(u=>({...u,from:d.get(u.from),to:d.get(u.to)}))}}function Mp(t,e=xR(t.mesh,t.dims)){const n={...t,analysis:2,shape:"network",pending:!0,graph:e};if(!e)return n;const{ports:i,routes:r}=e,s=r.filter(c=>i[c.from].level>i[c.to].level),a=i.filter(c=>r.some(d=>d.from===c.id)).sort((c,d)=>(c.dir+2)%4-(d.dir+2)%4)[0],o=s.length?s:r.filter(c=>c.from===(a==null?void 0:a.id)),l=i.map(c=>({...c,role:o.some(d=>d.from===c.id)?"in":o.some(d=>d.to===c.id)?"out":"off"}));return Kv(n,l,!1)}function Kv(t,e,n=!0){const i=e.filter(E=>E.role==="in"),r=e.filter(E=>E.role==="out"),s=t.graph.routes.filter(E=>{var P,A;return((P=e[E.from])==null?void 0:P.role)==="in"&&((A=e[E.to])==null?void 0:A.role)==="out"}),a=!i.length||!r.length||i.some(E=>!s.some(P=>P.from===E.id))||r.some(E=>!s.some(P=>P.to===E.id)),o=a?0:Math.max(...i.map(E=>E.level))-Math.min(...r.map(E=>E.level)),l={...t.graph,ports:e},c={...t,channel:void 0,manual:n,graph:l,drop:o,pending:a,shape:"network",length:l.w,extra:0};if(a||i.length!==1||r.length!==1||r[0].level!==0)return c;const[d]=i,[u]=r,f=E=>E.xy[E.dir%2]===[l.w,l.h,0,0][E.dir];if(!f(d)||!f(u))return c;const h=(d.dir+2)%4,m=([E,P])=>{const A=E-d.xy[0],N=P-d.xy[1];return[A*Hs[h][0]+N*Hs[h][1],1-A*Hs[h][1]+N*Hs[h][0]]},S=[[0,0],[l.w,l.h]].map(m),g=[0,1].map(E=>Math.min(...S.map(P=>P[E])));g.push(...h%2?[l.h,l.w]:[l.w,l.h]);const p=(u.dir-h+4)%4,x=m(u.xy),_=[...wo(x,(p+3)%4,1),p],y=[[0,.5],...s[0].path.filter((E,P)=>P%3===1).map(E=>m(E)),wo(x,(p+3)%4,.5)],b=y.slice(1).map((E,P)=>({line:[y[P],E]})),w=b.reduce((E,{line:[P,A]})=>E+Math.hypot(A[0]-P[0],A[1]-P[1]),0),v=p===0&&x[1]===1&&g[3]===2?"straight":"channel";return{...c,shape:v,length:g[2],extra:Math.max(0,Math.ceil((t.dims[2]-4)/sh)-1-o),channel:{blk:g,exit:_,path:b,len:w,forward:h,offset:m([(l.w-t.dims[0]/16)/2,(l.h-t.dims[1]/16)/2])}}}class _R extends _p{constructor(e){super(e)}load(e,n,i,r){const s=this,a=new V1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){function n(c){const d=new DataView(c),u=32/8*3+32/8*3*3+16/8,f=d.getUint32(80,!0);if(80+32/8+f*u===d.byteLength)return!0;const m=[115,111,108,105,100];for(let S=0;S<5;S++)if(i(m,d,S))return!1;return!0}function i(c,d,u){for(let f=0,h=c.length;f<h;f++)if(c[f]!==d.getUint8(u+f))return!1;return!0}function r(c){const d=new DataView(c),u=d.getUint32(80,!0);let f,h,m,S=!1,g,p,x,_,y;for(let N=0;N<=70;N++)d.getUint32(N,!1)==1129270351&&d.getUint8(N+4)==82&&d.getUint8(N+5)==61&&(S=!0,g=new Float32Array(u*3*3),p=d.getUint8(N+6)/255,x=d.getUint8(N+7)/255,_=d.getUint8(N+8)/255,y=d.getUint8(N+9)/255);const b=84,w=12*4+2,v=new hn,E=new Float32Array(u*3*3),P=new Float32Array(u*3*3),A=new $e;for(let N=0;N<u;N++){const C=b+N*w,I=d.getFloat32(C,!0),O=d.getFloat32(C+4,!0),H=d.getFloat32(C+8,!0);if(S){const F=d.getUint16(C+48,!0);F&32768?(f=p,h=x,m=_):(f=(F&31)/31,h=(F>>5&31)/31,m=(F>>10&31)/31)}for(let F=1;F<=3;F++){const z=C+F*12,B=N*3*3+(F-1)*3;E[B]=d.getFloat32(z,!0),E[B+1]=d.getFloat32(z+4,!0),E[B+2]=d.getFloat32(z+8,!0),P[B]=I,P[B+1]=O,P[B+2]=H,S&&(A.setRGB(f,h,m,Mn),g[B]=A.r,g[B+1]=A.g,g[B+2]=A.b)}}return v.setAttribute("position",new Pn(E,3)),v.setAttribute("normal",new Pn(P,3)),S&&(v.setAttribute("color",new Pn(g,3)),v.hasColors=!0,v.alpha=y),v}function s(c){const d=new hn,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,h=/solid\s(.+)/;let m=0;const S=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+S+S+S,"g"),p=new RegExp("normal"+S+S+S,"g"),x=[],_=[],y=[],b=new j;let w,v=0,E=0,P=0;for(;(w=u.exec(c))!==null;){E=P;const A=w[0],N=(w=h.exec(A))!==null?w[1]:"";for(y.push(N);(w=f.exec(A))!==null;){let O=0,H=0;const F=w[0];for(;(w=p.exec(F))!==null;)b.x=parseFloat(w[1]),b.y=parseFloat(w[2]),b.z=parseFloat(w[3]),H++;for(;(w=g.exec(F))!==null;)x.push(parseFloat(w[1]),parseFloat(w[2]),parseFloat(w[3])),_.push(b.x,b.y,b.z),O++,P++;H!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),O!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}const C=E,I=P-E;d.userData.groupNames=y,d.addGroup(C,I,v),v++}return d.setAttribute("position",new Ft(x,3)),d.setAttribute("normal",new Ft(_,3)),d}function a(c){return typeof c!="string"?new TextDecoder().decode(c):c}function o(c){if(typeof c=="string"){const d=new Uint8Array(c.length);for(let u=0;u<c.length;u++)d[u]=c.charCodeAt(u)&255;return d.buffer||d}else return c}const l=o(e);return n(l)?r(l):s(a(e))}}async function vR(t){const e=new DataView(t),n=f=>e.getUint16(f,!0),i=f=>e.getUint32(f,!0),r=new TextDecoder;let s=t.byteLength-22;for(;s>=0&&s>=t.byteLength-65557&&i(s)!==101010256;)s--;if(s<0||i(s)!==101010256)throw Error("Kein lesbares 3MF-Archiv.");let a=i(s+16),o=[],l=0;for(let f=0;f<n(s+10);f++){if(i(a)!==33639248)throw Error("Archivverzeichnis nicht lesbar.");let h=r.decode(new Uint8Array(t,a+46,n(a+28))),m=i(a+42),S=n(a+10),g=i(a+20);if(a+=46+n(a+28)+n(a+30)+n(a+32),!/\.model$/i.test(h))continue;const p=m+30+n(m+26)+n(m+28);let x=new Blob([t.slice(p,p+g)]).stream();if(S===8)x=x.pipeThrough(new DecompressionStream("deflate-raw"));else if(S!==0)throw Error("Kompression nicht unterstützt.");let _=x.getReader(),y=[];for(;;){let{value:w,done:v}=await _.read();if(v)break;if(l+=w.length,l>6e7)throw await _.cancel(),Error("3MF größer als 60 MB entpackt.");y.push(w)}let b=await new Blob(y).text();if(/<model\b[^>]*\bunit=["'](?!millimeter)/i.test(b))throw Error("3MF muss Millimeter verwenden.");for(let w of b.matchAll(/\btransform=["']([^"']+)/g))if(w[1].trim().split(/\s+/).map(Number).slice(0,9).join()!=="1,0,0,0,1,0,0,0,1")throw Error("Bitte ohne Drehung oder Skalierung als STL exportieren.");for(let w of b.matchAll(/<mesh\b[^>]*>([\s\S]*?)<\/mesh>/gi))o.push(w[1])}if(o.length!==1)throw Error("Bitte ein einzelnes Netz als STL oder 3MF wählen.");const c=[],d=[];function u(f,h){let m=f.match(new RegExp("\\b"+h+`\\s*=\\s*["']([^"']+)`));return m?Number(m[1]):NaN}for(let f of o[0].matchAll(/<vertex\s[^>]*>/g))for(let h of["x","y","z"])c.push(u(f[0],h));for(let f of o[0].matchAll(/<triangle\s[^>]*>/g)){if(d.length>=54e5)throw Error("Mehr als 600.000 Dreiecke.");for(let h of["v1","v2","v3"]){let m=3*u(f[0],h);d.push(c[m],c[m+1],c[m+2])}}return d}const $v=2e7,Yv="Die Datei darf höchstens 20 MB groß sein.";async function SR(t){var o,l,c;let e;try{e=new URL(t.trim())}catch{}if((e==null?void 0:e.protocol)!=="https:"||e.username||e.password)throw Error("Bitte einen direkten HTTPS-Link zur Datei einfügen.");const n=await fetch(e,{credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(3e4)});if(!n.ok||!n.body||(o=n.headers.get("content-type"))!=null&&o.includes("text/html"))throw Error("Kein direkter Download. Bitte die Datei lokal auswählen.");const i=n.body.getReader(),r=[];let s=0;for(;;){const{value:d,done:u}=await i.read();if(u)break;if(s+=d.byteLength,s>$v)throw await i.cancel(),Error(Yv);r.push(d)}const a=((c=(l=n.headers.get("content-disposition"))==null?void 0:l.match(/filename="?([^";]+)/i))==null?void 0:c[1])||decodeURIComponent(e.pathname.split("/").pop())||"Druckteil";return new File(r,a)}async function yR(t){if(t.size>$v)throw Error(Yv);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,Math.min(1,e.byteLength))[0]===80&&new Uint8Array(e)[1]===75;let i;if(n)i=new Float32Array(await vR(e));else{if(e.byteLength<84)throw Error("Keine vollständige STL- oder 3MF-Datei.");i=new _R().parse(e).attributes.position.array}if(!i.length||i.length%9||i.length>54e5||!i.every(Number.isFinite))throw Error("Ungültiges oder zu großes Dreiecksnetz.");const r=[1/0,1/0,1/0],s=[-1/0,-1/0,-1/0];i.forEach((l,c)=>{r[c%3]=Math.min(r[c%3],l),s[c%3]=Math.max(s[c%3],l)});const a=s.map((l,c)=>l-r[c]);if(a.some(l=>l<=0))throw Error("Das Modell hat kein Volumen.");i.forEach((l,c)=>{i[c]=l-r[c%3]});const o={id:"print_"+crypto.randomUUID(),name:t.name.replace(/\.(stl|3mf)$/i,"").trim()||"Druckteil",dims:a,mesh:i,pending:!0,shape:null,drop:null,length:null,extra:null};return Mp(o)}function MR(t,e){return t.analysis===2?{...t,mesh:e}:!t.pending&&t.shape==="straight"?{...t,mesh:e}:Mp({...t,mesh:e})}function bo(t,e){return new Promise((n,i)=>{const r=indexedDB.open("marbles-prints",1);r.onupgradeneeded=()=>r.result.createObjectStore("meshes"),r.onerror=()=>i(r.error),r.onsuccess=()=>{const s=r.result,a=s.transaction("meshes",e===void 0?"readonly":"readwrite"),o=a.objectStore("meshes"),l=e===void 0?o.get(t):e===null?o.delete(t):o.put(e,t);a.oncomplete=()=>{s.close(),n(l.result)},a.onabort=()=>{s.close(),i(a.error)}}})}const ah={exit:"Auslauf",lost:"Herausgefallen",timeout:"Zeitlimit",stuck:"Stillstand",blocked:"Einlauf blockiert"},id="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-sm font-bold disabled:opacity-40",ER="px-4 py-2 rounded-full bg-violet-700 text-white text-sm font-bold disabled:opacity-40",Ba=t=>t.toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2}),wR=()=>new Worker(new URL("/marvelous-marbles/assets/physics.worker-BgVcN2GR.js",import.meta.url),{type:"module"});function bR({runs:t,entries:e,exits:n}){if(!t.length)return null;const i=t.filter(s=>s.status==="exit"),r=Object.keys(ah).filter(s=>s!=="exit");return M.jsxs("div",{className:"space-y-3",children:[M.jsxs("div",{className:"flex flex-wrap gap-3 text-sm",children:[M.jsxs("strong",{className:"text-green-800",children:[i.length," von ",t.length," am Auslauf"]}),r.map(s=>M.jsxs("span",{children:[ah[s]," ",t.filter(a=>a.status===s).length]},s))]}),M.jsx("div",{className:"overflow-auto",children:M.jsxs("table",{className:"w-full text-sm text-center",children:[M.jsx("thead",{className:"bg-slate-100",children:M.jsxs("tr",{children:[M.jsx("th",{className:"p-2",children:"Start"}),M.jsx("th",{children:"Läufe"}),n.map((s,a)=>M.jsxs("th",{className:"p-2",children:["A",a+1]},a)),M.jsx("th",{children:"Ø Austritt"}),M.jsx("th",{children:"Ø Laufzeit*"})]})}),M.jsx("tbody",{children:e.map((s,a)=>{const o=i.filter(c=>c.inlet===a),l=(c,d)=>o.length?Ba(o.reduce((u,f)=>u+f[c],0)/o.length)+d:"–";return M.jsxs("tr",{className:"border-b",children:[M.jsxs("th",{className:"p-2 text-green-800",children:["E",a+1]}),M.jsx("td",{children:t.filter(c=>c.inlet===a).length}),n.map((c,d)=>M.jsx("td",{className:"text-blue-800",children:o.filter(u=>u.outlet===d).length},d)),M.jsx("td",{children:l("final"," m/s")}),M.jsx("td",{children:l("duration"," s")})]},a)})})]})}),M.jsx("p",{className:"text-xs text-slate-500",children:"* Mittelwerte nur für erreichte Ausläufe. Die Tabelle zählt beobachtete Durchläufe. Ein leerer Auslauf kann bei anderen Startbedingungen erreichbar sein."})]})}function TR({model:t,cacheKey:e,active:n,automatic:i,done:r,halt:s}){const[a,o]=me.useState(0),[l,c]=me.useState(.45),[d,u]=me.useState(.25),[f,h]=me.useState(!1),[m,S]=me.useState(0),[g,p]=me.useState(null),[x,_]=me.useState(!1),[y,b]=me.useState([]),[w,v]=me.useState(!1),[E,P]=me.useState(!1),[A,N]=me.useState(""),C=me.useRef(null),I=me.useRef(!1),O=t.sockets.filter($=>$.role==="in"),H=t.sockets.filter($=>$.role==="out"),F=O.length*100,z=me.useCallback(()=>{I.current=!0,h(!1)},[]);me.useEffect(()=>{let $=!0,te,re=[];function X(ie){$&&(N(ie),v(!1),_(!1),P(!1),s(),te==null||te.terminate())}async function se(){try{re=await bo(e)||[]}catch{re=[]}if($){if(b([...re]),re.length===F&&!n){r();return}te=wR(),C.current=te,te.onerror=()=>X("Physik konnte nicht geladen werden. Bitte aktualisiere die Seite."),te.onmessage=({data:ie})=>{$&&(ie.type==="ready"&&(P(!0),i&&re.length<F?(te.postMessage({type:"batch",index:re.length}),v(!0)):i&&r()),ie.type==="error"&&X(ie.message||"Berechnung fehlgeschlagen."),ie.type==="shot"&&(p(ie.result),_(!1),I.current=!1,h(ie.result.trace.length>0)),ie.type==="trial"&&ie.index===re.length+1&&(re.push(ie.result),b([...re]),re.length%5===0&&bo(e,[...re]).catch(()=>{$&&N("Ergebnisse konnten nur für diese Sitzung gespeichert werden.")}),re.length===F&&(v(!1),r())))},te.postMessage({type:"init",model:t})}}return se().catch(ie=>X(ie.message)),()=>{$=!1,te==null||te.terminate()}},[e,t]);function B(){h(!1),_(!0),p(null),C.current.postMessage({type:"shot",inlet:a,speed:l})}function V(){C.current.postMessage({type:w?"pause":"batch",index:y.length}),v(!w),w&&s()}function W(){h(!1),I.current=!1,S($=>$+1)}return n?M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:"grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]",children:[M.jsxs("div",{children:[M.jsx(jv,{model:t,inlet:a,trace:g==null?void 0:g.trace,playing:f,rate:d,reset:m,onFinish:z}),M.jsxs("p",{className:"text-xs mt-2 text-slate-500",children:["Ziehen zum Drehen · Scrollen zum Zoomen · ",M.jsx("b",{className:"text-green-800",children:"E Eingang"})," · ",M.jsx("b",{className:"text-blue-800",children:"A Ausgang"})]})]}),M.jsxs("div",{className:"space-y-4 text-sm",children:[M.jsx("h3",{className:"font-bold text-base",children:"Einzelkugel · Ø 24,5 mm"}),M.jsxs("label",{className:"block",children:["Einlauf",M.jsx("select",{className:"w-full p-2 mt-1 border rounded-xl",value:a,disabled:x,onChange:$=>{W(),p(null),o(+$.target.value)},children:O.map(($,te)=>M.jsxs("option",{value:te,children:["E",te+1]},te))})]}),M.jsxs("label",{className:"block",children:["Starttempo · ",M.jsxs("b",{children:[Ba(l)," m/s"]}),M.jsx("input",{className:"block w-full mt-2",type:"range",min:"0",max:"1.5",step:".05",value:l,disabled:x,onChange:$=>{W(),c(+$.target.value),p(null)}})]}),M.jsxs("div",{className:"flex gap-2 flex-wrap",children:[M.jsx("button",{className:ER,disabled:!E||x,onClick:B,children:x?"Berechne …":E?"Kugel starten":"Modell laden …"}),M.jsx("button",{className:id,disabled:!(g!=null&&g.trace.length),onClick:()=>{I.current&&W(),h(!f)},children:f?"Pause":I.current?"Wiederholen":"Weiter"}),M.jsx("button",{className:id,disabled:!g,onClick:W,children:"Zurücksetzen"})]}),M.jsxs("label",{className:"block",children:["Wiedergabe",M.jsx("select",{className:"ml-2 border p-1 rounded",value:d,onChange:$=>u(+$.target.value),children:[.1,.25,.5,1].map($=>M.jsxs("option",{value:$,children:[$.toLocaleString("de-DE"),"×"]},$))})]}),g&&M.jsxs("div",{className:"bg-amber-50 rounded-xl p-3 space-y-1",children:[M.jsxs("b",{children:[ah[g.status]," ",g.outlet>=0?"A"+(g.outlet+1):""]}),M.jsxs("p",{children:["Laufzeit ",Ba(g.duration)," s"]}),M.jsxs("p",{children:["Spitze ",Ba(g.peak)," m/s"]}),g.outlet>=0&&M.jsxs("p",{children:["Austritt ",Ba(g.final)," m/s"]})]})]})]}),A&&M.jsx("p",{role:"alert",className:"text-red-700",children:A}),M.jsxs("div",{className:"border-t pt-4 space-y-3",children:[M.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[M.jsxs("h3",{className:"font-bold",children:["Testreihe · ",y.length," / ",F]}),y.length<F?M.jsx("button",{className:id,disabled:!E,onClick:V,children:w?"Pausieren":y.length?"Test fortsetzen":"Testreihe starten"}):M.jsx("b",{className:"text-green-800",children:"Abgeschlossen"})]}),M.jsx("progress",{className:"w-full accent-violet-600",value:y.length,max:F}),M.jsx("p",{className:"text-xs text-slate-600",children:"100 Läufe pro Einlauf mit 0,20 bis 1,15 m/s und fünf seitlichen Startpositionen. Nach 6 s endet ein Lauf mit Zeitlimit. Große Dateien können mehrere Minuten benötigen. Ergebnisse bleiben auf diesem Gerät."}),M.jsx(bR,{runs:y,entries:O,exits:H})]})]}):w?M.jsxs("div",{className:"rounded-xl bg-violet-50 p-3 text-sm",children:["Druckteiltest im Hintergrund · ",y.length," / ",F," · ",M.jsx("button",{className:"underline",onClick:V,children:"Pausieren"})]}):null}function AR({parts:t,active:e,selected:n,select:i}){var x;const r=me.useMemo(()=>t.filter(_=>_.mesh&&!_.pending&&_.graph),[t]),[s,a]=me.useState([]),[o,l]=me.useState(!1),c=_=>d0+"-"+_.id+"-"+_.graph.ports.map(y=>y.role).join(""),d=r.find(_=>!s.includes(c(_))),u=e&&n?n:(d==null?void 0:d.id)||((x=r[0])==null?void 0:x.id)||"r4",f=r.find(_=>_.id===u),h=f||f0[u]?u:"r4",m=me.useMemo(()=>f?oR(f):Xv(h),[f,h]),S=f?c(f):d0+"-"+h,g=!!f&&!o&&!s.includes(S);me.useEffect(()=>{e&&!n&&i(h)},[e,n,h,i]);const p=M.jsx(TR,{model:m,active:e,automatic:g,cacheKey:S,halt:()=>l(!0),done:()=>a(_=>_.includes(S)?_:[..._,S])},S);return e?M.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-4",children:[M.jsxs("div",{className:"flex gap-3 items-center justify-between flex-wrap",children:[M.jsx("h2",{className:"text-xl font-bold",children:"Physik · Bauteiltest"}),M.jsxs("select",{"aria-label":"Bauteil testen",value:h,onChange:_=>i(_.target.value),className:"border rounded-xl px-3 py-2 max-w-full",children:[r.length>0&&M.jsx("optgroup",{label:"Druckteile",children:r.map(_=>M.jsx("option",{value:_.id,children:_.name},_.id))}),M.jsx("optgroup",{label:"Standardteile",children:Object.entries(f0).map(([_,y])=>M.jsx("option",{value:_,children:y},_))})]})]}),M.jsxs("p",{className:"text-sm text-slate-600",children:[f?"Berechnung am vollständigen Druckmodell.":"Standardteil mit angenähertem Rinnenprofil."," Rapier simuliert Schwerkraft, Rotation und Kontakt. Reibung und Material sind Schätzwerte. Prüfe den Lauf am echten Teil."]}),p,t.length>r.length&&M.jsx("p",{className:"text-xs",children:"Für weitere Druckteile werden ein gespeichertes Modell und erkannte Ein- und Ausläufe benötigt."})]}):g?p:null}function RR({parts:t,save:e,remove:n,test:i,update:r,simulate:s}){const[a,o]=me.useState(""),[l,c]=me.useState(!1),[d,u]=me.useState("");async function f(h){if(l)return;c(!0);const m=[];for(const S of h)try{const g=await yR(S||await SR(a));await bo(g.id,g.mesh).catch(()=>{throw Error("Lokaler Speicher nicht verfügbar oder voll.")}),e(g),S||o("")}catch(g){m.push((S?S.name+" – ":"")+(g instanceof TypeError||g.name==="TimeoutError"?"Download oder Import fehlgeschlagen. Bitte die STL- oder 3MF-Datei lokal auswählen.":g.message))}u(m.join(`
`)),c(!1)}return M.jsxs("section",{className:"bg-white rounded-2xl shadow p-5 space-y-3 text-sm",children:[M.jsx("h3",{className:"font-bold text-base",children:"Eigene Druckteile"}),M.jsxs("form",{className:"flex flex-wrap gap-2",onSubmit:h=>{h.preventDefault(),f([null])},children:[M.jsx("input",{type:"url","aria-label":"Direkter Dateilink",placeholder:"https://…/teil.3mf",className:"border rounded-xl px-3 py-2 flex-1 min-w-0",value:a,required:!0,disabled:l,onChange:h=>o(h.target.value)}),M.jsx("button",{disabled:l||!a.trim(),className:"rounded-full bg-violet-700 text-white disabled:opacity-50 font-bold px-4 py-2",children:"Link importieren"}),M.jsxs("label",{className:"cursor-pointer rounded-full bg-violet-50 text-violet-800 font-bold px-4 py-2 focus-within:ring",children:["Dateien auswählen",M.jsx("input",{type:"file",accept:".stl,.3mf",multiple:!0,disabled:l,className:"sr-only",onChange:h=>{const m=Array.from(h.target.files);h.target.value="",m.length&&f(m)}})]})]}),M.jsx("p",{className:"text-xs text-slate-500",children:"STL oder 3MF · bis 20 MB je Datei · lokal auf diesem Gerät gespeichert"}),l&&M.jsx("p",{role:"status",children:"Teile werden eingelesen …"}),d&&M.jsx("p",{role:"alert",className:"text-red-700 whitespace-pre-line",children:d}),M.jsx("ul",{className:"divide-y","aria-live":"polite",children:t.map(h=>{var m;return M.jsxs("li",{className:"flex flex-wrap items-center gap-3 py-3",children:[M.jsx("strong",{className:"flex-1 break-all",children:h.name}),h.restoreFailed?M.jsx("span",{children:"Datei fehlt · Bitte neu importieren"}):h.dims&&!h.mesh?M.jsx("span",{children:"Analyse läuft …"}):h.pending?M.jsx("span",{className:"text-amber-800",children:"Anschlüsse unklar"}):M.jsx("button",{className:"rounded-full bg-violet-700 text-white px-3 py-2 font-bold",onClick:()=>i(h.id),children:"Einbauen"}),h.graph&&h.mesh&&!h.pending&&M.jsx("button",{className:"rounded-full bg-sky-100 text-sky-900 px-3 py-2 font-bold",onClick:()=>s(h.id),children:"Physik testen"}),M.jsx("button",{disabled:l,className:"text-slate-600 underline",onClick:()=>{n(h.id),bo(h.id,null).catch(()=>{})},children:"Entfernen"}),h.mesh&&((m=h.graph)==null?void 0:m.ports.length)>0&&M.jsxs("details",{className:"basis-full text-xs",children:[M.jsx("summary",{className:"cursor-pointer text-violet-800",children:"Anschlüsse prüfen"}),M.jsx("p",{className:"my-2",children:"Draufsicht mit Ursprung links oben. Wähle je Öffnung die Verwendung. Nur geometrisch verbundene Wege sind möglich."}),h.graph.ports.map(S=>M.jsxs("label",{className:"flex justify-between py-1",children:[["Rechts","Unten","Links","Oben"][S.dir]," · ",S.xy.join(" / ")," · Ebene ",S.level,M.jsxs("select",{className:"border rounded p-1",value:S.role||"off",onChange:g=>r(Kv(h,h.graph.ports.map(p=>p.id===S.id?{...p,role:g.target.value}:p))),children:[M.jsx("option",{value:"off",children:"Unbenutzt"}),M.jsx("option",{value:"in",children:"Einlauf"}),M.jsx("option",{value:"out",children:"Auslauf"})]})]},S.id)),M.jsx("button",{className:"text-violet-800 underline",onClick:()=>r(Mp(h)),children:"Automatisch erkennen"})]})]},h.id)})}),t.some(h=>h.pending)&&M.jsx("p",{className:"text-xs text-slate-600",children:"Bei diesen Teilen ist der Kugelweg noch unklar. Sie bleiben in der Liste und werden bei der Planung ausgelassen."})]})}function CR({rows:t,inv:e,limits:n,onStock:i,onLimits:r,plan:s}){function a(o,l,c){var f;const d=o.inv,u={stock:"Bestand",min:"Minimum",max:"Maximum"}[l];return M.jsx("input",{type:"number",min:"0","aria-label":u+" "+o.name,className:"w-full border rounded-lg p-1 text-center text-sm",placeholder:String(c),value:l==="stock"?e[d]??0:((f=n[d])==null?void 0:f[l])??"",onChange:h=>{const m=h.target.value===""?void 0:Number(h.target.value);l==="stock"?i({...e,[d]:m??0}):r({...n,[d]:{...n[d],[l]:m}})}})}return M.jsxs(M.Fragment,{children:[M.jsx("h3",{className:"font-bold",children:"Welche Teile sollen in die Bahn?"}),M.jsx("p",{className:"text-sm text-slate-600 my-2",children:"Minimum 1 macht ein Teil zur Pflicht. Maximum 0 schließt es aus. Leere Felder lassen den ganzen Bestand zu. Stützen sind geschätzt und werden nur bei einer Vorgabe begrenzt. Die Regeln gelten für neu berechnete Bahnen."}),M.jsx("button",{className:"text-sm text-sky-700 mb-3",onClick:()=>r({}),children:"Alle Mengenvorgaben löschen"}),M.jsxs("div",{className:"grid gap-x-2 gap-y-3 items-center text-xs",style:{gridTemplateColumns:"minmax(0,1fr) repeat(3, minmax(44px, 13%)) 12%"},children:[M.jsx("b",{children:"Bauteil"}),M.jsx("b",{children:"Bestand"}),M.jsx("b",{children:"Min."}),M.jsx("b",{children:"Max."}),M.jsx("b",{children:"Plan"}),t.map(o=>{var d,u;const l=o.inv,c=l==="bricks"?s.bricks:l==="kugeln"?1:l==="tunnel"?s.tun:((d=s.used)==null?void 0:d[l])||0;return M.jsxs(ES.Fragment,{children:[M.jsxs("div",{className:"break-words",children:[M.jsx("span",{style:{color:o.color},children:"● "}),o.name," ",!l.startsWith("print_")&&o.size,((u=n[l])==null?void 0:u.min)>0&&M.jsx("strong",{className:"block text-violet-700",children:"Pflicht"})]}),a(o,"stock",0),a(o,"min",0),a(o,"max",l==="bricks"?"≈":e[l]||0),M.jsx("strong",{className:"text-center",children:s.ok?c:"–"})]},l)})]}),s.error&&M.jsx("p",{role:"alert",className:"mt-4 text-red-700",children:s.error})]})}const p0=200,m0=100,PR=["start","end"],NR=Object.keys(qr),DR={o:0,ost:0,e:0,east:0,0:0,s:1,süd:1,sued:1,south:1,1:1,w:2,west:2,2:2,n:3,nord:3,north:3,3:3},qv=t=>{const e=lf.find(n=>n.inv===t);return e?e.name:t},oh=t=>typeof t=="number"&&Number.isFinite(t),Zv=(t,e)=>!!t&&!!e&&Math.abs(t[0]-e[0])<1e-6&&Math.abs(t[1]-e[1])<1e-6,rd=t=>String(t).split(/[\s,]+/).filter(Boolean);function LR(t){const e=[],n=[],i={id:"",name:"",desc:"",set:"",start:null,sequence:[],tunnels:[]};let r=null;const s=(c,d)=>{for(const u of rd(c)){const f=u.match(/^([A-Za-z0-9]+)(?:\*(\d+))?$/);if(!f){e.push(`Zeile ${d}: „${u}“ ist kein gültiges Teilstück (Beispiel: s8 oder c4r*2).`);continue}const h=f[2]?Number(f[2]):1;if(h<1||h>99){e.push(`Zeile ${d}: „${u}“ – die Anzahl nach * muss zwischen 1 und 99 liegen.`);continue}for(let m=0;m<h;m++)i.sequence.push(f[1])}},a=(c,d)=>{for(const u of rd(c)){const f=Number(u);if(!Number.isInteger(f)||f<1){e.push(`Zeile ${d}: „${u}“ ist kein Tunnel-Index (gezählt ab Teil 1).`);continue}i.tunnels.push(f-1)}},o=(c,d)=>{const u=rd(c);if(u.length!==4){e.push(`Zeile ${d}: „start:“ braucht vier Werte (Spalte Reihe Richtung Start-Ebene), z. B. „start: 0 0 ost 7“.`);return}const f=Number(u[0]),h=Number(u[1]),m=Number(u[3]),S=DR[u[2].toLowerCase()];if(!Number.isInteger(f)||!Number.isInteger(h)){e.push(`Zeile ${d}: Spalte und Reihe müssen ganze Zahlen sein.`);return}if(S==null){e.push(`Zeile ${d}: Richtung „${u[2]}“ ist unbekannt (o/ost, s/süd, w/west, n/nord oder 0–3).`);return}if(!Number.isInteger(m)||m<0){e.push(`Zeile ${d}: Die Start-Ebene muss eine ganze Zahl ab 0 sein.`);return}i.start=[f,h,S,m]};String(t||"").split(/\r?\n/).forEach((c,d)=>{const u=d+1,f=c.replace(/#.*$/,"").trim();if(!f)return;const h=f.match(/^([^\s:]+)\s*:\s*(.*)$/);if(h){const m=h[1].toLowerCase(),S=h[2].trim();r=null,m==="id"?i.id=S:m==="name"?i.name=S:m==="desc"||m==="beschreibung"?i.desc=S:m==="set"?i.set=S:m==="start"?(o(S,u),r="start"):m==="teile"||m==="strecke"||m==="sequenz"?(r="teile",s(S,u)):m==="tunnel"||m==="tunnels"?(r="tunnel",a(S,u)):e.push(`Zeile ${u}: unbekannter Schlüssel „${h[1]}“ (erlaubt: id, name, beschreibung, set, start, teile, tunnel).`);return}r==="teile"?s(f,u):r==="tunnel"?a(f,u):r==="start"?o(f,u):e.push(`Zeile ${u}: „${f}“ steht ohne Schlüssel da – erwartet wird z. B. „teile: …“.`)}),i.id||e.push("Es fehlt die Kennung („id: …“)."),i.name||e.push("Es fehlt der Anzeigename („name: …“)."),i.set||e.push(`Es fehlt das Set („set: …“, bekannt: ${Object.keys(tn).join(", ")}).`),i.start||e.push("Es fehlt die Startposition („start: Spalte Reihe Richtung Ebene“)."),i.sequence.length||e.push("Es fehlt die Teilefolge („teile: start … end“)."),i.desc||n.push("Ohne Beschreibung („beschreibung: …“) bleibt die Modellkarte leer.");const l=Jv(i);return{ok:!e.length&&l.ok,model:i,trace:l,errors:[...e,...l.errors],warnings:[...n,...l.warnings]}}function Jv(t){const e=[],n=[],i={ok:!1,errors:e,warnings:n,pieces:[],used:{},maxFlat:0,maxFlatRun:0,crossings:0,travel:0,drops:0},r=Array.isArray(t&&t.sequence)?t.sequence:[],s=t&&tn[t.set];s||e.push(`Das Set „${t&&t.set}“ ist unbekannt.`);const a=s?s.inv:{},o=t&&t.start,l=Array.isArray(o)&&o.length===4&&o.every(oh)&&Number.isInteger(o[3])&&o[3]>=0;if(l||e.push("Die Startposition fehlt oder ist unvollständig (Spalte, Reihe, Richtung, Start-Ebene)."),!r.length)return e.push("Die Teilefolge ist leer."),i;const c=[...new Set(r.filter(N=>!qr[N]))];for(const N of c)e.push(`Unbekanntes Teil „${N}“ (bekannt: ${NR.join(", ")}).`);if(c.length||(r[0]!=="start"&&e.push(`Die Folge muss mit dem Startstück beginnen, Teil 1 ist aber „${r[0]}“.`),r[r.length-1]!=="end"&&e.push(`Die Folge muss mit dem Zielstück enden, das letzte Teil ist aber „${r[r.length-1]}“.`),r.forEach((N,C)=>{PR.includes(N)&&!(N==="start"&&C===0||N==="end"&&C===r.length-1)&&e.push(`Teil ${C+1}: „${N}“ darf nur als erstes (start) bzw. letztes (end) Teil stehen.`)}),e.length||!l))return i;const d=new Map,u={},f=[];let h=o[0]+m0,m=o[1]+m0,S=o[2],g=o[3];const p=g;let x=0,_=0,y=0,b=0,w=0,v=null;for(let N=0;N<r.length;N++){const C=r[N],I=qr[C],O=Vr(I,h,m,S,g,d,p0,p0);if(!O){const H=g-I.drop<0?`sie rutscht unter Ebene 0 (Ebene ${g}, Rutsche senkt um 1)`:"sie kollidiert mit einem anderen Teil oder verlässt das Raster";return e.push(`Teil ${N+1} (${I.name}, „${C}“): passt nicht – ${H}. Vorherige Teile: ${r.slice(0,N).join(" ")}`),{...i,pieces:f,used:u}}N>0&&!Zv(en([0,.5],S,[h,m]),v)&&e.push(`Teil ${N+1} (${I.name}): Der Laufkanal schließt nicht an Teil ${N} an – dort endet der Kanal nicht am Einstieg dieses Teils.`),N<r.length-1&&!I.exit&&e.push(`Teil ${N+1} (${I.name}): hat keinen Ausgang, die Folge kann nicht weitergehen.`);for(const H of O.cells){let F=d.get(H);F||d.set(H,F=new Set);for(const z of O.levels)F.add(z)}if(u[I.inv||"terminal"]=(u[I.inv||"terminal"]||0)+1,f.push({k:C,ox:h,oy:m,dir:S,level:g,drop:I.drop,len:I.len,crossing:O.crossing,def:I,cells:O.cells.map(H=>H.split(",").map(Number))}),b+=O.crossing,_=Math.max(_,x),x=I.drop?0:x+I.len,I.drop&&y++,w+=I.len,g-=I.drop,I.exit){const H=en([I.exit[0],I.exit[1]],S,[h,m]),F=ip(S,I.exit[2]);v=en([0,.5],F,H),h=H[0],m=H[1],S=F}else v=null}g!==0&&e.push(g>0?`Die Bahn endet auf Ebene ${g} statt auf 0: Bei Start-Ebene ${p} fehlen ${g} Rutsche(n).`:`Die Bahn rutscht unter Ebene 0 (Ende auf Ebene ${g}).`),p===0&&n.push("Start-Ebene 0: Ohne Gefälle rollt die Kugel nicht von selbst."),p>20&&n.push(`Höchster Turm: ${p} Bausteine (rund ${Math.round(p*1.9)} cm) – baut ihn an eine Wand und mit breiten Stützen.`);for(const N of Object.keys(u)){const C=u[N],I=a[N]||0;C>I&&e.push(`Bestand: ${C}× ${qv(N)} nötig, im Set „${t.set}“ sind nur ${I}.`)}const E=Math.max(_,x);E>40?n.push(`${Math.round(E)} Noppen ohne Gefälle am Stück (rund ${Math.round(E*1.6)} cm): Die Kugel wird dort sehr langsam, besser eine zusätzliche Rutsche einbauen.`):E>24&&n.push(`${Math.round(E)} Noppen ohne Gefälle am Stück: Die Kugel wird dort sichtbar langsamer.`);const P=Array.isArray(t.tunnels)?t.tunnels:[],A=new Set;for(const N of P){if(!Number.isInteger(N)||N<0||N>=f.length){e.push(`Tunnel-Index ${N+1}: Es gibt nur ${f.length} Teile.`);continue}if(A.has(N)){n.push(`Tunnel-Index ${N+1} ist doppelt angegeben.`);continue}A.add(N);const C=f[N];C.def.tun||e.push(`Tunnel-Index ${N+1} (${C.def.name}): Auf dieses Teil passt kein Tunneldach – nur mittlere/lange Bahnen und Rutschen.`)}return A.size>(a.tunnel||0)&&e.push(`Bestand: ${A.size} Tunneldächer eingeplant, im Set „${t.set}“ sind nur ${a.tunnel||0}.`),A.size>0&&A.size<2&&f.length>20&&n.push("Nur ein Tunneldach auf dieser langen Bahn – es gäbe mehr Spannung."),{ok:!e.length,errors:e,warnings:n,pieces:f,used:u,startLevel:p,maxFlat:_,maxFlatRun:E,crossings:b,travel:w,drops:y,occupancy:d}}function IR(t,e){const n=[],i=[],r=u=>({ok:!n.length,errors:n,warnings:i,...u});if(!t||!t.ok)return n.push(t&&t.error||"Der Plan ist unvollständig."),r({});const s=t.pieces||[];if(!s.length)return n.push("Der Plan enthält keine Teile."),r({});s[0].k!=="start"&&n.push(`Der Plan beginnt mit „${s[0].k}“ statt mit dem Startstück.`),s[s.length-1].k!=="end"&&n.push(`Der Plan endet mit „${s[s.length-1].k}“ statt mit dem Zielstück.`);let a=t.startLevel;for(let u=0;u<s.length;u++){const f=s[u],h=qr[f.k];if(!h){n.push(`Teil ${u+1}: unbekanntes Teil „${f.k}“.`);continue}f.level!==a&&n.push(`Teil ${u+1} (${h.name}): liegt auf Ebene ${f.level}, erwartet war ${a}.`),f.drop!==h.drop&&n.push(`Teil ${u+1} (${h.name}): Gefälle ${f.drop} passt nicht zum Katalog (${h.drop}).`),(!oh(f.ox)||!oh(f.oy))&&n.push(`Teil ${u+1} (${h.name}): Position fehlt.`),a-=f.drop;const m=s[u+1];m&&(f.exitPt?Zv(f.exitPt,m.entry)||n.push(`Teil ${u+1} → ${u+2}: Der Laufkanal hat eine Lücke (Ausgang trifft den Einstieg nicht).`):n.push(`Teil ${u+1} (${h.name}): Ausgang fehlt, obwohl Teil ${u+2} folgt.`),Math.abs(f.level-m.level)>1&&n.push(`Teil ${u+1} → ${u+2}: Ebenensprung von ${f.level} auf ${m.level}.`))}a!==0&&n.push(`Der Plan endet auf Ebene ${a} statt auf 0.`);const o=t.profile||[];(!o.length||o[o.length-1][1]!==0)&&n.push("Das Höhenprofil endet nicht auf Ebene 0.");for(let u=1;u<o.length;u++)if(o[u][1]>o[u-1][1]){n.push("Das Höhenprofil steigt an – die Kugel müsste bergauf.");break}const l=t.bbox||[0,0,0,0];l[2]>0&&l[3]>0||n.push("Die Bounding-Box der Bahn ist leer.");for(const u of s)if(u.bx<l[0]-1e-6||u.by<l[1]-1e-6||u.bx+u.bw>l[0]+l[2]+1e-6||u.by+u.bh>l[1]+l[3]+1e-6){n.push(`Teil „${u.k}“ liegt außerhalb der Bounding-Box.`);break}const c=t.stats||{};if(c.trackUsed!==s.length-2&&n.push(`Statistik: ${c.trackUsed} Bahnelemente gezählt, ${s.length-2} im Plan.`),c.crossings!==s.filter(u=>u.crossing).length&&n.push("Statistik: Die Zahl der Über-/Unterführungen passt nicht zum Plan."),t.travel>0||n.push("Die Kugel hätte keine Strecke zu rollen."),!Array.isArray(t.towers))n.push("Die Stütztürme fehlen im Plan.");else for(const u of t.towers)u.h>0||n.push("Ein Stützturm hat die Höhe 0."),Array.isArray(u.cell)||n.push("Ein Stützturm hat keine Position.");const d=e||(t.set&&tn[t.set]?tn[t.set].inv:null);if(d){for(const u of Object.keys(t.used||{}))(t.used[u]||0)>(d[u]||0)&&n.push(`Bestand: ${t.used[u]}× ${qv(u)} im Plan, nur ${d[u]||0} im Set.`);(t.tun||0)>(d.tunnel||0)&&n.push(`Bestand: ${t.tun} Tunneldächer, nur ${d.tunnel||0} im Set.`)}return t.maxFlat>40?i.push(`Lange Flachstrecke (${Math.round(t.maxFlat)} Noppen) – die Kugel wird dort sehr langsam.`):t.maxFlat>24&&i.push(`Flachstrecke von ${Math.round(t.maxFlat)} Noppen – die Kugel wird dort langsamer.`),r({})}const UR=[`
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
`],FR=[{id:"erste-runde",name:"Erste Runde",desc:"Kleine Treppen-Bahn für den Anfang: zwei Rutschen, vier Kurven, ganz ohne Kreuzungen.",set:"mini45",start:[0,0,0,2],sequence:["start","s2","c2r","r2","c2l","s2","c2r","r2","c2l","end"],tunnels:[]},{id:"schlangenweg",name:"Schlangenweg",desc:"Schlängelt sich über drei Ebenen, mit großer Kehre und weiten Kurven.",set:"basis123",start:[0,0,0,3],sequence:["start","s4","c4r","r4","c4l","s2","w6","r4","c4l","s2","r2","c2r","s2","end"],tunnels:[3,7]},{id:"wilde-achterbahn",name:"Wilde Achterbahn",desc:"Vier Ebenen, Wenderutsche und mehrere Über-/Unterführungen – hier kreuzt sich die Bahn selbst!",set:"maxi213",start:[0,0,0,4],sequence:["start","s8","cr4r","s4","wr6","r4","c4r","s2","cr4l","s2","end"],tunnels:[1]},{id:"tunnel-strecke",name:"Tunnel-Strecke",desc:"Lange Geraden, drei Tunnel und ein Kreuzungs-Teil: Zum Schluss fährt die Kugel unter der Start-Geraden hindurch!",set:"maxi213",start:[0,0,0,3],sequence:["start","s8","x2","r4","c4r","s4","r2","c2r","s4","r4","c2r","s2","s8","c2l","s2","end"],tunnels:[1,5,9]},{id:"mega-wirbel",name:"Mega-Wirbel",desc:"Fünf Ebenen spiralförmig ineinander: Die Bahn windet sich um sich selbst nach unten.",set:"mega585",start:[0,0,0,5],sequence:["start","s8","c4r","r4","c4r","r4","c4r","r4","c4r","r2","c2r","r2","c2l","s2","end"],tunnels:[1]}];function kR(){return UR.map((t,e)=>{const n=LR(t),i={...n.model,parsed:n};return n.ok||(i.id=i.id||"bahn-"+(e+1),i.name=i.name||"Bahn "+(e+1),i.desc=i.desc||"Diese Bahn konnte nicht gelesen werden.",i.set=tn[i.set]?i.set:"mega585"),i})}const OR=[...FR,...kR()];function BR(t){if(t.parsed&&!t.parsed.ok)return{error:"Bahn-Notation: "+t.parsed.errors.join(" ")};const e=tn[t.set];if(!e)return{error:"Modell „"+t.name+"“: Das Set „"+t.set+"“ ist unbekannt."};const n=e.inv,i=Jv(t);if(!i.ok)return{error:"Modell „"+t.name+"“: "+i.errors.join(" ")};const r=B_(z_(t.id)),s=H_({pieces:i.pieces,used:i.used,occ:i.occupancy,maxFlat:i.maxFlat,startLevel:i.startLevel},n,r,t.tunnels);s.name=t.name;const a=s.bbox[0],o=s.bbox[1],l=d=>[d[0]-a,d[1]-o];for(const d of s.pieces)d.ox-=a,d.oy-=o,d.entry=l(d.entry),d.exitPt&&(d.exitPt=l(d.exitPt)),d.chan=d.chan.map(l),d.path=d.path.map(u=>u.line?{line:[l(u.line[0]),l(u.line[1])]}:{arc:{c:l(u.arc.c),r:u.arc.r,a0:u.arc.a0,a1:u.arc.a1}}),d.cells=d.cells.map(l),d.bx-=a,d.by-=o;for(const d of s.towers)d.cell=l(d.cell);s.bbox=[0,0,s.bbox[2],s.bbox[3]];const c=IR(s,n);return c.ok?(s.checks={ok:c.ok,errors:c.errors,warnings:c.warnings},s.isModel=!0,s.modelId=t.id,s.modelDesc=t.desc,s.set=t.set,s):{error:"Modell „"+t.name+"“ ist nicht baubar: "+c.errors.join(" ")}}const Zt=Wi/ft,Er=Fn/ft,ql=Zt,g0=.24,x0=.17,Zl=ih/(2*ft),_0=.9,sd=Zt-.04,To=new j(0,0,1),Qv=(t,e,n)=>Math.max(e,Math.min(n,t));function zR(t){const e=[],n=[0];let i=0;const r=(o,l)=>{if(e.length){const c=e[e.length-1],d=Math.hypot(o-c[0],l-c[1]);if(d<1e-6)return;i+=d}e.push([o,l]),n.push(i)};for(const o of t.path||[])if(o.line){const l=o.line[0],c=o.line[1],d=Math.hypot(c[0]-l[0],c[1]-l[1]),u=Math.max(1,Math.ceil(d/.4));for(let f=e.length?1:0;f<=u;f++)r(l[0]+(c[0]-l[0])*f/u,l[1]+(c[1]-l[1])*f/u)}else if(o.arc){const{c:l,r:c,a0:d,a1:u}=o.arc,f=Math.abs(u-d),h=Math.max(4,Math.ceil(f/5)),m=Math.PI/180;for(let S=e.length?1:0;S<=h;S++){const g=(d+(u-d)*S/h)*m;r(l[0]+Math.cos(g)*c,l[1]+Math.sin(g)*c)}}const s=t.level*Zt+Er,a=e.map((o,l)=>{const c=i>0?n[l]/i:0;return{p:new j(o[0],o[1],s-t.drop*c*Zt),t:null}});for(let o=0;o<a.length;o++){const l=a[Math.max(0,o-1)],c=a[Math.min(a.length-1,o+1)];a[o].t=c.p.clone().sub(l.p).normalize()}return{pts:a,total:i}}function HR(){return Wv().map(([t,e])=>[t/ft,e/ft])}function GR(t,e){const n=[],i=[],r=t.length,s=e.length;for(let l=0;l<r;l++){const c=t[l],d=new j().crossVectors(To,c.t).normalize();for(let u=0;u<s;u++){const f=c.p.clone().addScaledVector(d,e[u][0]).addScaledVector(To,e[u][1]);n.push(f.x,f.y,f.z)}}for(let l=0;l<r-1;l++)for(let c=0;c<s;c++){const d=l*s+c,u=l*s+(c+1)%s,f=(l+1)*s+(c+1)%s,h=(l+1)*s+c;i.push(d,u,f,d,f,h)}const a=e.map(l=>new ke(l[0],l[1])),o=gp.triangulateShape(a,[]);for(const l of o)i.push(l[0],l[2],l[1]),i.push((r-1)*s+l[0],(r-1)*s+l[1],(r-1)*s+l[2]);return{positions:n,indices:i}}function eS(t,e){const{positions:n,indices:i}=GR(t,e),r=new hn;return r.setAttribute("position",new Ft(n,3)),r.setIndex(i),r.computeVertexNormals(),r}function v0(t,e,n){const r=Qv(n/(e||1),0,1)*(t.length-1),s=Math.min(t.length-2,Math.floor(r)),a=r-s,o=t[s],l=t[s+1];return{p:o.p.clone().lerp(l.p,a),t:o.t.clone().lerp(l.t,a).normalize()}}function VR(){const t=new Zs(g0,g0,x0,14);return t.translate(0,0,x0/2),t.rotateX(Math.PI/2),t}const tS=VR();function Ep(t,e,n,i,r){const s=new vt(tS,r);s.position.set(e,n,i),s.castShadow=!0,t.add(s)}function WR(t,e,n,i){const r=new wi,s=Math.min(1.05,n/3),a=n/2-s,o=n/2+s,l=10,c=[];for(let p=0;p<=l;p++){const x=v0(e,n,a+(o-a)*(p/l));c.push({p:x.p.clone().addScaledVector(To,.1),t:x.t})}const d=ql-Er-.06,u=d+1.18,f=14/ft,h=14/ft,m=[[-1,u],[1,u],[1,d],[f,d]];for(let p=0;p<=8;p++){const x=p/8*Math.PI;m.push([Math.cos(x)*f,d+Math.sin(x)*h])}m.push([-1,d]);const S=eS(c,m),g=new vt(S,i);g.castShadow=!0,g.receiveShadow=!0,r.add(g);for(const p of[.18,.5,.82]){const x=v0(e,n,a+(o-a)*p),_=new j().crossVectors(To,x.t).normalize();for(const y of[-.5,.5])Ep(r,x.p.x+_.x*y,x.p.y+_.y*y,x.p.z+.1+u,i)}return r}function jR(t,e,n){const i=en([3,3],e.dir,[e.ox,e.oy]),r=(e.level-e.drop)*Zt,s=new vt(new hi(1.8,1.8,ql),n);s.position.set(i[0],i[1],r+ql/2),s.castShadow=!0,s.receiveShadow=!0,t.add(s);for(const a of[-.45,.45])for(const o of[-.45,.45])Ep(t,i[0]+a,i[1]+o,r+ql,n)}function XR(t,e){const n=new wi,i=(t.k==="start"?t.level:0)*Zt+Er,r=t.bx+t.bw/2,s=t.by+t.bh/2,a=new vt(new hi(t.bw,t.bh,Er),e);if(a.position.set(r,s,i-Er/2),a.castShadow=!0,a.receiveShadow=!0,n.add(a),t.k==="start"){const o=new vt(new xp(.88,.13,10,24),e);o.rotation.x=Math.PI/2,o.position.set(r,s,i+.42),o.castShadow=!0,n.add(o);const l=new vt(new Zs(.5,.44,.16,20),e);l.position.set(r,s,i+.26),n.add(l)}else{const o=new vt(new Zs(.88,.88,.55,24,1,!0),e);o.position.set(r,s,i+.28+.275),o.castShadow=!0,n.add(o);const l=new vt(new Zs(.88,.88,.1,24),e);l.position.set(r,s,i+.33),l.receiveShadow=!0,n.add(l)}return n}function KR(t,e){const n=new wi,i=t.width||1,r=t.cell[0]+i/2,s=t.cell[1]+i/2;for(let o=0;o<t.h;o++){const l=new vt(new hi(_0*i,_0*i,sd),e);l.position.set(r,s,o*Zt+sd/2),l.castShadow=!0,l.receiveShadow=!0,n.add(l)}const a=t.h*Zt-(Zt-sd);for(const o of[-.22,.22])for(const l of[-.22,.22])Ep(n,r+o*i,s+l*i,a,e);return n}function $R(t){var S,g,p,x;const e=new wi,n=new Mr({color:"#008D36",roughness:.85}),i=(S=t.network)!=null&&S.plates?0:.6,[r,s,a,o]=t.bbox,l=a+2*i,c=o+2*i,d=new vt(new hi(l,c,.35),n);if(d.position.set(r+a/2,s+o/2,-.175),d.receiveShadow=!0,e.add(d),(g=t.network)!=null&&g.plates)for(let _=1;_<t.network.plates;_++){const y=new vt(new hi(.07,o,.02),new Mr({color:"#064e3b"}));y.position.set(20*_,o/2,0),e.add(y)}const u=new Set;if((p=t.network)!=null&&p.plates)for(const _ of t.towers)for(let y=0;y<_.width;y++)for(let b=0;b<_.width;b++)u.add(_.cell[0]+y+","+(_.cell[1]+b));for(const _ of t.pieces){if(_.level-_.drop>0)continue;if((x=t.network)!=null&&x.plates){for(let P=_.bx;P<_.bx+_.bw;P++)for(let A=_.by;A<_.by+_.bh;A++)u.add(P+","+A);continue}const b=_.def.blk[0],w=_.def.blk[1],v=_.def.blk[2],E=_.def.blk[3];for(let P=0;P<v;P++)for(let A=0;A<E;A++){const N=en([b+P,w+A],_.dir,[_.ox,_.oy]);u.add(N[0]+","+N[1])}}const f=[];for(let _=Math.floor(r-i);_<r+a+i;_++)for(let y=Math.floor(s-i);y<s+o+i;y++)u.has(_+","+y)||f.push([_+.5,y+.5]);const h=new h1(tS,n,f.length),m=new gt;return f.forEach((_,y)=>{m.makeTranslation(_[0],_[1],0),h.setMatrixAt(y,m)}),h.castShadow=!0,h.receiveShadow=!0,e.add(h),e}function YR(t,e){const n=e||{},i=new wi,r=[],s=[],a=[];if(i.add($R(t)),n.showTowers!==!1){const o=new Mr({color:"#F4F4F0",roughness:.7});for(const l of t.towers)i.add(KR(l,o))}if(t.pieces.forEach((o,l)=>{const c=o.k==="start"||o.k==="end"?Ec.start:o.def.color||Ec[o.k],d=new Mr({color:c,roughness:.45,metalness:.02}),u=new wi;if(u.userData={index:l,mat:d},o.k==="start"||o.k==="end")u.add(XR(o,d));else if(o.def.shape==="network"){const f=new hn;f.setAttribute("position",new Pn(o.def.mesh,3)),f.computeVertexNormals();const h=new vt(f,d);h.scale.set(1/ft,1/ft,1/ft),h.position.set(o.bx+o.def.offset[0],o.by+o.def.offset[1],(o.base||0)*Zt),u.add(h)}else{const{pts:f,total:h}=zR(o);let m;o.def.mesh?(m=new hn,m.setAttribute("position",new Pn(o.def.mesh.slice(),3)),o.def.offset&&(m.scale(1/ft,1/ft,1/ft),m.rotateZ(-o.def.forward*Math.PI/2),m.translate(o.def.offset[0],o.def.offset[1],-o.drop*Zt)),o.def.offset||m.scale(1,1,Zt),m.rotateZ(o.dir*Math.PI/2),m.translate(o.ox,o.oy,o.level*Zt),m.computeVertexNormals()):m=eS(f,HR());const S=new vt(m,d);if(S.castShadow=!0,S.receiveShadow=!0,u.add(S),!o.def.mesh&&(o.k==="w6"||o.k==="wr6"||o.def.shape==="w6")&&jR(u,o,d),o.def.cross)for(const p of[[1,0],[1,2]]){const x=en(p,o.dir,[o.ox,o.oy]),_=o.level*Zt+Er,y=new vt(new hi(1.55,.3,.05),d);y.position.set(x[0],x[1],_+.02),y.rotation.z=Math.atan2(go[o.dir][1],go[o.dir][0]),u.add(y)}if(o.tunnel){const p=new Mr({color:"#607D8B",roughness:.55});u.add(WR(o,f,h,p))}const g=Math.max(1,Math.floor(f.length/24));for(let p=0;p<f.length;p+=g){const x=f[p].p.clone().addScaledVector(To,Zl),_=s[s.length-1];(!_||_.x!==x.x||_.y!==x.y||_.z!==x.z)&&(s.push(x),a.push(l))}}if(o.k==="start"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,o.level*Zt+Er+Zl);s.push(f,f.clone().add(new j(.9*mo[o.dir][0],.9*mo[o.dir][1],0))),a.push(l,l)}if(o.k==="end"){const f=new j(o.bx+o.bw/2,o.by+o.bh/2,Er+Zl);s.push(f),a.push(l)}i.add(u),r.push(u)}),t.network){const o=t.network.edges[n.routeIndex]||t.network.edges[0],l=t.pieces.findIndex(h=>h.def.shape==="network"),c=t.pieces[l],d=[],u=[],f=h=>a.forEach((m,S)=>{h(t.pieces[m])&&(d.push(s[S]),u.push(m))});f(h=>h.inlet===o.inlet);for(const[h,m,S]of o.path)d.push(new j(h+c.bx,m+c.by,S/ft+(c.base||0)*Zt)),u.push(l);return f(h=>h.outlet===o.outlet),{root:i,pieceGroups:r,marblePts:d,marbleIdx:u}}return{root:i,pieceGroups:r,marblePts:s,marbleIdx:a}}function qR(t){const e=[0];for(let i=1;i<t.length;i++)e.push(e[i-1]+t[i].distanceTo(t[i-1]));return{total:e[e.length-1]||1,cum:e,posAt(i){const r=Qv(i,0,this.total);let s=1;for(;s<e.length-1&&e[s]<r;)s++;const a=e[s]-e[s-1]||1,o=(r-e[s-1])/a;return new j().lerpVectors(t[s-1],t[s],o)}}}const ad=(t,e,n)=>Math.max(e,Math.min(n,t));function od({plan:t,routeIndex:e=0,az:n=0,el:i=28,zoom:r=1,marble:s=!0,showTowers:a=!0,upto:o,hl:l,mini:c=!1}){const d=me.useRef(null),u=me.useRef({}).current;me.useEffect(()=>{const h=d.current;if(!h)return;const m=new Gv({antialias:!0});m.setPixelRatio(Math.min(window.devicePixelRatio,2)),m.shadowMap.enabled=!0,m.shadowMap.type=G_,m.outputColorSpace=Mn,h.appendChild(m.domElement);const S=new hv;S.background=new $e("#F2F7FA"),S.fog=new pp("#F2F7FA",90,220);const g=new Kn(42,1,.1,500),p=new Av("#dfeaf5","#cbb9a4",1.05);S.add(p);const x=new th("#fff4e0",1.5);x.position.set(18,26,12),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.camera.near=1,x.shadow.camera.far=140;const _=34;x.shadow.camera.left=-_,x.shadow.camera.right=_,x.shadow.camera.top=_,x.shadow.camera.bottom=-_,x.shadow.bias=-4e-4,S.add(x);const y=new th("#cfe3ff",.45);y.position.set(-14,18,-10),S.add(y);const b=new vt(new Yc(Zl,24,18),new Mr({color:"#33424E",roughness:.25,metalness:.15}));b.castShadow=!0,b.visible=!1,S.add(b),Object.assign(u,{renderer:m,scene:S,camera:g,marbleMesh:b,group:null,track:null,dist:0,speed:5.5,center:null,baseDist:40});const w=()=>{const N=h.clientWidth,C=h.clientHeight||400;N&&(m.setSize(N,C),g.aspect=N/C,g.updateProjectionMatrix())},v=new ResizeObserver(w);v.observe(h),w();let E=0;const P=new K1,A=()=>{E=requestAnimationFrame(A);const N=Math.min(P.getDelta(),.05);u.track&&b.visible&&(u.dist=(u.dist+u.speed*N)%Math.max(u.builtDist||u.track.total,.001),b.position.copy(u.track.posAt(u.dist))),m.render(S,g)};return A(),()=>{cancelAnimationFrame(E),v.disconnect(),u.group&&S0(u.group),m.dispose(),h.removeChild(m.domElement),u.group=null,u.center=null}},[u]),me.useEffect(()=>{if(!t||!t.ok||!u.scene)return;u.group&&(u.scene.remove(u.group),S0(u.group));const h=YR(t,{showTowers:a,routeIndex:e});h.root.rotation.x=-Math.PI/2,u.scene.add(h.root),u.group=h.root,u.pieceGroups=h.pieceGroups;const m=h.marblePts.map(_=>new j(_.x,_.y,_.z).applyAxisAngle(new j(1,0,0),-Math.PI/2));u.track=qR(m),u.marbleIdx=h.marbleIdx,u.dist=0,u.builtDist=u.track.total;const[S,g,p,x]=t.bbox;u.center=new j(S+p/2,t.startLevel*Zt/2,g+x/2).applyAxisAngle(new j(1,0,0),-Math.PI/2),u.baseDist=Math.max(p,x,t.startLevel*Zt)*1.55+6},[t,a,u,e]);const f=h=>{if(!u.track||!u.marbleIdx)return 1/0;if(h==null)return u.track.total;let m=0;for(let S=0;S<u.marbleIdx.length;S++)u.marbleIdx[S]<=h&&(m=u.track.cum[S]);return m};return me.useEffect(()=>{if(!u.center||!u.camera)return;const h=u.center,m=u.baseDist*ad(r,.35,3),S=(n%(2*Math.PI)+2*Math.PI)%(2*Math.PI),g=ad(i,3,88)*Math.PI/180,p=new j(Math.sin(S)*Math.cos(g),Math.sin(g),Math.cos(S)*Math.cos(g));u.camera.position.copy(h).addScaledVector(p,m),u.camera.up.set(0,1,0),u.camera.lookAt(h)},[n,i,r,t,u]),me.useEffect(()=>{const h=o??1/0;if(u.pieceGroups)for(const m of u.pieceGroups){const S=m.userData.index<=h,g=m.userData.mat;g.transparent=!S||l!=null,g.opacity=S?l!=null&&m.userData.index!==l?.35:1:.1,g.depthWrite=S,l!=null&&m.userData.index===l?(g.emissive=new $e("#FF9800"),g.emissiveIntensity=.45):(g.emissive=new $e("#000000"),g.emissiveIntensity=0),g.needsUpdate=!0}u.track&&t&&(u.builtDist=o==null?u.track.total:f(ad(h,0,t.pieces.length-1)),u.dist=0)},[o,l,t,u]),me.useEffect(()=>{u.marbleMesh&&(u.marbleMesh.visible=!!s&&t&&t.ok&&(o==null||o>=1))},[s,t,o,u]),M.jsx("div",{ref:d,className:"w-full rounded-2xl overflow-hidden border border-slate-200 bg-[#F2F7FA]",style:c?{height:170}:{height:"min(72vh, 620px)",minHeight:320}})}function S0(t){t.traverse(e=>{e.geometry&&e.geometry.dispose&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose&&i.dispose())})}const ZR=t=>{let e="",n=t+1;for(;n>0;)n--,e=String.fromCharCode(65+n%26)+e,n=Math.floor(n/26);return e},y0=t=>"Spalte "+ZR(t[0])+", Reihe "+(t[1]+1),JR=["nach Osten →","nach Süden ↓","nach Westen ←","nach Norden ↑"],ld={anleitung:{label:"🏗️ Anleitung",az:.61,el:28,hint:"Schräge Ansicht wie in der Bauanleitung"},draufsicht:{label:"🗺️ Draufsicht",az:0,el:88,hint:"Von oben, wie ein Bauplan"},vogel:{label:"🦅 Vogelperspektive",az:2.2,el:55,hint:"Steil von oben schräg"},seite:{label:"👀 Seitansicht",az:Math.PI/2,el:8,hint:"Fast auf Augenhöhe"}};function QR({plan:t}){const e=t.profile,n=Math.max(2,t.startLevel),i=o=>8+o/Math.max(1,t.travel)*284,r=o=>82-o/n*70,s=e.map(o=>i(o[0])+","+r(o[1])).join(" "),a="8,84 "+s+" "+i(t.travel)+",84";return M.jsxs("svg",{viewBox:"0 0 300 92",className:"w-full h-auto",children:[M.jsx("rect",{x:0,y:0,width:300,height:92,fill:"transparent"}),M.jsx("polygon",{points:a,fill:"#66BB6A33"}),M.jsx("polyline",{points:s,fill:"none",stroke:"#43A047",strokeWidth:2.2,strokeLinejoin:"round"}),e.filter((o,l)=>l>0&&o[1]<e[l-1][1]).map((o,l)=>M.jsx("circle",{cx:i(o[0]),cy:r(o[1]),r:2.4,fill:"#2E7D32"},l)),[0,...Array(n).keys()].filter((o,l,c)=>c.indexOf(o)===l).map(o=>M.jsx("text",{x:3,y:r(o)+3,fontSize:8,fill:"#78909C",children:o},o)),M.jsxs("text",{x:8,y:10,fontSize:9,fill:"#455A64",fontWeight:"bold",children:["Höhenprofil: Start auf Ebene ",t.startLevel]}),M.jsx("text",{x:292,y:90,fontSize:9,fill:"#455A64",textAnchor:"end",children:"Ziel: Ebene 0"})]})}const cd=({v:t,label:e})=>M.jsxs("span",{className:"whitespace-nowrap",children:[M.jsx("span",{className:"text-amber-500",children:"★".repeat(Math.round(t))}),M.jsx("span",{className:"text-slate-300",children:"★".repeat(5-Math.round(t))}),e?M.jsx("span",{className:"ml-1 text-xs text-slate-500",children:e}):null]}),Wt=({children:t,tone:e})=>M.jsx("span",{className:"inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold "+(e||"bg-slate-100 text-slate-700"),children:t});function eC(){try{const t=localStorage.getItem("hubelino-gen-v1");if(t)return JSON.parse(t)}catch{}return null}function tC(t){try{localStorage.setItem("hubelino-gen-v1",JSON.stringify(t,(e,n)=>e==="mesh"||e==="restoreFailed"?void 0:n))}catch{}}const ud=()=>Math.random().toString(36).slice(2,8);function nC(){var tt,Ce,Fe,D,T,K,oe;const t=me.useMemo(eC,[]),[e,n]=me.useState((t==null?void 0:t.size)||"gross"),[i,r]=me.useState((t==null?void 0:t.style)||"gemischt"),[{counts:s,extras:a},o]=me.useState(()=>$m(t)),l=me.useMemo(()=>rf(s,a),[s,a]);function c(U,Z){o({counts:U,extras:Z}),he(null)}const d={counts:s,extras:a,change:c},[u,f]=me.useState((t==null?void 0:t.parts)||[]),h=me.useMemo(()=>u.filter(U=>!U.pending&&(!U.dims||U.mesh)),[u]),m=[...lf,...h.map(U=>U.shape==="network"?k_(U):O_(U))];me.useEffect(()=>{let U=!0;const Z=u.filter(ae=>!ae.mesh&&ae.dims&&!ae.restoreFailed);if(Z.length)return Promise.all(Z.map(async ae=>{try{const J=await bo(ae.id);if(J)return MR(ae,J)}catch{}return{...ae,restoreFailed:!0}})).then(ae=>{U&&f(J=>J.map(ee=>ae.find(fe=>fe.id===ee.id)||ee))}),()=>{U=!1}},[u]);const[S,g]=me.useState((t==null?void 0:t.limits)||{}),[p,x]=me.useState(!!(t!=null&&t.multi)),_=Object.entries(s).reduce((U,[Z,ae])=>{var J;return U+ae*(((J=tn[Z])==null?void 0:J.plates)||0)},0),[y,b]=me.useState((t==null?void 0:t.seed)||ud()),[w,v]=me.useState(""),[E,P]=me.useState("plan"),[A,N]=me.useState((t==null?void 0:t.marbleOn)!==!1),[C,I]=me.useState((t==null?void 0:t.persp)||((t==null?void 0:t.view)==="2d"?"draufsicht":"anleitung")),[O,H]=me.useState(null),[F,z]=me.useState(null),[B,V]=me.useState(1),[W,$]=me.useState(null),[te,re]=me.useState((t==null?void 0:t.history)||[]),[X,se]=me.useState(""),[ie,he]=me.useState((t==null?void 0:t.modelId)||null),[pe,Re]=me.useState(0),[le,ye]=me.useState(0),Be=ld[C]||ld.anleitung,Qe=O??Be.az,Ge=F??Be.el,St=U=>{I(U),H(null),z(null)},Ke=(U,Z)=>{I(null),H(((Qe+U)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)),z(Math.max(5,Math.min(88,Ge+Z)))};me.useEffect(()=>{tC({size:e,style:i,multi:p,counts:s,extras:a,inv:l,parts:u,limits:S,seed:y,marbleOn:A,persp:C,zoom:B,history:te,modelId:ie})},[e,i,p,s,a,l,u,S,y,A,C,B,te,ie]),me.useEffect(()=>{if(!X)return;const U=setTimeout(()=>se(""),3e3);return()=>clearTimeout(U)},[X]);const[Ht,at]=me.useState(!1),kt=me.useMemo(()=>({size:e,style:i,inv:l,parts:h,limits:S,multi:p,plates:_}),[e,i,l,h,S,p,_]),pt=me.useMemo(()=>{if(u.some(U=>U.dims&&!U.mesh&&!U.restoreFailed))return{error:"Druckteile werden lokal eingelesen …"};if(u.some(U=>{var Z;return(U.pending||U.restoreFailed)&&((Z=S[U.id])==null?void 0:Z.min)>0}))return{error:"Ein Pflichtteil ist noch nicht planbar. Prüfe den Import unter Mein Bestand."};try{return nE(e,i,l,y,{limits:S,parts:h,multi:p,plates:_})}catch(U){return{error:"Unerwarteter Fehler: "+U.message}}},[e,i,l,u,S,y,p,_]),At=me.useMemo(()=>OR.map(U=>{try{return{model:U,plan:BR(U)}}catch(Z){return{model:U,plan:{error:"Unerwarteter Fehler: "+Z.message}}}}),[]),Ye=At.find(U=>U.model.id===ie)||null,Ie=Ye?Ye.model:null,L=Ye?Ye.plan:pt;me.useEffect(()=>{ye(0),Re(0)},[L]);const bt=Ie&&tn[Ie.set]?tn[Ie.set].inv:l;me.useEffect(()=>{$(null)},[L]),me.useEffect(()=>{E==="check"&&(Ie||!L.ok)&&P("plan")},[E,Ie,L]);const it=U=>{!L.ok||Ie||(re([{name:L.name,seed:y,size:e,style:i,parts:u,limits:S,inv:l,multi:p,counts:s,extras:a,verdict:U,ts:Date.now()},...te].slice(0,30)),se(U==="ok"?"Toll! Die Bahn ist im Verlauf gespeichert, ihr könnt sie dort wieder öffnen.":"Notiert! Die Bahn ist im Verlauf gespeichert."))},ot=U=>L.ok&&L.used[U]||0,xe=[{id:"plan",label:"🗺️ Bauplan"},...!Ie&&L.ok?[{id:"check",label:"🔬 Bahn prüfen"}]:[],{id:"physics",label:"⚙️ Physik"},{id:"models",label:"📖 Fertige Anleitungen"},{id:"steps",label:"🧱 Schritt für Schritt"},{id:"parts",label:"📋 Stückliste"},{id:"inv",label:"🧰 Mein Bestand"},{id:"hist",label:"📜 Verlauf"}];return M.jsx("div",{className:"min-h-screen bg-gradient-to-b from-sky-50 via-amber-50 to-emerald-50 text-slate-800",children:M.jsxs("div",{className:"max-w-5xl mx-auto px-4 py-6 space-y-5",children:[M.jsxs("header",{className:"flex flex-wrap items-center gap-3",children:[M.jsx("div",{className:"text-4xl",children:"🎢"}),M.jsxs("div",{className:"flex-1 min-w-[240px]",children:[M.jsx("h1",{className:"text-2xl font-extrabold tracking-tight",children:"Marvelous Marbles"}),M.jsx("p",{className:"text-sm text-slate-500",children:"Zufällige Kugelbahn-Baupläne, die genau in euer Set passen. Nie wieder ohne Anleitung bauen!"})]}),M.jsx("button",{onClick:()=>{b(ud()),se(""),he(null)},className:"rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-5 py-2.5 shadow transition",children:"🎲 Neue Bahn"})]}),Ie?M.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-3 items-center",children:[M.jsx("div",{className:"text-3xl",children:"📖"}),M.jsxs("div",{className:"flex-1 min-w-[240px]",children:[M.jsxs("div",{className:"font-extrabold",children:["Fertige Anleitung: „",Ie.name,"“"]}),M.jsx("div",{className:"text-sm text-slate-500",children:Ie.desc}),M.jsxs("div",{className:"text-xs text-slate-400 mt-0.5",children:["Passend für: ",(tt=tn[Ie.set])==null?void 0:tt.label]})]}),M.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[M.jsx("input",{type:"checkbox",checked:A,onChange:U=>N(U.target.checked)}),"🟡 Kugel"]}),M.jsx("button",{onClick:()=>P("models"),className:"rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-4 py-2 text-sm",children:"📖 Übersicht"}),M.jsx("button",{onClick:()=>he(null),className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold px-4 py-2 text-sm",children:"✖ Schließen"})]}):M.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-wrap gap-4 items-end",children:[M.jsxs("div",{children:[M.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Größe"}),M.jsx("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:Object.entries(of).map(([U,Z])=>M.jsxs("button",{onClick:()=>n(U),className:"px-3.5 py-2 text-sm font-semibold "+(e===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:[Z.emoji," ",Z.label]},U))})]}),M.jsxs("div",{children:[M.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Stil"}),M.jsx("select",{value:i,onChange:U=>r(U.target.value),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold bg-white",children:Object.entries(qM).map(([U,Z])=>M.jsx("option",{value:U,children:Z},U))})]}),M.jsxs("div",{children:[M.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Meine Sets"}),M.jsx(eg,{...d})]}),M.jsxs("div",{children:[M.jsx("div",{className:"text-xs font-bold text-slate-400 uppercase tracking-wide mb-1",children:"Code der Bahn"}),M.jsxs("div",{className:"flex items-center gap-2",children:[M.jsx("input",{value:y,onChange:U=>b(U.target.value||"x"),className:"rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono w-28 bg-white"}),M.jsxs("label",{className:"flex items-center gap-1.5 text-sm text-slate-600 select-none cursor-pointer",children:[M.jsx("input",{type:"checkbox",checked:A,onChange:U=>N(U.target.checked)}),"🟡 Kugel"]})]})]}),(p||h.some(U=>U.shape==="network"))&&M.jsxs("div",{className:"w-full flex items-center flex-wrap gap-3 border-t pt-3",children:[M.jsxs("label",{className:"font-bold text-sm flex gap-2 items-center",children:[M.jsx("input",{type:"checkbox",checked:p,onChange:U=>x(U.target.checked)}),"Mehrstöckig"]}),M.jsx("span",{className:"text-xs text-slate-600",children:"Für verzweigte Druckteile mit Minimum 1. Klein, Mittel und Groß nutzen bis zu 1, 2 und 3 große Grundplatten."})]})]}),X?M.jsx("div",{className:"rounded-xl bg-emerald-100 text-emerald-800 text-sm font-semibold px-4 py-2.5",children:X}):null,M.jsx("div",{className:"flex flex-wrap gap-2",children:xe.map(U=>M.jsx("button",{onClick:()=>P(U.id),className:"rounded-full px-4 py-2 text-sm font-bold transition "+(E===U.id?"bg-slate-800 text-white shadow":"bg-white text-slate-600 hover:bg-slate-100"),children:U.label},U.id))}),E==="check"&&L.ok&&!Ie?M.jsx(dR,{plan:L,seed:y}):!Ht&&M.jsx(AR,{active:E==="physics",parts:u,selected:w,select:v}),L.error&&E!=="physics"?M.jsxs("div",{className:"bg-white rounded-2xl shadow p-6",children:[M.jsx("div",{className:"text-3xl mb-2",children:"🤔"}),M.jsx("h2",{className:"font-bold text-lg mb-1",children:Ie?"Diese fertige Anleitung ist leider fehlerhaft":"Hier ist der Generator nicht losgefahren"}),M.jsx("p",{className:"text-sm text-slate-600 mb-4",children:L.error}),M.jsx("div",{className:"flex gap-2",children:Ie?M.jsx("button",{onClick:()=>{he(null),P("models")},className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"📖 Zur Übersicht"}):M.jsxs(M.Fragment,{children:[M.jsx("button",{onClick:()=>b(ud()),className:"rounded-full bg-amber-400 hover:bg-amber-300 font-bold px-4 py-2 text-sm",children:"🎲 Neue Bahn"}),M.jsx("button",{onClick:()=>P("inv"),className:"rounded-full bg-slate-800 text-white font-bold px-4 py-2 text-sm",children:"Bestand prüfen"})]})})]}):null,E==="plan"&&L.ok&&!Ie&&M.jsx(iE,{settings:kt,seed:y,setSeed:b,onBusy:at}),E==="plan"&&L.ok?M.jsxs("div",{className:"space-y-5",children:[M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsxs("div",{className:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-3",children:[M.jsxs("h2",{className:"text-xl font-extrabold",children:["„",L.name,"“"]}),L.network?M.jsxs(Wt,{children:["Einläufe ",L.network.inputs," · Ziele ",L.network.outputs]}):M.jsxs(M.Fragment,{children:[M.jsxs(Wt,{tone:"bg-emerald-100 text-emerald-700",children:[M.jsx(cd,{v:L.stats.fun})," Spannung"]}),M.jsxs(Wt,{tone:"bg-sky-100 text-sky-700",children:["Schwierigkeit: ",M.jsx(cd,{v:L.stats.diff})]})]}),Ie?M.jsxs(Wt,{tone:"bg-sky-100 text-sky-700",children:["Set: ",(Ce=tn[Ie.set])==null?void 0:Ce.label]}):M.jsxs(Wt,{children:["Code: ",M.jsx("span",{className:"font-mono",children:y})]})]}),M.jsxs("div",{className:"flex flex-wrap gap-2 mb-4 text-xs",children:[((Fe=L.network)==null?void 0:Fe.plates)&&M.jsxs(Wt,{children:[L.network.plates," × 20 × 28 Noppen"]}),M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:[L.pieces.length," Bauteile"]}),M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",L.startLevel," (",L.startLevel," Bausteine hoch)"]}),M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:[L.stats.turns," Kurven & Kehren"]}),M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:[L.stats.slides," Rutschen"]}),L.stats.crossings>0?M.jsxs(Wt,{tone:"bg-purple-100 text-purple-700",children:[L.stats.crossings,"× Über-/Unterführung!"]}):null,L.tun>0?M.jsxs(Wt,{tone:"bg-blue-100 text-blue-700",children:[L.tun," Tunnel"]}):null,M.jsxs(Wt,{tone:"bg-orange-100 text-orange-800",children:[L.towers.length," Stütztürme (ca. ",L.bricks," Bausteine)"]})]}),M.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-4",children:[M.jsx("div",{className:"flex flex-wrap rounded-xl overflow-hidden border border-slate-200",children:Object.entries(ld).map(([U,Z])=>M.jsx("button",{onClick:()=>St(U),title:Z.hint,className:"px-3.5 py-2 text-sm font-semibold border-l border-slate-200 first:border-l-0 "+(C===U?"bg-slate-800 text-white":"bg-white text-slate-600 hover:bg-slate-50"),children:Z.label},U))}),M.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",title:"Ansicht drehen",children:[M.jsx("button",{onClick:()=>Ke(-Math.PI/12,0),title:"Nach links drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲"}),M.jsx("button",{onClick:()=>Ke(Math.PI/12,0),title:"Nach rechts drehen",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⟳"}),M.jsx("button",{onClick:()=>Ke(0,10),title:"Höher / von oben",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬆︎"}),M.jsx("button",{onClick:()=>Ke(0,-10),title:"Tiefer / auf Augenhöhe",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"⬇︎"}),M.jsx("button",{onClick:()=>V(U=>Math.max(.4,U*.85)),title:"Näher ran",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➕"}),M.jsx("button",{onClick:()=>V(U=>Math.min(3,U*1.18)),title:"Weiter weg",className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"➖"})]}),M.jsx("span",{className:"text-xs text-slate-400",children:"Echte 3D-Ansicht (Three.js): Perspektive wählen oder mit den Pfeilen drehen – die Draufsicht ist eine Perspektive davon."})]}),M.jsxs("div",{children:[M.jsx(od,{plan:L,az:Qe,el:Ge,zoom:B,routeIndex:pe,marble:A&&(!L.network||W==null||W>=L.pieces.length),showTowers:!0,upto:W}),M.jsxs("div",{className:"mt-3 flex items-center gap-3",children:[M.jsx("span",{className:"text-xs font-semibold text-slate-600 shrink-0",children:"🏗️ Baustand:"}),M.jsx("input",{type:"range",min:0,max:L.pieces.length,value:W??L.pieces.length,onChange:U=>$(+U.target.value),className:"w-full max-w-md accent-slate-800"}),M.jsxs("span",{className:"text-xs text-slate-500 shrink-0",children:["Schritt ",W??L.pieces.length," von ",L.pieces.length,W!=null&&W<L.pieces.length?" – Rest als Schatten":""]})]})]}),M.jsxs("div",{className:"mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500",children:[M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#F5C400] align-middle"})," Bahnen & Kreuzung"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#E30613] align-middle"})," Kurven"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#0061A8] align-middle"})," Kehren & Kurvenrutschen"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#008D36] align-middle"})," Rutschen & Wenderutschen"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#607D8B] align-middle"})," Tunneldach"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-[#90A4AE] align-middle"})," Start/Ziel"]}),M.jsxs("span",{children:[M.jsx("span",{className:"inline-block w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 align-middle"})," Stützturm aus weißen Bausteinen (Zahl = Höhe)"]}),L.network?M.jsx("span",{children:"Violett zeigt dein Druckteil. Die Kugel folgt einem möglichen Weg. Tempo und Ausgang sind nicht vorhergesagt."}):M.jsx("span",{children:"Die Animation zeigt den geplanten Weg. Im Tab „Physik“ kannst du einzelne Teile prüfen."})]})]}),L.network?M.jsxs("div",{className:"rounded-2xl bg-violet-50 p-5 text-sm",children:[M.jsxs("label",{className:"block font-bold mb-2",children:["Kugelweg ansehen",M.jsx("select",{className:"ml-2 border rounded p-1",value:pe,onChange:U=>{Re(Number(U.target.value)),$(null),N(!0)},children:L.network.edges.map((U,Z)=>M.jsxs("option",{value:Z,children:["Einlauf ",U.inlet," → Ziel ",U.outlet]},Z))})]}),L.network.plates?M.jsxs("p",{children:["Lege ",L.network.plates," große Grundplatten mit den langen Kanten aneinander. Die Fläche misst ",L.bbox[2]," × ",L.bbox[3]," Noppen. Starte an einem der Startstücke. Prüfe die Stützen vor dem Aufbau auf passende Steinform und Stabilität."]}):M.jsxs("p",{children:["Platzbedarf mit Rand: ",L.bbox[2]," × ",L.bbox[3]," Noppen. Starte die Kugel an einer Einlaufrutsche."]}),"Die Analyse findet ",L.network.edges.length," mögliche Verbindungen. Welche die Kugel nimmt, zeigt erst der echte Versuch.",L.network.plates?"Für den einfachen Aufbau „Mehrstöckig“ abwählen.":"Zum Ausschließen unter „Mein Bestand“ das Minimum löschen und Maximum 0 setzen."]}):M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx("h3",{className:"font-bold mb-2",children:"Höhenprofil"}),M.jsx(QR,{plan:L}),M.jsx("p",{className:"text-xs text-slate-500 mt-1",children:"Jeder grüne Punkt ist eine Rutsche: Die Kugel fällt dabei um eine Baustein-Höhe."})]}),M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx("h3",{className:"font-bold mb-3",children:"🔍 Kugel-Check"}),M.jsxs("ul",{className:"space-y-2 text-sm",children:[L.network?M.jsxs("li",{children:["Entwurf mit ",L.network.outputs," Ausläufen. Bitte prüfe die Anschlüsse, die Stützen und den Kugellauf am echten Modell."]}):M.jsxs(M.Fragment,{children:[M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsxs("span",{children:["Die Bahn führt stetig abwärts, von Ebene ",L.startLevel," bis Ebene 0. Die Kugel muss nie bergauf."]})]}),M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsxs("span",{children:["Alle ",L.stats.trackUsed," Bahnelemente + Start und Ziel ",Ie?"passen komplett in euer Set ("+(((D=tn[Ie.set])==null?void 0:D.label)||"")+")":"stammen aus eurem Bestand, nichts fehlt","."]})]}),M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsx("span",{children:"Die belegten Rasterfelder wurden bei der Planung geprüft. Den Kugellauf kannst du bei generierten Bahnen unter „Bahn prüfen“ testen."})]}),L.stats.crossings>0?M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"🤩"}),M.jsxs("span",{children:["Spannend: Die Kugel fährt ",L.stats.crossings===1?"einmal":L.stats.crossings+"mal"," unter einer anderen Bahnebene hindurch oder darüber hinweg!"]})]}):null,L.maxFlat>24?M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"⚠️"}),M.jsxs("span",{children:["Längere flache Strecke (",Math.round(L.maxFlat)," Noppen ohne Gefälle): Die Kugel wird dort sichtbar langsamer. Wenn ihr mehr Schwung wollt, baut an der Stelle eine Extra-Rutsche ein."]})]}):M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsx("span",{children:"Die flachen Zwischenstrecken sind kurz genug, damit die Kugel gut in Schwung bleibt."})]}),(T=L.checks)!=null&&T.ok?M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsxs("span",{children:["Automatisch nachgerechnet: Alle ",L.pieces.length," Teile schließen lückenlos aneinander an, keines kollidiert, und die Kugel kommt genau auf Ebene 0 an."]})]}):null]}),bt.bricks>0&&L.bricks>bt.bricks?M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"⚠️"}),M.jsxs("span",{children:["Für die Stütztürme braucht ihr ca. ",L.bricks," Bausteine, im Set sind ",bt.bricks,". Ergänzt einfach mit euren übrigen Duplo-Steinen."]})]}):bt.bricks===0?M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"ℹ️"}),M.jsxs("span",{children:["Für die ",L.towers.length," Stütztürme braucht ihr ca. ",L.bricks," Bausteine: Nutzt dafür eure vorhandenen Klemmbausteine (Duplo)."]})]}):M.jsxs("li",{className:"flex gap-2",children:[M.jsx("span",{children:"✅"}),M.jsxs("span",{children:["Stütztürme: ca. ",L.bricks," von ",bt.bricks," Bausteinen werden gebraucht."]})]})]}),Ie?null:M.jsxs("div",{className:"mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",children:[M.jsx("span",{className:"text-sm font-semibold mr-1",children:"Habt ihr sie gebaut? Wie war sie?"}),M.jsx("button",{onClick:()=>it("ok"),className:"rounded-full bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-bold px-4 py-2",children:"🏆 Läuft super!"}),M.jsx("button",{onClick:()=>it("fix"),className:"rounded-full bg-orange-500 hover:bg-orange-400 text-white text-sm font-bold px-4 py-2",children:"🔧 Muss umgebaut werden"})]})]}),M.jsxs("div",{className:"bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 leading-relaxed",children:[M.jsx("b",{children:"Tipp zum Bauen:"})," Legt zuerst die Grundplatte(n) oder baut frei auf dem Tisch. Die weißen Türme im Plan zeigen, wo Stütztürme stehen (Zahl = Höhe in Bausteinen). Rutscht eine Bahn unter einer anderen hindurch, steht der Turm etwas versetzt daneben. Und: Der Plan ist ein Vorschlag, wenn etwas nicht sofort klappt, darf die Bahn ruhig leicht abweichen, Hauptsache, die Kugel rollt!"]})]}):null,E==="models"?M.jsxs("div",{className:"space-y-5",children:[M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx("h3",{className:"font-bold mb-1",children:"📖 Fertige Bauanleitungen"}),M.jsx("p",{className:"text-sm text-slate-600 mb-2",children:"Feste Modelle zum Nachbauen – ganz ohne Würfeln. Wählt eine Anleitung aus, seht euch das fertige Bauwerk in der 3D-Ansicht an und baut es Schritt für Schritt nach."}),M.jsxs("p",{className:"text-xs text-slate-500 leading-relaxed",children:["Die ",M.jsx("b",{children:"offiziellen Original-Anleitungen von Hubelino"})," (PDFs zu allen Sets) findet ihr auf"," ",M.jsx("a",{href:"https://www.hubelino.de/anleitungen/",target:"_blank",rel:"noreferrer",className:"text-sky-700 underline",children:"hubelino.de/anleitungen"}),". Sie sind urheberrechtlich geschützt und werden deshalb hier verlinkt statt kopiert. Die Modelle unten sind eigene Entwürfe im Hubelino-Stil mit denselben Teile-Farben wie im Generator."]})]}),M.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:At.map(({model:U,plan:Z})=>{var ae,J,ee,fe;return M.jsxs("div",{className:"bg-white rounded-2xl shadow p-4 flex flex-col",children:[M.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-1",children:[M.jsx("span",{className:"font-bold",children:U.name}),Z.ok?M.jsx(cd,{v:Z.stats.diff,label:"Schwierigkeit"}):null,Ie&&Ie.id===U.id?M.jsx(Wt,{tone:"bg-emerald-100 text-emerald-700",children:"geöffnet"}):null]}),M.jsx("p",{className:"text-xs text-slate-500 mb-2",children:U.desc}),Z.ok?M.jsxs(M.Fragment,{children:[M.jsx(od,{plan:Z,mini:!0,az:.61,el:32,zoom:1.15,marble:!1,showTowers:!0}),M.jsxs("div",{className:"flex flex-wrap gap-1.5 my-2 text-[11px]",children:[M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:[Z.pieces.length," Bauteile"]}),M.jsxs(Wt,{tone:"bg-amber-100 text-amber-800",children:["Start: Ebene ",Z.startLevel]}),Z.stats.crossings>0?M.jsxs(Wt,{tone:"bg-purple-100 text-purple-700",children:[Z.stats.crossings,"× Über-/Unterführung"]}):null,Z.tun>0?M.jsxs(Wt,{tone:"bg-blue-100 text-blue-700",children:[Z.tun," Tunnel"]}):null,(ae=Z.checks)!=null&&ae.ok?M.jsx(Wt,{tone:"bg-emerald-100 text-emerald-700",children:"✅ geprüft"}):null]}),(ee=(J=Z.checks)==null?void 0:J.warnings)!=null&&ee.length?M.jsxs("p",{className:"text-[11px] text-amber-600 mb-2",children:["⚠ ",Z.checks.warnings[0]]}):null,M.jsxs("div",{className:"text-xs text-slate-400 mb-2",children:["Passt in: ",(fe=tn[U.set])==null?void 0:fe.label]}),M.jsx("button",{onClick:()=>{he(U.id),P("plan")},className:"mt-auto rounded-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold px-4 py-2",children:"▶ Anleitung ansehen"})]}):M.jsxs("p",{className:"text-sm text-red-500",children:["⚠️ ",Z.error]})]},U.id)})})]}):null,E==="steps"&&L.ok?M.jsxs("div",{className:"space-y-5",children:[M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsxs("h3",{className:"font-bold mb-2",children:["So baut ihr die „",L.name,"“"]}),M.jsxs("ol",{className:"list-decimal ml-5 text-sm space-y-1 text-slate-600",children:[M.jsx("li",{children:"Sucht euch die Teile aus der Stückliste zusammen (Tab Stückliste)."}),M.jsx("li",{children:(K=L.network)!=null&&K.plates?"Baut zuerst die unteren Ausläufe. Setzt das Druckteil auf seine Stützen und verbindet dann die oberen Einläufe. Lasst unter den Brücken Platz für die unteren Rinnen.":L.network?"Baut die Ausläufe mit Zielen. Setzt das Druckteil dazwischen und stützt die Einlaufrutschen ab.":"Baut zuerst alle Stütztürme. Steckt dann die Bahnelemente der Reihe nach, vom Start zum Ziel."}),M.jsx("li",{children:"Die Positionsangabe zeigt, wo das Teil liegt: Spalte = Buchstabe (von links), Reihe = Zahl (von oben). Klickt eine Schritt-Karte an, dann zeigt die 3D-Ansicht oben das Teil orange hervorgehoben und die bisher gebaute Bahn."}),!L.network&&M.jsx("li",{children:"Zuletzt Tunneldächer aufstecken, Kugel aufs Startstück, los geht's!"})]})]}),M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-3",children:[M.jsxs("h3",{className:"font-bold",children:["3D-Ansicht – Schritt ",Math.min(le,L.pieces.length-1)+1," von ",L.pieces.length]}),M.jsxs("div",{className:"flex rounded-xl overflow-hidden border border-slate-200",children:[M.jsx("button",{onClick:()=>ye(U=>Math.max(0,U-1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50",children:"⟲ Zurück"}),M.jsx("button",{onClick:()=>ye(U=>Math.min(L.pieces.length-1,U+1)),className:"px-3 py-2 text-sm font-bold bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-200",children:"Weiter ⟳"})]})]}),M.jsx(od,{plan:L,upto:Math.min(le,L.pieces.length-1),hl:Math.min(le,L.pieces.length-1),az:.61,el:30,zoom:1,marble:!1,showTowers:!0}),M.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Orange: das Teil aus dem gewählten Schritt. Halbtransparent: Rest der Bahn, der noch fehlt."})]}),M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsxs("h3",{className:"font-bold mb-3",children:["Phase 1: Stütztürme (",L.towers.length," Stück, ca. ",L.bricks," Bausteine)"]}),M.jsx("div",{className:"grid sm:grid-cols-2 gap-2",children:L.towers.map((U,Z)=>M.jsxs("div",{className:"flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm",children:[M.jsxs("span",{className:"font-bold text-amber-700",children:[Z+1,"."]}),M.jsxs("span",{children:["Turm aus ",M.jsx("b",{children:U.h})," Bausteinen bei ",M.jsx("b",{children:y0(U.cell)})]}),U.shifted?M.jsx("span",{className:"text-xs text-red-500 font-semibold",children:"⚠ läuft Bahn drunter: versetzen"}):null]},Z))}),M.jsx("p",{className:"text-xs text-slate-500 mt-2",children:"Tipp: Türme aus 2×2 oder 2×4 Steinen, oben eine flache Auflagefläche. Bei langen Bahnen mittig einen Extra-Stein, wenn etwas wackelt."})]}),M.jsx("div",{className:"grid md:grid-cols-2 gap-4",children:L.pieces.map((U,Z)=>{var Te,k;const ae=Z+1,J=U.k==="start"||U.k==="end"?Ec.start:U.def.color||Ec[U.k],ee=U.k==="start",fe=U.k==="end";return M.jsxs("div",{onClick:()=>ye(Z),className:"bg-white rounded-2xl shadow p-4 cursor-pointer transition "+(le===Z?"ring-2 ring-orange-400":"hover:shadow-md"),children:[M.jsxs("div",{className:"flex items-center gap-2 mb-2",children:[M.jsx("span",{className:"w-7 h-7 rounded-full bg-slate-800 text-white text-xs font-bold flex items-center justify-center shrink-0",children:ae}),M.jsx("span",{className:"w-3.5 h-3.5 rounded-sm shrink-0",style:{background:J}}),M.jsxs("span",{className:"font-bold text-sm",children:[U.label&&U.label+" · ",ee?"Startstück auf den höchsten Turm":fe?"Zielstück: Kugel fängt hier":"1× "+U.def.name+" ("+U.def.size+")"]})]}),M.jsxs("div",{className:"text-xs text-slate-600 space-y-0.5",children:[M.jsxs("div",{children:["📍 Position",(Te=L.network)!=null&&Te.plates?" (links oben)":"",": ",M.jsx("b",{children:y0((k=L.network)!=null&&k.plates?[U.bx,U.by]:[U.ox,U.oy])})]}),fe?null:M.jsxs("div",{children:["🧭 Ausrichtung: ",M.jsx("b",{children:JR[U.dir]})]}),M.jsxs("div",{children:["📶 Ebene: ",M.jsx("b",{children:U.base?"Druckteil auf Ebene "+U.base:U.drop?U.level+" → "+(U.level-U.drop):""+U.level})]}),U.tunnel?M.jsx("div",{className:"text-blue-700 font-semibold",children:"🚇 Danach das Tunneldach aufstecken!"}):null]})]},Z)})})]}):null,E==="parts"&&L.ok?M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsxs("h3",{className:"font-bold mb-3",children:["Stückliste für die „",L.name,"“"]}),Ie?M.jsxs("p",{className:"text-xs text-slate-500 mb-2",children:["Das Modell passt komplett in: ",M.jsx("b",{children:(oe=tn[Ie.set])==null?void 0:oe.label})]}):null,M.jsxs("table",{className:"w-full text-sm",children:[M.jsx("thead",{children:M.jsxs("tr",{className:"text-left text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100",children:[M.jsx("th",{className:"py-2",children:"Teil"}),M.jsx("th",{className:"py-2",children:"Größe"}),M.jsx("th",{className:"py-2 text-center",children:"gebraucht"}),M.jsx("th",{className:"py-2 text-center",children:Ie?"im Set":"im Bestand"}),M.jsx("th",{className:"py-2"})]})}),M.jsx("tbody",{children:(Ie?lf:m).map(U=>{const Z=U.inv==="bricks",ae=U.inv==="kugeln",J=Z?L.bricks:ae?1:U.inv==="tunnel"?L.tun:ot(U.inv),ee=bt[U.inv]||0;if(!(J>0||!Z&&!ae))return null;const Te=Z&&ee===0||ee>=J;return M.jsxs("tr",{className:"border-b border-slate-50",children:[M.jsxs("td",{className:"py-2 flex items-center gap-2",children:[M.jsx("span",{className:"w-3.5 h-3.5 rounded-sm border border-slate-300",style:{background:U.color}}),U.name]}),M.jsx("td",{className:"py-2 text-slate-500",children:U.size}),M.jsx("td",{className:"py-2 text-center font-bold",children:Z?"ca. "+J:J}),M.jsx("td",{className:"py-2 text-center text-slate-500",children:ee===0?Z?"0 (Duplo ergänzen)":"0":ee}),M.jsx("td",{className:"py-2 text-center",children:Te?"✅":"⚠️"})]},U.inv)})})]}),M.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Legt alle Teile bereit, bevor ihr anfangt: Dann geht das Bauen viel schneller. Die Kugeln sind natürlich nur zum Spielen, nicht zum Verbauen. 😉"})]}):null,E==="inv"?M.jsxs("div",{className:"space-y-4",children:[M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx("h3",{className:"font-bold mb-1",children:"Was habt ihr zu Hause?"}),M.jsx("p",{className:"text-sm text-slate-600 mb-3",children:"Wählt alle vorhandenen Sets aus. Mit Plus und Minus stellt ihr die Anzahl pro Set ein. Eigene Druckteile werden separat gezählt."}),M.jsx(eg,{...d,inline:!0})]}),M.jsx(RR,{simulate:U=>{v(U),P("physics")},parts:u,update:U=>{f(Z=>Z.map(ae=>ae.id===U.id?U:ae)),he(null)},test:U=>{g(Z=>({...Z,[U]:{min:1,max:1}})),he(null),P("plan")},save:U=>{f(Z=>[...Z,U]),v(U.id),c(s,{...a,[U.id]:1}),he(null)},remove:U=>{const Z={...a},ae={...S};delete Z[U],delete ae[U],f(u.filter(J=>J.id!==U)),c(s,Z),g(ae),he(null)}}),M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx(CR,{rows:m,inv:l,limits:S,plan:pt,onStock:U=>{c(s,F_(s,U,a))},onLimits:U=>{g(U),he(null)}}),M.jsx("p",{className:"text-xs text-slate-500 mt-3",children:"Hinweis: Die Set-Vorlagen sind die Kugelbahn-Sets von hubelino.de, Stückzahlen aus den Set-Inhaltsangaben des Herstellers. Die kurze, mittlere und lange Bahn entspricht dabei der 4er-, 8er- und 16er-Bahn. Erweiterungen mit Sonderteilen (Trichter, Katapult, Schwinge, Wippe, Weiche, Kugelpumpe) verbaut der Generator nicht. Wenn euer Set anders aussieht (z.B. das neuere pi-System mit anderen Bahnelementen), stellt die Zahlen einfach um. Bei Bausteinen zählt: Jeder Klemmbaustein zählt, auch Duplo von anderen Marken."})]})]}):null,E==="hist"?M.jsxs("div",{className:"bg-white rounded-2xl shadow p-5",children:[M.jsx("h3",{className:"font-bold mb-1",children:"Eure gebauten Bahnen"}),M.jsx("p",{className:"text-sm text-slate-600 mb-4",children:"Nach dem Bauen könnt ihr im Bauplan-Tab bewerten, dann landet die Bahn hier. Der Code benötigt denselben Bestand und dieselben Vorgaben."}),te.length===0?M.jsx("p",{className:"text-sm text-slate-400",children:"Noch nichts gebaut. Los geht's mit „Neue Bahn“! 🎲"}):M.jsx("div",{className:"space-y-2",children:te.map((U,Z)=>{var ae;return M.jsxs("div",{className:"flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 px-4 py-3",children:[M.jsx("span",{className:"text-lg",children:U.verdict==="ok"?"🏆":"🔧"}),M.jsxs("div",{className:"flex-1 min-w-[140px]",children:[M.jsxs("div",{className:"font-bold text-sm",children:["„",U.name,"“"]}),M.jsxs("div",{className:"text-xs text-slate-400",children:[((ae=of[U.size])==null?void 0:ae.label)||U.size," · Code ",M.jsx("span",{className:"font-mono",children:U.seed})," · ",new Date(U.ts).toLocaleDateString("de-DE")]})]}),M.jsx("button",{onClick:()=>{U.inv&&(f(U.parts||[]),o($m(U)),g(U.limits||{})),x(!!U.multi),n(U.size),r(U.style||"gemischt"),b(U.seed),he(null),P("plan")},className:"rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-3.5 py-2",children:"Nochmal bauen"})]},Z)})})]}):null,M.jsx("footer",{className:"text-center text-xs text-slate-400 pt-2 pb-6",children:"Inoffizielles Fan-Tool für Kugelbahn-Fans. Hubelino ist eine Marke der Hubelino GmbH, dieses Tool steht in keiner Verbindung dazu. Alle Pläne sind Vorschläge: Stütztürme immer so bauen, dass nichts kippen kann."})]})})}I_(document.getElementById("root")).render(M.jsx(nC,{}));
