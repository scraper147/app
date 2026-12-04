/* caisse · admin · v40 — code commun à tous les amis */
document.body.insertAdjacentHTML("afterbegin", "\n<div id=\"app\"></div>\n");
/* qrcode-generator 1.4.4 (Kazuhiko Arase, licence MIT) : uniquement pour l'aperçu du QR code (l'imprimante dessine le sien) */
// Copyright (c) 2009 Kazuhiko Arase
// Licensed under the MIT license:
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(t,r){var e=n("友");if(2!=e.length||38726!=(e[0]<<8|e[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));

;

/* ================= Socle commun des apps (Caisse, Caisse Soirée, Admin) =================
   Chaque client a son dépôt GitHub privé : les appels à l'API GitHub des apps passent par ghReal (clé du client déverrouillée sur l'appareil). */
/* Utilisateur (client.js du dossier de l'utilisateur) et préfixe de TOUTES les clés de mémoire : plusieurs utilisateurs
   partagent l'adresse scraper147.github.io, leurs données ne doivent jamais se mélanger. */
/* v24 : <client>/client.js (window.CAISSE_CLIENT : nom, logo, données, clé, apps) + <client>/<app>/app.js (window.CAISSE_APP).
   Admin unique du client (<client>/admin/) : l'app gérée vient de ?app=…, sinon de la dernière ouverte sur l'appareil, sinon la première. */
(function () {
  var C = window.CAISSE_CLIENT; if (!C) return;
  var app = window.CAISSE_APP, apps = Array.isArray(C.apps) ? C.apps : [];
  if (!app) {
    var q = /[?&]app=([^&#]+)/.exec(location.search), want = q ? decodeURIComponent(q[1]) : '', last = '';
    try { last = localStorage.getItem('caisse:' + C.id + ':admin-app') || ''; } catch (e) {}
    app = apps.filter(function (a) { return a.id === want; })[0];
    if (want && !app) window.CAISSE_APP_ABSENTE = want; // liste des apps périmée sur cet appareil : relue ci-dessous
    app = app || apps.filter(function (a) { return a.id === last; })[0] || apps[0] || { id: '_', nom: '', type: 'simple', vide: true };
    try { if (!app.vide) localStorage.setItem('caisse:' + C.id + ':admin-app', app.id); } catch (e) {}
    window.ADMIN_APP = app;
  }
  window.CLIENT = { id: app.id, nom: app.nom, type: app.type === 'soiree' ? 'soiree' : 'simple', client: C.id, nomClient: C.nom || '', chemin: C.id + '/' + app.id, racine: '../',
    donnees: 'github', cle: C.cle || null, logoClient: C.logo || '', apps: apps, vide: !!app.vide };
})();
/* client.js relu sur le réseau : sur une connexion lente, le service worker peut servir une copie ancienne (sans la dernière app créée,
   sans la nouvelle clé…). Si la version en ligne est différente, on recharge une fois. */
(function () {
  var C = window.CAISSE_CLIENT; if (!C || navigator.onLine === false || !window.fetch) return;
  function sig(c) { return JSON.stringify([c.nom, c.logo, c.donnees, c.cle, c.apps]); }
  setTimeout(function () {
    window.fetch('../client.js?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
      if (!t) return; var j = null; try { j = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) { return; }
      var nouv = sig(j), K = 'caisse-client-relu:' + C.id;
      if (nouv === sig(C)) { try { sessionStorage.removeItem(K); } catch (e) {} return; }
      try { if (sessionStorage.getItem(K) === nouv) return; sessionStorage.setItem(K, nouv); } catch (e) { return; }
      if (window.APP_ID === 'admin' || j.donnees !== C.donnees || JSON.stringify(j.cle) !== JSON.stringify(C.cle)) location.reload();
    }).catch(function () {});
  }, window.CAISSE_APP_ABSENTE ? 0 : 1500);
})();
var CLIENT = window.CLIENT || { id: '_', donnees: 'github' };
var KP = 'caisse:' + (CLIENT.chemin || CLIENT.id) + ':'; // chemin = dossier de l'app (« client/app » quand l'app est rangée sous un client)
var RACINE = '../' + (CLIENT.racine || '../'); // depuis une page de l'app (caisse/, admin/, soiree/) vers la racine du site
var APP_ID = window.APP_ID || (/\/admin\//.test(location.pathname) ? 'admin' : /\/soiree\//.test(location.pathname) ? 'soiree' : 'caisse');
/* v31 : un seul type d'app. L'écran est la Caisse ; seules les anciennes apps « soirée » gardent l'écran Soirée tant qu'elles
   ne sont pas converties (config.json : ecran = 'caisse' | 'soiree' ; copie sur l'appareil : KP + 'ecran', lue par core/start.js).
   Le mode de paiement au bar (argent, cases, jetons) est dans le catalogue ; config.json en garde une copie (modeBar). */
var MODE_KEY = KP + 'modeBar', ECRAN_KEY = KP + 'ecran';
function modeBar() { var m = ''; try { m = localStorage.getItem(MODE_KEY) || ''; } catch (e) {} return ['argent', 'cases', 'jetons'].indexOf(m) >= 0 ? m : (CLIENT.type === 'soiree' ? 'cases' : 'argent'); }
function modeSet(m) { if (['argent', 'cases', 'jetons'].indexOf(m) >= 0) try { localStorage.setItem(MODE_KEY, m); } catch (e) {} }
function ecran() { var e = ''; try { e = localStorage.getItem(ECRAN_KEY) || ''; } catch (x) {} if (e === 'caisse' || e === 'soiree') return e; var m = ''; try { m = localStorage.getItem(MODE_KEY) || ''; } catch (x) {} return CLIENT.type === 'soiree' && m !== 'argent' ? 'soiree' : 'caisse'; }
function ecranSet(e) {
  if (e !== 'caisse' && e !== 'soiree') return;
  var was = ecran(); try { localStorage.setItem(ECRAN_KEY, e); } catch (x) {}
}
var SOIREE = false; // v34 : une seule caisse ; une ancienne app soirée est convertie à l'ouverture de son Admin
function soireeAncienne() { return CLIENT.type === 'soiree' || ecran() === 'soiree'; }
var DEPOT_CAISSE = 'depot/caisse', DEPOT_VENTES = 'depot/ventes'; // dépôts « virtuels » des apps → dossiers du dépôt privé du client (GH_MAP)
/* ---------- Accès GitHub de l'ami : clé chiffrée (CLIENT.cle) → { token, depot }, gardé sur l'appareil après déverrouillage ---------- */
var ACCES_KEY = CLIENT.client ? 'caisse:' + CLIENT.client + ':acces' : KP + 'acces'; // v24 : un seul déverrouillage par client et par appareil, pour toutes ses apps
function caisseAcces() { try { var a = JSON.parse(localStorage.getItem(ACCES_KEY)); return a && a.token && a.depot ? a : null; } catch (e) { return null; } }
function caisseNormPass(p) { return String(p || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
function caisseB64d(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
function caisseB64e(u) { var s = ''; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
function caisseKey(pass, salt, iter, use) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(caisseNormPass(pass)), 'PBKDF2', false, ['deriveKey'])
    .then(function (b) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, [use]); });
}
function caisseDecrypt(blob, pass) {
  return caisseKey(pass, caisseB64d(blob.salt), blob.iter || 600000, 'decrypt')
    .then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: caisseB64d(blob.iv) }, k, caisseB64d(blob.data)); })
    .then(function (pt) { return JSON.parse(new TextDecoder().decode(pt)); });
}
function caisseEncrypt(obj, pass) {
  var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
  return caisseKey(pass, salt, 600000, 'encrypt').then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(JSON.stringify(obj))); })
    .then(function (ct) { return { v: 1, kdf: 'PBKDF2-SHA256', iter: 600000, salt: caisseB64e(salt), iv: caisseB64e(iv), data: caisseB64e(ct) }; });
}
function caisseLock() { try { localStorage.removeItem(ACCES_KEY); } catch (e) {} location.reload(); }
/* Écran de déverrouillage (mode GitHub, appareil pas encore déverrouillé) : commun aux trois apps */
function caisseUnlockScreen() {
  if (CLIENT.donnees !== 'github' || caisseAcces() || document.getElementById('caisse-unlock')) return;
  var d = document.createElement('div'); d.id = 'caisse-unlock';
  d.innerHTML = '<style>#caisse-unlock{position:fixed;inset:0;z-index:99999;background:rgba(10,14,20,.86);display:grid;place-items:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}' +
    '#caisse-unlock form{background:#fff;color:#1A2230;border-radius:16px;padding:24px;width:min(420px,92vw);display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '#caisse-unlock h2{margin:0;font-size:21px}#caisse-unlock p{margin:0;color:#586273;font-size:14px;line-height:1.45}#caisse-unlock input{font:inherit;font-size:17px;padding:12px;border:1px solid #C9D1DB;border-radius:10px}' +
    '#caisse-unlock button{font:inherit;font-size:17px;font-weight:700;padding:12px;border:0;border-radius:10px;color:#fff;cursor:pointer}#caisse-unlock .err{color:#A33A2B;font-weight:600}</style>' +
    '<form><h2>Déverrouiller cet appareil</h2><p>' + (CLIENT.cle ? 'Entrez la phrase de passe du commerce. Elle n’est demandée qu’une fois sur cet appareil et n’est jamais enregistrée.' : 'La clé d’accès de ce commerce n’est pas encore installée. Contactez la personne qui gère votre accès.') + '</p>' +
    (CLIENT.cle ? '<input type="password" autocomplete="current-password" autocapitalize="none" spellcheck="false" placeholder="Phrase de passe" required><button type="submit">Déverrouiller</button>' : '') + '<p class="err" hidden></p></form>';
  document.body.appendChild(d);
  var f = d.querySelector('form'), btn = d.querySelector('button'), err = d.querySelector('.err'), inp = d.querySelector('input');
  if (btn) btn.style.background = themeGet ? themeGet().couleur : '#2F5D8A';
  if (inp) setTimeout(function () { inp.focus(); }, 50);
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (!inp) return; btn.disabled = true; btn.textContent = 'Vérification…'; err.hidden = true;
    caisseDecrypt(CLIENT.cle, inp.value).then(function (acc) {
      if (!acc || !acc.token || !acc.depot) throw new Error('clé');
      return (window.caisseRealFetch || fetch)('https://api.github.com/repos/' + acc.depot, { headers: { Authorization: 'Bearer ' + acc.token, Accept: 'application/vnd.github+json' }, cache: 'no-store' }).then(function (r) {
        if (r.status === 401) throw new Error('Le jeton a expiré ou a été révoqué. Une nouvelle clé doit être préparée.');
        if (r.status === 404) throw new Error('Dépôt de données introuvable avec ce jeton.');
        if (!r.ok) throw new Error('GitHub a répondu ' + r.status + '.');
        localStorage.setItem(ACCES_KEY, JSON.stringify({ token: acc.token, depot: acc.depot, le: new Date().toISOString() })); location.reload();
      });
    }).catch(function (x) {
      btn.disabled = false; btn.textContent = 'Déverrouiller'; err.hidden = false;
      err.textContent = x && x.name === 'OperationError' ? 'Phrase de passe incorrecte.' : x instanceof TypeError ? 'Pas de réseau : la vérification a besoin d’internet.' : (x && x.message) || 'Erreur.';
    });
  });
}
if (document.body) setTimeout(caisseUnlockScreen, 0); else document.addEventListener('DOMContentLoaded', caisseUnlockScreen);
(function () {
  var realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.caisseRealFetch = realFetch; // vérification de l'accès au déverrouillage, sans passer par le shim
  function res(status, body, raw) {
    return new Response(raw ? body : JSON.stringify(body), { status: status, headers: { 'Content-Type': raw ? 'text/plain; charset=utf-8' : 'application/json' } });
  }
  function later(v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, 120 + Math.random() * 120); }); }
  /* ---------- Dépôt GitHub du client : les quatre dépôts « virtuels » du code deviennent quatre dossiers
     du dépôt privé de l'ami (CLIENT.cle déchiffrée → { token, depot }). Le jeton réel est ajouté ici ; les apps gardent leur
     faux jeton. */
  var GH_MAP = { 'depot/caisse': 'caisse/', 'depot/soiree': 'soiree/', 'depot/ventes': 'ventes/', 'depot/admin-donnees': 'admin/' };
  function strip(pre, o) {
    if (Array.isArray(o)) return o.filter(function (x) { return x && typeof x.path === 'string' && x.path.indexOf(pre) === 0; }).map(function (x) { return strip(pre, x); });
    if (o && typeof o === 'object') { if (typeof o.path === 'string' && o.path.indexOf(pre) === 0) o.path = o.path.slice(pre.length); if (o.content && typeof o.content === 'object') strip(pre, o.content); }
    return o;
  }
  function ghReal(path, opts) {
    if (navigator.onLine === false) return Promise.reject(new TypeError('Failed to fetch'));
    var acc = caisseAcces(); if (!acc) return later(res(401, { message: 'Appareil verrouillé' }));
    var q = path.indexOf('?'), p = q >= 0 ? path.slice(0, q) : path, qs = q >= 0 ? path.slice(q) : '';
    var m = /^\/repos\/([^/]+\/[^/]+)(?:\/(.*))?$/.exec(p), hdr = {}, src = opts.headers || {};
    Object.keys(src).forEach(function (k) { if (!/^authorization$/i.test(k)) hdr[k] = src[k]; });
    hdr.Authorization = 'Bearer ' + acc.token; if (!hdr.Accept && !hdr.accept) hdr.Accept = 'application/vnd.github+json';
    var init = { method: opts.method || 'GET', headers: hdr, body: opts.body, cache: 'no-store' };
    var repo = m && decodeURIComponent(m[1]), pre = repo && GH_MAP[repo];
    if (pre != null && CLIENT.client) pre = CLIENT.id + '/' + pre; // v24 : un dossier par app dans le dépôt privé du client
    if (!m || pre == null) return realFetch('https://api.github.com' + path, init);
    var rest = m[2] || '', base = 'https://api.github.com/repos/' + acc.depot;
    if (!rest) return realFetch(base, init);
    if (rest.indexOf('contents') === 0) {
      var fp = rest.slice(9).split('/').filter(Boolean).map(decodeURIComponent);
      var url = base + '/contents/' + (pre + fp.join('/')).split('/').filter(Boolean).map(encodeURIComponent).join('/') + qs;
      return realFetch(url, init).then(function (r) {
        var ct = r.headers.get('Content-Type') || '';
        if (!r.ok || ct.indexOf('json') < 0 || /raw/.test(hdr.Accept || hdr.accept || '')) return r;
        return r.json().then(function (j) { return res(r.status, strip(pre, j)); });
      });
    }
    if (rest.indexOf('git/trees') === 0) {
      return realFetch(base + '/git/trees/HEAD?recursive=1', init).then(function (r) {
        if (r.status === 404 || r.status === 409) return res(200, { sha: '', tree: [], truncated: false }); // dépôt encore vide
        if (!r.ok) return r;
        return r.json().then(function (j) { j.tree = strip(pre, (j.tree || []).filter(function (x) { return x.path.length > pre.length; })); return res(200, j); });
      });
    }
    return realFetch(base + '/' + rest + qs, init);
  }
  window.fetch = function (input, opts) {
    var url = String(input && input.url ? input.url : input);
    if (url.indexOf('https://api.github.com') === 0) return ghReal(url.slice(22), opts || {});
    var mf = /^(?:\.\/)?(catalogue|config|theme|photos|offres|preventes)\.json(\?|$)/.exec(url);
    if (mf) {
      var vr = mf[1] === 'catalogue' && APP_ID === 'soiree' ? 'depot/soiree' : DEPOT_CAISSE;
      return ghReal('/repos/' + vr + '/contents/' + mf[1] + '.json', { headers: { Accept: 'application/vnd.github.raw' } });
    }
    return realFetch(input, opts);
  };
})();

/* Catalogue de secours de la Caisse Soirée (structure seulement) : la vente reste bloquée tant que le catalogue publié n'est pas chargé */
var SOIREE_CAT_VIDE = { format: 'chlorophylle-caisse/catalogue', formatVersion: 1, version: 0, date: '', soiree: 'Soirée',
  entrees: [{ id: 'entree', libelle: 'Entrée', prix: 0, ordre: 1, actif: true, compte: 'personne' }], tickets: { prixCase: 1, casesParCarte: 10 },
  prevente: { modele: '^(?:.*[?&]q=)?([0-9a-fA-F]{32})(?:&.*)?$', description: 'Code de 32 caractères (0-9 a-f), seul ou dans un lien …?q=CODE' },
  boissons: [{ id: 'boissons', nom: 'Boissons', ordre: 1, actif: true, produits: [{ id: 'boisson', libelle: 'Boisson', format: 'verre', cases: 1, ordre: 1, actif: true }] }] };

/* ---------- Fonctionnalités activables (Admin › Paramètres) ----------
   Réglage publié par l'Admin (config.json) : l'Admin l'écrit, la Caisse et la Caisse Soirée le lisent
   à chaque affichage. Dépendances : une option « fille » est coupée quand sa « mère » est coupée. */
/* Le réglage est PUBLIÉ par l'Admin dans config.json, à côté de catalogue.json (dépôt de la caisse) ; chaque app en garde
   une copie (clé propre) : l'Admin = dernier réglage (avec « pending » tant qu'il n'est pas publié), la Caisse = dernier
   config.json lu (au démarrage, toutes les 30 s, au retour sur l'app, ⋮ › Vérifier le catalogue). Hors ligne : la copie sert. */
var FEAT_KEY = KP + APP_ID + '-config', CONFIG_FMT = 'caisse/config';
var FEATURES = [
  { id: 'vente', nom: 'Vente', items: [
    { id: 'articleLibre', nom: 'Article libre', desc: 'Libellé et prix tapés à la main sur la caisse.' },
    { id: 'raccourci', nom: 'Raccourci vers un article', desc: 'Bouton à côté des catégories ; « Article libre » passe alors dans le menu ⋮.', off: true },
    { id: 'remiseLigne', nom: 'Remise sur une ligne', desc: 'En % ou en € sur un article du panier.' },
    { id: 'remiseTicket', nom: 'Remise sur le ticket', desc: 'Bouton « Remise ticket » dans le panier.' },
    { id: 'codePatron', nom: 'Remise ticket sécurisée', desc: 'Menu ⋮ › Remise ticket, après saisie d’un code à 4 chiffres. Le code se change dans Paramètres › Sécurité (1234 par défaut).', off: true },
    { id: 'arrondi', nom: 'Arrondi à 5 cents', desc: 'Le total est arrondi aux 5 cents supérieurs.' },
    { id: 'offres', nom: 'Offres (remises automatiques)', desc: 'Remise en % ou en € sur un article ou une catégorie, dans un stand ou dans tous les stands (ex. −20 % sur les couronnes, 50 pièces au total), réglée dans Gestion d’événement › Offres.', off: true } ] },
  { id: 'cmdliv', nom: 'Commandes, livraisons et factures', items: [
    { id: 'commandes', nom: 'Gestion des commandes', desc: 'Commandes de clients (livraison ou retrait sur un stand), statuts, reste à payer, export (Admin).' },
    { id: 'commandesCaisse', nom: 'Retrait des commandes au stand', desc: 'Onglet Commandes sur la caisse : commandes à retirer à ce stand, encaissement du reste à payer, remise au client.', req: 'commandes' },
    { id: 'commandesStock', nom: 'Commandes retirées du stock', desc: 'Une commande en livraison est retirée du stand de stockage, une commande en retrait du stand choisi (dès son enregistrement).', req: 'commandes' },
    { id: 'livraison', nom: 'Livraison à domicile', desc: 'Bouton Livraison sur la caisse avec nom, adresse et téléphone, ticket vendeur ; aussi après coup depuis l’Historique ; onglet Livraisons de l’Admin (à livrer / livrée, liste pour le livreur).' },
    { id: 'facture', nom: 'Gestion des factures', desc: 'Bouton « À facturer » sur la caisse (payé ou non), encaissement plus tard ; onglet Factures de l’Admin (établie, payée par virement). Informations demandées au client : Paramètres › Factures.' } ] },
  { id: 'paiement', nom: 'Paiement', items: [
    { id: 'cash', nom: 'Cash', desc: 'Paiement en espèces (rendu de monnaie). Coupé : paiement par Bancontact uniquement.' },
    { id: 'bancontact', nom: 'Bancontact', desc: 'Paiement par carte (terminal Bancontact).' },
    { id: 'mixte', nom: 'Paiement mixte', desc: 'Une partie en cash, le reste en Bancontact.', req: 'bancontact' } ] },
  { id: 'historique', nom: 'Historique sur la tablette', items: [
    { id: 'annulation', nom: 'Annulation d’une vente', desc: 'Avec un motif, depuis l’Historique.' },
    { id: 'export', nom: 'Export manuel des ventes du jour', desc: 'Téléchargement d’un fichier depuis le menu.' } ] },
  { id: 'imprimante', nom: 'Imprimante et tiroir', items: [
    { id: 'imprimante', nom: 'Impression du ticket', desc: 'Ticket, duplicata et aperçu (imprimante Epson Wi-Fi).' },
    { id: 'tiroir', nom: 'Tiroir-caisse', desc: 'Ouverture à l’encaissement, ouverture sans vente avec motif, journal.', req: 'imprimante' } ] },
  { id: 'caisse', nom: 'Caisse du jour', items: [
    { id: 'fond', nom: 'Gestion de caisse', desc: 'Fond de caisse demandé à l’ouverture, retraits et ajouts d’argent, décompte final (au total ou en billets et pièces, avec l’écart) ; onglet Caisse de l’Admin.' },
    { id: 'apresMinuit', nom: 'Journée de vente personnalisée', desc: 'Coupé : une journée va de minuit à minuit. Actif : la journée commence et se termine à l’heure choisie ci-dessous (ex. 6 h pour une soirée : les ventes de la nuit comptent dans la veille).', off: true } ] },
  { id: 'stock', nom: 'Stock', items: [
    { id: 'stock', nom: 'Stock général partagé par les stands', desc: 'Livraisons au lieu de stockage (stand ou réserve), transferts vers les stands, restant par stand (onglet Stock).' },
    { id: 'stockEvenement', nom: 'Comptage du stock d’événement', desc: 'Stock de départ, livraisons et restant compté chaque jour, alerte de stock bas (onglet Comptage du stock).', off: true },
    { id: 'stockTablette', nom: 'Stock du stand sur la tablette', desc: 'Stock général partagé par les stands seulement.', req: 'stock' },
    { id: 'reception', nom: 'Réception de stock sur la tablette', desc: 'Articles venus d’un autre stand (stock général partagé par les stands).', req: 'stock' },
    { id: 'restantTuiles', nom: 'Restant affiché sur les tuiles', desc: 'Stock général partagé par les stands seulement.', req: 'stock' } ] },
  { id: 'catalogue', nom: 'Catalogue', items: [
    { id: 'multiPdv', nom: 'Plusieurs points de vente', desc: 'Sinon, un seul point de vente, choisi d’office.' },
    { id: 'prefixe', nom: 'Préfixe de catégorie dans le libellé', desc: 'Ex. « Boissons Eau » sur le ticket.' } ] },
  { id: 'suivi', nom: 'Suivi des ventes', items: [
    { id: 'envoiAuto', nom: 'Envoi automatique des ventes', desc: 'Sinon, transfert par fichier exporté.' } ] },
  { id: 'entrees', nom: 'Entrées et préventes', items: [
    { id: 'entrees', nom: 'Entrées', desc: 'Catégories « Entrées » dans le catalogue : leurs articles comptent des personnes ou des tables (compteur et bilan des entrées).', off: true },
    { id: 'preventes', nom: 'Préventes (QR codes)', desc: 'Bouton « Scanner une prévente » dans les catégories d’entrées ; format des QR et liste des billets vendus dans Gestion d’événement › Préventes.', req: 'entrees', off: true } ] }
];
/* Fonctionnalités de la Caisse Soirée (app de type soirée) */
/* v34 : plus d'écran Soirée (ses fonctionnalités sont celles de la Caisse) */
var FEAT_DEF = {}; FEATURES.forEach(function (g) { g.items.forEach(function (it) { FEAT_DEF[it.id] = it; }); });
var _featRaw = null, _featCfg = { f: {}, raccourciId: '' };
function featCfg() {
  var raw = null; try { raw = localStorage.getItem(FEAT_KEY); } catch (e) {}
  if (raw !== _featRaw) { _featRaw = raw; try { _featCfg = JSON.parse(raw) || {}; } catch (e) { _featCfg = {}; } if (!_featCfg.f) _featCfg.f = {}; }
  return _featCfg;
}
/* Profils (Admin › Paramètres › Profils) : publiés dans config.json (profilsActifs, profils [{ id, nom, f, mdpSha }]).
   « Par défaut » = réglage de Paramètres › Fonctionnalités. Chaque caisse retient le profil choisi (KP + app + '-profil'). */
var PROF_KEY = KP + APP_ID + '-profil';
function featProfiles() { var c = featCfg(); return c.profilsActifs && Array.isArray(c.profils) ? c.profils : []; }
function profilChoix() { try { return JSON.parse(localStorage.getItem(PROF_KEY)) || null; } catch (e) { return null; } }
function featProfileCur() { if (APP_ID === 'admin') return null; var ch = profilChoix(); if (!ch || ch.id === 'defaut') return null; return featProfiles().filter(function (p) { return p.id === ch.id; })[0] || null; }
function profilNom() { var p = featProfileCur(); return p ? p.nom : 'Par défaut'; }
/* v35 : fonctionnalités regroupées (anciens identifiants gardés dans le code) ; stock : un seul interrupteur + type (stands / comptage) */
var FEAT_ALIAS = { mouvements: 'fond', decompte: 'fond', gestionLivraisons: 'livraison' }, FEAT_TOUJOURS = { historiqueAdmin: 1 };
function stockOwn(f) { return featOwnIn(f, 'stock') || (f && f.stockEvenement === true); }
function stockMode(f) { var m = featCfg().stockMode; if (m === 'stands' || m === 'comptage') return m; return f && f.stockEvenement === true && f.stock === false ? 'comptage' : 'stands'; }
function stockMigre(c) { if (c.stockMode) { var f = c.f || (c.f = {}), se = featOn(f, 'stockEvenement'), st = featOn(f, 'stock'); f.stockEvenement = se; f.stock = st; delete c.stockMode; } return c; }
function featOwnIn(f, id) { id = FEAT_ALIAS[id] || id; if (FEAT_TOUJOURS[id]) return true; if (id === 'entrees' && f && f.entrees == null && f.preventes === true) return true; /* v36 : réglage d'avant (préventes actives) → entrées actives */ var d = FEAT_DEF[id]; if (f && f[id] != null) return !!f[id]; return !(d && d.off); }
function featOn(f, id) {
  id = FEAT_ALIAS[id] || id; if (FEAT_TOUJOURS[id]) return true;
  if (id === 'stock') return featOwnIn(f, 'stock') && featCfg().stockMode !== 'comptage';
  if (id === 'stockEvenement') return featOwnIn(f, 'stockEvenement') || (featCfg().stockMode === 'comptage' && featOwnIn(f, 'stock')); // v35 : ancien choix « compté tous les jours »
  if ((id === 'mixte' || id === 'tiroir' || id === 'fond') && !featOn(f, 'cash')) return false; // v36 : sans cash, ni paiement mixte, ni tiroir, ni gestion de caisse
  var d = FEAT_DEF[id]; if (!featOwnIn(f, id)) return false;
  if (d && d.req && !featOn(f, d.req)) return false;
  if (id === 'raccourci' && !featCfg().raccourciId) return false;
  return true;
}
function featOwn(id) { var p = featProfileCur(); return featOwnIn(p ? p.f : featCfg().f, id); }
/* Caisse : profil choisi sur la tablette. Admin : vrai si le profil par défaut OU un des profils l'utilise (menus de l'Admin). */
function FEAT(id) {
  if (APP_ID === 'admin') { var ps = featProfiles(); return featOn(featCfg().f, id) || ps.some(function (p) { return featOn(p.f, id); }); }
  var p = featProfileCur(); return featOn(p ? p.f : featCfg().f, id);
}
/* Toutes les fonctionnalités, valeur explicite (profil par défaut ou profil) */
function featFull(f) { var o = {}; Object.keys(FEAT_DEF).forEach(function (id) { o[id] = featOwnIn(f, id); }); return o; }
/* Contenu de config.json : toutes les fonctionnalités, valeur explicite */
function featFile(c, version) {
  var f = {}, d0 = FEAT_DEF; Object.keys(c.f || {}).forEach(function (id) { f[id] = !!c.f[id]; }); /* garde aussi les fonctionnalités de l'autre écran */ Object.keys(d0).forEach(function (id) { f[id] = c.f && c.f[id] != null ? !!c.f[id] : !d0[id].off; });
  return { format: CONFIG_FMT, formatVersion: 1, version: version, majLe: new Date().toISOString(), fonctionnalites: f, modeBar: ['argent', 'cases', 'jetons'].indexOf(c.modeBar) >= 0 ? c.modeBar : modeBar(), ecran: 'caisse', converti: c.converti || '', raccourciId: c.raccourciId || '', preventes: c.preventes || null, jourDebut: jourDebut(c), facChamps: Array.isArray(c.facChamps) ? c.facChamps : null, stockMode: c.stockMode || '', remiseCodeSha: c.remiseCodeSha || '', remiseCodeLe: c.remiseCodeLe || '',
    profilsActifs: !!c.profilsActifs, profils: (c.profils || []).map(function (p) { return { id: p.id, nom: p.nom, f: featFull(p.f), mdpSha: p.mdpSha || '' }; }) };
}
/* config.json lu (caisses) → copie locale du réglage */
function featFromFile(j) { if (j && j.modeBar) modeSet(j.modeBar); if (j && j.ecran) ecranSet(j.ecran); else if (j && j.modeBar === 'argent') ecranSet('caisse'); return { preventes: j.preventes || null, jourDebut: j.jourDebut != null ? +j.jourDebut : 6, facChamps: Array.isArray(j.facChamps) ? j.facChamps : null, stockMode: j.stockMode || '', ecran: j.ecran || '', modeBar: j.modeBar || '', f: j.fonctionnalites || {}, raccourciId: j.raccourciId || '', remiseCodeSha: j.remiseCodeSha || '', remiseCodeLe: j.remiseCodeLe || '', profilsActifs: !!j.profilsActifs, profils: Array.isArray(j.profils) ? j.profils : [], version: +j.version, majLe: j.majLe }; }
/* Caisse Soirée : relire config.json (la Caisse a son propre cfgCheck) */
function featFetch(onChange) {
  if (navigator.onLine === false) return;
  fetch('config.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var cur = featCfg();
      if (!j || j.format !== CONFIG_FMT) { if (!j && cur.version) { featSave({ f: {}, raccourciId: '' }); if (onChange) onChange(); } return; }
      if (+j.version === cur.version) return;
      featSave(featFromFile(j)); if (onChange) onChange();
    }).catch(function () {});
}
/* ---------- Choix du profil au lancement des caisses (retenu sur la tablette ; « Changer de profil » dans le menu) ---------- */
function profilsOn() { return APP_ID !== 'admin' && featProfiles().length > 0; }
function profilValide() {
  var ch = profilChoix(); if (!ch) return false; if (ch.id === 'defaut') return true;
  var p = featProfiles().filter(function (x) { return x.id === ch.id; })[0];
  return !!p && (p.mdpSha || '') === (ch.sha || '');
}
function profilSha(id, mdp) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode('caisse-profil:' + id + ':' + mdp)).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); }); }
function profilCheck() { if (!profilsOn() || profilValide()) { var o = document.getElementById('caisse-profil'); if (o && !o.dataset.force) o.remove(); return; } profilScreen(); }
function profilChange() { try { localStorage.removeItem(PROF_KEY); } catch (e) {} profilScreen(true); }
function profilScreen(force) {
  if (!document.body) { document.addEventListener('DOMContentLoaded', function () { profilScreen(force); }); return; }
  var old = document.getElementById('caisse-profil'); if (old) old.remove();
  var t = themeGet(), c = APP_ID === 'soiree' ? themeSoiree().entrees : t.couleur, ps = [{ id: 'defaut', nom: 'Par défaut' }].concat(featProfiles());
  var d = document.createElement('div'); d.id = 'caisse-profil'; if (force) d.dataset.force = '1';
  d.innerHTML = '<style>#caisse-profil{position:fixed;inset:0;z-index:99990;background:rgba(10,14,20,.88);display:grid;place-items:center;font-family:system-ui,-apple-system,\'Segoe UI\',Roboto,Arial,sans-serif;overflow:auto;padding:20px}' +
    '#caisse-profil .box{background:#fff;color:#1A2230;border-radius:16px;padding:22px;width:min(520px,94vw);display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 60px rgba(0,0,0,.4)}#caisse-profil h2{margin:0 0 4px;font-size:22px}#caisse-profil p{margin:0;color:#586273;font-size:14px}' +
    '#caisse-profil .pf{display:flex;flex-direction:column;gap:8px;border:2px solid #DCE1E8;border-radius:12px;padding:14px 16px;cursor:pointer;background:#fff;text-align:left;font:inherit;color:inherit}#caisse-profil .pf b{font-size:18px}#caisse-profil .pf small{color:#586273}' +
    '#caisse-profil .pf.on{border-color:' + c + '}#caisse-profil input{font:inherit;font-size:17px;padding:10px;border:1px solid #C9D1DB;border-radius:10px}#caisse-profil .go{font:inherit;font-size:16px;font-weight:700;padding:10px;border:0;border-radius:10px;color:' + thInk(c) + ';background:' + c + ';cursor:pointer}#caisse-profil .err{color:#A33A2B;font-weight:600}</style>' +
    '<div class="box"><h2>Choisir un profil</h2><p>Le profil choisi reste sur cet appareil. Pour en changer : menu ⋮ › Changer de profil.</p>' +
    ps.map(function (p) { return '<div class="pf" data-pf="' + thEsc(p.id) + '" role="button" tabindex="0"><b>' + thEsc(p.nom) + (p.mdpSha ? ' 🔒' : '') + '</b>' + (p.id === 'defaut' ? '<small>Réglage général de l’app</small>' : '') + '</div>'; }).join('') + '</div>';
  document.body.appendChild(d);
  function choose(p, sha) { try { localStorage.setItem(PROF_KEY, JSON.stringify({ id: p.id, sha: sha || '' })); } catch (e) {} location.reload(); }
  d.addEventListener('click', function (e) {
    if (e.target.closest('input')) return;
    var go = e.target.closest('.go'), card = e.target.closest('[data-pf]'); if (!card) return;
    var p = ps.filter(function (x) { return x.id === card.getAttribute('data-pf'); })[0]; if (!p) return;
    if (!p.mdpSha) { choose(p); return; }
    if (!go) {
      if (card.querySelector('input')) return;
      d.querySelectorAll('.pf').forEach(function (x) { x.classList.remove('on'); var f = x.querySelector('form'); if (f) f.remove(); });
      card.classList.add('on'); card.insertAdjacentHTML('beforeend', '<form><input type="password" placeholder="Mot de passe du profil" autocomplete="off" style="width:100%;box-sizing:border-box"><div style="display:flex;gap:8px;margin-top:8px;align-items:center"><button class="go" type="submit">Ouvrir</button><span class="err" hidden>Mot de passe incorrect.</span></div></form>');
      var f = card.querySelector('form'), inp = f.querySelector('input'); setTimeout(function () { inp.focus(); }, 30);
      f.addEventListener('submit', function (ev) { ev.preventDefault(); profilSha(p.id, inp.value).then(function (h) { if (h === p.mdpSha) choose(p, h); else { f.querySelector('.err').hidden = false; inp.select(); } }); });
    }
  });
}
function featSave(c) { try { localStorage.setItem(FEAT_KEY, JSON.stringify(c)); return true; } catch (e) { return false; } }

/* ---------- Apparence (theme.json publié par l'Admin, à côté de catalogue.json) ----------
   Nom du commerce, couleurs, logo, coordonnées du ticket. Chaque app garde une copie (KP + app + '-apparence') :
   l'Admin = dernier réglage (pending tant qu'il n'est pas publié), les caisses = dernier theme.json lu. */
var THEME_FMT = 'caisse/theme', THEME_COPY = KP + APP_ID + '-apparence';
var THEME_DEF = { nom: 'Caisse', couleur: '#2F5D8A', accent: '#3A8DB0', logo: '',
  ticket: { activite: '', adresse: [], telephone: '', email: '', tva: '', site: '', merci: 'Merci et à bientôt !', mention: 'Ce ticket n’est pas une facture.' } };
var _thRaw = null, _thObj = null;
function themeCopy() {
  var raw = null; try { raw = localStorage.getItem(THEME_COPY); } catch (e) {}
  if (raw !== _thRaw || !_thObj) { _thRaw = raw; try { _thObj = JSON.parse(raw) || {}; } catch (e) { _thObj = {}; } }
  return _thObj;
}
var TH_FONTS = {
  systeme: { nom: 'Système', css: "system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif" },
  moderne: { nom: 'Moderne', css: "'Avenir Next',Avenir,Montserrat,'Segoe UI','Helvetica Neue',Arial,sans-serif" },
  arrondie: { nom: 'Arrondie', css: "ui-rounded,'SF Pro Rounded',Nunito,'Varela Round','Arial Rounded MT Bold',Quicksand,system-ui,sans-serif" },
  elegante: { nom: 'Élégante', css: "'Playfair Display',Didot,'Bodoni MT',Georgia,serif" },
  classique: { nom: 'Classique', css: "'Palatino Linotype','Book Antiqua',Palatino,'Noto Serif',Georgia,serif" },
  condensee: { nom: 'Condensée', css: "'Roboto Condensed','Arial Narrow','sans-serif-condensed','Helvetica Neue',sans-serif" },
  machine: { nom: 'Machine à écrire', css: "'Courier Prime','Courier New',ui-monospace,monospace" },
  manuscrite: { nom: 'Manuscrite', css: "'Segoe Print','Bradley Hand','Dancing Script','Brush Script MT',cursive" },
  affiche: { nom: 'Affiche', css: "Impact,Anton,Haettenschweiler,'Arial Black',sans-serif" }
};
/* Modèles prêts à l'emploi : couleurs, polices, formes (le logo, le nom, le ticket, les catégories et les photos ne changent pas) */
var TH_MODELES = [
  { id: 'ardoise', nom: 'Ardoise', couleur: '#5B8DEF', accent: '#F2B64C', fond: '', barre: '', tuile: '', police: 'moderne', policeTitres: 'moderne', forme: 'arrondi', ombre: false },
  { id: 'lounge', nom: 'Lounge', couleur: '#D4A657', accent: '#9B6FD0', fond: '', barre: '', tuile: '', police: 'moderne', policeTitres: 'elegante', forme: 'carre', ombre: true },
  { id: 'classique', nom: 'Classique', couleur: '#2F5D8A', accent: '#3A8DB0', fond: '#F5F7FA', barre: '#FFFFFF', tuile: '#FFFFFF', police: 'systeme', policeTitres: 'systeme', forme: 'arrondi', ombre: false },
  { id: 'nature', nom: 'Bois et nature', couleur: '#4F6F3A', accent: '#B5835A', fond: '#F4F0E8', barre: '#3E3226', tuile: '#FFFDF8', police: 'moderne', policeTitres: 'classique', forme: 'arrondi', ombre: true },
  { id: 'nuit', nom: 'Nuit élégante', couleur: '#B08D57', accent: '#7A5C99', fond: '#EFEDE8', barre: '#14161C', tuile: '#FFFFFF', police: 'moderne', policeTitres: 'elegante', forme: 'carre', ombre: true },
  { id: 'pop', nom: 'Pop coloré', couleur: '#E4405F', accent: '#FFB400', fond: '#FFF6EC', barre: '#E4405F', tuile: '#FFFFFF', police: 'arrondie', policeTitres: 'arrondie', forme: 'pastille', ombre: true },
  { id: 'minimal', nom: 'Minimal', couleur: '#111111', accent: '#666666', fond: '#FFFFFF', barre: '#FFFFFF', tuile: '#F6F6F6', police: 'systeme', policeTitres: 'moderne', forme: 'carre', ombre: false },
  { id: 'marche', nom: 'Marché', couleur: '#2E7D32', accent: '#F57C00', fond: '#FBF8EF', barre: '#2E7D32', tuile: '#FFFFFF', police: 'arrondie', policeTitres: 'affiche', forme: 'arrondi', ombre: true },
  { id: 'ocean', nom: 'Océan', couleur: '#006D77', accent: '#E29578', fond: '#EDF6F9', barre: '#006D77', tuile: '#FFFFFF', police: 'moderne', policeTitres: 'moderne', forme: 'pastille', ombre: false },
  { id: 'bistrot', nom: 'Bistrot', couleur: '#7B2D26', accent: '#C9A227', fond: '#F7F1E3', barre: '#2B2118', tuile: '#FFFBF2', police: 'classique', policeTitres: 'manuscrite', forme: 'arrondi', ombre: true }
];
function thHex(v, def) { return /^#[0-9a-f]{6}$/i.test(v || '') ? v : def; }
function themeGet() {
  var t = themeCopy().t || {}, d = THEME_DEF, tk = t.ticket || {}, af = tk.afficher || {}, sb = t.sombre || {};
  return { nom: (t.nom || '').trim() || d.nom, couleur: thHex(t.couleur, d.couleur), accent: thHex(t.accent, d.accent), logo: t.logo || '',
    onglet: ['logo', 'client', 'image'].indexOf(t.onglet) >= 0 ? t.onglet : 'defaut', ongletImage: t.ongletImage || '', modele: t.modele || '', mode: t.mode === 'sombre' ? 'sombre' : 'clair', fond: thHex(t.fond, ''), barre: thHex(t.barre, ''), tuile: thHex(t.tuile, ''),
    police: TH_FONTS[t.police] ? t.police : 'systeme', policeTitres: TH_FONTS[t.policeTitres] ? t.policeTitres : (TH_FONTS[t.police] ? t.police : 'systeme'),
    forme: ['carre', 'pastille'].indexOf(t.forme) >= 0 ? t.forme : 'arrondi', ombre: !!t.ombre, densite: t.densite === 'compacte' ? 'compacte' : 'normale',
    fondImage: t.fondImage || '', voile: Math.max(0, Math.min(85, +(t.voile != null ? t.voile : 35) || 0)),
    logoAccueil: t.logoAccueil !== false, logoAcc: ['app', 'image', 'aucun'].indexOf(t.logoAcc) >= 0 ? t.logoAcc : (t.logoAccueil === false ? 'aucun' : 'app'), logoAccImg: t.logoAccImg || '', logoCaisse: t.logoCaisse === 'image' ? 'image' : 'app', logoCaisseImg: t.logoCaisseImg || '', fondCaisse: t.fondCaisse || '', voileCaisse: Math.max(0, Math.min(85, +(t.voileCaisse != null ? t.voileCaisse : 35) || 0)),
    sombre: { couleur: thHex(sb.couleur, ''), fond: thHex(sb.fond, '') }, soiree: { entrees: thHex((t.soiree || {}).entrees, ''), tickets: thHex((t.soiree || {}).tickets, ''), boissons: thHex((t.soiree || {}).boissons, ''), fond: thHex((t.soiree || {}).fond, '') }, categories: t.categories && typeof t.categories === 'object' ? t.categories : {}, photosVersion: +t.photosVersion || 0,
    ticket: { activite: tk.activite || '', adresse: Array.isArray(tk.adresse) ? tk.adresse.filter(function (x) { return x && String(x).trim(); }) : [], telephone: tk.telephone || '', email: tk.email || '', tva: tk.tva || '', site: tk.site || '',
      merci: tk.merci != null ? tk.merci : d.ticket.merci, mention: tk.mention != null ? tk.mention : d.ticket.mention,
      logo: tk.logo || '', logoTaille: ['aucun', 'petit', 'grand'].indexOf(tk.logoTaille) >= 0 ? tk.logoTaille : 'moyen', entete: tk.entete === 'gauche' ? 'gauche' : 'centre', nomGrand: !!tk.nomGrand,
      separateur: ['-', '.', '=', '*', '~'].indexOf(tk.separateur) >= 0 ? tk.separateur : '-', papier: tk.papier === '58' ? '58' : '80',
      afficher: { numero: af.numero !== false, date: af.date !== false, pdv: af.pdv !== false, nbArticles: af.nbArticles !== false, paiement: af.paiement !== false, rendu: af.rendu !== false },
      tauxTVA: Math.max(0, +tk.tauxTVA || 0), messageEntete: tk.messageEntete || '', saison: tk.saison || '', saisonDu: tk.saisonDu || '', saisonAu: tk.saisonAu || '', qr: tk.qr || '', qrTexte: tk.qrTexte || '', message: tk.message || '' } };
}
/* Message saisonnier : dates JJ/MM (ou MM-JJ), période qui peut passer le 31/12 */
/* Couleurs de la Caisse Soirée (valeurs effectives) : par défaut Entrées = couleur principale éclaircie, Tickets vert, Boissons ambre */
function themeSoiree() { var t = themeGet(), so = t.soiree; return { entrees: so.entrees || thMix(t.couleur, '#ffffff', .3), tickets: so.tickets || '#6FC3A0', boissons: so.boissons || '#E0B262', fond: so.fond || '#0B0F14' }; }
function themeSaisonActive(tk, now) {
  if (!tk.saison) return false; if (!tk.saisonDu || !tk.saisonAu) return true;
  function md(v) { var m = /^(\d{1,2})[\/.-](\d{1,2})$/.exec(String(v).trim()); return m ? (+m[2]) * 100 + (+m[1]) : null; }
  var a = md(tk.saisonDu), b = md(tk.saisonAu), d = now || new Date(), x = (d.getMonth() + 1) * 100 + d.getDate(); if (a == null || b == null) return true;
  return a <= b ? x >= a && x <= b : x >= a || x <= b;
}
function thLum(h) { var c = thRgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
function thContrast(a, b) { var x = thLum(a), y = thLum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
function thInk(bg) { return thContrast(bg, '#ffffff') >= thContrast(bg, '#111111') ? '#ffffff' : '#111111'; }
function themeCatStyle(cid) { var c = (themeGet().categories || {})[cid] || {}; return /^#[0-9a-f]{6}$/i.test(c.couleur || '') ? c.couleur : ''; }
function themeCatEmoji(cid) { var c = (themeGet().categories || {})[cid] || {}; return c.emoji ? String(c.emoji).slice(0, 4) + ' ' : ''; }
/* Photos des articles : photos.json à part (lu seulement quand theme.json annonce une nouvelle version) */
var PHOTOS_COPY = KP + APP_ID + '-photos', _phRaw = null, _phObj = null;
function photosCopy() { var raw = null; try { raw = localStorage.getItem(PHOTOS_COPY); } catch (e) {} if (raw !== _phRaw || !_phObj) { _phRaw = raw; try { _phObj = JSON.parse(raw) || {}; } catch (e) { _phObj = {}; } } return _phObj; }
function photosSaveCopy(o) { try { localStorage.setItem(PHOTOS_COPY, JSON.stringify(o)); } catch (e) { return false; } _phRaw = null; return true; }
function themePhoto(pid) { var p = (photosCopy().photos || {})[pid]; return p || ''; }
function photosCheck(onChange) {
  var want = themeGet().photosVersion; if (APP_ID === 'admin' || !want || want === (photosCopy().version || 0)) return;
  fetch('photos.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || !j.photos) return; photosSaveCopy({ photos: j.photos, version: +j.version || want }); if (onChange) onChange();
  }).catch(function () {});
}
function themeSaveCopy(o) { try { localStorage.setItem(THEME_COPY, JSON.stringify(o)); } catch (e) { return false; } _thRaw = null; return true; }
function themeFile(t, version) { return { format: THEME_FMT, formatVersion: 1, version: version, majLe: new Date().toISOString(), apparence: t || {} }; }
function thRgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function thMix(a, b, t) { var x = thRgb(a), y = thRgb(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(''); }
function thEsc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
var TH_ICON = '<g fill="none" stroke="{c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"><rect x="14" y="40" width="72" height="44" rx="8"/><path d="M26 40V22h48v18"/><path d="M34 30h32"/><path d="M28 58h12M48 58h12M28 70h12M48 70h12"/><path d="M68 58h6v12h-6z"/></g>';
function thSvg(s) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }
/* kind : 'full' (accueil, grand), 'print' (ticket : noir sur blanc), 'text' (barre du haut), 'square' (carré), 'dark' (grand, sur fond sombre) */
function themeLogo(kind) {
  var t = themeGet(); if (kind === 'ticket') { if (t.ticket.logo) return t.ticket.logo; kind = 'print'; } if (t.logo) return t.logo;
  var n = thEsc(t.nom), sub = thEsc(t.ticket.activite || ''), c = kind === 'print' ? '#000' : kind === 'dark' ? thMix(t.couleur, '#ffffff', .35) : t.couleur, ink = kind === 'print' ? '#000' : kind === 'dark' ? '#EEF2F7' : t.couleur;
  if (kind === 'square') return thSvg('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="' + t.couleur + '"/>' + TH_ICON.replace('{c}', '#fff') + '</svg>');
  if (kind === 'text' && t.mode === 'sombre' && !t.barre) { c = t.sombre.couleur || thMix(t.couleur, '#ffffff', .45); ink = c; }
  if (kind === 'text' && t.barre && thContrast(c, t.barre) < 3) { c = thInk(t.barre); ink = c; }
  if (kind === 'text') return thSvg('<svg xmlns="http://www.w3.org/2000/svg" height="100" width="' + (130 + n.length * 27) + '" viewBox="0 0 ' + (130 + n.length * 27) + ' 100">' + TH_ICON.replace('{c}', c) + '<text x="104" y="66" font-family="Arial,Helvetica,sans-serif" font-size="44" font-weight="700" fill="' + ink + '">' + n + '</text></svg>');
  var w = Math.max(900, 300 + n.length * 50);
  return thSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="220" viewBox="0 0 ' + w + ' 220">' + (kind === 'print' ? '<rect width="' + w + '" height="220" fill="#fff"/>' : '') + '<g transform="translate(40,10) scale(2)">' + TH_ICON.replace('{c}', c) + '</g><text x="270" y="' + (sub ? 128 : 140) + '" font-family="Arial,Helvetica,sans-serif" font-size="84" font-weight="700" fill="' + ink + '">' + n + '</text>' + (sub ? '<text x="274" y="178" font-family="Arial,Helvetica,sans-serif" font-size="34" fill="' + ink + '">' + sub + '</text>' : '') + '</svg>');
}
/* Couleurs : variables CSS de chaque app, recalculées depuis la couleur principale et l'accent */
function themeApply() {
  var t = themeGet(), c = t.couleur, a = t.accent, css = '', light = '', dark = '';
  if (APP_ID === 'caisse') {
    light = '--green:' + c + ';--green-d:' + thMix(c, '#000000', .3) + ';--accent:' + a + ';--tint:' + thMix(c, '#ffffff', .9);
    dark = '--green:' + thMix(c, '#ffffff', .45) + ';--green-d:' + thMix(c, '#ffffff', .7) + ';--accent:' + thMix(a, '#ffffff', .3) + ';--tint:' + thMix(c, '#000000', .75) + ';--on-green:#0E141B';
    css = 'html:root{' + light + '}html:root[data-theme="dark"]{' + dark + '}';
  } else if (APP_ID === 'admin') {
    light = '--green:' + c + ';--green-d:' + thMix(c, '#000000', .35) + ';--gold:' + a + ';--gold-soft:' + thMix(a, '#ffffff', .88) + ';--band:' + thMix(c, '#000000', .78) + ';--band-line:' + thMix(c, '#000000', .6) + ';--s1:' + a + ';--s2:' + c;
    dark = '--green:' + thMix(c, '#ffffff', .45) + ';--green-d:' + thMix(c, '#ffffff', .7) + ';--gold:' + thMix(a, '#ffffff', .3) + ';--gold-soft:' + thMix(a, '#000000', .75) + ';--band:' + thMix(c, '#000000', .88) + ';--band-line:' + thMix(c, '#000000', .72) + ';--s1:' + thMix(a, '#ffffff', .3) + ';--s2:' + thMix(c, '#ffffff', .45);
    css = 'html:root{' + light + '}@media (prefers-color-scheme:dark){html:root:not([data-theme="light"]){' + dark + '}}html:root[data-theme="dark"]{' + dark + '}';
  } else {
    /* Caisse Soirée : une couleur par partie (Entrées = --gold, Tickets = --leaf, Boissons = --mint), fond sombre réglable */
    var so = themeSoiree(), ge = so.entrees, gt = so.tickets, gb = so.boissons;
    css = 'html:root{--gold:' + ge + ';--gold-l:' + thMix(ge, '#ffffff', .3) + ';--leaf:' + gt + ';--mint:' + gb + ';--on-acc:' + thInk(ge) + (t.soiree.fond ? ';--bg:' + so.fond + ';--surface:' + thMix(so.fond, '#ffffff', .06) + ';--surface2:' + thMix(so.fond, '#ffffff', .1) + ';--soft:' + thMix(so.fond, '#ffffff', .12) : '') + '}' +
      'html [data-caisse="entrees"]{--on-acc:' + thInk(ge) + '}html [data-caisse="tickets"]{--on-acc:' + thInk(gt) + '}html [data-caisse="boissons"]{--on-acc:' + thInk(gb) + '}';
  }
  /* couleurs fines, mode sombre personnalisé, polices, formes, fond d'écran */
  var sb = t.sombre, F = TH_FONTS[t.police].css, FT = TH_FONTS[t.policeTitres].css, R = document.documentElement;
  if (APP_ID === 'caisse') {
    css += 'html:root{' + (t.fond ? '--ground:' + t.fond + ';' : '') + (t.tuile ? '--surface:' + t.tuile + ';' : '') + '}';
    if (t.barre) css += 'html:root:not([data-theme="dark"]) .header{background:' + t.barre + ';color:' + thInk(t.barre) + '}html:root:not([data-theme="dark"]) .header .sub,html:root:not([data-theme="dark"]) .header small{color:' + thInk(t.barre) + ';opacity:.8}';
    if (sb.couleur || sb.fond) css += 'html:root[data-theme="dark"]{' + (sb.couleur ? '--green:' + sb.couleur + ';--green-d:' + thMix(sb.couleur, '#ffffff', .4) + ';--on-green:' + thInk(sb.couleur) + ';' : '') + (sb.fond ? '--ground:' + sb.fond + ';--surface:' + thMix(sb.fond, '#ffffff', .06) + ';' : '') + '}';
    css += 'body,button,input,select,textarea{font-family:' + F + '}h1,h2,h3,.cat,.prod .m,.tabs button,.mt-l{font-family:' + FT + '}';
    css += '.prod{position:relative;overflow:hidden}.prod.ph{height:178px;padding-top:0}.prod .pph{width:calc(100% + 32px);margin:0 -16px 6px;height:84px;object-fit:cover;display:block}';
    if (t.logoAcc === 'aucun') css += '#app>.center>img:first-child{display:none}';
    /* fond de l'écran de vente (zone des articles), choisi à part du fond de la page d'accueil */
    if (t.fondCaisse) css += '.body .catalog{background-image:linear-gradient(rgba(255,255,255,' + (t.voileCaisse / 100) + '),rgba(255,255,255,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '");background-size:cover;background-position:center}html[data-theme="dark"] .body .catalog{background-image:linear-gradient(rgba(0,0,0,' + (t.voileCaisse / 100) + '),rgba(0,0,0,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '")}';
    if (t.fondImage) css += '#app>.center{background-image:linear-gradient(rgba(255,255,255,' + (t.voile / 100) + '),rgba(255,255,255,' + (t.voile / 100) + ')),url("' + t.fondImage + '");background-size:cover;background-position:center}html[data-theme="dark"] #app>.center{background-image:linear-gradient(rgba(0,0,0,' + (t.voile / 100) + '),rgba(0,0,0,' + (t.voile / 100) + ')),url("' + t.fondImage + '")}';
  } else if (APP_ID === 'admin') {
    css += 'html:root:not([data-theme="dark"]){' + (t.fond ? '--bg:' + t.fond + ';' : '') + (t.tuile ? '--surface:' + t.tuile + ';' : '') + (t.barre ? '--band:' + t.barre + ';--band-ink:' + thInk(t.barre) + ';--band-muted:' + thMix(thInk(t.barre), t.barre, .35) + ';--band-line:' + thMix(t.barre, thInk(t.barre), .18) + ';' : '') + '}';
    if (sb.couleur || sb.fond) css += 'html:root[data-theme="dark"]{' + (sb.couleur ? '--green:' + sb.couleur + ';--green-d:' + thMix(sb.couleur, '#ffffff', .4) + ';' : '') + (sb.fond ? '--bg:' + sb.fond + ';--surface:' + thMix(sb.fond, '#ffffff', .06) + ';' : '') + '}';
    css += 'html:root{--text:' + F + ';--display:' + FT + '}';
  } else {
    css += 'body,button,input,select,textarea{font-family:' + F + '}h1,h2,h3{font-family:' + FT + '}';
    /* Caisse Soirée (toujours sombre) : fond d'écran sur la page d'accueil, voile sombre */
    if (t.logoAcc === 'aucun') css += '.home img.logo{display:none}';
    if (t.fondCaisse) css += '.full[data-caisse] .main{background-image:linear-gradient(rgba(0,0,0,' + (t.voileCaisse / 100) + '),rgba(0,0,0,' + (t.voileCaisse / 100) + ')),url("' + t.fondCaisse + '");background-size:cover;background-position:center}';
    if (t.fondImage) css += '.home{background-image:linear-gradient(rgba(0,0,0,' + (t.voile / 100) + '),rgba(0,0,0,' + (t.voile / 100) + ')),url("' + t.fondImage + '");background-size:cover;background-position:center}';
  }
  css += 'html.th-carre *:not(.cbadge):not(.dot):not(.sw){border-radius:3px!important}' +
    'html.th-pastille :is(button,.btn,.cat,.rchip,.small,.free,.apb,select,input[type=text],input[type=password],input[type=search]){border-radius:999px!important}html.th-pastille :is(.prod,.mtile,.mod,section,.card,.modal){border-radius:24px!important}' +
    'html.th-ombre :is(.prod,.mtile,.mod,section,.cat,.card,.evcard,.modal){box-shadow:0 4px 14px rgba(0,0,0,.10)!important}' + (APP_ID === 'caisse' ? 'html.th-compact body{zoom:.9}' : '');
  ['th-carre', 'th-pastille', 'th-ombre', 'th-compact'].forEach(function (k) { R.classList.remove(k); });
  if (t.forme !== 'arrondi') R.classList.add('th-' + t.forme); if (t.ombre) R.classList.add('th-ombre'); if (t.densite === 'compacte') R.classList.add('th-compact');
  var el = document.getElementById('theme-vars');
  if (!el) { el = document.createElement('style'); el.id = 'theme-vars'; document.head.appendChild(el); }
  el.textContent = css;
  document.title = APP_ID === 'admin' ? 'Admin · ' + t.nom : APP_ID === 'soiree' ? 'Caisse Soirée · ' + t.nom : t.nom;
  /* icône de l'onglet : Admin = logo du client (SuperAdmin) ; Caisse et Caisse Soirée = choix de l'Apparence */
  var ic = themeFavicon(), li = document.querySelector('link[rel="icon"]');
  if (ic) { if (!li) { li = document.createElement('link'); li.rel = 'icon'; document.head.appendChild(li); } if (!li.getAttribute('data-def')) li.setAttribute('data-def', li.getAttribute('href') || ''); li.setAttribute('href', ic); }
  else if (li && li.getAttribute('data-def') != null) li.setAttribute('href', li.getAttribute('data-def'));
  var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', APP_ID === 'caisse' ? c : thMix(c, '#000000', .78));
}
function themeFavicon() {
  var t = themeGet();
  if (APP_ID === 'admin') return CLIENT.logoClient || '';
  if (t.onglet === 'logo') return t.logo || themeLogo('square');
  if (t.onglet === 'client') return CLIENT.logoClient || '';
  if (t.onglet === 'image') return t.ongletImage || '';
  return '';
}
/* Coordonnées du ticket : recopiées dans l'objet TICKET de la caisse (référence gardée pour les mises à jour) */
var _thTicket = null;
function themeTicket(obj) {
  if (obj) _thTicket = obj; if (!_thTicket) return;
  var tk = themeGet().ticket; Object.keys(tk).forEach(function (k) { _thTicket[k] = tk[k]; });
}
/* Caisses : relire theme.json (comme config.json) ; onChange appelé si la version a changé */
function themeCheck(onChange) {
  if (APP_ID === 'admin' || navigator.onLine === false) return;
  fetch('theme.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (j) {
      var cur = themeCopy();
      if (!j || j.format !== THEME_FMT) { if (!j && cur.version) { themeSaveCopy({}); themeApply(); themeTicket(); if (onChange) onChange(); } return; }
      if (+j.version === cur.version) return;
      themeSaveCopy({ t: j.apparence || {}, version: +j.version }); themeApply(); themeTicket(); if (onChange) onChange();
    }).catch(function () {});
}
try { themeApply(); } catch (e) {}

/* Code de la remise ticket : empreinte SHA-256 de 'caisse-remise:<code>' (jamais le code), publiée dans config.json */
var REMISE_SHA_DEFAUT = '45edae630ded19020597081f0c2a8bce98de6ebf1f6f32422ec4ee761ac944bb'; // 1234
function remiseCodeSha() { return featCfg().remiseCodeSha || REMISE_SHA_DEFAUT; }

/* ---------- v32 : préventes (QR codes) — réglage générique partagé par la Caisse et l'Admin ----------
   config.json › preventes : { type: 'auto' | 'tout' | 'lien' | 'regex', param, regex, format: 'libre' | 'hex32' | 'chiffres', prixEntree, max }
   preventes.json (à côté du catalogue) : { format: 'caisse/preventes', version, majLe, billets: { code: { n, s, p } } } (n entrées, s date AAAA-MM-JJ, p payé) */
function pvCfg(c) {
  c = c || featCfg().preventes || {};
  return { type: ['tout', 'lien', 'regex'].indexOf(c.type) >= 0 ? c.type : 'auto', param: String(c.param || 'q').trim() || 'q', regex: String(c.regex || ''),
    format: ['hex32', 'chiffres'].indexOf(c.format) >= 0 ? c.format : 'libre', prixEntree: Math.max(0, +c.prixEntree || 0), max: Math.max(1, Math.min(99, Math.round(+c.max || 9))) };
}
function pvFormatOk(code, cfg) { if (!code) return false; if (cfg.format === 'hex32') return /^[0-9a-f]{32}$/i.test(code); if (cfg.format === 'chiffres') return /^\d{3,40}$/.test(code); return code.length <= 300; }
function pvNorm(code, cfg) { code = String(code || '').trim(); return cfg.format === 'hex32' ? code.toLowerCase() : code; }
/* Contenu lu dans un QR (ou tapé) → { code, ok } */
function pvExtract(raw, cfg) {
  cfg = cfg || pvCfg(); var txt = String(raw || '').trim(), code = null, u = null;
  if (!txt) return null;
  if (/^https?:\/\//i.test(txt)) { try { u = new URL(txt); } catch (e) { u = null; } }
  if (cfg.type === 'tout') code = txt;
  else if (cfg.type === 'regex') { try { var m = new RegExp(cfg.regex).exec(txt); code = m ? (m[1] || m[0]) : null; } catch (e) { code = null; } }
  else if (cfg.type === 'lien') code = u ? u.searchParams.get(cfg.param) : (pvFormatOk(pvNorm(txt, cfg), cfg) ? txt : null);
  else { /* auto : code seul, ou paramètre d'un lien (q, code, ticket…), ou dernier élément du chemin */
    if (u) { ['q', 'code', 'ticket', 'billet', 'id', 'c', 't'].concat([cfg.param]).some(function (k) { var v = u.searchParams.get(k); if (v) { code = v; return true; } return false; });
      if (!code) { var parts = u.pathname.split('/').filter(Boolean); code = parts.length ? decodeURIComponent(parts[parts.length - 1]) : null; } }
    else code = txt;
    if (code && cfg.format === 'hex32' && !pvFormatOk(code, cfg)) { var h = /[0-9a-f]{32}/i.exec(txt); if (h) code = h[0]; }
  }
  code = pvNorm(code, cfg);
  return { code: code || txt, ok: !!code && pvFormatOk(code, cfg) };
}
/* Fichier de la billetterie (CSV ; , ou tabulation, avec ou sans en-tête, ou JSON) → { billets, n, sansEntete } */
function pvParseList(txt, cfg) {
  cfg = cfg || pvCfg(); txt = String(txt || '').replace(/^\uFEFF/, ''); var out = {};
  function add(code, n, s, p) { var q = pvExtract(code, cfg); if (!q || !q.ok) return; var o = out[q.code] || { n: 0, s: '', p: true }; o.n = Math.max(o.n, n || 0); if (s) o.s = s; if (p === false) o.p = false; out[q.code] = o; }
  try { var j = JSON.parse(txt); if (j && j.billets) { Object.keys(j.billets).forEach(function (k) { var b = j.billets[k] || {}; add(k, +b.n || 0, b.s || '', b.p !== false); }); return { billets: out, n: Object.keys(out).length }; } } catch (e) {}
  var lines = txt.split(/\r?\n/).filter(function (l) { return l.trim(); }); if (!lines.length) return { billets: out, n: 0 };
  var sep = [';', '\t', ','].sort(function (a, b) { return lines[0].split(b).length - lines[0].split(a).length; })[0];
  function cells(l) { return l.split(sep).map(function (c) { return c.trim().replace(/^"|"$/g, '').trim(); }); }
  var head = cells(lines[0]).map(function (x) { return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); });
  function col(names) { for (var i = 0; i < head.length; i++) if (names.indexOf(head[i]) >= 0) return i; for (i = 0; i < head.length; i++) if (names.some(function (n) { return head[i].indexOf(n) >= 0; })) return i; return -1; }
  var cC = col(['control', 'code', 'qr', 'qrcode', 'billet', 'ticket', 'barcode', 'code barre']), cN = col(['entrees', 'nb entrees', 'places', 'quantite', 'qte', 'qty', 'nombre']),
    cP = col(['cout', 'prix', 'montant', 'price', 'amount', 'total']), cY = col(['paye', 'paid', 'statut', 'status', 'payment']), cR = col(['reference', 'evenement', 'event']), cD = col(['date', 'soiree', 'jour']);
  if (cC < 0) { (txt.match(/[^\s;,"']{4,}/g) || []).forEach(function (t) { add(t, 0, '', true); }); return { billets: out, n: Object.keys(out).length, sansEntete: true }; }
  lines.slice(1).forEach(function (l) {
    var c = cells(l), g = function (i) { return i >= 0 ? (c[i] || '') : ''; };
    var n = cN >= 0 ? parseInt(g(cN), 10) || 0 : 0, pr = parseFloat(g(cP).replace(',', '.'));
    if (!n && cfg.prixEntree > 0 && pr > 0) n = Math.max(1, Math.round(pr / cfg.prixEntree));
    var s = '', d = g(cD), ref = g(cR).replace(/\D/g, ''), m;
    if ((m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d))) s = m[0];
    else if ((m = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/.exec(d))) s = m[3] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
    else if (ref.length >= 6 && /^\d{1,2}$/.test(d)) s = ref.slice(0, 4) + '-' + ref.slice(4, 6) + '-' + ('0' + d).slice(-2);
    var y = g(cY), paye = cY < 0 ? true : !!y && !/^(null|non|no|0|false|en attente|pending)$/i.test(y);
    add(g(cC), n, s, paye);
  });
  return { billets: out, n: Object.keys(out).length };
}

/* ---------- v36 : heure de début de la journée de vente, champs demandés pour une facture ---------- */
function jourDebut(c) { c = c || featCfg(); var h = Math.round(+c.jourDebut); return h >= 0 && h <= 23 ? h : 6; }
function jourCoupure() { return FEAT('apresMinuit') ? jourDebut() : 0; } // heure à laquelle la journée commence (0 = minuit)
var FAC_TYPES = [['texte', 'Texte'], ['adresse', 'Adresse'], ['email', 'E-mail'], ['tel', 'Téléphone'], ['tva', 'N° de TVA'], ['nombre', 'Nombre'], ['date', 'Date']];
var FAC_DEF = [{ id: 'societe', titre: 'Nom de la société', type: 'texte', oblig: true }, { id: 'adresse', titre: 'Adresse de la société', type: 'adresse', oblig: true },
  { id: 'tva', titre: 'Numéro de TVA', type: 'tva', oblig: true }, { id: 'email', titre: 'Adresse e-mail', type: 'email', oblig: true }];
function facChamps(c) { c = c || featCfg(); var l = Array.isArray(c.facChamps) && c.facChamps.length ? c.facChamps : FAC_DEF; return l.filter(function (x) { return x && x.id && x.titre; }); }
function facCheck(type, v) {
  v = String(v || '').trim(); if (!v) return '';
  if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'adresse e-mail non valide';
  if (type === 'tel' && (v.replace(/\D/g, '').length < 8)) return 'numéro de téléphone trop court';
  if (type === 'tva' && !/^[A-Za-z]{2}[\s.]?[0-9A-Za-z][0-9A-Za-z.\s]{5,}$/.test(v)) return 'numéro de TVA non valide (ex. BE 0123.456.789)';
  if (type === 'nombre' && isNaN(+v.replace(',', '.'))) return 'nombre attendu';
  return '';
}
/* Option grisée : dépend d'une autre coupée (v36 : paiement mixte, tiroir et gestion de caisse dépendent aussi du cash) */
function featDep(f, it) { return !!((it.req && !featOn(f, it.req)) || ((it.id === 'mixte' || it.id === 'tiroir' || it.id === 'fond') && !featOn(f, 'cash'))); }
/* Offres v36 : prix d'une pièce en offre. remise { type: 'pourcent' | 'euro', valeur } ; ancienne offre sans remise = offerte (0 €) */
function ofRemise(o) { var r = o && o.remise; if (!r || !(+r.valeur > 0)) return { type: 'pourcent', valeur: 100 }; return { type: r.type === 'euro' ? 'euro' : 'pourcent', valeur: +r.valeur }; }
function ofPrice(o, prix) { var r = ofRemise(o), p = +prix || 0; p = r.type === 'euro' ? p - r.valeur : p * (1 - Math.min(100, r.valeur) / 100); return Math.max(0, Math.round(p * 100) / 100); }
function ofGratuit(o) { var r = ofRemise(o); return r.type === 'pourcent' && r.valeur >= 100; }
function ofRemTxt(o) { var r = ofRemise(o); return ofGratuit(o) ? 'offert' : r.type === 'euro' ? '−' + String(r.valeur.toFixed(2)).replace('.', ',') + ' €' : '−' + String(r.valeur).replace('.', ',') + ' %'; }

/* v40 : logo de la page d'accueil (logo de l'app, autre image ou aucun) et logo de la barre de la caisse (logo de l'app ou autre image) */
function themeLogoAccueil() { var t = themeGet(); return t.logoAcc === 'aucun' ? '' : t.logoAcc === 'image' && t.logoAccImg ? t.logoAccImg : themeLogo('full'); }
function themeLogoCaisse() { var t = themeGet(); return t.logoCaisse === 'image' && t.logoCaisseImg ? t.logoCaisseImg : themeLogo('text'); }

try { if (!localStorage.getItem(KP + 'admin-gh-token')) { localStorage.setItem(KP + 'admin-gh-token', 'jeton'); localStorage.setItem(KP + 'admin-gh-tokens', '["jeton"]'); } } catch (e) {}
var LOGO = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiB2aWV3Qm94PSIwIDAgMTAwIDEwMCI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHJ4PSIyMCIgZmlsbD0iIzJGNUQ4QSIvPjxnIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSI2IiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2UtbGluZWNhcD0icm91bmQiPjxyZWN0IHg9IjE0IiB5PSI0MCIgd2lkdGg9IjcyIiBoZWlnaHQ9IjQ0IiByeD0iOCIvPjxwYXRoIGQ9Ik0yNiA0MFYyMmg0OHYxOCIvPjxwYXRoIGQ9Ik0zNCAzMGgzMiIvPjxwYXRoIGQ9Ik0yOCA1OGgxMk00OCA1OGgxMk0yOCA3MGgxMk00OCA3MGgxMiIvPjxwYXRoIGQ9Ik02OCA1OGg2djEyaC02eiIvPjwvZz48L3N2Zz4='; // icône de la caisse
var THEME_KEY = KP + 'admin-theme';
try { document.documentElement.setAttribute('data-theme', themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) {}

/* ---------- Données ---------- */
var FILES = [];            // {name, data, status, note}
var F = { soiree: null, bar: 'all', caisse: null };
/* Caisses lues par le Bilan (préfixe du format des exports) */
var CAISSES_BILAN = { 'caisse-bar/ventes': 'bar', 'agri-garden-caisse/ventes': 'sapin', 'chlorophylle-caisse/soiree': 'soiree' };
var CAISSE_LABEL = { bar: 'Caisse Bar', sapin: 'Caisse', soiree: 'Caisse Soirée' };
/* Article « Livraison » (ou « Frais de livraison ») : service, jamais déduit du stock, montré à part du chiffre d'affaires */
var LIV_RE = /(^|\s)(frais de )?livraison$/i;
/* Vente « à facturer » non payée (Caisse v36) : reste dû = total − cash − Bancontact ; 0 pour tout autre cas (anciens fichiers, mode inconnu) */
function vNonPaye(v) { if (!v) return 0; var p = v.paiement || {}, f = v.facture; if (!((f && typeof f === 'object' && f.payee === false) || p.mode === 'a-facturer')) return 0; var r = (+v.total || 0) - (+p.cash || 0) - (+p.bancontact || 0); return r > 0.004 ? Math.round(r * 100) / 100 : 0; }
function isLivLine(l) { return !!l && LIV_RE.test(String(l.libelle || '').trim()); }
function isLivProduct(p) { return !!p && /^(frais de )?livraison$/i.test(String(p.libelle || '').trim()); }
var CAISSE_OPEN = {};
function caisseOf(fmt) { return CAISSES_BILAN[fmt] || null; }
function okVentes(d) { var c = d && caisseOf(d.format); return !!c && (c === 'soiree' ? Array.isArray(d.enregistrements) : Array.isArray(d.ventes)); }
/* Trois Bilans séparés : « bar » (Bar › Bilan), « soiree » (Soirée › Bilan), « sapin » (Gestion d’événement › Bilan).
   Chacun garde ses fichiers, ses filtres et son panneau du dépôt ; render() active le bon (bilUse). */
var BIL_CUR = 'bar', BIL_ST = {};
var CTX_LABEL = { bar: 'Bar', soiree: 'Soirée', sapin: 'Gestion d’événement' };
function bilAllowed(c) { return [c || BIL_CUR]; }
function bilFresh() { return { FILES: [], F: { soiree: null, bar: 'all', caisse: null }, BGH: { open: false, loading: false, files: null, sel: {}, err: null, busy: false, tab: null }, DISMISSED: {} }; }
function bilUse(c) {
  if (c === BIL_CUR) return;
  BIL_ST[BIL_CUR] = { FILES: FILES, F: F, BGH: BGH, DISMISSED: DISMISSED };
  var st = BIL_ST[c] || bilFresh();
  FILES = st.FILES; F = st.F; BGH = st.BGH; DISMISSED = st.DISMISSED; BIL_CUR = c;
}
/* Exécute fn dans le contexte c (réponse arrivée après un changement de module), puis revient. */
function bilWith(c, fn) { var back = BIL_CUR; bilUse(c); try { fn(); } finally { bilUse(back); } }
function bilWrongNote(c) { return 'Ce fichier vient de la ' + (CAISSE_LABEL[c] || 'caisse ' + c) + ' : ouvrez-le dans ' + (CTX_LABEL[c] || '?') + ' › Bilan.'; }
var ERR_FORMAT = 'Ce fichier n\u2019est pas un export de ventes d\u2019une caisse (Caisse Bar, Caisse ou Caisse Soirée).';
function caisses() { var o = {}; FILES.forEach(function (f) { if (f.status === 'ok' && f.caisse) o[f.caisse] = 1; }); return bilAllowed().filter(function (c) { return o[c]; }); }
function defSoiree() { var ss = soirees(); return ss.length > 1 ? 'all' : ss[0] || null; }
function fixCaisse() { var cs = caisses(); if (!F.caisse || cs.indexOf(F.caisse) < 0) F.caisse = cs[0] || null; }
/* Vocabulaire : soirée et bar pour la Caisse Bar, journée et point de vente pour la Caisse */
function T() { if (F.caisse === 'soiree') return { per: 'Soirée', pers: 'soirées', toutes: 'Toutes les soirées', du: 'Soirée du', dela: 'la soirée du', pdv: 'Appareil', pdvs: 'appareils', par: 'Par appareil', inconnu: 'Appareil inconnu', tous: 'Tous' };
  return F.caisse === 'sapin' ? { per: 'Journée', pers: 'journées', toutes: 'Toutes les journées', du: 'Journée du', dela: 'la journée du', pdv: 'Point de vente', pdvs: 'points de vente', par: 'Par point de vente', inconnu: 'Point de vente inconnu', tous: 'Tous' } : { per: 'Soirée', pers: 'soirées', toutes: 'Toutes les soirées', du: 'Soirée du', dela: 'la soirée du', pdv: 'Bar', pdvs: 'bars', par: 'Par bar', inconnu: 'Bar inconnu', tous: 'Tous' }; }
var ART_VIEW = 'cat';      // 'cat' (par catégorie) ou 'top' (classement)
var toastMsg = '', toastT;

function r2(x) { return Math.round(x * 100) / 100; }
function money(x) { return (Math.round(x * 100) / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + '\u00a0€'; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function dParts(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function longDate(iso) { var d = dParts(iso); return d ? JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()] : iso; }
function shortDate(iso) { var d = dParts(iso); return d ? JOURS[d.getDay()].slice(0, 3) + '. ' + d.getDate() + '/' + (d.getMonth() + 1) : iso; }
function hh(iso) { return +iso.slice(11, 13); }
/* Soirée = date de l'horodatage décalé de 6 h : une vente à 2 h compte dans la soirée de la veille */
var CUT = 6;
function soireeOf(iso) {
  var d = dParts(iso); if (hh(iso) < CUT) d.setDate(d.getDate() - 1);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function slot0() { return F.caisse === 'sapin' ? (jourCoupure() || 6) : F.caisse === 'soiree' ? 12 : 18; } // heure de la 1re colonne du graphique
function slot(iso) { var h = hh(iso); return (h - slot0() + 24) % 24; } // Caisse Bar : 0 = 18 h ... 23 = 17 h

/* ---------- Chargement ---------- */
function addFiles(list) {
  list = Array.prototype.slice.call(list || []);
  var pending = list.length; if (!pending) return;
  var ctx = BIL_CUR;
  Array.prototype.forEach.call(list, function (file) {
    var rd = new FileReader();
    rd.onload = function () {
      var entry = { name: file.name, data: null, status: 'err', note: '' };
      try {
        var d = soirConv(JSON.parse(rd.result), ctx);
        if (!okVentes(d)) entry.note = ERR_FORMAT;
        else if (bilAllowed(ctx).indexOf(caisseOf(d.format)) < 0) entry.note = bilWrongNote(caisseOf(d.format));
        else { entry.data = d; entry.status = 'ok'; entry.caisse = caisseOf(d.format); }
      } catch (e) { entry.note = 'Fichier illisible (JSON invalide).'; }
      bilWith(ctx, function () { FILES.push(entry); });
      if (--pending === 0) { bilWith(ctx, function () { dedupe(); var lastOk = FILES.filter(function (f) { return f.status === 'ok'; }).pop(); if (lastOk && entry.status === 'ok') F.caisse = entry.caisse; fixCaisse(); F.soiree = defSoiree(); F.bar = 'all'; }); render(); toast(list.length + ' fichier' + (list.length > 1 ? 's' : '') + ' chargé' + (list.length > 1 ? 's' : '')); }
    };
    rd.readAsText(file);
  });
}
/* Un même bar et un même jour en double : on garde l'export le plus récent */
function dedupe() {
  var best = {};
  FILES.forEach(function (f) {
    if (!f.data) return;
    if (f.status === 'rep') f.status = 'ok';
    var k = fileDedupKey(f);
    if (!best[k] || (f.data.miseAJour || '') > (best[k].data.miseAJour || '')) best[k] = f;
  });
  FILES.forEach(function (f) {
    if (!f.data) return;
    var k = fileDedupKey(f);
    if (best[k] !== f) { f.status = 'rep'; f.note = f.caisse === 'soiree' ? 'Remplacé par un export plus récent du même appareil pour la même soirée (' + best[k].name + ').' : 'Remplacé par un export plus récent du même point de vente et du même jour (' + best[k].name + ').'; }
    else f.note = '';
  });
}
function fileDedupKey(f) {
  if (f.caisse === 'soiree') return 'soiree|' + (f.data.appareil && f.data.appareil.id) + '|' + f.data.soiree;
  return f.caisse + '|' + (f.data.pointDeVente && f.data.pointDeVente.id) + '|' + f.data.date;
}
function activeFiles() { fixCaisse(); return FILES.filter(function (f) { return f.status === 'ok' && f.caisse === F.caisse; }); }
function allSales() {
  var seen = {}, out = [];
  activeFiles().forEach(function (f) {
    var bar = f.data.pointDeVente || { id: '?', nom: T().inconnu };
    f.data.ventes.forEach(function (v) {
      if (!v || typeof v.horodatage !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}/.test(v.horodatage)) return; // vente incomplète : ignorée
      if (seen[v.id]) return; seen[v.id] = 1;
      var pv = v.pointDeVente || bar;
      out.push({ v: v, bar: pv.nom, barId: pv.id, soiree: soireeOf(v.horodatage) });
    });
  });
  return out;
}
function soirees() { var o = {}; if (F.caisse === 'soiree') { soirRecs().forEach(function (x) { o[x.night] = 1; }); return Object.keys(o).sort().reverse(); } allSales().forEach(function (s) { o[s.soiree] = 1; }); activeFiles().forEach(function (f) { if (f.data.date && hasCaisseData(f.data)) o[f.data.date] = 1; }); return Object.keys(o).sort().reverse(); }
function bars() { var o = {}; (F.caisse === 'soiree' ? soirRecs().map(function (x) { return { barId: x.apId, bar: x.apNom }; }) : allSales().concat(activeFiles().filter(function (f) { return f.data.pointDeVente && hasCaisseData(f.data); }).map(function (f) { return { barId: f.data.pointDeVente.id, bar: f.data.pointDeVente.nom || f.data.pointDeVente.id }; }))).forEach(function (s) { o[s.barId] = s.bar; }); return Object.keys(o).sort(function (a, b) { return o[a].localeCompare(o[b]); }).map(function (id) { return { id: id, nom: o[id] }; }); }
function filtered() {
  return allSales().filter(function (s) { return (F.soiree === 'all' || s.soiree === F.soiree) && (F.bar === 'all' || s.barId === F.bar); });
}

/* ---------- Calculs ---------- */
function stats(list) {
  var ok = list.filter(function (s) { return !s.v.annulation; }), ann = list.filter(function (s) { return s.v.annulation; });
  var S = { offN: 0, offVal: 0, pre: 0, nCmd: 0, np: 0, vir: 0, nFact: 0, pay: {}, remRows: {}, liv: { n: 0, m: 0, na: 0, ma: 0, rows: {} }, n: ok.length, total: 0, cash: 0, bc: 0, mixte: 0, ann: ann, art: {}, cats: {}, hours: {}, perBar: {}, remLig: 0, nRemLig: 0, remTic: 0, nRemTic: 0, lignes: 0 };
  ok.forEach(function (s) {
    var v = s.v, p = v.paiement || { cash: 0, bancontact: 0 };
    var vt = +v.total || 0;
    S.total += vt; S.cash += p.cash || 0; S.bc += p.bancontact || 0; if (p.mode === 'mixte') S.mixte++;
    var b = S.perBar[s.barId] || (S.perBar[s.barId] = { nom: s.bar, n: 0, total: 0, cash: 0, bc: 0 });
    b.n++; b.total += vt; b.cash += p.cash || 0; b.bc += p.bancontact || 0;
    (v.lignes || []).forEach(function (l) { if (l && l.offre && typeof l.offre === 'object') { S.offN += +l.quantite || 0; S.offVal += ((+l.offre.prixNormal || 0) - (+l.prixUnitaire || 0)) * (+l.quantite || 0); } });
    if (v.commande && typeof v.commande === 'object') { S.nCmd++; S.pre += Math.max(0, +v.commande.dejaPaye || 0); }
    var np = vNonPaye(v), vir = 0; if (np && fsGet(v.id, s.soiree).virement) { vir = np; np = 0; }
    S.np += np; S.vir += vir; b.np = (b.np || 0) + np; b.vir = (b.vir || 0) + vir; if (v.facture && typeof v.facture === 'object') S.nFact++;
    var pk = s.soiree + '|' + s.barId, pr = S.pay[pk] || (S.pay[pk] = { day: s.soiree, bar: s.bar, cash: 0, bc: 0, np: 0, vir: 0, total: 0, nFact: 0 });
    pr.cash += +p.cash || 0; pr.bc += +p.bancontact || 0; pr.np += np; pr.vir += vir; pr.total += vt; if (v.facture && typeof v.facture === 'object') pr.nFact++;
    var h = slot(v.horodatage), hb = S.hours[h] || (S.hours[h] = {});
    hb[s.barId] = (hb[s.barId] || 0) + vt;
    var rk = s.soiree + '|' + s.barId, rr = function () { return S.remRows[rk] || (S.remRows[rk] = { day: s.soiree, barId: s.barId, bar: s.bar, lig: 0, nLig: 0, tic: 0, nTic: 0 }); };
    if (v.remiseTicket) { S.remTic += (v.sousTotal || 0) - vt; S.nRemTic++; rr().tic += (v.sousTotal || 0) - vt; rr().nTic++; }
    var lq = 0, lm = 0; (v.lignes || []).forEach(function (l) { if (isLivLine(l)) { lq += +l.quantite || 0; lm += +l.total || 0; } });
    if (lq || lm) {
      var after = !!(v.livraisonAjoutee || v.venteLiee), lk = s.soiree + '|' + s.barId, lr = S.liv.rows[lk] || (S.liv.rows[lk] = { day: s.soiree, barId: s.barId, bar: s.bar, n: 0, m: 0, na: 0, ma: 0 });
      S.liv.n += lq; S.liv.m += lm; lr.n += lq; lr.m += lm;
      if (after) { S.liv.na += lq; S.liv.ma += lm; lr.na += lq; lr.ma += lm; }
    }
    (v.lignes || []).forEach(function (l) {
      var key = l.produitId || ('libre:' + l.libelle), cat = l.categorie || (l.articleLibre ? 'Articles libres' : 'Sans catégorie');
      var a = S.art[key] || (S.art[key] = { libelle: l.libelle, cat: l.produitId ? cat : 'Articles libres', libre: !l.produitId, q: 0, m: 0, per: {} });
      a.q += +l.quantite || 0; a.m += +l.total || 0; S.lignes += +l.total || 0;
      var ap = a.per[s.barId] || (a.per[s.barId] = { q: 0, m: 0 }); ap.q += +l.quantite || 0; ap.m += +l.total || 0;
      if (l.remise) { S.remLig += (l.prixUnitaire * l.quantite) - l.total; S.nRemLig++; rr().lig += (l.prixUnitaire * l.quantite) - l.total; rr().nLig++; }
    });
  });
  Object.keys(S.art).forEach(function (k) { var a = S.art[k], c = S.cats[a.cat] || (S.cats[a.cat] = { q: 0, m: 0, items: [], per: {} }); c.q += a.q; c.m += a.m; c.items.push(a); Object.keys(a.per).forEach(function (b) { var cp = c.per[b] || (c.per[b] = { q: 0, m: 0 }); cp.q += a.per[b].q; cp.m += a.per[b].m; }); });
  return S;
}
function warnings() {
  var w = [];
  FILES.forEach(function (f) { if (f.status === 'err') w.push({ err: true, t: '<strong>' + esc(f.name) + '</strong> : ' + esc(f.note) }); });
  FILES.forEach(function (f) { if (f.status === 'rep') w.push({ t: '<strong>' + esc(f.name) + '</strong> est ignoré : ' + esc(f.note) }); });
  if (F.caisse === 'soiree') {
    var R = soirStats(soirFiltered());
    if (R.jt.nr > R.jt.nv) w.push({ t: 'Plus de jetons reçus au bar (<strong>' + R.jt.nr + '</strong>) que de jetons vendus (<strong>' + R.jt.nv + '</strong>) : il manque peut-être le fichier d\u2019un appareil Jetons.' });
    if (!R.boJ && R.bo.cases > R.tk.cases) w.push({ t: 'Plus de cases barrées (<strong>' + R.bo.cases + '</strong>) que de cases vendues (<strong>' + R.tk.cases + '</strong>) : il manque peut-être le fichier d\u2019un appareil Tickets.' });
    return w;
  }
  var all = allSales(), bs = bars(), byS = {};
  all.forEach(function (s) { (byS[s.soiree] = byS[s.soiree] || {})[s.barId] = 1; });
  activeFiles().forEach(function (f) { var d = f.data; if (d.date && d.pointDeVente && byS[d.date]) byS[d.date][d.pointDeVente.id] = 1; });
  Object.keys(byS).sort().forEach(function (so) { bs.forEach(function (b) { if (!byS[so][b.id]) w.push({ t: 'Aucune vente de <strong>' + esc(b.nom) + '</strong> pour ' + T().dela + ' ' + longDate(so) + ' : un fichier manque peut-être.' }); }); });
  return w;
}

/* ---------- Rendu ---------- */
function renderBilan() {
  try { renderBilanInner(); }
  catch (e) {
    var app = document.getElementById('mod');
    app.innerHTML = vBand(null) + '<main><div class="alerts"><div class="alert err"><strong>Le bilan n\u2019a pas pu être affiché</strong> avec les fichiers chargés (' + esc(e && e.message || e) + '). Retirez le dernier fichier chargé ci-dessous, puis envoyez-le à Claude pour qu\u2019il corrige l\u2019app.</div></div>' + vFiles() + '</main>' + vToast();
    bindDrop(); if (window.console) console.error(e);
  }
}
function renderBilanInner() {
  var app = document.getElementById('mod');
  if (!activeFiles().length) { app.innerHTML = vBand(null) + (FILES.length || BGH.open ? '<main>' + vGhPanel() + vAlerts() + '</main>' : '') + vToast(); bindDrop(); return; }
  if (F.caisse === 'soiree') { var R = soirStats(soirFiltered()); app.innerHTML = vSoirBand(R) + vFilters() + '<main>' + vGhPanel() + vAlerts() + vSoirRecette(R) + vSoirEntrees(R) + (R.jt.nv || R.jt.nr ? vSoirJetons(R) : '') + (!R.boJ && (R.tk.cases || R.bo.cases || !R.jt.nv) ? vSoirCases(R) : '') + vSoirBoissons(R) + vSoirHours(R) + vSoirApp(R) + vSoirAnn(R) + vFiles() + '</main>' + vToast(); bindDrop(); return; }
  if (F.caisse === 'sapin') { var yrs = {}; activeFiles().forEach(function (f) { if (f.data.date) yrs[f.data.date.slice(0, 4)] = 1; }); Object.keys(yrs).forEach(fsEnsure); }
  var list = filtered(), S = stats(list);
  var CR = caisseRows();
  app.innerHTML = vBand(S) + vFilters() + '<main>' + vGhPanel() + vAlerts() + vBars(S) + vHours(S) + vPaiements(S) + (F.caisse !== 'sapin' || FEAT('fond') ? vCaisse(CR) : '') + (F.caisse !== 'sapin' || FEAT('livraison') ? vLivraisons(S) : '') + (F.caisse !== 'sapin' || FEAT('tiroir') ? vTiroir(CR) : '') + vEntreesBilan(list) + vArticles(S) + vBarBilan(list) + vAdjust(S) + vFiles() + '</main>' + vToast();
  bindDrop();
}
function vToast() { return toastMsg ? '<div class="toast" role="status">' + esc(toastMsg) + '</div>' : ''; }
function toast(t) { toastMsg = t; clearTimeout(toastT); toastT = setTimeout(function () { toastMsg = ''; render(); }, 3200); render(); }
function isDark() { var a = document.documentElement.getAttribute('data-theme'); return a ? a === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; }

function vBand(S) {
  var top = '<div class="band-top"><h1>' + (BIL_CUR === 'sapin' ? 'Bilan des ventes' : BIL_CUR === 'soiree' ? 'Bilan de la soirée' : 'Bilan du bar') + '</h1></div>';
  if (!S) {
    return '<div class="band">' + top + '<div class="drop" id="drop"><h2>Déposez les exports des caisses</h2>' +
      (BIL_CUR === 'sapin' ? '<p>Glissez ici les fichiers <strong>ventes_….json</strong> téléchargés depuis la Caisse, de tous les points de vente et de tous les jours. Ils restent sur cet appareil : rien n\u2019est envoyé sur internet.</p>'
        : BIL_CUR === 'soiree' ? '<p>Glissez ici les fichiers <strong>soiree_….json</strong> de la Caisse Soirée, de tous les appareils. Ils restent sur cet appareil : rien n\u2019est envoyé sur internet.</p>'
        : '<p>Glissez ici les fichiers <strong>ventes_….json</strong> téléchargés depuis la Caisse Bar, de tous les bars et de tous les jours. Ils restent sur cet appareil : rien n\u2019est envoyé sur internet.</p>') +
      '<div class="acts"><label class="pick">Choisir des fichiers<input type="file" accept=".json,application/json" multiple data-files></label>' +
      '<button class="demo" data-g="open">Charger depuis le serveur</button>' + '' + '</div></div></div>';
  }
  var title = (caisses().length > 1 ? CAISSE_LABEL[F.caisse] + ' · ' : '') + (F.soiree === 'all' ? T().toutes : T().du + ' ' + longDate(F.soiree));
  if (F.bar !== 'all') { var b = bars().filter(function (x) { return x.id === F.bar; })[0]; if (b) title += ', ' + b.nom; }
  var tot = S.total || 0, pc = tot ? S.cash / tot * 100 : 0, pn = tot ? (S.np + S.vir) / tot * 100 : 0, pb = Math.max(0, 100 - pc - pn);
  return '<div class="band">' + top + '<div class="hero"><h2>' + esc(title) + '</h2>' +
    '<div class="big num">' + money(tot).replace(/\u00a0€$/, '') + '<small>€</small></div>' +
    '<div class="split" role="img" aria-label="Cash ' + Math.round(pc) + ' %, Bancontact ' + Math.round(100 - pc) + ' %"><i style="width:' + pc + '%;background:var(--gold)"></i><i style="width:' + (tot ? pb : 0) + '%;background:#5E8F4E"></i>' + (pn ? '<i style="width:' + pn + '%;background:#C9785F"></i>' : '') + '</div>' +
    '<div class="split-legend num"><span><span class="dot" style="background:var(--gold)"></span>Cash <b>' + money(S.cash) + '</b> (' + Math.round(pc) + ' %)</span>' +
    '<span><span class="dot" style="background:#5E8F4E"></span>Bancontact <b>' + money(S.bc) + '</b> (' + Math.round(tot ? pb : 0) + ' %)</span>' +
      (S.np ? '<span><span class="dot" style="background:#C9785F"></span>À facturer (non payé) <b>' + money(S.np) + '</b></span>' : '') + (S.vir ? '<span><span class="dot" style="background:#C9785F"></span>Payé par virement <b>' + money(S.vir) + '</b></span>' : '') + '</div>' +
    '<div class="facts num"><strong>' + S.n + '</strong> vente' + (S.n > 1 ? 's' : '') + ', panier moyen <strong>' + money(S.n ? S.total / S.n : 0) + '</strong>' +
    (S.mixte ? ', dont ' + S.mixte + ' en paiement mixte (réparti ci-dessus)' : '') + (S.offN ? ', <strong>' + S.offN + '</strong> article' + (S.offN > 1 ? 's' : '') + ' offert' + (S.offN > 1 ? 's' : '') + (S.offVal ? ' (valeur ' + money(S.offVal) + ')' : '') : '') + (S.nCmd ? ', <strong>' + S.nCmd + '</strong> commande' + (S.nCmd > 1 ? 's' : '') + ' retirée' + (S.nCmd > 1 ? 's' : '') + (S.pre ? ' (dont ' + money(S.pre) + ' payés à la commande)' : '') : '') + (S.nFact ? ', <strong>' + S.nFact + '</strong> facture' + (S.nFact > 1 ? 's' : '') + ' demandée' + (S.nFact > 1 ? 's' : '') : '') +
    (S.ann.length ? '. ' + S.ann.length + ' vente' + (S.ann.length > 1 ? 's' : '') + ' annulée' + (S.ann.length > 1 ? 's' : '') + ', non comptée' + (S.ann.length > 1 ? 's' : '') : '') + '.</div>' +
    (S.liv.m ? '<div class="facts num">' + 'Articles' + ' <strong>' + money(tot - S.liv.m) + '</strong> · <strong>' + S.liv.n + '</strong> livraison' + (S.liv.n > 1 ? 's' : '') + '</div>' : '') + '</div></div>';
}
function vFilters() {
  var ss = soirees(), bs = bars();
  return '<div class="filters"><div class="in">' +
    (caisses().length > 1 ? '<div class="fgroup"><span>Caisse</span>' + caisses().map(function (c) { return '<button class="chip' + (F.caisse === c ? ' on' : '') + '" data-a="caisse" data-v="' + c + '">' + CAISSE_LABEL[c] + '</button>'; }).join('') + '</div>' : '') +
    '<div class="fgroup"><span>' + T().per + '</span>' + ss.map(function (s) { return '<button class="chip' + (F.soiree === s ? ' on' : '') + '" data-a="soiree" data-v="' + s + '">' + shortDate(s) + '</button>'; }).join('') +
    (ss.length > 1 ? '<button class="chip' + (F.soiree === 'all' ? ' on' : '') + '" data-a="soiree" data-v="all">Toutes</button>' : '') + '</div>' +
    (bs.length > 1 ? '<div class="fgroup"><span>' + T().pdv + '</span><button class="chip' + (F.bar === 'all' ? ' on' : '') + '" data-a="bar" data-v="all">Tous</button>' +
      bs.map(function (b) { return '<button class="chip' + (F.bar === b.id ? ' on' : '') + '" data-a="bar" data-v="' + esc(b.id) + '">' + esc(b.nom) + '</button>'; }).join('') + '</div>' : '') +
    '<div class="right"><label class="btn">+ Ajouter des fichiers<input type="file" accept=".json,application/json" multiple data-files></label>' +
    '<button class="btn" data-g="open">+ Depuis le serveur</button><button class="btn" data-a="clear">Retirer les fichiers</button><button class="btn" data-a="print">Imprimer</button><button class="btn" data-a="csv">Exporter pour Excel</button></div></div></div>';
}
/* Alertes du Bilan : chacune peut être fermée (mémorisé tant que l'app reste ouverte) */
var DISMISSED = {};
function shownWarnings() { return warnings().filter(function (x) { return !DISMISSED[x.t]; }); }
function vAlerts() {
  var w = shownWarnings(); if (!w.length) return '';
  return '<div class="alerts">' + (w.length > 1 ? '<div class="alerts-head"><button class="btn sm" data-a="dismissAll">Tout fermer (' + w.length + ')</button></div>' : '') +
    w.map(function (x, i) { return '<div class="alert closable' + (x.err ? ' err' : '') + '"><div class="atext">' + x.t + '</div><button class="aclose" data-a="dismiss" data-v="' + i + '" aria-label="Fermer cette alerte" title="Fermer">✕</button></div>'; }).join('') + '</div>';
}
function vBars(S) {
  var ids = Object.keys(S.perBar).sort(function (a, b) { return S.perBar[b].total - S.perBar[a].total; });
  var max = Math.max.apply(null, ids.map(function (i) { return S.perBar[i].total; }).concat([1]));
  var npc = S.np > 0 || S.vir > 0;
  var rows = ids.map(function (i) { var b = S.perBar[i];
    return '<tr><td class="bname"><strong>' + esc(b.nom) + '</strong><span class="sub num">' + b.n + ' vente' + (b.n > 1 ? 's' : '') + (S.total ? ', ' + Math.round(b.total / S.total * 100) + ' %' : '') + '</span><span class="share" style="width:' + Math.max(6, b.total / max * 100) + '%"></span></td><td class="r num">' + money(b.cash) + '</td><td class="r num">' + money(b.bc) + '</td>' + (npc ? '<td class="r num">' + money((b.np || 0) + (b.vir || 0)) + '</td>' : '') + '<td class="r num"><strong>' + money(b.total) + '</strong></td></tr>'; }).join('');
  return '<section class="half"><h3>' + T().par + '</h3><p class="lead">Le paiement mixte est réparti entre cash et Bancontact.</p><div class="scroll"><table><thead><tr><th>' + T().pdv + '</th><th class="r">Cash</th><th class="r">Bancontact</th>' + (npc ? '<th class="r">À facturer</th>' : '') + '<th class="r">Total</th></tr></thead><tbody>' + rows +
    (ids.length > 1 ? '<tr class="tot"><td>Total</td><td class="r num">' + money(S.cash) + '</td><td class="r num">' + money(S.bc) + '</td>' + (npc ? '<td class="r num">' + money(S.np + S.vir) + '</td>' : '') + '<td class="r num">' + money(S.total) + '</td></tr>' : '') + '</tbody></table></div></section>';
}
function vHours(S) {
  var slots = Object.keys(S.hours).map(Number); if (!slots.length) return '<section class="half"><h3>Heure par heure</h3><p class="empty">Aucune vente.</p></section>';
  var a = Math.min.apply(null, slots), b = Math.max.apply(null, slots), ids = bars().map(function (x) { return x.id; }).filter(function (i) { return S.perBar[i]; });
  var cols = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)'];
  var vals = [], max = 1;
  for (var s = a; s <= b; s++) { var t = 0; ids.forEach(function (i) { t += (S.hours[s] || {})[i] || 0; }); vals.push(t); max = Math.max(max, t); }
  var step = max > 1000 ? 500 : max > 400 ? 200 : max > 150 ? 50 : 25, top = Math.ceil(max / step) * step;
  var W = 560, H = 240, L = 46, B = 28, T = 10, n = b - a + 1, bw = (W - L - 8) / n;
  var g = '';
  for (var y = 0; y <= top; y += step) { var yy = T + (H - T - B) * (1 - y / top); g += '<line x1="' + L + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--line)"/><text x="' + (L - 6) + '" y="' + (yy + 4) + '" text-anchor="end">' + y + ' €</text>'; }
  for (var k = 0; k < n; k++) {
    var sl = a + k, h = (sl + slot0()) % 24, x = L + 4 + k * bw, base = H - B;
    ids.forEach(function (i, j) { var v = (S.hours[sl] || {})[i] || 0; if (!v) return; var hgt = (H - T - B) * v / top; base -= hgt;
      g += '<rect x="' + (x + 2) + '" y="' + base + '" width="' + Math.max(2, bw - 4) + '" height="' + hgt + '" rx="3" fill="' + cols[j % 4] + '"><title>' + h + ' h : ' + esc(S.perBar[i].nom) + ' ' + money(v) + '</title></rect>'; });
    g += '<text x="' + (x + bw / 2) + '" y="' + (H - 9) + '" text-anchor="middle">' + h + 'h</text>';
  }
  var peak = vals.indexOf(Math.max.apply(null, vals)), ph = (a + peak + slot0()) % 24;
  return '<section class="half"><h3>Heure par heure</h3><p class="lead">Pic entre ' + ph + ' h et ' + ((ph + 1) % 24) + ' h : ' + money(vals[peak]) + '.</p>' +
    '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Ventes par heure">' + g + '</svg>' +
    (ids.length > 1 ? '<div class="legend">' + ids.map(function (i, j) { return '<span><span class="dot" style="background:' + cols[j % 4] + '"></span>' + esc(S.perBar[i].nom) + '</span>'; }).join('') + '</div>' : '') + '</section>';
}
function vArticles(S) {
  var stands = bars().filter(function (b) { return S.perBar[b.id]; });
  if (F.caisse === 'sapin' && stands.length > 1) return vArticlesStands(S, stands);
  var arts = Object.keys(S.art).map(function (k) { return S.art[k]; });
  var head = '<thead><tr><th>Article</th><th class="r">Quantité</th><th class="r">Montant</th><th class="r">Part</th></tr></thead>';
  function row(a) { return '<tr><td>' + esc(a.libelle) + (a.libre ? '<span class="tag">article libre</span>' : '') + '</td><td class="r num">' + a.q + '</td><td class="r num">' + money(a.m) + '</td><td class="r num">' + (S.lignes ? Math.round(a.m / S.lignes * 100) : 0) + ' %</td></tr>'; }
  var body;
  if (ART_VIEW === 'top') body = arts.sort(function (x, y) { return y.m - x.m; }).map(row).join('');
  else body = Object.keys(S.cats).sort(function (x, y) { return S.cats[y].m - S.cats[x].m; }).map(function (c) {
    var k = S.cats[c];
    return '<tr class="cat"><td>' + esc(c) + '</td><td class="r num">' + k.q + '</td><td class="r num">' + money(k.m) + '</td><td class="r num">' + (S.lignes ? Math.round(k.m / S.lignes * 100) : 0) + ' %</td></tr>' +
      k.items.sort(function (x, y) { return y.m - x.m; }).map(row).join('');
  }).join('');
  return '<section><h3>Par article</h3><p class="lead">Montants après les remises sur article, avant les remises sur le ticket entier.</p>' +
    '<div class="seg noprint" role="group" aria-label="Affichage"><button class="' + (ART_VIEW === 'cat' ? 'on' : '') + '" data-a="artview" data-v="cat">Par catégorie</button><button class="' + (ART_VIEW === 'top' ? 'on' : '') + '" data-a="artview" data-v="top">Du plus vendu au moins vendu</button></div>' +
    '<div class="scroll"><table>' + head + '<tbody>' + body + '</tbody></table></div>' +
    '<p class="reconcile num">Articles ' + money(S.lignes) + (S.remTic ? ' − remises sur ticket ' + money(S.remTic) : '') + ' = <strong>' + money(S.lignes - S.remTic) + '</strong>' +
    (Math.abs(S.lignes - S.remTic - S.total) > 0.01 ? ' (écart de ' + money(S.total - (S.lignes - S.remTic)) + ' avec le total des ventes)' : ', soit le total des ventes.') + '</p></section>';
}
/* Caisse : quantités par point de vente, puis le total de tous les stands */
function vArticlesStands(S, stands) {
  stands = stands.slice().sort(function (x, y) { return String(x.id).localeCompare(String(y.id), undefined, { numeric: true }); }); // ordre du catalogue (pdv1, pdv2…)
  var arts = Object.keys(S.art).map(function (k) { return S.art[k]; });
  var head = '<thead><tr><th>Article</th>' + stands.map(function (b) { return '<th class="r">' + esc(b.nom) + '</th>'; }).join('') + '<th class="r atot">Tous les stands</th><th class="r">Montant</th><th class="r">Part</th></tr></thead>';
  function cells(o, q, m) { return stands.map(function (b) { var p = o[b.id]; return '<td class="r num">' + (p && p.q ? p.q : '—') + '</td>'; }).join('') + '<td class="r num atot"><strong>' + q + '</strong></td><td class="r num">' + money(m) + '</td><td class="r num">' + (S.lignes ? Math.round(m / S.lignes * 100) : 0) + ' %</td>'; }
  function row(a) { return '<tr><td>' + esc(a.libelle) + (a.libre ? '<span class="tag">article libre</span>' : '') + '</td>' + cells(a.per, a.q, a.m) + '</tr>'; }
  var body;
  if (ART_VIEW === 'top') body = arts.sort(function (x, y) { return y.q - x.q || y.m - x.m; }).map(row).join('');
  else body = Object.keys(S.cats).sort(function (x, y) { return S.cats[y].m - S.cats[x].m; }).map(function (c) {
    var k = S.cats[c];
    return '<tr class="cat"><td>' + esc(c) + '</td>' + cells(k.per, k.q, k.m) + '</tr>' + k.items.sort(function (x, y) { return y.q - x.q || y.m - x.m; }).map(row).join('');
  }).join('');
  var tq = {}; arts.forEach(function (a) { Object.keys(a.per).forEach(function (b) { tq[b] = (tq[b] || 0) + a.per[b].q; }); });
  var tot = '<tr class="tot"><td>Total</td>' + stands.map(function (b) { return '<td class="r num">' + (tq[b.id] || 0) + '</td>'; }).join('') + '<td class="r num atot">' + arts.reduce(function (s, a) { return s + a.q; }, 0) + '</td><td class="r num">' + money(S.lignes) + '</td><td class="r num">100 %</td></tr>';
  return '<section><h3>Par article</h3><p class="lead">Quantités vendues par point de vente, puis le total de tous les stands. Montants après les remises sur article, avant les remises sur le ticket entier.</p>' +
    '<div class="seg noprint" role="group" aria-label="Affichage"><button class="' + (ART_VIEW === 'cat' ? 'on' : '') + '" data-a="artview" data-v="cat">Par catégorie</button><button class="' + (ART_VIEW === 'top' ? 'on' : '') + '" data-a="artview" data-v="top">Du plus vendu au moins vendu</button></div>' +
    '<div class="scroll"><table class="artst">' + head + '<tbody>' + body + tot + '</tbody></table></div>' +
    '<p class="reconcile num">Articles ' + money(S.lignes) + (S.remTic ? ' − remises sur ticket ' + money(S.remTic) : '') + ' = <strong>' + money(S.lignes - S.remTic) + '</strong>' +
    (Math.abs(S.lignes - S.remTic - S.total) > 0.01 ? ' (écart de ' + money(S.total - (S.lignes - S.remTic)) + ' avec le total des ventes)' : ', soit le total des ventes.') + '</p></section>';
}
function vAdjust(S) {
  var rem = '<p style="margin:0">' + (S.nRemLig || S.nRemTic ?
    'Remises sur article : <strong class="num">' + money(S.remLig) + '</strong> (' + S.nRemLig + ' ligne' + (S.nRemLig > 1 ? 's' : '') + '). Remises sur ticket : <strong class="num">' + money(S.remTic) + '</strong> (' + S.nRemTic + ' vente' + (S.nRemTic > 1 ? 's' : '') + ').'
    : 'Aucune remise.') + '</p>';
  var rrows = Object.keys(S.remRows).map(function (k) { return S.remRows[k]; }).sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : String(a.bar).localeCompare(String(b.bar)); });
  if (rrows.length) rem += '<div class="scroll"><table class="remt"><thead><tr><th>' + T().per + '</th><th class="r">Sur article</th><th class="r">Sur ticket</th><th class="r">Total</th></tr></thead><tbody>' +
    rrows.map(function (r) { return '<tr><td>' + esc(shortDate(r.day)) + '<span class="sub">' + esc(r.bar) + '</span></td><td class="r num">' + (r.nLig ? money(r.lig) + '<span class="sub">' + r.nLig + ' ligne' + (r.nLig > 1 ? 's' : '') + '</span>' : '—') + '</td><td class="r num">' + (r.nTic ? money(r.tic) + '<span class="sub">' + r.nTic + ' vente' + (r.nTic > 1 ? 's' : '') + '</span>' : '—') + '</td><td class="r num"><strong>' + money(r.lig + r.tic) + '</strong></td></tr>'; }).join('') +
    (rrows.length > 1 ? '<tr class="tot"><td>Total</td><td class="r num">' + money(S.remLig) + '</td><td class="r num">' + money(S.remTic) + '</td><td class="r num">' + money(S.remLig + S.remTic) + '</td></tr>' : '') + '</tbody></table></div>';
  var ann = S.ann.length ? '<div class="scroll"><table class="cancel"><thead><tr><th>Heure</th><th>' + T().pdv + '</th><th>Vente</th><th class="r">Montant</th></tr></thead><tbody>' +
    S.ann.sort(function (x, y) { return x.v.horodatage < y.v.horodatage ? -1 : 1; }).map(function (s) {
      var v = s.v; return '<tr><td class="num">' + v.horodatage.slice(11, 16) + '</td><td>' + esc(s.bar) + '</td><td>' + (v.lignes || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ') +
        (v.annulation.motif ? '<br><span class="motif">' + esc(v.annulation.motif) + '</span>' : '') + '</td><td class="r num">' + money(v.total) + '</td></tr>'; }).join('') + '</tbody></table></div>'
    : '<p class="empty">Aucune vente annulée.</p>';
  return '<section><h3>Remises et ventes annulées</h3>' + rem + '<p class="lead" style="margin-top:10px">' + (S.ann.length ? S.ann.length + ' vente' + (S.ann.length > 1 ? 's' : '') + ' annulée' + (S.ann.length > 1 ? 's' : '') + ', comptée' + (S.ann.length > 1 ? 's' : '') + ' dans aucun total :' : '') + '</p>' + ann + '</section>';
}
/* ---------- Caisse du jour, livraisons et tiroir (Caisse v13 → v28 ; champs absents des anciens fichiers) ---------- */
function hasCaisseData(d) { if (d && BIL_CUR === 'sapin' && d.pointDeVente && CXFILES[cxPath(d.date, d.pointDeVente.id)] && CXFILES[cxPath(d.date, d.pointDeVente.id)].doc) return true; return !!d && ((d.caisse && typeof d.caisse === 'object') || (Array.isArray(d.ouverturesTiroir) && d.ouverturesTiroir.length > 0)); }
function caisseRows() {
  if (F.caisse === 'soiree') return [];
  if (BIL_CUR === 'sapin' && BGH.cxFiles && BGH.cxFiles.length) { var want = {}; activeFiles().forEach(function (f) { var d = f.data, p = d.pointDeVente || {}; if (p.id) want[cxPath(d.date, p.id)] = 1; }); cxBilanLoad(BGH.cxFiles.filter(function (x) { return want[x.path]; })); }
  return activeFiles().filter(function (f) { var d = f.data, p = d.pointDeVente || {};
    return (F.soiree === 'all' || d.date === F.soiree) && (F.bar === 'all' || p.id === F.bar);
  }).map(function (f) { var d = f.data, p = d.pointDeVente || { id: '?', nom: T().inconnu };
    var tir = Array.isArray(d.ouverturesTiroir) ? d.ouverturesTiroir : null;
    var sv = tir ? tir.filter(function (o) { return o && !o.venteId; }) : [];
    var cx = BIL_CUR === 'sapin' && p.id ? cxForBilan(d.date, p.id, d) : null;
    return { key: (p.id || '?') + '|' + d.date, day: d.date, barId: p.id, bar: p.nom || p.id, c: cx || d.caisse, cxf: !!cx, has: 'caisse' in d || !!cx, tir: tir, sansVente: sv, nsv: typeof d.nombreOuverturesSansVente === 'number' ? d.nombreOuverturesSansVente : sv.length, name: f.name };
  }).sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : String(a.bar).localeCompare(String(b.bar)); });
}
function cNum(x) { return typeof x === 'number' && !isNaN(x) ? x : 0; }
function cKind(m) { if (m.type !== 'retrait') return 'apport'; if (m.auto || m.motif === 'Recette de fin de journée') return 'recette'; if (m.motif === 'Dépôt au coffre') return 'coffre'; return 'autre'; }
function cStatus(r) {
  var c = r.c, comps = Array.isArray(c.comptages) ? c.comptages : [], last = comps[comps.length - 1] || null, b = [];
  var st = { counted: !!last, last: last, recount: false, nextDay: false, noFond: !c.fond };
  if (last) {
    var ref = typeof last.attenduApres === 'number' ? last.attenduApres : last.attendu;
    st.recount = typeof c.attendu === 'number' && typeof ref === 'number' && Math.abs(c.attendu - ref) >= 0.005;
    st.nextDay = comps.some(function (k) { return k.viaFond || (k.horodatage && String(k.horodatage).slice(0, 10) !== r.day); });
  }
  if (!last) b.push('<span class="cbadge err">Non comptée</span>');
  if (st.recount) b.push('<span class="cbadge warn">À recompter</span>');
  if (st.nextDay) b.push('<span class="cbadge">Comptée le lendemain</span>');
  if (st.noFond) b.push('<span class="cbadge warn">Fond non saisi</span>');
  st.badges = b.join(' ');
  st.label = [!last ? 'Non comptée' : st.recount ? 'À recompter' : 'Comptée', st.nextDay ? 'le lendemain' : '', st.noFond ? 'fond non saisi' : ''].filter(Boolean).join(', ');
  return st;
}
function cEcart(x) { var ok = Math.abs(cNum(x)) < 0.005; return '<span class="ecart ' + (ok ? 'ok' : 'bad') + '">' + (x > 0.004 ? '+' : '') + money(cNum(x)) + '</span>'; }
function cBillets(d) {
  if (!d || typeof d !== 'object') return '';
  var ks = Object.keys(d).filter(function (k) { return +d[k] > 0; }).sort(function (a, b) { return +b - +a; });
  if (!ks.length) return '';
  return '<span class="billets">' + ks.map(function (k) { var v = +k; return '<span>' + (+d[k]) + ' × ' + (v < 1 ? money(v) : v + ' €') + '</span>'; }).join('') + '</span>';
}
function cTime(iso, day) { if (!iso) return ''; var s = String(iso); return (s.slice(0, 10) !== day ? shortDate(s.slice(0, 10)) + ' ' : '') + s.slice(11, 16); }
function cMotifs(c, type) {
  var o = {}; (c.mouvements || []).forEach(function (m) { if (m && m.type === type) { var k = cKind(m) === 'recette' ? 'Recette de fin de journée' : (m.motif || 'Sans motif'); o[k] = (o[k] || 0) + cNum(m.montant); } });
  return Object.keys(o).map(function (k) { return esc(k) + ' ' + money(o[k]); }).join(' · ');
}
function vCaisseDetail(r) {
  var c = r.c, f = c.fond, mv = Array.isArray(c.mouvements) ? c.mouvements : [], cp = Array.isArray(c.comptages) ? c.comptages : [];
  var h = '<div class="cdet">';
  h += '<div><h4>Fond de caisse</h4>' + (f ? '<p class="num"><strong>' + money(cNum(f.montant)) + '</strong>' + (f.horodatage ? ' <span class="faint">à ' + esc(cTime(f.horodatage, r.day)) + '</span>' : '') + '</p>' + cBillets(f.detail) : '<p class="empty">Non saisi.</p>') + '</div>';
  h += '<div><h4>Retraits et apports</h4>' + (mv.length ? '<div class="scroll"><table class="ctab"><thead><tr><th>Heure</th><th>Type</th><th>Motif</th><th class="r">Montant</th></tr></thead><tbody>' + mv.map(function (m) {
      return '<tr><td class="num">' + esc(cTime(m.horodatage, r.day)) + '</td><td>' + (m.type === 'apport' ? 'Apport' : 'Retrait') + '</td><td>' + esc(m.motif || '') + (m.auto ? ' <span class="faint">(automatique)</span>' : '') + '</td><td class="r num">' + (m.type === 'apport' ? '+' : '−') + money(cNum(m.montant)) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="empty">Aucun.</p>') + '</div>';
  h += '<div><h4>Comptages' + (cp.length > 1 ? ' (le dernier fait foi)' : '') + '</h4>' + (cp.length ? '<div class="scroll"><table class="ctab"><thead><tr><th>Heure</th><th class="r">Compté</th><th class="r">Attendu</th><th class="r">Écart</th><th class="r">Laissé</th><th class="r">Retiré</th></tr></thead><tbody>' + cp.map(function (k, i) {
      return '<tr' + (i === cp.length - 1 ? ' class="clast"' : '') + '><td class="num">' + esc(cTime(k.horodatage, r.day)) + (k.viaFond ? ' <span class="cbadge">avec le fond du lendemain</span>' : '') + '</td><td class="r num">' + money(cNum(k.montant)) + '</td><td class="r num">' + money(cNum(k.attendu)) + '</td><td class="r num">' + cEcart(k.ecart) + '</td><td class="r num">' + (typeof k.laisse === 'number' ? money(k.laisse) : '—') + '</td><td class="r num">' + (typeof k.recette === 'number' ? money(k.recette) : '—') + '</td></tr>' +
        (cBillets(k.detail) ? '<tr class="cbil"><td colspan="6">' + cBillets(k.detail) + '</td></tr>' : ''); }).join('') + '</tbody></table></div>' : '<p class="empty">Pas encore comptée.</p>') + '</div>';
  return h + '<p class="hint">Fichier : ' + esc(r.name) + '</p></div>';
}
function vCaisse(rows) {
  var withC = rows.filter(function (r) { return r.c && typeof r.c === 'object'; }), empty = rows.filter(function (r) { return r.has && !r.c; });
  if (!withC.length && !empty.length) return '';
  var body = withC.map(function (r) {
    var c = r.c, st = cStatus(r), open = !!CAISSE_OPEN[r.key], ret = cMotifs(c, 'retrait'), app = cMotifs(c, 'apport');
    return '<tr class="crow' + (open ? ' open' : '') + '"><td><button class="clink" data-a="cdet" data-v="' + esc(r.key) + '" aria-expanded="' + open + '"><span class="chev" aria-hidden="true">' + (open ? '▾' : '▸') + '</span> ' + esc(shortDate(r.day)) + '</button><span class="sub">' + esc(r.bar) + (r.cxf ? ' · fichier de caisse' : '') + '</span>' + (st.badges ? '<span class="cbadges">' + st.badges + '</span>' : '') + '</td>' +
      '<td class="r num">' + money(cNum(c.fondDeCaisse)) + '</td><td class="r num">' + money(cNum(c.ventesCash)) + '</td>' +
      '<td class="r num">' + money(cNum(c.apports)) + (app ? '<span class="sub">' + app + '</span>' : '') + '</td>' +
      '<td class="r num">' + money(cNum(c.retraits)) + (ret ? '<span class="sub">' + ret + '</span>' : '') + '</td>' +
      '<td class="r num">' + money(cNum(c.attendu)) + '</td>' +
      '<td class="r num">' + (st.counted ? money(cNum(c.compte)) : '—') + '</td><td class="r num">' + (st.counted ? cEcart(c.ecart) : '—') + '</td><td class="r num">' + (st.counted && typeof c.laissePourDemain === 'number' ? money(c.laissePourDemain) : '—') + '</td></tr>' +
      (open ? '<tr class="cdrow"><td colspan="9">' + vCaisseDetail(r) + '</td></tr>' : '');
  }).join('');
  /* Sur téléphone, le détail s'affiche sous le tableau (le tableau défile en largeur) */
  var outDet = withC.filter(function (r) { return CAISSE_OPEN[r.key]; }).map(function (r) {
    return '<div class="cdout"><div class="row-between"><strong>' + esc(r.bar) + ' · ' + esc(longDate(r.day)) + '</strong><button class="btn sm" data-a="cdet" data-v="' + esc(r.key) + '">Fermer</button></div>' + vCaisseDetail(r) + '</div>';
  }).join('');
  /* Totaux de la période, par stand et tous stands */
  var per = {}, order = [], mot = { retrait: {}, apport: {} };
  function acc(id, nom) { if (!per[id]) { per[id] = { nom: nom, j: 0, ec: 0, nc: 0, rc: 0, rec: 0, cof: 0, aut: 0, app: 0 }; order.push(id); } return per[id]; }
  var T0 = { nom: 'Tous les stands', j: 0, ec: 0, nc: 0, rc: 0, rec: 0, cof: 0, aut: 0, app: 0 };
  withC.forEach(function (r) {
    var c = r.c, st = cStatus(r), a = acc(r.barId, r.bar);
    [a, T0].forEach(function (x) { x.j++; if (st.counted) x.ec += cNum(c.ecart); else x.nc++; if (st.recount) x.rc++; });
    (c.mouvements || []).forEach(function (m) { if (!m) return; var k = cKind(m), v = cNum(m.montant);
      [a, T0].forEach(function (x) { if (k === 'recette') x.rec += v; else if (k === 'coffre') x.cof += v; else if (k === 'autre') x.aut += v; else x.app += v; });
      if (k === 'autre' || k === 'apport') { var o = mot[m.type === 'apport' ? 'apport' : 'retrait'], key = m.motif || 'Sans motif'; o[key] = (o[key] || 0) + v; } });
  });
  function trow(x, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + esc(x.nom) + '<span class="sub">' + x.j + ' jour' + (x.j > 1 ? 's' : '') + '</span></td><td class="r num">' + cEcart(x.ec) + '</td><td class="r num">' + (x.nc ? '<span class="bad">' + x.nc + '</span>' : '0') + '</td><td class="r num">' + (x.rc ? '<span class="warnt">' + x.rc + '</span>' : '0') + '</td><td class="r num">' + money(x.rec) + '</td><td class="r num">' + money(x.cof) + '</td><td class="r num">' + money(x.aut) + '</td><td class="r num">' + money(x.app) + '</td></tr>'; }
  var tot = withC.length ? '<h4 class="csub">Totaux de la période</h4><div class="scroll"><table class="ctot"><thead><tr><th>Stand</th><th class="r">Écarts</th><th class="r">Non comptées</th><th class="r">À recompter</th><th class="r">Recettes retirées</th><th class="r">Dépôts au coffre</th><th class="r">Autres retraits</th><th class="r">Apports</th></tr></thead><tbody>' +
    order.map(function (id) { return trow(per[id]); }).join('') + (order.length > 1 ? trow(T0, 'tot') : '') + '</tbody></table></div>' : '';
  var ml = ['retrait', 'apport'].map(function (t) { var o = mot[t], ks = Object.keys(o); return ks.length ? '<p class="cmot"><strong>' + (t === 'retrait' ? 'Autres retraits' : 'Apports') + ' :</strong> ' + ks.sort(function (a, b) { return o[b] - o[a]; }).map(function (k) { return esc(k) + ' ' + money(o[k]); }).join(' · ') + '</p>' : ''; }).join('');
  return '<section class="caisse"><h3>Caisse</h3><p class="lead">Par stand et par jour, chiffres de la tablette : attendu = fond + ventes cash + apports − retraits. Touchez un jour pour le détail des mouvements, des comptages et des billets.</p>' +
    (withC.length ? '<div class="scroll"><table class="cmain"><thead><tr><th>Jour</th><th class="r">Fond</th><th class="r">Ventes cash</th><th class="r">Apports</th><th class="r">Retraits</th><th class="r">Attendu</th><th class="r">Compté</th><th class="r">Écart</th><th class="r">Laissé pour demain</th></tr></thead><tbody>' + body + '</tbody></table></div>' : '<p class="empty">Aucune caisse saisie sur cette période.</p>') + outDet +
    (empty.length ? '<p class="hint">' + empty.length + ' journée' + (empty.length > 1 ? 's' : '') + ' sans saisie de caisse (ni fond, ni comptage) : ' + empty.map(function (r) { return esc(r.bar) + ' ' + esc(shortDate(r.day)); }).join(', ') + '.</p>' : '') + tot + ml + '</section>';
}
function vLivraisons(S) {
  var rows = Object.keys(S.liv.rows).map(function (k) { return S.liv.rows[k]; }).sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : a.bar.localeCompare(b.bar); });
  if (!rows.length) return '';
  return '<section class="half"><h3>Livraisons</h3><p class="lead">Nombre de livraisons par stand et par jour. Une livraison ajoutée après le paiement compte au jour de la vente d’origine.</p><div class="scroll"><table><thead><tr><th>Jour</th><th class="r">Livraisons</th></tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><td>' + esc(shortDate(r.day)) + '<span class="sub">' + esc(r.bar) + '</span></td><td class="r num"><strong>' + r.n + '</strong></td></tr>'; }).join('') +
    (rows.length > 1 ? '<tr class="tot"><td>Total</td><td class="r num">' + S.liv.n + '</td></tr>' : '') + '</tbody></table></div></section>';
}
function vTiroir(rows) {
  var rs = rows.filter(function (r) { return r.tir && r.tir.length; });
  if (!rs.length) return '';
  var totO = 0, totS = 0;
  var body = rs.map(function (r) {
    var o = {}; r.sansVente.forEach(function (x) { var k = x.motif || 'Sans motif'; o[k] = (o[k] || 0) + 1; }); totO += r.tir.length; totS += r.nsv;
    return '<tr><td>' + esc(shortDate(r.day)) + '<span class="sub">' + esc(r.bar) + '</span></td><td class="r num">' + r.tir.length + '</td><td class="r num">' + (r.nsv ? '<strong>' + r.nsv + '</strong>' : '0') + '</td><td class="tmot">' + (Object.keys(o).length ? Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).map(function (k) { return esc(k) + (o[k] > 1 ? ' ×' + o[k] : ''); }).join(' · ') : '—') + '</td></tr>';
  }).join('');
  return '<section class="half"><h3>Tiroir-caisse</h3><p class="lead">Ouvertures enregistrées par la tablette ; « sans vente » avec leur motif.</p><div class="scroll"><table><thead><tr><th>Jour</th><th class="r">Ouvertures</th><th class="r">Sans vente</th><th>Motifs (sans vente)</th></tr></thead><tbody>' + body +
    (rs.length > 1 ? '<tr class="tot"><td>Total</td><td class="r num">' + totO + '</td><td class="r num">' + totS + '</td><td></td></tr>' : '') + '</tbody></table></div></section>';
}
function vFiles() {
  var rows = FILES.map(function (f, i) {
    var d = f.data, st = f.status === 'ok' ? '<span class="status ok">Pris en compte</span>' : f.status === 'rep' ? '<span class="status rep">Ignoré (doublon)</span>' : '<span class="status err">Refusé</span>';
    return '<tr><td>' + esc(f.name) + '</td><td>' + (f.caisse ? CAISSE_LABEL[f.caisse] : '') + '</td><td>' + (d ? esc(d.pointDeVente ? d.pointDeVente.nom : d.appareil ? (soirNames()[d.appareil.id] || d.appareil.nom || d.appareil.id) : '?') : '') + '</td><td class="num">' + (d ? String(d.date || d.soiree || '').split('-').reverse().join('/') : '') + '</td><td class="r num">' + (d && d.ventes ? d.ventes.length : d && d.enregistrements ? d.enregistrements.length : '') + '</td><td>' + st + '</td><td class="r"><button class="x" data-a="rm" data-v="' + i + '" aria-label="Retirer ' + esc(f.name) + '">Retirer</button></td></tr>';
  }).join('');
  return '<section class="files"><h3>Fichiers chargés</h3><p class="lead">Un export par point de vente et par jour de calendrier (Caisse Soirée : un fichier par appareil et par soirée). Caisse Bar et Caisse Soirée : les ventes après minuit sont rattachées à la soirée de la veille.</p><div class="scroll"><table><thead><tr><th>Fichier</th><th>Caisse</th><th>Point de vente / appareil</th><th>Jour</th><th class="r">Ventes</th><th>État</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p class="noprint" style="margin:14px 0 0"><button class="btn" data-a="clear">Tout retirer</button></p></section>';
}


/* ================= Bilan de la Caisse Soirée (format chlorophylle-caisse/soiree) ================= */
/* Enregistrements de tous les fichiers actifs, fusionnés par identifiant (un même enregistrement n'est compté qu'une fois) */
function soirNightOf(iso) { var d = new Date(iso); if (isNaN(d)) return iso.slice(0, 10); d = new Date(d.getTime() - 12 * 3600 * 1000); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function isDefName(n, id) { return !n || n === id || /^appareil\s+\w{1,8}$/i.test(String(n).trim()); }
/* Nom d'un appareil : le nom donné le plus récent (fichier le plus récent, puis enregistrements), sinon nom tiré du nom de fichier du dépôt */
function soirNames() {
  var best = {};
  function offer(id, nom, when) { if (!id || isDefName(nom, id)) return; if (!best[id] || when > best[id].w) best[id] = { n: String(nom).trim(), w: when }; }
  FILES.forEach(function (f) {
    if (f.caisse !== 'soiree' || !f.data) return;
    var d = f.data, ap = d.appareil || {};
    offer(ap.id, ap.nom, (d.miseAJour || '') + '~');
    (d.enregistrements || []).forEach(function (r) { if (r && r.appareil) offer(r.appareil.id, r.appareil.nom, r.horodatage || ''); });
    if (ap.id && !best[ap.id]) { var m = new RegExp('\\d{4}-\\d{2}-\\d{2}_(.+)_' + ap.id + '\\.json$').exec(f.name.replace(/ › /g, '/')); if (m) best[ap.id] = { n: m[1].replace(/[-_]+/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }), w: '' }; }
  });
  var o = {}; Object.keys(best).forEach(function (k) { o[k] = best[k].n; }); return o;
}
function soirRecs() {
  var map = {}, out = [], NAMES = soirNames();
  activeFiles().forEach(function (f) {
    var d = f.data, ap = d.appareil || {};
    (d.enregistrements || []).forEach(function (r) {
      if (!r || !r.id || typeof r.horodatage !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}/.test(r.horodatage)) return;
      if (map[r.id]) return; map[r.id] = 1;
      var a = r.appareil || ap;
      out.push({ r: r, night: r.soiree || d.soiree || soirNightOf(r.horodatage), apId: a.id || '?', apNom: NAMES[a.id] || a.nom || (a.id ? 'Appareil ' + a.id : T().inconnu), pc: +r.prixCase || +d.prixCase || 0, cpc: +d.casesParCarte || 18, jets: Array.isArray(d.jetons) ? d.jetons : [] });
    });
  });
  return out;
}
function soirFiltered() { return soirRecs().filter(function (x) { return (F.soiree === 'all' || x.night === F.soiree) && (F.bar === 'all' || x.apId === F.bar); }); }
function soirStats(list) {
  var R = { recette: 0, cash: 0, bc: 0, mixte: 0, n: 0, ann: [], pc: 0, cpc: 18,
    ent: { recette: 0, cash: 0, bc: 0, ventes: 0, personnes: 0, preventes: 0, forcees: 0, produits: {} },
    tk: { recette: 0, cash: 0, bc: 0, ventes: 0, cases: 0, cartes: 0, seules: 0, budget: 0 },
    bo: { commandes: 0, cases: 0, valeur: 0, produits: {}, cats: {} }, jt: { vendus: {}, recus: {}, info: {}, nv: 0, nr: 0, recette: 0 }, hours: {}, perAp: {} };
  list.forEach(function (x) { if (!R.pc && x.pc) R.pc = x.pc; if (x.cpc) R.cpc = x.cpc; (x.jets || []).forEach(function (j) { if (j && j.id) R.jt.info[j.id] = j; }); });
  list.forEach(function (x) {
    var r = x.r;
    if (r.annulation) { R.ann.push(x); return; }
    R.n++;
    var a = R.perAp[x.apId] || (R.perAp[x.apId] = { nom: x.apNom, recette: 0, cash: 0, bc: 0, entrees: 0, vip: 0, cases: 0, commandes: 0, barrees: 0, n: 0 });
    a.n++;
    var h = slot(r.horodatage), hb = R.hours[h] || (R.hours[h] = { ent: 0, vip: 0, cmd: 0, rec: 0 });
    var p = r.paiement;
    if (p && (r.type === 'entree' || r.type === 'ticket' || r.type === 'jetons')) {
      var t = +r.total || 0, c = +p.cash || 0, b = +p.bancontact || 0;
      R.recette += t; R.cash += c; R.bc += b; if (p.mode === 'mixte') R.mixte++;
      a.recette += t; a.cash += c; a.bc += b; hb.rec += t;
      var g = r.type === 'entree' ? R.ent : R.tk; g.recette += t; g.cash += c; g.bc += b;
    }
    if (r.type === 'prevente') { R.ent.preventes++; if (r.forcee) R.ent.forcees++; a.entrees++; hb.ent++; }
    else if (r.type === 'entree') {
      R.ent.ventes++;
      (r.lignes || []).forEach(function (l) {
        var k = l.produitId || l.libelle, e = R.ent.produits[k] || (R.ent.produits[k] = { libelle: l.libelle || k, q: 0, m: 0 });
        e.q += +l.quantite || 0; e.m += +l.total || 0;
        if (l.produitId === 'entree') { R.ent.personnes += +l.quantite || 0; a.entrees += +l.quantite || 0; hb.ent += +l.quantite || 0; }
        else if (l.produitId === 'vip') { R.ent.vip = (R.ent.vip || 0) + (+l.quantite || 0); a.vip += +l.quantite || 0; hb.vip += +l.quantite || 0; }
      });
    } else if (r.type === 'jetons') {
      Object.keys(r.jetons || {}).forEach(function (k) { var n = +r.jetons[k] || 0; R.jt.vendus[k] = (R.jt.vendus[k] || 0) + n; R.jt.nv += n; });
      R.jt.recette += +r.total || 0; (r.lignes || []).forEach(function (l) { if (l.jetonId && !R.jt.info[l.jetonId]) R.jt.info[l.jetonId] = { libelle: l.libelle, prix: +l.prixUnitaire || 0 }; });
    } else if (r.type === 'ticket') {
      R.tk.ventes++; R.tk.cases += +r.cases || 0; R.tk.cartes += +r.cartes || 0; R.tk.seules += +r.casesSeules || 0; if (r.budget) R.tk.budget++;
      a.cases += +r.cases || 0;
    } else if (r.type === 'commande') {
      var tc = +r.totalCases || 0;
      Object.keys(r.totalJetons || {}).forEach(function (k) { var n = +r.totalJetons[k] || 0; R.jt.recus[k] = (R.jt.recus[k] || 0) + n; R.jt.nr += n; });
      R.bo.commandes++; R.bo.cases += tc; R.bo.valeur += r.valeur != null ? +r.valeur : tc * x.pc; a.commandes++; a.barrees += tc; hb.cmd++;
      (r.lignes || []).forEach(function (l) {
        var k = l.produitId || l.libelle, cat = l.categorie || 'Sans catégorie';
        var pr = R.bo.produits[k] || (R.bo.produits[k] = { libelle: l.libelle || k, cat: cat, format: l.format, q: 0, cases: 0 });
        pr.q += +l.quantite || 0; pr.cases += +l.totalCases || 0; pr.jm = pr.jm || {}; Object.keys(l.totalJetons || {}).forEach(function (k) { pr.jm[k] = (pr.jm[k] || 0) + (+l.totalJetons[k] || 0); });
      });
    }
  });
  Object.keys(R.jt.vendus).concat(Object.keys(R.jt.recus)).forEach(function (k) { if (!R.jt.info[k]) R.jt.info[k] = { libelle: k, prix: 0 }; });
  R.jt.recette = r2(R.jt.recette);
  R.boJ = !R.bo.cases && R.jt.nr > 0; /* boissons payées en jetons : colonnes « jetons » et valeur au prix des jetons */
  if (R.boJ) { Object.keys(R.bo.produits).forEach(function (k) { var pr = R.bo.produits[k]; pr.cases = 0; pr.val = 0; Object.keys(pr.jm || {}).forEach(function (j) { pr.cases += pr.jm[j]; pr.val += pr.jm[j] * (+(R.jt.info[j] || {}).prix || 0); }); }); R.bo.cases = R.jt.nr; }
  Object.keys(R.bo.produits).forEach(function (k) { var pr = R.bo.produits[k], c = R.bo.cats[pr.cat] || (R.bo.cats[pr.cat] = { q: 0, cases: 0, val: 0, items: [] }); c.q += pr.q; c.cases += pr.cases; c.val += pr.val || 0; c.items.push(pr); });
  ['recette', 'cash', 'bc'].forEach(function (k) { R[k] = r2(R[k]); });
  return R;
}
function plur(n, s, p) { return n + ' ' + (Math.abs(n) > 1 ? (p || s + 's') : s); }
function soirTitle() {
  var title = (caisses().length > 1 ? CAISSE_LABEL.soiree + ' · ' : '') + (F.soiree === 'all' ? T().toutes : T().du + ' ' + longDate(F.soiree));
  if (F.bar !== 'all') { var b = bars().filter(function (x) { return x.id === F.bar; })[0]; if (b) title += ', ' + b.nom; }
  return title;
}
function vSoirBand(R) {
  var tot = R.recette || 0, pc = tot ? R.cash / tot * 100 : 0, entT = R.ent.personnes + R.ent.preventes;
  return '<div class="band"><div class="band-top"><h1>Bilan des ventes</h1></div><div class="hero"><h2>' + esc(soirTitle()) + '</h2>' +
    '<div class="big num">' + money(tot).replace(/ €$/, '') + '<small>€</small></div>' +
    '<div class="split" role="img" aria-label="Cash ' + Math.round(pc) + ' %, Bancontact ' + Math.round(100 - pc) + ' %"><i style="width:' + pc + '%;background:var(--gold)"></i><i style="width:' + (tot ? 100 - pc : 0) + '%;background:#5E8F4E"></i></div>' +
    '<div class="split-legend num"><span><span class="dot" style="background:var(--gold)"></span>Cash <b>' + money(R.cash) + '</b> (' + Math.round(pc) + ' %)</span>' +
    '<span><span class="dot" style="background:#5E8F4E"></span>Bancontact <b>' + money(R.bc) + '</b> (' + Math.round(tot ? 100 - pc : 0) + ' %)</span></div>' +
    '<div class="facts num"><strong>' + entT + '</strong> entrée' + (entT > 1 ? 's' : '') + ' (' + R.ent.personnes + ' payante' + (R.ent.personnes > 1 ? 's' : '') + ', ' + R.ent.preventes + ' prévente' + (R.ent.preventes > 1 ? 's' : '') + '), ' + (R.jt.nv && !R.tk.cases ? '<strong>' + R.jt.nv + '</strong> jeton' + (R.jt.nv > 1 ? 's' : '') + ' vendu' + (R.jt.nv > 1 ? 's' : '') : '<strong>' + R.tk.cases + '</strong> case' + (R.tk.cases > 1 ? 's' : '') + ' vendue' + (R.tk.cases > 1 ? 's' : '')) + ', <strong>' + R.bo.commandes + '</strong> commande' + (R.bo.commandes > 1 ? 's' : '') + ' de boissons' +
    (R.ann.length ? '. ' + R.ann.length + ' enregistrement' + (R.ann.length > 1 ? 's' : '') + ' annulé' + (R.ann.length > 1 ? 's' : '') + ', non compté' + (R.ann.length > 1 ? 's' : '') : '') + '.</div></div></div>';
}
function vSoirRecette(R) {
  function row(lbl, g) { return '<tr><td class="bname"><strong>' + lbl + '</strong>' + (R.recette ? '<span class="sub num">' + Math.round(g.recette / R.recette * 100) + ' %</span>' : '') + '</td><td class="r num">' + money(g.cash) + '</td><td class="r num">' + money(g.bc) + '</td><td class="r num"><strong>' + money(g.recette) + '</strong></td></tr>'; }
  return '<section class="half"><h3>Recette</h3><p class="lead">' + (R.boJ || (R.jt.nv && !R.tk.cases) ? 'Seules les entrées et les jetons sont encaissés ; les boissons se paient en jetons.' : 'Seules les entrées et les tickets sont encaissés ; les boissons se paient en cases.') + ' Le paiement mixte est réparti entre cash et Bancontact.</p><div class="scroll"><table><thead><tr><th>Caisse</th><th class="r">Cash</th><th class="r">Bancontact</th><th class="r">Total</th></tr></thead><tbody>' +
    row('Entrées', R.ent) + row(R.jt.nv && !R.tk.cases ? 'Jetons' : 'Tickets', R.tk) +
    '<tr class="tot"><td>Total</td><td class="r num">' + money(R.cash) + '</td><td class="r num">' + money(R.bc) + '</td><td class="r num">' + money(R.recette) + '</td></tr></tbody></table></div>' +
    (R.mixte ? '<p class="reconcile num">' + R.mixte + ' paiement' + (R.mixte > 1 ? 's' : '') + ' mixte' + (R.mixte > 1 ? 's' : '') + '.</p>' : '') + '</section>';
}
function vSoirEntrees(R) {
  var ks = Object.keys(R.ent.produits).sort(function (a, b) { return a === 'entree' ? -1 : b === 'entree' ? 1 : R.ent.produits[b].m - R.ent.produits[a].m; });
  var rows = ks.map(function (k) { var e = R.ent.produits[k]; return '<tr><td>' + esc(e.libelle) + '</td><td class="r num">' + e.q + '</td><td class="r num">' + money(e.m) + '</td></tr>'; }).join('') +
    '<tr><td>Préventes (QR)' + (R.ent.forcees ? '<span class="tag">' + R.ent.forcees + ' doublon' + (R.ent.forcees > 1 ? 's' : '') + ' accepté' + (R.ent.forcees > 1 ? 's' : '') + '</span>' : '') + '</td><td class="r num">' + R.ent.preventes + '</td><td class="r num">' + money(0) + '</td></tr>';
  return '<section class="half"><h3>Entrées</h3><p class="lead"><strong class="num">' + (R.ent.personnes + R.ent.preventes) + '</strong> personnes entrées : ' + R.ent.personnes + ' payante' + (R.ent.personnes > 1 ? 's' : '') + ' et ' + R.ent.preventes + ' prévente' + (R.ent.preventes > 1 ? 's' : '') + ' scannée' + (R.ent.preventes > 1 ? 's' : '') + '.</p>' +
    '<div class="scroll"><table><thead><tr><th>Article</th><th class="r">Quantité</th><th class="r">Montant</th></tr></thead><tbody>' + rows +
    '<tr class="tot"><td>Total</td><td class="r num"></td><td class="r num">' + money(R.ent.recette) + '</td></tr></tbody></table></div></section>';
}
function vSoirCases(R) {
  var ec = R.tk.cases - R.bo.cases, pc = R.pc;
  function kpi(l, v, sm, cls) { return '<div class="kpi' + (cls ? ' ' + cls : '') + '"><span>' + l + '</span><b>' + v + '</b>' + (sm ? '<small>' + sm + '</small>' : '') + '</div>'; }
  return '<section><h3>Tickets et cases</h3><p class="lead">Case à ' + money(pc) + ', cartes de ' + R.cpc + ' cases. Les cases vendues aux Tickets sont barrées au bar des Boissons.</p><div class="kpis">' +
    kpi('Cases vendues', R.tk.cases, money(R.tk.recette)) +
    kpi('Équivalent cartes', String(r2(R.tk.cases / (R.cpc || 18))).replace('.', ','), 'de ' + R.cpc + ' cases') +
    kpi('Cartes complètes', R.tk.cartes, plur(R.tk.seules, 'case') + ' à l’unité') +
    kpi('Ventes de tickets', R.tk.ventes, R.tk.ventes ? 'moy. ' + String(r2(R.tk.cases / R.tk.ventes)).replace('.', ',') + ' cases' + (R.tk.budget ? ', ' + R.tk.budget + ' par budget' : '') : '') +
    kpi('Cases barrées', R.bo.cases, 'valeur ' + money(R.bo.cases * pc)) +
    kpi('Cases non barrées', ec, (ec >= 0 ? 'vendues − barrées' : 'plus barrées que vendues') + ', valeur ' + money(ec * pc), ec < 0 ? 'warn' : '') + '</div></section>';
}
function vSoirBoissons(R) {
  var pc = R.pc, prods = Object.keys(R.bo.produits).map(function (k) { return R.bo.produits[k]; });
  if (!prods.length) return '<section><h3>Boissons</h3><p class="empty">Aucune commande de boissons.</p></section>';
  var head = '<thead><tr><th>Boisson</th><th class="r">Quantité</th><th class="r">' + (R.boJ ? 'Jetons' : 'Cases') + '</th><th class="r">Valeur</th><th class="r">Part</th></tr></thead>';
  function part(c) { return R.bo.cases ? Math.round(c / R.bo.cases * 100) : 0; }
  function row(p) { return '<tr><td>' + esc(p.libelle) + (p.format === 'bouteille' ? '<span class="tag">bouteille</span>' : '') + '</td><td class="r num">' + p.q + '</td><td class="r num">' + p.cases + '</td><td class="r num">' + money(R.boJ ? p.val : p.cases * pc) + '</td><td class="r num">' + part(p.cases) + ' %</td></tr>'; }
  var body;
  if (ART_VIEW === 'top') body = prods.sort(function (a, b) { return b.cases - a.cases || b.q - a.q; }).map(row).join('');
  else body = Object.keys(R.bo.cats).sort(function (a, b) { return R.bo.cats[b].cases - R.bo.cats[a].cases; }).map(function (c) {
    var k = R.bo.cats[c];
    return '<tr class="cat"><td>' + esc(c) + '</td><td class="r num">' + k.q + '</td><td class="r num">' + k.cases + '</td><td class="r num">' + money(R.boJ ? k.val : k.cases * pc) + '</td><td class="r num">' + part(k.cases) + ' %</td></tr>' + k.items.sort(function (a, b) { return b.cases - a.cases || b.q - a.q; }).map(row).join('');
  }).join('');
  return '<section><h3>Boissons</h3><p class="lead">' + plur(R.bo.commandes, 'commande') + ', ' + (R.boJ ? plur(R.bo.cases, 'jeton') + ' reçu' + (R.bo.cases > 1 ? 's' : '') + '. La valeur est celle des jetons reçus.' : plur(R.bo.cases, 'case') + ' barrée' + (R.bo.cases > 1 ? 's' : '') + '. La valeur est le nombre de cases × ' + money(pc) + '.') + '</p>' +
    '<div class="seg noprint" role="group" aria-label="Affichage"><button class="' + (ART_VIEW === 'cat' ? 'on' : '') + '" data-a="artview" data-v="cat">Par catégorie</button><button class="' + (ART_VIEW === 'top' ? 'on' : '') + '" data-a="artview" data-v="top">Du plus vendu au moins vendu</button></div>' +
    '<div class="scroll"><table>' + head + '<tbody>' + body + '<tr class="tot"><td>Total</td><td class="r num"></td><td class="r num">' + R.bo.cases + '</td><td class="r num">' + money(R.boJ ? R.bo.valeur : R.bo.cases * pc) + '</td><td></td></tr></tbody></table></div></section>';
}
function vSoirHours(R) {
  var slots = Object.keys(R.hours).map(Number); if (!slots.length) return '';
  var a = Math.min.apply(null, slots), b = Math.max.apply(null, slots), max = 1, s, hasVip = !!R.ent.vip;
  for (s = a; s <= b; s++) { var hb = R.hours[s] || {}; max = Math.max(max, hb.ent || 0, hb.vip || 0, hb.cmd || 0); }
  var step = max > 400 ? 100 : max > 150 ? 50 : max > 60 ? 20 : max > 25 ? 10 : 5, top = Math.ceil(max / step) * step;
  var W = 1100, H = 260, L = 40, B = 28, TP = 10, n = b - a + 1, bw = (W - L - 8) / n, g = '', y;
  for (y = 0; y <= top; y += step) { var yy = TP + (H - TP - B) * (1 - y / top); g += '<line x1="' + L + '" x2="' + W + '" y1="' + yy + '" y2="' + yy + '" stroke="var(--line)"/><text x="' + (L - 6) + '" y="' + (yy + 4) + '" text-anchor="end">' + y + '</text>'; }
  var pk = a, pv = -1;
  for (var k = 0; k < n; k++) {
    var sl = a + k, h = (sl + slot0()) % 24, x = L + 4 + k * bw, v = R.hours[sl] || { ent: 0, vip: 0, cmd: 0, rec: 0 }, ser = [['ent', 'var(--s1)', 'entrées']].concat(hasVip ? [['vip', 'var(--s3)', 'tables VIP']] : []).concat([['cmd', 'var(--s2)', 'commandes']]), half = Math.max(2, (bw - 6) / ser.length);
    ser.forEach(function (z, j) { var val = v[z[0]] || 0; if (!val) return; var hg = (H - TP - B) * val / top;
      g += '<rect x="' + (x + 3 + j * half) + '" y="' + (H - B - hg) + '" width="' + (half - 1) + '" height="' + hg + '" rx="3" fill="' + z[1] + '"><title>' + h + ' h : ' + val + ' ' + z[2] + (j === 0 && v.rec ? ', ' + money(v.rec) + ' encaissés' : '') + '</title></rect>'; });
    if ((v.ent || 0) + (v.cmd || 0) > pv) { pv = (v.ent || 0) + (v.cmd || 0); pk = h; }
    g += '<text x="' + (x + bw / 2) + '" y="' + (H - 9) + '" text-anchor="middle">' + h + 'h</text>';
  }
  return '<section><h3>Heure par heure</h3><p class="lead">Activité la plus forte entre ' + pk + ' h et ' + ((pk + 1) % 24) + ' h.</p>' +
    '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Entrées, tables VIP et commandes par heure">' + g + '</svg>' +
    '<div class="legend"><span><span class="dot" style="background:var(--s1)"></span>Entrées (payantes + préventes)</span>' + (hasVip ? '<span><span class="dot" style="background:var(--s3)"></span>Tables VIP</span>' : '') + '<span><span class="dot" style="background:var(--s2)"></span>Commandes de boissons</span></div></section>';
}
function vSoirApp(R) {
  var ids = Object.keys(R.perAp).sort(function (a, b) { return R.perAp[a].nom.localeCompare(R.perAp[b].nom); });
  if (!ids.length) return '';
  return '<section><h3>Par appareil</h3><p class="lead">Ce que chaque appareil a enregistré.</p><div class="scroll"><table><thead><tr><th>Appareil</th><th class="r">Entrées</th><th class="r">Tables VIP</th><th class="r">Cases vendues</th><th class="r">Commandes</th><th class="r">Cases barrées</th><th class="r">Cash</th><th class="r">Bancontact</th><th class="r">Total</th></tr></thead><tbody>' +
    ids.map(function (i) { var a = R.perAp[i]; return '<tr><td><strong>' + esc(a.nom) + '</strong></td><td class="r num">' + a.entrees + '</td><td class="r num">' + a.vip + '</td><td class="r num">' + a.cases + '</td><td class="r num">' + a.commandes + '</td><td class="r num">' + a.barrees + '</td><td class="r num">' + money(a.cash) + '</td><td class="r num">' + money(a.bc) + '</td><td class="r num"><strong>' + money(a.recette) + '</strong></td></tr>'; }).join('') +
    (ids.length > 1 ? '<tr class="tot"><td>Total</td><td class="r num">' + (R.ent.personnes + R.ent.preventes) + '</td><td class="r num">' + (R.ent.vip || 0) + '</td><td class="r num">' + R.tk.cases + '</td><td class="r num">' + R.bo.commandes + '</td><td class="r num">' + R.bo.cases + '</td><td class="r num">' + money(R.cash) + '</td><td class="r num">' + money(R.bc) + '</td><td class="r num">' + money(R.recette) + '</td></tr>' : '') +
    '</tbody></table></div></section>';
}
function soirDesc(r) {
  if (r.type === 'prevente') return 'Prévente ' + esc(r.code || '');
  if (r.type === 'jetons') return (r.lignes || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ');
  if (r.type === 'ticket') return plur(+r.cases || 0, 'case');
  if (r.type === 'commande') return (r.lignes || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ') + ' (' + (r.totalJetons ? plur(Object.keys(r.totalJetons).reduce(function (s, k) { return s + (+r.totalJetons[k] || 0); }, 0), 'jeton') : plur(+r.totalCases || 0, 'case')) + ')';
  return (r.lignes || []).map(function (l) { return l.quantite + ' × ' + esc(l.libelle); }).join(', ');
}
var SOIR_TYPE = { entree: 'Entrée', prevente: 'Prévente', ticket: 'Tickets', jetons: 'Jetons', commande: 'Boissons' };
function vSoirAnn(R) {
  if (!R.ann.length) return '<section><h3>Enregistrements annulés</h3><p class="empty">Aucun enregistrement annulé.</p></section>';
  return '<section><h3>Enregistrements annulés</h3><p class="lead">' + R.ann.length + ' enregistrement' + (R.ann.length > 1 ? 's' : '') + ', compté' + (R.ann.length > 1 ? 's' : '') + ' dans aucun total :</p><div class="scroll"><table class="cancel"><thead><tr><th>Heure</th><th>Appareil</th><th>Caisse</th><th>Détail</th><th class="r">Montant</th></tr></thead><tbody>' +
    R.ann.sort(function (x, y) { return x.r.horodatage < y.r.horodatage ? -1 : 1; }).map(function (x) { var r = x.r;
      return '<tr><td class="num">' + r.horodatage.slice(11, 16) + '</td><td>' + esc(x.apNom) + '</td><td>' + (SOIR_TYPE[r.type] || esc(r.type)) + '</td><td>' + soirDesc(r) + (r.annulation.motif ? '<br><span class="motif">' + esc(r.annulation.motif) + '</span>' : '') + '</td><td class="r num">' + (r.paiement ? money(r.total) : r.type === 'commande' ? plur(+r.totalCases || 0, 'case') : '') + '</td></tr>'; }).join('') +
    '</tbody></table></div></section>';
}
function soirCsv() {
  var list = soirFiltered(), R = soirStats(list), pc = R.pc, tag = 'soiree_' + (F.soiree === 'all' ? 'tout' : F.soiree) + (F.bar === 'all' ? '' : '_' + F.bar);
  var a = [['Section', 'Libellé', 'Catégorie', 'Format', 'Quantité', 'Cases', 'Montant / valeur (€)']];
  a.push(['Recette', 'Total', '', '', '', '', R.recette], ['Recette', 'Cash', '', '', '', '', R.cash], ['Recette', 'Bancontact', '', '', '', '', R.bc]);
  Object.keys(R.ent.produits).forEach(function (k) { var e = R.ent.produits[k]; a.push(['Entrées', e.libelle, '', '', e.q, '', e.m]); });
  a.push(['Entrées', 'Préventes (QR)', '', '', R.ent.preventes, '', 0]);
  if (R.ent.forcees) a.push(['Entrées', 'dont doublons acceptés', '', '', R.ent.forcees, '', '']);
  Object.keys(R.jt.info).forEach(function (k) { var j = R.jt.info[k], v = R.jt.vendus[k] || 0, b = R.jt.recus[k] || 0; if (v || b) a.push(['Jetons', j.libelle + ' (vendus / reçus au bar : ' + v + ' / ' + b + ')', '', '', v, b, r2(v * (+j.prix || 0))]); });
  a.push(['Tickets', 'Cases vendues', '', '', R.tk.ventes, R.tk.cases, R.tk.recette], ['Tickets', 'Cartes complètes', '', '', R.tk.cartes, '', ''], ['Tickets', 'Cases à l’unité', '', '', R.tk.seules, '', '']);
  Object.keys(R.bo.produits).map(function (k) { return R.bo.produits[k]; }).sort(function (x, y) { return x.cat.localeCompare(y.cat) || y.cases - x.cases; }).forEach(function (p) { a.push(['Boissons', p.libelle, p.cat, p.format || '', p.q, p.cases, p.cases * pc]); });
  a.push(['Boissons', 'Total cases barrées', '', '', R.bo.commandes, R.bo.cases, R.bo.cases * pc], ['Cases', 'Non barrées (vendues − barrées)', '', '', '', R.tk.cases - R.bo.cases, '']);
  download('bilan-soiree_' + tag + '.csv', a);
  var e = [['Soirée', 'Appareil', 'Heure', 'ID', 'Caisse', 'Détail', 'Cases', 'Total (€)', 'Cash (€)', 'Bancontact (€)', 'Mode', 'Annulé', 'Motif']];
  list.slice().sort(function (x, y) { return x.r.horodatage < y.r.horodatage ? -1 : 1; }).forEach(function (x) { var r = x.r, p = r.paiement || {};
    e.push([x.night, x.apNom, r.horodatage.slice(0, 16).replace('T', ' '), r.id, SOIR_TYPE[r.type] || r.type, soirDesc(r).replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"),
      r.type === 'ticket' ? r.cases : r.type === 'commande' ? r.totalCases : '', r.paiement ? r.total : '', r.paiement ? p.cash : '', r.paiement ? p.bancontact : '', p.mode || '', r.annulation ? 'oui' : '', r.annulation ? r.annulation.motif : '']); });
  setTimeout(function () { download('bilan-enregistrements_' + tag + '.csv', e); }, 400);
  toast('Deux fichiers pour Excel : bilan et enregistrements');
}

/* ---------- Export pour Excel (CSV ; séparateur point-virgule, virgule décimale) ---------- */
function csvCell(x) { var s = typeof x === 'number' ? String(r2(x)).replace('.', ',') : String(x == null ? '' : x); return /[;"\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
function download(name, rows) {
  var txt = '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(';'); }).join('\r\n');
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/csv;charset=utf-8' })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function exportCsv() {
  if (F.caisse === 'soiree') { soirCsv(); return; }
  var list = filtered(), S = stats(list), tag = (F.caisse || '') + '_' + (F.soiree === 'all' ? 'tout' : F.soiree) + (F.bar === 'all' ? '' : '_' + F.bar);
  var arts = [['Catégorie', 'Article', 'Quantité', 'Montant (€)']];
  Object.keys(S.art).map(function (k) { return S.art[k]; }).sort(function (x, y) { return x.cat.localeCompare(y.cat) || y.m - x.m; }).forEach(function (a) { arts.push([a.cat, a.libelle, a.q, a.m]); });
  download('bilan-articles_' + tag + '.csv', arts);
  var vs = [[T().per, T().pdv, 'Heure', 'ID vente', 'Articles', 'Total (€)', 'Cash (€)', 'Bancontact (€)', 'Mode', 'Annulée', 'Motif']];
  list.sort(function (x, y) { return x.v.horodatage < y.v.horodatage ? -1 : 1; }).forEach(function (s) { var v = s.v, p = v.paiement;
    var lm = (v.lignes || []).reduce(function (a, l) { return a + (isLivLine(l) ? +l.total || 0 : 0); }, 0);
    vs.push([s.soiree, s.bar, v.horodatage.slice(0, 16).replace('T', ' '), v.id, (v.lignes || []).map(function (l) { return l.quantite + ' x ' + l.libelle; }).join(', '), v.total, p.cash, p.bancontact, p.mode, v.annulation ? 'oui' : '', v.annulation ? v.annulation.motif : '', lm || '', lm && (v.livraisonAjoutee || v.venteLiee) ? 'oui' : '']); });
  vs[0].push('Livraison (€)', 'Livraison après paiement');
  if (F.caisse === 'sapin') { vs[0].push('livraison_nom', 'livraison_adresse', 'livraison_telephone', 'facture_societe', 'facture_tva', 'facture_email', 'facture_payee', 'reste_du', 'facture_suivi');
    list.forEach(function (s, i) { var v = s.v, c = v.livraison || {}, f = v.facture && typeof v.facture === 'object' ? v.facture : null, np = vNonPaye(v), sv = f ? fsGet(v.id, s.soiree) : {};
      var row = vs[i + 1]; while (row.length < 13) row.push('');
      row.push(c.nom || '', c.adresse || '', c.telephone || '', f ? f.societe || '' : '', f ? f.tva || '' : '', f ? f.email || '' : '', f ? (f.payee === false ? 'non' : 'oui') : '', np && !sv.virement ? np : '', f ? [sv.etablie ? 'établie' + (sv.numero ? ' ' + sv.numero : '') : 'à établir', sv.virement ? 'payée par virement' : ''].filter(Boolean).join(', ') : ''); }); }
  setTimeout(function () { download('bilan-ventes_' + tag + '.csv', vs); }, 400);
  var CR = caisseRows();
  if (CR.length) {
    var cs = [[T().per, T().pdv, 'Fond (€)', 'Ventes cash (€)', 'Apports (€)', 'Retraits (€)', 'Recettes retirées (€)', 'Dépôts au coffre (€)', 'Attendu (€)', 'Compté (€)', 'Écart (€)', 'Laissé pour demain (€)', 'Statut caisse', 'Comptages', 'Livraisons', 'Livraisons (€)', 'Livraisons après paiement', 'Livraisons après paiement (€)', 'Ouvertures du tiroir', 'Ouvertures sans vente', 'Remises sur article (€)', 'Remises sur ticket (€)', 'Remises total (€)']];
    CR.forEach(function (r) {
      var c = r.c, L = S.liv.rows[r.day + '|' + r.barId] || { n: 0, m: 0, na: 0, ma: 0 }, rec = 0, cof = 0;
      if (c && typeof c === 'object') (c.mouvements || []).forEach(function (m) { var k = m && cKind(m); if (k === 'recette') rec += cNum(m.montant); else if (k === 'coffre') cof += cNum(m.montant); });
      var st = c && typeof c === 'object' ? cStatus(r) : null;
      cs.push([r.day, r.bar].concat(st ? [cNum(c.fondDeCaisse), cNum(c.ventesCash), cNum(c.apports), cNum(c.retraits), rec, cof, cNum(c.attendu), st.counted ? cNum(c.compte) : '', st.counted ? cNum(c.ecart) : '', st.counted && typeof c.laissePourDemain === 'number' ? c.laissePourDemain : '', st.label, (c.comptages || []).length]
        : ['', '', '', '', '', '', '', '', '', '', r.has ? 'Rien saisi' : 'Non disponible (ancienne version)', '']).concat([L.n, L.m, L.na, L.ma, r.tir ? r.tir.length : '', r.tir ? r.nsv : '']).concat((function (R) { return [R.lig, R.tic, R.lig + R.tic]; })(S.remRows[r.day + '|' + r.barId] || { lig: 0, tic: 0 })));
    });
    setTimeout(function () { download('bilan-caisse_' + tag + '.csv', cs); }, 800);
    toast('Trois fichiers pour Excel : articles, ventes et caisse');
  } else toast('Deux fichiers pour Excel : articles et ventes');
}

/* ---------- Exemples (deux bars, une soirée de 19 h à 3 h 30) ---------- */
function demoFiles() {
  var seed = 17; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var CAT = [
    ['Softs', [['s1', 'Eau plate', 2], ['s2', 'Eau pétillante', 2], ['s3', 'Cola', 2.5], ['s4', 'Jus d\u2019orange', 2.5]], 0.22],
    ['Bières', [['b1', 'Bière pression 25 cl', 2.5], ['b2', 'Bière pression 50 cl', 4.5], ['b3', 'Bière spéciale', 4]], 0.45],
    ['Vins', [['v1', 'Verre de vin rouge', 4], ['v2', 'Verre de vin blanc', 4], ['v3', 'Verre de rosé', 4], ['v4', 'Bouteille de vin', 18]], 0.13],
    ['Cocktails', [['cocktails-mojito', 'Mojito', 7], ['cocktails-spritz', 'Spritz', 8]], 0.15],
    ['Boissons chaudes', [['c1', 'Café', 2], ['c2', 'Thé', 2]], 0.05]];
  function pickCat() { var r = rnd(), acc = 0; for (var i = 0; i < CAT.length; i++) { acc += CAT[i][2]; if (r < acc) return CAT[i]; } return CAT[1]; }
  var weights = { 19: 3, 20: 6, 21: 9, 22: 12, 23: 13, 0: 11, 1: 8, 2: 5, 3: 2 };
  function iso(day, h, m, s) { return day + 'T' + String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '+02:00'; }
  var bars = [{ id: 'pdv1', nom: 'Bar 1', k: 1 }, { id: 'pdv2', nom: 'Bar 2', k: 0.7 }], out = [];
  bars.forEach(function (bar) {
    var byDay = { '2026-10-17': [], '2026-10-18': [] };
    Object.keys(weights).forEach(function (hs) {
      var h = +hs, n = Math.round(weights[h] * 4.2 * bar.k * (0.85 + rnd() * 0.3)), day = h >= 12 ? '2026-10-17' : '2026-10-18';
      var mins = []; for (var i = 0; i < n; i++) mins.push(Math.floor(rnd() * 3600)); mins.sort(function (a, b) { return a - b; });
      mins.forEach(function (t) {
        if (h === 3 && t > 1800) return;
        var nl = rnd() < 0.55 ? 1 : rnd() < 0.7 ? 2 : 3, lines = [], used = {};
        for (var j = 0; j < nl; j++) { var c = pickCat(), it = c[1][Math.floor(rnd() * c[1].length)]; if (used[it[0]]) continue; used[it[0]] = 1;
          var q = rnd() < 0.7 ? 1 : rnd() < 0.7 ? 2 : 4, base = it[2] * q, rem = rnd() < 0.03 ? { type: 'pourcentage', valeur: 50 } : null;
          lines.push({ produitId: it[0], categorie: c[0], libelle: it[1], articleLibre: false, prixUnitaire: it[2], quantite: q, remise: rem, total: rem ? Math.ceil(base * 50) / 100 : base }); }
        if (rnd() < 0.02) lines.push({ produitId: null, categorie: '', libelle: 'Cocktail du jour', articleLibre: true, prixUnitaire: 6, quantite: 1, remise: null, total: 6 });
        var sub = r2(lines.reduce(function (a, l) { return a + l.total; }, 0)), rt = rnd() < 0.015 ? { type: 'montant', valeur: 2 } : null, tot = rt ? Math.max(0, r2(sub - 2)) : sub;
        var r = rnd(), pay = r < 0.42 ? { mode: 'cash', cash: tot, bancontact: 0 } : r < 0.95 ? { mode: 'bancontact', cash: 0, bancontact: tot } : { mode: 'mixte', cash: Math.min(tot, 5), bancontact: r2(tot - Math.min(tot, 5)) };
        var list = byDay[day], v = { id: bar.id + '-' + day.replace(/-/g, '') + '-' + String(list.length + 1).padStart(4, '0'), horodatage: iso(day, h, Math.floor(t / 60), t % 60), pointDeVente: { id: bar.id, nom: bar.nom }, lignes: lines, sousTotal: sub, remiseTicket: rt, total: tot, paiement: pay };
        list.push(v);
      });
    });
    var motifs = ['erreur de saisie', 'client remboursé', ''];
    byDay['2026-10-17'][Math.floor(rnd() * 40) + 20].annulation = { horodatage: '2026-10-17T22:41:10+02:00', motif: motifs[0] };
    if (bar.id === 'pdv1') byDay['2026-10-18'][5].annulation = { horodatage: '2026-10-18T00:20:03+02:00', motif: motifs[1] };
    Object.keys(byDay).forEach(function (day) {
      var all = byDay[day], ok = all.filter(function (v) { return !v.annulation; });
      out.push({ name: 'ventes_' + day + '_' + bar.nom.toLowerCase().replace(/\s+/g, '-') + '.json', data: { format: 'caisse-bar/ventes', formatVersion: 1, date: day, pointDeVente: { id: bar.id, nom: bar.nom }, catalogueVersion: 2, miseAJour: day + 'T23:59:00+02:00',
        nombreVentes: ok.length, nombreAnnulations: all.length - ok.length, totalJournee: r2(ok.reduce(function (a, v) { return a + v.total; }, 0)),
        totalCash: r2(ok.reduce(function (a, v) { return a + v.paiement.cash; }, 0)), totalBancontact: r2(ok.reduce(function (a, v) { return a + v.paiement.bancontact; }, 0)), ventes: all } });
    });
  });
  // un export plus ancien du Bar 1 (doublon) pour montrer la détection
  var old = JSON.parse(JSON.stringify(out[0])); old.name = 'ventes_2026-10-17_bar-1 (1).json'; old.data.miseAJour = '2026-10-17T21:30:00+02:00'; old.data.ventes = old.data.ventes.slice(0, 60);
  out.push(old);
  return out;
}


/* ================= Coquille Admin ================= */
var ICONS = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  bilan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/></svg>',
  catalogue: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
  pdv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  stock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg>',
  parametres: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  bar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14l-7 8z"/><path d="M12 12v7"/><path d="M8 20h8"/></svg>',
  chloro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3v3M15.5 4.5h3"/></svg>',
  sapin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h2M12 14h2M16 14h0M8 17h2M12 17h2"/></svg>',
  cloture: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/><path d="M8 3v3M16 3v3"/><path d="M8 15h3"/></svg>'
};
/* Ajouter un module = ajouter une entrée ici (ready:true + render). ctx = contexte du Bilan et du Catalogue. */
var MODULES = [
  { id: 'sapin', nom: 'Gestion d’événement', court: 'Gestion d’événement', ready: true, ctx: 'sapin', render: function () { renderSub(); },
    desc: 'Catalogue (points de vente, articles par catégorie), stock, caisse, bilan et historique des ventes.' },
  { id: 'chloro', nom: 'Gestion de la soirée', court: 'Gestion de la soirée', ready: true, ctx: 'soiree', render: function () { renderSub(); },
    desc: 'Caisse Soirée : catalogue (entrées, prix de la case, boissons en cases), stock de l’événement et bilan de la soirée.' },
  { id: 'parametres', nom: 'Paramètres', court: 'Paramètres', ready: true, render: function () { renderSub(); },
    desc: 'Apparence, fonctionnalités, profils et sécurité de l’app.' }
];
var MOD = 'accueil';
var SUBS = {
  bar: [{ id: 'catalogue', nom: 'Catalogue', render: function () { renderCatalogue(); } }, { id: 'bilan', nom: 'Bilan', render: function () { renderBilan(); } }],
  chloro: [{ id: 'catalogue', nom: 'Catalogue', render: function () { renderCatalogue(); } }, { id: 'stock', nom: 'Stock', render: function () { renderStock(); } }, { id: 'bilan', nom: 'Bilan', render: function () { renderBilan(); } }],
  sapin: [{ id: 'catalogue', nom: 'Catalogue', render: function () { renderCatalogue(); } }, { id: 'offres', nom: 'Offres', render: function () { renderSapOffres(); } }, { id: 'stock', nom: 'Stock', render: function () { renderSapStock(); } }, { id: 'caisse', nom: 'Caisse', render: function () { renderSapCaisse(); } }, { id: 'commandes', nom: 'Commandes', render: function () { renderSapCommandes(); } }, { id: 'factures', nom: 'Factures', render: function () { renderSapFactures(); } }, { id: 'livraisons', nom: 'Livraisons', render: function () { renderSapLivraisons(); } }, { id: 'bilan', nom: 'Bilan', render: function () { renderBilan(); } }, { id: 'hist', nom: 'Historique de vente', render: function () { renderSapHist(); } }, { id: 'ticket', nom: 'Ticket', render: function () { renderSapTicket(); } }]
};
var SUB = { bar: 'catalogue', chloro: 'catalogue', sapin: 'catalogue' };
/* Anciennes adresses (#bilan, #catalogue, #stock) : renvoyées vers le nouveau menu */
SUBS.parametres = [{ id: 'apparence', nom: 'Apparence de l’app', render: function () { renderParametres(); } }, { id: 'ticket', nom: 'Apparence du ticket', render: function () { renderParametres(); } }, { id: 'fonctionnalites', nom: 'Fonctionnalités', render: function () { renderParametres(); } }, { id: 'profils', nom: 'Profils', render: function () { renderParametres(); } }, { id: 'securite', nom: 'Sécurité', render: function () { renderParametres(); } }];
SUB.parametres = 'apparence';
SUBS.chloro = [{ id: 'catalogue', nom: 'Catalogue', render: function () { renderCatalogue(); } }, { id: 'stock', nom: 'Stock', render: function () { renderStock(); } }, { id: 'bilan', nom: 'Bilan', render: function () { renderBilan(); } }];
(function () { var i = SUBS.parametres.map(function (x) { return x.id; }).indexOf('profils') + 1; SUBS.parametres.splice(i, 0, { id: 'factures', nom: 'Factures', render: function () { renderParametres(); } }); })();
var SUBS_PAR_ALL = SUBS.parametres.slice();
(function () { var i = SUBS.sapin.map(function (x) { return x.id; }).indexOf('stock') + 1; SUBS.sapin.splice(i, 0, { id: 'stockevt', nom: 'Comptage du stock', render: function () { renderStock(); } }); })();
(function () { var i = SUBS.sapin.map(function (x) { return x.id; }).indexOf('bilan'); SUBS.sapin.splice(i < 0 ? SUBS.sapin.length : i, 0, { id: 'preventes', nom: 'Préventes', render: function () { renderPreventes(); } }); })();
(function () { var i = SUBS.sapin.map(function (x) { return x.id; }).indexOf('catalogue') + 1; SUBS.sapin.splice(i, 0, { id: 'entrees', nom: 'Entrées', render: function () { renderCatalogue(); } }); })();
var SUBS_SAPIN_ALL = SUBS.sapin.slice(), MODULES_ALL = MODULES.slice();
/* Menus selon Admin › Paramètres › Fonctionnalités */
function featApply() {
  try { document.documentElement.setAttribute('data-theme', themeGet().mode === 'sombre' ? 'dark' : 'light'); } catch (e) {}
  var want = { catalogue: 1, offres: FEAT('offres'), stock: FEAT('stock'), stockevt: FEAT('stockEvenement'), caisse: FEAT('fond'), commandes: FEAT('commandes'), factures: FEAT('facture'), livraisons: FEAT('gestionLivraisons'), bilan: 1, hist: FEAT('historiqueAdmin'), preventes: FEAT('preventes'), entrees: FEAT('entrees') };
  SUBS.sapin = SUBS_SAPIN_ALL.filter(function (x) { return want[x.id]; });
  if (!SUBS.sapin.some(function (x) { return x.id === SUB.sapin; })) SUB.sapin = 'catalogue';
  /* caisse simple : Gestion d’événement ; caisse complexe (soirée) : Gestion de la soirée (catalogue, stock, bilan de la Caisse Soirée) */
  MODULES = MODULES_ALL.filter(function (m) { return SOIREE ? m.id !== 'sapin' : m.id !== 'chloro'; });
  SUBS.parametres = SUBS_PAR_ALL.filter(function (x) { return (!SOIREE || x.id !== 'ticket' || FEAT('imprimante')) && (x.id !== 'factures' || FEAT('facture')); });
  if (!SUBS.parametres.some(function (x) { return x.id === SUB.parametres; })) SUB.parametres = 'apparence';
  if (MOD !== 'accueil' && !modById(MOD)) MOD = 'accueil';
}
function featPruneAdmin(root) {
  root.querySelectorAll('[data-a="theme"]').forEach(function (el) { el.remove(); }); // clair / sombre : Paramètres › Apparence de l’app
  function rm(sel, f) { if (!FEAT(f)) root.querySelectorAll(sel).forEach(function (el) { el.remove(); }); }
  rm('[data-cx="form"][data-v="retrait"],[data-cx="form"][data-v="apport"]', 'mouvements');
  rm('[data-cx="form"][data-v="comptage"]', 'decompte');
  rm('[data-c="pdvAdd"]', 'multiPdv');
  if (!FEAT('prefixe')) root.querySelectorAll('[data-cf="c.prefixe"]').forEach(function (el) { (el.closest('label') || el).remove(); });
}
var OLD_HASH = { evenement: ['sapin', 'catalogue'] };
function hashPart(h) {
  var p = (h || '').replace('#', '').split('/');
  if (OLD_HASH[p[0]]) p = OLD_HASH[p[0]].slice();
  if (SUBS[p[0]] && SUBS[p[0]].some(function (x) { return x.id === p[1]; })) SUB[p[0]] = p[1];
  return p[0];
}
function curSub() { return SUBS[MOD] ? SUB[MOD] : null; }
/* Barre des apps du client : une ligne par app (Caisse ou Soirée), l'app gérée en évidence ; changer d'app recharge l'Admin (?app=…) */
function adminSide() {
  if (!CLIENT.client || document.getElementById('aside')) return;
  var apps = CLIENT.apps || [], here = location.pathname, hash = location.hash || '';
  var css = '<style>#aside{position:fixed;left:0;top:0;bottom:0;width:232px;z-index:60;background:var(--band);color:var(--band-ink,#EEF2F7);border-right:1px solid var(--band-line);display:flex;flex-direction:column;overflow:auto;font-family:var(--text)}' +
    '#aside .ah{padding:16px 16px 10px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--band-line)}#aside .ah img{width:34px;height:34px;object-fit:contain;border-radius:8px;background:#fff}#aside .ah b{font-size:15px;line-height:1.2}' +
    '#aside .al{font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.65;padding:14px 16px 6px}#aside a.ap{display:flex;flex-direction:column;gap:2px;padding:10px 16px;color:inherit;text-decoration:none;border-left:4px solid transparent}' +
    '#aside a.ap:hover{background:rgba(255,255,255,.06)}#aside a.ap.on{background:rgba(255,255,255,.1);border-left-color:var(--gold)}#aside a.ap b{font-size:15px}#aside a.ap small{opacity:.7;font-size:12px}#aside .af{margin-top:auto;padding:12px 16px;font-size:13px;border-top:1px solid var(--band-line)}#aside .af a{color:inherit;opacity:.8}' +
    'body{padding-left:232px}#asbtn{display:none}#asback{display:none}' +
    '@media (max-width:900px){body{padding-left:0}#aside{transform:translateX(-100%);transition:transform .2s;box-shadow:0 0 30px rgba(0,0,0,.35)}body.asopen #aside{transform:none}body.asopen #asback{display:block;position:fixed;inset:0;z-index:59;background:rgba(0,0,0,.35)}' +
    '#aside .ah{padding-left:62px;min-height:42px}#asbtn{display:flex;position:fixed;left:10px;top:10px;z-index:61;width:42px;height:42px;border-radius:10px;border:1px solid var(--band-line);background:var(--band);color:var(--band-ink,#EEF2F7);font-size:22px;align-items:center;justify-content:center;cursor:pointer}.shell .brand{margin-left:48px}}</style>';
  var html = css + '<div id="asback"></div><button id="asbtn" aria-label="Apps du client">☰</button><nav id="aside" aria-label="Apps du client"><div class="ah">' + (CLIENT.logoClient ? '<img src="' + CLIENT.logoClient + '" alt="">' : '') + '<b>' + esc(CLIENT.nomClient || '') + '</b></div><div class="al">Apps</div>' +
    (apps.length ? apps.map(function (x) { return '<a class="ap' + (x.id === CLIENT.id ? ' on' : '') + '" href="' + here + '?app=' + encodeURIComponent(x.id) + (x.id === CLIENT.id ? hash : '') + '"><b>' + esc(x.nom || x.id) + '</b><small>' + 'Caisse · ' + esc(x.id) + '</small></a>'; }).join('')
      : '<p style="padding:0 16px;opacity:.8;font-size:14px">Aucune app pour l’instant : elles se créent dans le SuperAdmin.</p>') +
    '<div class="af"><a href="../">Page du client</a></div></nav>';
  document.body.insertAdjacentHTML('beforeend', html);
  document.getElementById('asbtn').addEventListener('click', function () { document.body.classList.toggle('asopen'); });
  document.getElementById('asback').addEventListener('click', function () { document.body.classList.remove('asopen'); });
}
adminSide();
featApply();
(function () { var h = hashPart(location.hash); if (h && MODULES.some(function (m) { return m.id === h; })) { MOD = h; try { history.replaceState(null, '', '#' + h + (SUBS[h] ? '/' + SUB[h] : '')); } catch (e) {} } })();
function modById(id) { return MODULES.filter(function (m) { return m.id === id; })[0]; }
function go(id) {
  MOD = id;
  try { history.replaceState(null, '', '#' + id + (SUBS[id] ? '/' + SUB[id] : '')); } catch (e) {}
  render(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', function () { var s0 = JSON.stringify(SUB), h = hashPart(location.hash); if ((h === 'accueil' || modById(h)) && (h !== MOD || s0 !== JSON.stringify(SUB))) { MOD = h; render(); } });

function vShell() {
  var tabs = [{ id: 'accueil', court: 'Accueil', ready: true, ic: 'home' }].concat(MODULES.map(function (m) { return { id: m.id, court: m.court, ready: m.ready, ic: m.id }; }));
  return '<header class="shell"><div class="in"><div class="brand"><img src="' + (CLIENT.logoClient || themeLogo('square')) + '" alt=""><div class="name"><b>' + esc(CLIENT.nomClient || 'Admin') + '</b><span>' + esc(CLIENT.nomClient ? 'Admin · ' + (CLIENT.nom || '') : themeGet().nom) + '</span></div>' +
    '<button class="ghost" data-a="theme" aria-label="Changer de thème">' + (isDark() ? '☀︎ <span class="lbl">Clair</span>' : '☾ <span class="lbl">Sombre</span>') + '</button></div>' +
    '<nav class="nav" aria-label="Modules">' + tabs.map(function (t) {
      return '<button class="' + (MOD === t.id ? 'on' : '') + '" data-a="go" data-v="' + t.id + '"' + (MOD === t.id ? ' aria-current="page"' : '') + '>' + ICONS[t.ic] + esc(t.court) + (t.ready ? '' : '<span class="soon">bientôt</span>') + '</button>';
    }).join('') + '</nav>' + (SUBS[MOD] ? vSubNav() : '') + '</div></header>';
}
function bilanStatus() {
  var act = activeFiles();
  if (!act.length) return 'Aucun fichier chargé';
  var ns = soirees().length;
  if (F.caisse === 'soiree') { var R0 = soirStats(soirRecs()); return act.length + ' fichier' + (act.length > 1 ? 's' : '') + ' · ' + ns + ' soirée' + (ns > 1 ? 's' : '') + ' · ' + money(R0.recette); }
  var S = stats(allSales());
  return act.length + ' fichier' + (act.length > 1 ? 's' : '') + ' · ' + ns + ' soirée' + (ns > 1 ? 's' : '') + ' · ' + money(S.total);
}
function renderHome() {
  document.getElementById('mod').innerHTML =
    '<div class="band"><div class="home-hero"><h2>' + (SOIREE ? 'Administration de la soirée' : 'Administration de la caisse') + '</h2><p>' + 'Les données sont enregistrées dans le dépôt privé du client, un dossier par app, et partagées avec toutes ses tablettes.' + '</p></div></div>' +
    '<div class="mods">' + MODULES.map(function (m) {
      return '<button class="mod" data-a="go" data-v="' + m.id + '"><span class="ic">' + ICONS[m.id] + '</span><h3>' + esc(m.nom) + '</h3><p>' + esc(m.desc) + '</p>' +
        '<span class="st num">' + (m.id === 'sapin' ? 'Catalogue, stock, caisse, bilan' : m.id === 'chloro' ? 'Entrées, cartes à cases, préventes' : featCount()) + '</span></button>';
    }).join('') + '</div>' + vApps() + vToast();
}
/* Liens vers les applications des caisses (même site GitHub Pages) */
var APPS = [
  { nom: 'Caisse', url: '../caisse/', desc: 'App de vente (tablette ou téléphone)' }
];
function vApps() {
  APPS = SOIREE ? [{ nom: 'Caisse Soirée', url: '../' + CLIENT.id + '/', desc: 'Entrées, cartes à cases, boissons, préventes' }] : [{ nom: 'Caisse', url: '../' + CLIENT.id + '/', desc: 'App de vente (tablette ou téléphone)' }];
  return '<div class="apps"><h3>Application de vente</h3><div class="apps-row">' + APPS.map(function (a) {
    return '<a class="app-link" href="' + a.url + '" target="_blank" rel="noopener"><span class="ic">' + ICONS.pdv + '</span><span class="t"><b>' + esc(a.nom) + '</b><small>' + esc(a.desc) + '</small></span><span class="go" aria-hidden="true">↗</span></a>';
  }).join('') + '</div></div>';
}
/* ---------- Sous-menus des modules (Bar, Soirée, Gestion d’événement) ---------- */
function vSubNav() {
  var m = modById(MOD);
  return '<nav class="subnav" aria-label="' + esc(m ? m.nom : '') + '">' + SUBS[MOD].map(function (x) {
    var on = SUB[MOD] === x.id;
    return '<button class="rchip' + (on ? ' on' : '') + '" data-a="sub" data-v="' + MOD + '/' + x.id + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(x.nom) + '</button>';
  }).join('') + '</nav>';
}
function renderSub() { var s = SUBS[MOD].filter(function (x) { return x.id === SUB[MOD]; })[0] || SUBS[MOD][0]; SUB[MOD] = s.id; s.render(); }
/* ================= Gestion d’événement › Stock ================= */
/* Un fichier par saison dans le dépôt privé des ventes : sapin/stock/<id>.json (format agri-garden-caisse/stock).
   Les mouvements sont rangés par identifiant (pas de liste) et chaque appareil rejoue ses modifications sur la
   dernière version avant d'enregistrer : l'Admin et, plus tard, la Caisse pourront écrire sans s'écraser.
   Les articles viennent du catalogue de la Caisse (mêmes identifiants) ; le stock garde une copie
   (libellé, catégorie) de chaque article utilisé, pour rester lisible si le catalogue change. */
var SS_FMT = 'agri-garden-caisse/stock', SS_DIR = 'sapin/stock';
var SS = { loaded: false, loading: false, err: null, seasons: [], cat: null, catErr: null, cur: null, view: 'stands', form: null, newSeason: null, confirm: null, busy: false, standSel: 'all', mvFilter: 'all' };
function ssPath(id) { return SS_DIR + '/' + id + '.json'; }
function ssKey(id) { return KP + 'admin-sapstock:' + id; }
function ssGet(path) {
  return ghFetch('/repos/' + SALES_REPO + '/contents/' + path, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; },
    function (e) { if (e.status === 404) return null; throw e; });
}
function ssPut(path, json, sha, msg) {
  var body = { message: msg, content: utf8b64(JSON.stringify(json, null, 1) + '\n') }; if (sha) body.sha = sha;
  return ghFetch('/repos/' + SALES_REPO + '/contents/' + path, { method: 'PUT', body: JSON.stringify(body) }, getToken());
}
function ssNorm(d) {
  d = d && typeof d === 'object' ? d : {};
  if (!d.mouvements || typeof d.mouvements !== 'object' || Array.isArray(d.mouvements)) d.mouvements = {};
  if (!d.articles || typeof d.articles !== 'object' || Array.isArray(d.articles)) d.articles = {};
  if (!d.stands || typeof d.stands !== 'object' || Array.isArray(d.stands)) d.stands = {};
  if (!d.depot) d.depot = { id: '', nom: '' };
  return d;
}
function ssApply(doc, op) {
  if (op.t === 'mv') { if (op.v == null) delete doc.mouvements[op.id]; else doc.mouvements[op.id] = op.v; }
  else if (op.t === 'art') doc.articles[op.id] = op.v;
  else if (op.t === 'depot') doc.depot = op.v;
  else if (op.t === 'stand') doc.stands[op.id] = op.v;
  return doc;
}
function ssDoc() { var c = SS.cur; if (!c) return null; var d = ssNorm(clone(c.doc)); c.ops.forEach(function (o) { ssApply(d, o); }); return d; }
function ssPersist() {
  var c = SS.cur; if (!c) return;
  lsSet(ssKey(c.id), c.ops.length || c.isNew ? JSON.stringify({ doc: c.doc, sha: c.sha, ops: c.ops, isNew: c.isNew, err: c.err || null }) : null);
}
function ssLocal() {
  var out = [];
  try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf(KP + 'admin-sapstock:') === 0) { var o = JSON.parse(localStorage.getItem(k)); if (o && o.doc && o.doc.id) out.push(o); } } } catch (e) {}
  return out;
}
function ssErrText(e) {
  if (e && e.status === 0) return 'Hors ligne : les modifications sont gardées sur cet appareil et seront envoyées au retour d’internet.';
  if (e && (e.status === 403 || e.status === 404)) return 'Le jeton n’a pas le droit d’écrire dans le dépôt ' + SALES_REPO + '. Il lui faut « Contents : Read and write » sur ce dépôt (voir Paramètres › Tester l’accès aux dépôts).';
  return ghErrText(e);
}
function ssSave(tries) {
  var c = SS.cur; if (!c || c.saving || (!c.ops.length && !c.isNew)) return;
  if (!getToken()) { c.err = 'Appareil verrouillé : déverrouillez-le dans Paramètres pour enregistrer sur le serveur. Les modifications sont gardées sur cet appareil.'; ssPersist(); render(); return; }
  c.saving = true; c.err = null; render();
  var ops = c.ops.slice();
  ssGet(ssPath(c.id)).then(function (r) {
    var base = r ? ssNorm(r.json) : ssNorm(clone(c.doc));
    ops.forEach(function (o) { ssApply(base, o); });
    base.majLe = new Date().toISOString(); base.majPar = 'admin';
    return ssPut(ssPath(c.id), base, r && r.sha, 'Stock ' + (base.nom || c.id) + ' (Admin)').then(function (res) { return { doc: base, sha: res && res.content && res.content.sha }; });
  }).then(function (x) {
    c.saving = false; c.doc = x.doc; c.sha = x.sha; c.ops = c.ops.slice(ops.length); c.isNew = false; c.err = null; ssPersist();
    var s = SS.seasons.filter(function (y) { return y.id === c.id; })[0]; if (s) { s.doc = x.doc; s.sha = x.sha; s.local = false; }
    render(); if (c.ops.length) ssSave();
  }, function (e) {
    c.saving = false;
    if ((e.status === 409 || e.status === 422) && (tries || 0) < 2) { ssSave((tries || 0) + 1); return; }
    c.err = ssErrText(e); ssPersist(); render();
  });
}
function ssOp(list) { var c = SS.cur; if (!c) return; c.ops = c.ops.concat(list); ssPersist(); ssSave(); }
window.addEventListener('online', function () { if (SS.cur && (SS.cur.ops.length || SS.cur.isNew)) ssSave(); });

function ssLoad() {
  SS.loading = true; SS.err = null; SS.catErr = null; render();
  var tok = getToken(); SS.tok = !!tok;
  var pCat = ghGetCatalogue(SAPIN_REPO, tok).then(function (r) {
    SS.cat = r.json ? normalizeCat(r.json) : null;
    if (!r.json) SS.catErr = 'Le catalogue de la Caisse n’est pas encore publié : publiez-le dans Gestion d’événement › Catalogue.';
  }, function (e) { SS.catErr = 'Catalogue de la Caisse indisponible (' + ghErrText(e, 'de lire') + ') La liste vient des articles déjà présents dans le stock.'; });
  var pList = !tok ? Promise.resolve([]) : ghFetch('/repos/' + SALES_REPO + '/contents/' + SS_DIR, {}, tok).then(function (l) {
    return Promise.all((Array.isArray(l) ? l : []).filter(function (f) { return f.type === 'file' && /\.json$/i.test(f.name); }).map(function (f) {
      return ssGet(f.path).then(function (r) { return r && r.json && r.json.format === SS_FMT ? { id: f.name.replace(/\.json$/i, ''), sha: r.sha, doc: ssNorm(r.json) } : null; });
    }));
  }, function (e) { if (e.status === 404 || e.status === 409) return []; throw e; }).then(function (a) { return a.filter(Boolean); }, function (e) { SS.err = ssErrText(e); return []; });
  Promise.all([pCat, pList]).then(function (res) {
    SS.loading = false; SS.loaded = true; SS.seasons = res[1];
    ssLocal().forEach(function (o) { if (!SS.seasons.some(function (s) { return s.id === o.doc.id; })) SS.seasons.push({ id: o.doc.id, sha: o.sha, doc: ssNorm(o.doc), local: true }); });
    SS.seasons.sort(function (a, b) { return a.id < b.id ? 1 : -1; });
    var keep = SS.cur && SS.seasons.some(function (s) { return s.id === SS.cur.id; }) ? SS.cur.id : SS.seasons[0] && SS.seasons[0].id;
    var pv = SS.cur && SS.cur.id === keep && (SS.view === 'mvts' || SS.view === 'stands') ? SS.view : null;
    SS.cur = null; if (keep) { ssOpen(keep); if (pv && SS.view !== pv) { SS.view = pv; render(); } } else render();
  });
}
function ssOpen(id) {
  var s = SS.seasons.filter(function (y) { return y.id === id; })[0], loc = null;
  try { loc = JSON.parse(lsGet(ssKey(id)) || 'null'); } catch (e) {}
  if (!s && !loc) return;
  var remote = s && !s.local;
  SS.cur = { id: id, doc: ssNorm(clone(remote ? s.doc : (loc ? loc.doc : s.doc))), sha: remote ? s.sha : loc ? loc.sha : s.sha, ops: loc ? loc.ops || [] : [], isNew: loc ? !!loc.isNew && !remote : false, err: loc ? loc.err : null, saving: false };
  SS.view = 'stands'; SS.form = null; SS.confirm = null; SS.newSeason = null;
  render();
  if (SS.cur.ops.length || SS.cur.isNew) ssSave();
}

/* Articles : catalogue (ordre des catégories) puis ceux du stock qui n'y sont plus */
function ssLabel(k, p) { return (k.prefixe === false ? '' : k.nom + ' ') + p.libelle; }
function ssGroups(doc) {
  var groups = [], seen = {};
  if (SS.cat) SS.cat.categories.forEach(function (k) {
    var items = k.produits.filter(function (p) { if (isLivProduct(p)) { seen[p.id] = 1; return false; } return true; }).map(function (p) { seen[p.id] = 1; return { id: p.id, libelle: ssLabel(k, p), cat: k.nom, actif: k.actif !== false && p.actif !== false }; });
    if (items.length) groups.push({ nom: k.nom, items: items });
  });
  var extra = Object.keys(doc.articles).filter(function (id) { return !seen[id]; }).map(function (id) { var a = doc.articles[id] || {}; return { id: id, libelle: a.libelle || id, cat: a.categorie || '', actif: true, gone: !!SS.cat }; });
  extra.sort(function (a, b) { return a.libelle.localeCompare(b.libelle); });
  if (extra.length) groups.push({ nom: SS.cat ? 'Plus dans le catalogue' : 'Articles du stock', items: extra, gone: !!SS.cat });
  return groups;
}
/* Stands : points de vente du catalogue (actifs, ou inactifs s'ils ont du stock), stand de stockage en premier,
   puis ceux qui n'apparaissent que dans les mouvements ou les ventes. */
function ssStands(doc, used) {
  var out = [], seen = {}, pdvs = SS.cat ? SS.cat.pointsDeVente : [];
  function add(id, nom, actif) { if (!id || seen[id]) return; seen[id] = 1; out.push({ id: id, nom: nom || (doc.stands[id] && doc.stands[id].nom) || (id === doc.depot.id && doc.depot.nom) || id, actif: actif !== false }); }
  var dp = pdvs.filter(function (p) { return p.id === doc.depot.id; })[0];
  add(doc.depot.id, dp ? dp.nom : doc.depot.nom, true);
  pdvs.forEach(function (p) { if (p.actif !== false || (used && used[p.id])) add(p.id, p.nom, p.actif); });
  Object.keys(used || {}).forEach(function (id) { add(id, used[id] !== 1 ? used[id] : null, true); });
  return out;
}
function ssStandName(doc, id) { var s = ssStands(doc, null).filter(function (x) { return x.id === id; })[0]; return s ? s.nom : (doc.stands[id] && doc.stands[id].nom) || id; }
/* Stock de chaque stand : livré + reçu − envoyé − vendu (ventes lues dans le dépôt, depuis le début de la saison) */
function ssCompute(doc, skipMid) {
  var q = {}, used = {};
  function cell(s, a) { var o = q[s] || (q[s] = {}); return o[a] || (o[a] = { liv: 0, inn: 0, out: 0, sold: 0, cmd: 0 }); }
  Object.keys(doc.mouvements).forEach(function (m) {
    var v = doc.mouvements[m]; if (!v || m === skipMid) return;
    Object.keys(v.lignes || {}).forEach(function (a) {
      var n = +v.lignes[a] || 0;
      if (v.type === 'livraison') { cell(v.stand, a).liv += n; used[v.stand] = used[v.stand] || 1; }
      else if (v.type === 'transfert') { cell(v.de, a).out += n; cell(v.vers, a).inn += n; used[v.de] = used[v.de] || 1; used[v.vers] = used[v.vers] || 1; }
    });
  });
  var sv = svSold(doc);
  Object.keys(sv.q).forEach(function (s) { used[s] = sv.names[s] || used[s] || 1; Object.keys(sv.q[s]).forEach(function (a) { cell(s, a).sold += sv.q[s][a]; }); });
  var cy = (ssStart(doc) || todayIso()).slice(0, 4), cq = FEAT('commandesStock') ? coQty(coDocFor(cy), doc.depot.id) : { q: {}, per: {}, names: {}, n: 0, pcs: 0 };
  Object.keys(cq.q).forEach(function (sid) { used[sid] = used[sid] || cq.names[sid] || 1; Object.keys(cq.q[sid]).forEach(function (a) { cell(sid, a).cmd += cq.q[sid][a]; }); });
  Object.keys(q).forEach(function (s) { Object.keys(q[s]).forEach(function (a) { var c = q[s][a]; c.rest = c.liv + c.inn - c.out - c.sold - c.cmd; }); });
  return { q: q, used: used, sv: sv, cmd: { n: cq.n, year: cy, pcs: cq.pcs, per: cq.per }, get: function (s, a) { return (q[s] && q[s][a]) || { liv: 0, inn: 0, out: 0, sold: 0, cmd: 0, rest: 0 }; } };
}
function ssStart(doc) {
  if (doc.debut) return doc.debut;
  var d = null; Object.keys(doc.mouvements).forEach(function (m) { var v = doc.mouvements[m]; if (v && v.date && (!d || v.date < d)) d = v.date; });
  return d;
}

/* ---------- Ventes de la Caisse (dossier sapin/ du dépôt ventes) ----------
   Chaque fichier est résumé une seule fois (gardé par son sha) : point de vente, jour, quantités par article. */
var SV = { loaded: false, loading: false, err: null, files: [], cache: null, at: null };
var SV_KEY = KP + 'admin-sapventes-4';
try { [KP + 'admin-sapventes', KP + 'admin-sapventes-2', KP + 'admin-sapventes-3'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {}
function svCache() {
  if (!SV.cache) { try { SV.cache = JSON.parse(lsGet(SV_KEY) || '{}') || {}; } catch (e) { SV.cache = {}; } }
  return SV.cache;
}
function svSummary(d) {
  if (!d || d.format !== 'agri-garden-caisse/ventes' || !Array.isArray(d.ventes)) return { ok: false };
  var fp = d.pointDeVente || {}, s = { ok: true, key: (fp.id || '?') + '|' + (d.date || ''), maj: d.miseAJour || '', names: {}, q: {}, libres: 0, ids: [], offres: {} };
  if (fp.id) s.names[fp.id] = fp.nom || fp.id;
  d.ventes.forEach(function (v) {
    if (!v || v.annulation || typeof v.horodatage !== 'string') return;
    if (v.commande && typeof v.commande === 'object' && v.commande.id) { s.cmdSales = (s.cmdSales || 0) + 1; return; } // déjà retirée du stock par la commande
    var pv = v.pointDeVente || fp, sid = pv.id || '?', day = v.horodatage.slice(0, 10);
    if (pv.id && pv.nom) s.names[pv.id] = pv.nom;
    s.ids.push(v.id);
    (v.lignes || []).forEach(function (l) {
      if (isLivLine(l)) return; // service : jamais déduit du stock
      if (l.offre && typeof l.offre === 'object' && l.offre.id) s.offres[l.offre.id] = (s.offres[l.offre.id] || 0) + (+l.quantite || 0); // article offert (Offres) : compté et déduit du stock
      if (!l.produitId) { s.libres += +l.quantite || 0; return; }
      var o = s.q[sid] || (s.q[sid] = {}), od = o[day] || (o[day] = {});
      od[l.produitId] = (od[l.produitId] || 0) + (+l.quantite || 0);
    });
  });
  return s;
}
function svLoad() {
  var tok = getToken(); if (!tok || SV.loading) return;
  SV.loading = true; SV.err = null; render();
  ghFetch('/repos/' + SALES_REPO + '/git/trees/HEAD?recursive=1', {}, tok).then(function (t) {
    var files = (t.tree || []).filter(function (x) { return x.type === 'blob' && /^sapin\//.test(x.path) && !/^sapin\/(stock|caisse|commandes|factures|livraisons)\//.test(x.path) && /\.json$/i.test(x.path); });
    var cache = svCache(), todo = files.filter(function (f) { return !cache[f.sha]; });
    return Promise.all(todo.map(function (f) { return bghRaw(f.path, tok).then(function (txt) { var s; try { s = svSummary(JSON.parse(txt)); } catch (e) { s = { ok: false }; } cache[f.sha] = s; }); })).then(function () {
      var keep = {}; files.forEach(function (f) { keep[f.sha] = cache[f.sha]; }); SV.cache = keep;
      try { localStorage.setItem(SV_KEY, JSON.stringify(keep)); } catch (e) {}
      SV.files = files; SV.loaded = true; SV.loading = false; SV.at = new Date(); render();
    });
  }, function (e) { if (e.status === 409) return { tree: [] }; throw e; }).catch(function (e) { SV.loading = false; SV.loaded = true; SV.err = bghErr(e); render(); });
}
/* Quantités vendues par stand et par article depuis le début de la saison (un fichier par point de vente et par jour : le plus récent gagne) */
function svSold(doc) {
  var res = { q: {}, names: {}, nFiles: 0, libres: 0, bad: 0, start: ssStart(doc), maxDay: null };
  if (!SV.loaded || !res.start) return res;
  var cache = svCache(), best = {};
  SV.files.forEach(function (f) { var s = cache[f.sha]; if (!s) return; if (!s.ok) { res.bad++; return; } if (!best[s.key] || s.maj > best[s.key].maj) best[s.key] = s; });
  var seen = {};
  Object.keys(best).forEach(function (k) {
    var s = best[k], counted = false;
    Object.keys(s.q).forEach(function (sid) { Object.keys(s.q[sid]).forEach(function (day) {
      if (day < res.start) return; counted = true;
      if (!res.maxDay || day > res.maxDay) res.maxDay = day;
      var o = res.q[sid] || (res.q[sid] = {}); Object.keys(s.q[sid][day]).forEach(function (a) { o[a] = (o[a] || 0) + s.q[sid][day][a]; });
    }); });
    if (counted) { res.nFiles++; res.libres += s.libres; Object.keys(s.names).forEach(function (id) { res.names[id] = s.names[id]; }); }
  });
  return res;
}
function ssMvList(doc) {
  return Object.keys(doc.mouvements).map(function (id) { return { id: id, v: doc.mouvements[id] }; }).filter(function (x) { return x.v && (x.v.type === 'livraison' || x.v.type === 'transfert'); })
    .sort(function (a, b) { return a.v.date < b.v.date ? 1 : a.v.date > b.v.date ? -1 : (a.v.creeLe || '') < (b.v.creeLe || '') ? 1 : -1; });
}
function ssArtName(doc, id) {
  var g = ssGroups(doc); for (var i = 0; i < g.length; i++) for (var j = 0; j < g[i].items.length; j++) if (g[i].items[j].id === id) return g[i].items[j].libelle;
  return id;
}
function ssPcs(n) { return fmtQ(n) + ' pièce' + (Math.abs(n) > 1 ? 's' : ''); }

/* ---------- Rendu ---------- */
function renderSapStock() {
  var el = document.getElementById('mod');
  if (SS.loaded && !SS.tok && getToken()) SS.loaded = false; // déverrouillé depuis le dernier chargement
  if (!SS.loaded && !SS.loading) { ssLoad(); return; }
  if (!SS.loaded) { el.innerHTML = ssBand('Stock', '') + '<main><section><p class="empty">Chargement du stock et du catalogue…</p></section></main>' + vToast(); return; }
  var alerts = ssAlerts();
  if (!SS.cur || SS.view === 'season') { el.innerHTML = ssBand('Stock', ssSeasonChips()) + '<main>' + alerts + vSsSeason() + '</main>' + vToast(); return; }
  if (!SV.loaded && !SV.loading && getToken()) { svLoad(); return; }
  var doc = ssDoc();
  if (SS.view === 'form') {
    var f = SS.form, tr = f.type === 'transfert';
    el.innerHTML = ssBand((f.mid ? 'Modifier ' : 'Encoder ') + (tr ? 'un transfert' : 'une livraison'), '<p class="soon-lead">' + esc(doc.nom) + (tr ? ' · d’un stand vers un autre' : ' · livrée au stand de stockage <strong>' + esc(ssStandName(doc, doc.depot.id)) + '</strong>') + '</p>') +
      '<main>' + alerts + vSsForm(doc) + '</main>' + vToast(); ssAfterRender(); return;
  }
  var nl = ssMvList(doc).length;
  el.innerHTML = ssBand('Stock · ' + esc(doc.nom), ssSeasonChips() + '<p class="soon-lead">' + (doc.depot.reserve ? 'Réserve' : 'Stand de stockage') + ' : <strong>' + esc(ssStandName(doc, doc.depot.id)) + '</strong> · ' + ssStatus() + '</p>' +
    '<div class="stabs" role="tablist" aria-label="Stock"><button role="tab" aria-selected="' + (SS.view === 'stands') + '" class="' + (SS.view === 'stands' ? 'on' : '') + '" data-ss="view" data-v="stands">Stock par stand</button><button role="tab" aria-selected="' + (SS.view === 'mvts') + '" class="' + (SS.view === 'mvts' ? 'on' : '') + '" data-ss="view" data-v="mvts">Mouvements <span class="num">(' + nl + ')</span></button></div>') +
    '<main>' + alerts + (SS.view === 'mvts' ? vSsMvts(doc) : vSsStands(doc)) + '</main>' + vToast();
}
function ssAfterRender() { if (SS.form && SS.form.focus) { var i = document.getElementById('ssq-' + SS.form.focus); SS.form.focus = null; if (i) { i.focus(); i.scrollIntoView({ block: 'center' }); } } }
function ssBand(title, extra) { return '<div class="band"><div class="band-top"><h1>' + title + '</h1></div>' + (extra || '') + '</div>'; }
function ssSeasonChips() {
  if (!SS.seasons.length) return '';
  return '<div class="rsel ssbar" role="group" aria-label="Saison">' + SS.seasons.map(function (s) {
    return '<button class="rchip' + (SS.cur && SS.cur.id === s.id && SS.view !== 'season' ? ' on' : '') + '" data-ss="season" data-v="' + esc(s.id) + '">' + esc(s.doc.nom || s.id) + '</button>';
  }).join('') + '<button class="rchip" data-ss="newSeason">+ Nouvelle saison</button><button class="rchip" data-ss="reload" title="Relire le stock et le catalogue sur le serveur">Actualiser</button></div>';
}
function ssStatus() {
  var c = SS.cur;
  if (c.saving) return '<span class="sv">Enregistrement…</span>';
  if (c.err) return '<span class="sv warn">' + (c.ops.length || c.isNew ? 'Pas encore enregistré sur le serveur' : 'Erreur') + '</span> <button class="ghost sm" data-ss="save">Réessayer</button>';
  if (c.ops.length || c.isNew) return '<span class="sv warn">En attente d’enregistrement</span>';
  var d = c.doc.majLe ? new Date(c.doc.majLe) : null;
  return '<span class="sv ok">Enregistré sur le serveur</span>' + (d && !isNaN(d) ? ' <span class="faint">(' + dmy(c.doc.majLe.slice(0, 10)) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ')</span>' : '');
}
function ssAlerts() {
  var a = [];
  if (!getToken()) a.push('<div class="alert">Appareil verrouillé : le stock enregistré sur le serveur ne peut pas être lu. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (SS.err) a.push('<div class="alert err">' + SS.err + '</div>');
  if (SS.cur && SS.cur.err) a.push('<div class="alert err">' + SS.cur.err + '</div>');
  if (SS.catErr) a.push('<div class="alert">' + SS.catErr + '</div>');
  return a.length ? '<div class="alerts">' + a.join('') + '</div>' : '';
}
function vSsSeason() {
  var f = SS.newSeason || (SS.newSeason = { nom: 'Saison ' + new Date().getFullYear(), depot: '' });
  var pdvs = SS.cat ? SS.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  if (!f.depot) { var spy = pdvs.filter(function (p) { return /spy/i.test(p.nom); })[0] || pdvs[0]; f.depot = spy ? spy.id : ''; }
  var h = '<section><h3>' + (SS.seasons.length ? 'Nouvelle saison' : 'Créer le stock de la saison') + '</h3><p class="lead">Un stock par saison. Toutes les livraisons de l’année s’y ajoutent ; les articles sont stockés au stand choisi ci-dessous.</p>';
  if (!pdvs.length) return h + '<p class="empty">Les points de vente viennent du catalogue de la Caisse, qui n’a pas pu être lu. Vérifiez la connexion, puis « Actualiser ».</p><button class="btn" data-ss="reload">Actualiser</button></section>';
  return h + '<form class="ssform" data-ss-form="season">' +
    '<label class="fl" for="ssNom">Nom de la saison</label><input type="text" id="ssNom" required value="' + esc(f.nom) + '">' +
    '<label class="fl" for="ssDepot">Stand de stockage (stock de base)</label><select id="ssDepot">' + pdvs.map(function (p) { return '<option value="' + esc(p.id) + '"' + (f.depot === p.id ? ' selected' : '') + '>' + esc(p.nom) + '</option>'; }).join('') + '</select>' +
    '<div class="cbtns"><button class="pick" type="submit">Créer la saison</button>' + (SS.cur ? '<button class="btn" type="button" data-ss="view" data-v="stands">Annuler</button>' : '') + '</div></form></section>';
}
function ssActs() { return '<div class="cbtns"><button class="pick" data-ss="newLiv">+ Livraison</button><button class="pick" data-ss="newTr">+ Transfert</button></div>'; }
function svLine(doc, C) {
  if (!getToken()) return '<p class="hint">Ventes non déduites : déverrouillez l’appareil pour lire les fichiers de ventes.</p>';
  if (SV.loading) return '<p class="hint">Lecture des fichiers de ventes…</p>';
  if (SV.err) return '<div class="alert err">Ventes non déduites : ' + SV.err + ' <button class="btn sm" data-ss="sales">Réessayer</button></div>';
  var sv = C.sv, at = SV.at ? String(SV.at.getHours()).padStart(2, '0') + ':' + String(SV.at.getMinutes()).padStart(2, '0') : '';
  if (!sv.start) return '<p class="hint">Les ventes seront déduites à partir du premier mouvement de la saison.</p>';
  return '<p class="hint">Ventes déduites depuis le ' + dmy(sv.start) + ' : ' + sv.nFiles + ' fichier' + (sv.nFiles > 1 ? 's' : '') + ' de la Caisse' + (sv.maxDay ? ', jusqu’au ' + dmy(sv.maxDay) : '') + (at ? ' (lus à ' + at + ')' : '') + '. ' +
    (sv.libres ? sv.libres + ' article' + (sv.libres > 1 ? 's' : '') + ' libre' + (sv.libres > 1 ? 's' : '') + ' vendu' + (sv.libres > 1 ? 's' : '') + ' (hors catalogue) non déduit' + (sv.libres > 1 ? 's' : '') + '. ' : '') +
    (sv.bad ? sv.bad + ' fichier' + (sv.bad > 1 ? 's' : '') + ' illisible' + (sv.bad > 1 ? 's' : '') + ' ignoré' + (sv.bad > 1 ? 's' : '') + '. ' : '') +
    '<button class="ghost sm ssre" data-ss="sales">Relire les ventes</button></p>';
}
function vSsStands(doc) {
  var C = ssCompute(doc), stands = ssStands(doc, C.used), sel = SS.standSel;
  if (sel !== 'all' && !stands.some(function (s) { return s.id === sel; })) sel = SS.standSel = 'all';
  var chips = '<div class="rsel sschips" role="group" aria-label="Stand"><button class="chip' + (sel === 'all' ? ' on' : '') + '" data-ss="stand" data-v="all">Tous les stands</button>' +
    stands.map(function (s) { return '<button class="chip' + (sel === s.id ? ' on' : '') + '" data-ss="stand" data-v="' + esc(s.id) + '">' + esc(s.nom) + '</button>'; }).join('') + '</div>';
  var head, rows = '', tot = {}, groups = ssGroups(doc), cols;
  function has(id) { return stands.some(function (s) { var c = C.get(s.id, id); return c.liv || c.inn || c.out || c.sold || c.cmd; }); }
  var subDone = true; /* caisse : pas de sous-total « sapins » */ function isAcc(g) { return /accessoire/i.test(g.nom || ''); }
  if (sel === 'all') {
    cols = stands.length + 2;
    head = '<tr><th>Article</th>' + stands.map(function (s) { return '<th class="r">' + esc(s.nom) + (s.id === doc.depot.id ? '<span class="sub">stockage</span>' : '') + '</th>'; }).join('') + '<th class="r">Total</th></tr>';
    groups.forEach(function (g) {
      var items = g.items.filter(function (it) { return g.gone ? has(it.id) : true; }); if (!items.length) return;
      if (!subDone && isAcc(g) && rows) { subDone = true; rows += '<tr class="sssub"><td>Sous-total sapins</td>' + stands.map(function (s) { return '<td class="r num">' + fmtQ(tot[s.id] || 0) + '</td>'; }).join('') + '<td class="r num">' + fmtQ(tot._ || 0) + '</td></tr>'; }
      rows += '<tr class="ssgrp"><td colspan="' + cols + '">' + esc(g.nom) + '</td></tr>' + items.map(function (it) {
        var sum = 0, any = has(it.id);
        var tds = stands.map(function (s) { var c = C.get(s.id, it.id); sum += c.rest; tot[s.id] = (tot[s.id] || 0) + c.rest; var t = c.liv || c.inn || c.out || c.sold || c.cmd;
          return '<td class="r num' + (c.rest < 0 ? ' neg' : '') + '">' + (t ? fmtQ(c.rest) : '—') + '</td>'; }).join('');
        tot._ = (tot._ || 0) + sum;
        return '<tr' + (any ? '' : ' class="off"') + '><td>' + esc(it.libelle) + (it.actif ? '' : '<span class="sub">masqué en caisse</span>') + '</td>' + tds + '<td class="r num' + (sum < 0 ? ' neg' : '') + '"><b>' + (any ? fmtQ(sum) : '—') + '</b></td></tr>';
      }).join('');
    });
    if (rows) rows += '<tr class="sstot"><td>Total</td>' + stands.map(function (s) { return '<td class="r num">' + fmtQ(tot[s.id] || 0) + '</td>'; }).join('') + '<td class="r num">' + fmtQ(tot._ || 0) + '</td></tr>';
  } else {
    var wc = sel === doc.depot.id || !!(C.cmd.per && C.cmd.per[sel]), K = wc ? ['liv', 'inn', 'out', 'sold', 'cmd', 'rest'] : ['liv', 'inn', 'out', 'sold', 'rest']; cols = K.length + 1;
    head = '<tr><th>Article</th><th class="r">Livré</th><th class="r">Reçu</th><th class="r">Envoyé</th><th class="r">Vendu</th>' + (wc ? '<th class="r">Commandes</th>' : '') + '<th class="r">Restant</th></tr>';
    groups.forEach(function (g) {
      var items = g.items.filter(function (it) { var c = C.get(sel, it.id); return !g.gone || c.liv || c.inn || c.out || c.sold || c.cmd; }); if (!items.length) return;
      if (!subDone && isAcc(g) && rows) { subDone = true; rows += '<tr class="sssub"><td>Sous-total sapins</td>' + K.map(function (k) { return '<td class="r num">' + fmtQ(tot[k] || 0) + '</td>'; }).join('') + '</tr>'; }
      rows += '<tr class="ssgrp"><td colspan="' + cols + '">' + esc(g.nom) + '</td></tr>' + items.map(function (it) {
        var c = C.get(sel, it.id), any = c.liv || c.inn || c.out || c.sold || c.cmd;
        K.forEach(function (k) { tot[k] = (tot[k] || 0) + c[k]; });
        return '<tr' + (any ? '' : ' class="off"') + '><td>' + esc(it.libelle) + '</td>' + K.map(function (k) { return '<td class="r num' + (k === 'rest' && c.rest < 0 ? ' neg' : '') + '">' + (k === 'rest' ? '<b>' + (any ? fmtQ(c.rest) : '—') + '</b>' : c[k] ? fmtQ(c[k]) : '—') + '</td>'; }).join('') + '</tr>';
      }).join('');
    });
    if (rows) rows += '<tr class="sstot"><td>Total</td>' + K.map(function (k) { return '<td class="r num">' + fmtQ(tot[k] || 0) + '</td>'; }).join('') + '</tr>';
  }
  var neg = []; stands.forEach(function (s) { groups.forEach(function (g) { g.items.forEach(function (it) { if (C.get(s.id, it.id).rest < 0) neg.push(s.nom + ' : ' + it.libelle); }); }); });
  return '<section><div class="row-between"><h3>' + (sel === 'all' ? 'Stock restant par stand' : 'Stock de ' + esc(ssStandName(doc, sel))) + '</h3>' + ssActs() + '</div>' +
    '<p class="lead">' + (sel === 'all' ? 'Restant = livré + reçu des autres stands − envoyé − vendu − commandes (livraison : au stand de stockage ; retrait : au stand du retrait). Choisissez un stand pour le détail.' : 'Détail du stand : livraisons, transferts reçus et envoyés, ventes de la caisse' + (sel === doc.depot.id ? ', commandes en livraison et à retirer ici' : C.cmd.per && C.cmd.per[sel] ? ', commandes à retirer ici' : '') + '.') + '</p>' +
    chips + svLine(doc, C) + (C.cmd.n ? '<p class="hint">Commandes ' + esc(C.cmd.year) + ' retirées du stock (sauf annulées) : ' + Object.keys(C.cmd.per).map(function (sid) { var pp = C.cmd.per[sid]; return esc(ssStandName(doc, sid)) + ' ' + ssPcs(pp.pcs) + ' (' + [pp.liv ? pp.liv + ' en livraison' : '', pp.ret ? pp.ret + ' à retirer' : ''].filter(Boolean).join(', ') + ')'; }).join(' · ') + '. <button class="ghost sm" data-a="sub" data-v="sapin/commandes">Voir les commandes</button></p>' : '') +
    (neg.length ? '<div class="alert">Stock négatif : ' + neg.slice(0, 6).map(esc).join(' · ') + (neg.length > 6 ? ' …' : '') + '. Il manque peut-être une livraison ou un transfert.</div>' : '') +
    (rows ? '<div class="scroll"><table class="stab bil sstab ssgrid"><thead>' + head + '</thead><tbody>' + rows + '</tbody></table></div>' : '<p class="empty">Aucun article : le catalogue de la Caisse est vide ou n’a pas pu être lu.</p>') + '</section>';
}
function vSsMvts(doc) {
  var all = ssMvList(doc), f = SS.mvFilter, l = all.filter(function (x) { return f === 'all' || x.v.type === f; });
  var nb = function (t) { return all.filter(function (x) { return x.v.type === t; }).length; };
  var h = '<section><div class="row-between"><h3>Mouvements</h3>' + ssActs() + '</div>' +
    '<div class="rsel sschips" role="group" aria-label="Type"><button class="chip' + (f === 'all' ? ' on' : '') + '" data-ss="mvf" data-v="all">Tous (' + all.length + ')</button><button class="chip' + (f === 'livraison' ? ' on' : '') + '" data-ss="mvf" data-v="livraison">Livraisons (' + nb('livraison') + ')</button><button class="chip' + (f === 'transfert' ? ' on' : '') + '" data-ss="mvf" data-v="transfert">Transferts (' + nb('transfert') + ')</button></div>';
  if (!l.length) return h + '<p class="empty">Aucun mouvement' + (f === 'all' ? ' encodé pour cette saison.' : ' de ce type.') + '</p></section>';
  return h + '<div class="sslivs">' + l.map(function (x) {
    var v = x.v, ids = Object.keys(v.lignes || {}), n = ids.reduce(function (s, a) { return s + (+v.lignes[a] || 0); }, 0), tr = v.type === 'transfert';
    var conf = SS.confirm && SS.confirm.id === x.id;
    return '<div class="sslv' + (conf ? ' danger' : '') + '"><div class="row-between"><span><span class="mvtag' + (tr ? ' tr' : '') + '">' + (tr ? 'Transfert' : 'Livraison') + '</span> <strong>' + esc(longDate(v.date)) + ' ' + esc(v.date.slice(0, 4)) + '</strong></span><span class="num">' + ssPcs(n) + '</span></div>' +
      '<p class="mvwho">' + (tr ? esc(ssStandName(doc, v.de)) + ' → ' + esc(ssStandName(doc, v.vers)) : 'Livrée à ' + esc(ssStandName(doc, v.stand))) + '</p>' +
      '<p>' + ids.map(function (a) { return esc(ssArtName(doc, a)) + ' <b class="num">× ' + fmtQ(v.lignes[a]) + '</b>'; }).join(' · ') + '</p>' +
      (v.source && v.source !== 'admin' ? '<p class="faint">Encodé depuis : ' + esc(v.source) + '</p>' : '') +
      (conf ? '<div class="cbtns"><span>Supprimer ce' + (tr ? ' transfert' : 'tte livraison') + ' ?</span><button class="btn danger sm" data-ss="delLiv" data-v="' + esc(x.id) + '">Supprimer</button><button class="btn sm" data-ss="cancel">Annuler</button></div>'
        : '<div class="cbtns"><button class="btn sm" data-ss="editLiv" data-v="' + esc(x.id) + '">Modifier</button><button class="btn sm" data-ss="askDel" data-v="' + esc(x.id) + '">Supprimer</button></div>') + '</div>';
  }).join('') + '</div></section>';
}
function ssAvail(doc) { var f = SS.form; if (f.type !== 'transfert' || !f.de) return null; var C = ssCompute(doc, f.mid), o = {}; ssGroups(doc).forEach(function (g) { g.items.forEach(function (it) { o[it.id] = C.get(f.de, it.id).rest; }); }); return o; }
function vSsForm(doc) {
  var f = SS.form, rows = '', tr = f.type === 'transfert', av = ssAvail(doc), C0 = tr ? ssCompute(doc, f.mid) : null, ncol = tr ? 3 : 2;
  SS.avail = av;
  ssGroups(doc).forEach(function (g) {
    var items = g.items.filter(function (it) { return !(tr && g.gone) || (av && av[it.id]) || f.q[it.id]; });
    if (!items.length) return;
    rows += '<tr class="ssgrp"><td colspan="' + ncol + '">' + esc(g.nom) + '</td></tr>' + items.map(function (it) {
      var v = f.q[it.id] == null ? '' : f.q[it.id], pv = parseQ(v), over = tr && av && pv > 0 && pv > av[it.id];
      return '<tr data-ssrow="' + esc((it.libelle + ' ' + it.cat).toLowerCase()) + '"><td><label for="ssq-' + esc(it.id) + '">' + esc(it.libelle) + '</label>' + (it.actif ? '' : '<span class="sub">masqué en caisse</span>') + '</td>' +
        (tr ? '<td class="r num' + (av && av[it.id] < 0 ? ' neg' : '') + '">' + (av ? fmtQ(av[it.id]) : '—') + '</td>' : '') +
        '<td class="r"><input type="text" inputmode="numeric" class="qty num' + (over ? ' bad' : '') + '" id="ssq-' + esc(it.id) + '" data-ssq="' + esc(it.id) + '" value="' + esc(v) + '" placeholder="0" autocomplete="off"></td></tr>';
    }).join('');
  });
  var stands = ssStands(doc, C0 ? C0.used : null);
  function sel(id, key, lab) { return '<div><label class="fl" for="' + id + '">' + lab + '</label><select id="' + id + '" data-ssf="' + key + '">' + stands.map(function (s) { return '<option value="' + esc(s.id) + '"' + (f[key] === s.id ? ' selected' : '') + '>' + esc(s.nom) + (s.id === doc.depot.id ? ' (stockage)' : '') + '</option>'; }).join('') + '</select></div>'; }
  var cats = SS.cat ? SS.cat.categories : [], na = f.na;
  var naBox = !na ? '<button class="btn" type="button" data-ss="naOpen">+ Article absent du catalogue</button>'
    : '<div class="ssna"><h4>Nouvel article</h4><p class="hint">Il est ajouté au catalogue de la Caisse (une nouvelle version est publiée), puis apparaît dans la liste ci-dessus.</p>' +
      '<label class="fl" for="naLib">Libellé</label><input type="text" id="naLib" data-ssn="libelle" value="' + esc(na.libelle) + '" placeholder="Ex. 175–200 cm">' +
      '<label class="fl" for="naCat">Catégorie</label><select id="naCat" data-ssn="cat">' + cats.map(function (k) { return '<option value="' + esc(k.id) + '"' + (na.cat === k.id ? ' selected' : '') + '>' + esc(k.nom) + '</option>'; }).join('') + '<option value="__new"' + (na.cat === '__new' ? ' selected' : '') + '>Nouvelle catégorie…</option></select>' +
      '<div id="naNewWrap"' + (na.cat === '__new' ? '' : ' hidden') + '><label class="fl" for="naNew">Nom de la nouvelle catégorie</label><input type="text" id="naNew" data-ssn="newCat" value="' + esc(na.newCat) + '"></div>' +
      '<label class="fl" for="naPrix">Prix de vente (€)</label><input type="text" inputmode="decimal" id="naPrix" data-ssn="prix" value="' + esc(na.prix) + '" placeholder="Ex. 69">' +
      '<div class="cbtns"><button class="pick" type="button" data-ss="naAdd"' + (SS.busy ? ' disabled' : '') + '>' + (SS.busy ? 'Publication…' : 'Ajouter au catalogue') + '</button><button class="btn" type="button" data-ss="naClose">Annuler</button></div></div>';
  return '<section><form class="ssliv" data-ss-form="liv">' +
    '<div class="ssfhead"><div><label class="fl" for="ssDate">Date ' + (tr ? 'du transfert' : 'de la livraison') + '</label><input type="date" id="ssDate" data-ssf="date" value="' + esc(f.date) + '" required></div>' +
    (tr ? sel('ssDe', 'de', 'Depuis le stand') + '<span class="ssarrow" aria-hidden="true">→</span>' + sel('ssVers', 'vers', 'Vers le stand') : '') +
    '<div class="ssfind"><label class="fl" for="ssFind">Rechercher</label><input type="text" id="ssFind" data-ssf="find" placeholder="Article…" autocomplete="off"></div></div>' +
    (tr && f.de === f.vers ? '<div class="alert">Choisissez deux stands différents.</div>' : '') +
    '<div class="scroll"><table class="stab bil sstab"><thead><tr><th>Article</th>' + (tr ? '<th class="r"><span class="lg">Disponible à ' + esc(ssStandName(doc, f.de)) + '</span><span class="sm">Dispo.</span></th>' : '') + '<th class="r">' + (tr ? '<span class="lg">Quantité transférée</span><span class="sm">Qté</span>' : 'Quantité livrée') + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
    (tr ? '' : '<div class="ssnabox">' + naBox + '</div>') +
    (f.warn ? '<div class="alert ssover">' + f.warn + ' <span class="cbtns"><button class="btn danger sm" type="button" data-ss="force">Enregistrer quand même</button></span></div>' : '') +
    '<div class="ssfoot"><p class="num" id="ssSum">' + ssSumText() + '</p><div class="cbtns"><button class="pick" type="submit">' + (f.mid ? 'Enregistrer les modifications' : tr ? 'Enregistrer le transfert' : 'Enregistrer la livraison') + '</button><button class="btn" type="button" data-ss="view" data-v="' + (f.mid ? 'mvts' : 'stands') + '">Annuler</button></div></div>' +
    '</form></section>';
}
function ssSumText() {
  var f = SS.form, n = 0, k = 0, bad = 0;
  Object.keys(f.q).forEach(function (a) { var v = parseQ(f.q[a]); if (v == null) return; if (isNaN(v) || v < 0 || Math.round(v) !== v) { bad++; return; } if (v > 0) { n += v; k++; } });
  var over = ssOver();
  return bad ? '<span class="bad">' + bad + ' quantité' + (bad > 1 ? 's' : '') + ' invalide' + (bad > 1 ? 's' : '') + ' (nombre entier attendu)</span>' : k ? k + ' article' + (k > 1 ? 's' : '') + ' · ' + ssPcs(n) + (over.length ? ' · <span class="bad">' + over.length + ' au-delà du disponible</span>' : '') : 'Aucune quantité encodée';
}
function ssOver() {
  var f = SS.form, av = SS.avail, o = []; if (!f || f.type !== 'transfert' || !av) return o;
  Object.keys(f.q).forEach(function (a) { var v = parseQ(f.q[a]); if (v > 0 && v > (av[a] || 0)) o.push(a); });
  return o;
}

/* ---------- Actions ---------- */
function ssSubmitLiv(force) {
  var f = SS.form, doc = ssDoc(), lignes = {}, bad = false, tr = f.type === 'transfert';
  Object.keys(f.q).forEach(function (a) { var v = parseQ(f.q[a]); if (v == null) return; if (isNaN(v) || v < 0 || Math.round(v) !== v) bad = true; else if (v > 0) lignes[a] = v; });
  if (bad) { toast('Corrigez les quantités invalides (nombre entier attendu)'); return; }
  if (!Object.keys(lignes).length) { toast('Encodez au moins une quantité'); return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date || '')) { toast('Indiquez la date ' + (tr ? 'du transfert' : 'de la livraison')); return; }
  if (tr && (!f.de || !f.vers || f.de === f.vers)) { toast('Choisissez deux stands différents'); return; }
  if (tr && !force) {
    ssAvail(doc); var over = ssOver().filter(function (a) { return lignes[a]; });
    if (over.length) { f.warn = 'Plus que le stock disponible à ' + esc(ssStandName(doc, f.de)) + ' pour : ' + over.map(function (a) { return esc(ssArtName(doc, a)) + ' (' + fmtQ(lignes[a]) + ' pour ' + fmtQ(SS.avail[a] || 0) + ')'; }).join(', ') + '. Il manque peut-être une livraison, ou des ventes ne sont pas encore lues.'; render(); var w = document.querySelector('.ssover'); if (w) w.scrollIntoView({ block: 'center' }); return; }
  }
  var ops = [], g = ssGroups(doc), byId = {};
  g.forEach(function (x) { x.items.forEach(function (it) { byId[it.id] = it; }); });
  Object.keys(lignes).forEach(function (a) {
    var it = byId[a], snap = it ? { libelle: it.libelle, categorie: it.cat } : doc.articles[a];
    if (snap && JSON.stringify(snap) !== JSON.stringify(doc.articles[a])) ops.push({ t: 'art', id: a, v: snap });
  });
  var old = f.mid ? doc.mouvements[f.mid] : null, now = new Date().toISOString();
  var mv = tr ? { type: 'transfert', date: f.date, de: f.de, vers: f.vers, lignes: lignes, creeLe: old ? old.creeLe : now, source: old ? old.source || 'admin' : 'admin' }
    : { type: 'livraison', date: f.date, stand: old && old.stand ? old.stand : doc.depot.id, lignes: lignes, creeLe: old ? old.creeLe : now, source: old ? old.source || 'admin' : 'admin' };
  if (old) { mv.modifieLe = now; mv.modifiePar = 'admin'; }
  (tr ? [f.de, f.vers] : [mv.stand]).forEach(function (sid) { var nm = ssStandName(doc, sid); if (!doc.stands[sid] || doc.stands[sid].nom !== nm) ops.push({ t: 'stand', id: sid, v: { nom: nm } }); });
  var mid = f.mid || (tr ? 'tr-' : 'liv-') + now.replace(/\D/g, '').slice(0, 14) + '-' + Math.random().toString(36).slice(2, 6);
  ops.push({ t: 'mv', id: mid, v: mv });
  SS.view = f.mid ? 'mvts' : 'stands'; if (tr && !f.mid) SS.standSel = f.vers; SS.form = null;
  ssOp(ops);
  if (tr) { toast(old ? 'Transfert modifié' : 'Transfert enregistré : ' + ssPcs(Object.keys(lignes).reduce(function (s, a) { return s + lignes[a]; }, 0)) + ' vers ' + ssStandName(doc, f.vers)); return; }
  toast(old ? 'Livraison modifiée' : 'Livraison enregistrée : ' + ssPcs(Object.keys(lignes).reduce(function (s, a) { return s + lignes[a]; }, 0)));
}
function ssSubmitSeason() {
  var nom = (document.getElementById('ssNom').value || '').trim(), dep = document.getElementById('ssDepot').value;
  if (!nom) { toast('Indiquez le nom de la saison'); return; }
  var id = slug(nom, 32);
  if (SS.seasons.some(function (s) { return s.id === id; })) { toast('Une saison « ' + nom + ' » existe déjà'); return; }
  var p = SS.cat.pointsDeVente.filter(function (x) { return x.id === dep; })[0] || { id: dep, nom: dep }, now = new Date().toISOString();
  var doc = { format: SS_FMT, formatVersion: 1, id: id, nom: nom, creeLe: now, majLe: now, majPar: 'admin', depot: { id: p.id, nom: p.nom }, articles: {}, mouvements: {} };
  SS.seasons.unshift({ id: id, doc: doc, sha: null, local: true });
  SS.cur = { id: id, doc: doc, sha: null, ops: [], isNew: true, err: null, saving: false };
  SS.view = 'stands'; SS.newSeason = null; ssPersist(); ssSave();
}
/* Article absent du catalogue : ajouté directement au catalogue publié de la Caisse */
function ssAddArticle() {
  var na = SS.form.na, lib = (na.libelle || '').trim(), prix = parsePrice(na.prix), newCat = (na.newCat || '').trim();
  if (!lib) { toast('Indiquez le libellé de l’article'); return; }
  if (na.cat === '__new' && !newCat) { toast('Indiquez le nom de la nouvelle catégorie'); return; }
  if (isNaN(prix) || prix < 0) { toast('Indiquez un prix de vente valide'); return; }
  if (!getToken()) { toast('Déverrouillez l’appareil dans Paramètres pour modifier le catalogue'); return; }
  SS.busy = true; render();
  var tries = 0;
  function attempt() {
    return ghGetCatalogue(SAPIN_REPO, getToken()).then(function (r) {
      if (!r.json) throw new Error('Le catalogue de la Caisse n’est pas encore publié : publiez-le d’abord dans Gestion d’événement › Catalogue.');
      var j = clone(r.json), cats = Array.isArray(j.categories) ? j.categories : (j.categories = []), k, ids = {};
      cats.forEach(function (c) { (c.produits || []).forEach(function (p) { ids[p.id] = 1; }); });
      if (na.cat === '__new') {
        k = cats.filter(function (c) { return String(c.nom).trim().toLowerCase() === newCat.toLowerCase(); })[0];
        if (!k) { var cid = slug(newCat), cids = {}; cats.forEach(function (c) { cids[c.id] = 1; }); if (cids[cid]) cid = uid(cid + '-', cids);
          k = { id: cid, nom: newCat, ordre: cats.reduce(function (m, c) { return Math.max(m, c.ordre || 0); }, 0) + 1, actif: true, produits: [] }; cats.push(k); }
      } else k = cats.filter(function (c) { return c.id === na.cat; })[0];
      if (!k) throw new Error('Cette catégorie n’existe plus dans le catalogue. Actualisez la page.');
      if (!Array.isArray(k.produits)) k.produits = [];
      if (k.produits.some(function (p) { return String(p.libelle).trim().toLowerCase() === lib.toLowerCase(); })) throw new Error('« ' + lib + ' » existe déjà dans la catégorie ' + k.nom + '.');
      var prod = { id: uid(slug(k.id).slice(0, 8) + '-', ids), libelle: lib, prix: Math.round(prix * 100) / 100, ordre: k.produits.reduce(function (m, p) { return Math.max(m, p.ordre || 0); }, 0) + 1, actif: true };
      k.produits.push(prod);
      delete j.exemple; j.version = (+j.version || 0) + 1; j.date = todayIso();
      var body = { message: 'Catalogue v' + j.version + ' (Admin, stock : ajout de ' + lib + ')', content: utf8b64(JSON.stringify(j, null, 2) + '\n'), sha: r.sha };
      return ghFetch('/repos/' + SAPIN_REPO + '/contents/catalogue.json', { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function (res) {
        return { json: j, sha: res && res.content && res.content.sha, cat: k, prod: prod };
      });
    }).catch(function (e) { if ((e.status === 409 || e.status === 422) && tries++ < 2) return attempt(); throw e; });
  }
  attempt().then(function (x) {
    SS.busy = false; SS.cat = normalizeCat(x.json); SS.catErr = null;
    ssPatchCatEditor(x.json, x.sha, x.cat, x.prod);
    if (SS.form) { SS.form.na = null; SS.form.focus = x.prod.id; }
    toast('« ' + x.prod.libelle + ' » ajouté au catalogue (version ' + x.json.version + ')');
  }, function (e) { SS.busy = false; toast(e && e.status !== undefined ? ghErrText(e).replace(/<[^>]+>/g, '') : (e && e.message) || 'Erreur'); });
}
/* L'éditeur du catalogue (Gestion d’événement › Catalogue) garde un brouillon : on y reporte l'article ajouté */
function ssPatchCatEditor(json, sha, cat, prod) {
  var key = KP + 'admin-cat-draft:' + SAPIN_REPO;
  function patch(c) { if (!c || !Array.isArray(c.categories)) return; var k = c.categories.filter(function (x) { return x.id === cat.id; })[0]; if (!k) { k = clone(cat); k.produits = []; c.categories.push(k); } if (!k.produits.some(function (p) { return p.id === prod.id; })) k.produits.push(clone(prod)); }
  function fix(o) { // o = { data, base, sha, source }
    if (!o || !o.data) return null;
    if (comparable(o.data) === comparable(o.base)) return 'drop';
    if (o.source !== 'github') return null;
    patch(o.data); patch(o.base); if (o.base) o.base.version = json.version; o.sha = sha; return 'keep';
  }
  var C = CAT_CUR === 'sapin' ? CAT : CAT_ST.sapin;
  if (C && C.data) {
    var r = fix(C);
    if (r === 'drop') { C.data = null; C.base = null; C.sha = null; C.source = null; lsSet(key, null); }
    else if (r === 'keep') lsSet(key, JSON.stringify({ data: C.data, base: C.base, sha: C.sha, source: C.source }));
  } else {
    var o = null; try { o = JSON.parse(lsGet(key) || 'null'); } catch (e) {}
    var r2 = fix(o); if (r2 === 'drop') lsSet(key, null); else if (r2 === 'keep') lsSet(key, JSON.stringify(o));
  }
}
function ssFilter(q) {
  q = (q || '').trim().toLowerCase();
  var rows = document.querySelectorAll('.sstab tr[data-ssrow]');
  Array.prototype.forEach.call(rows, function (tr) { tr.hidden = !!q && tr.getAttribute('data-ssrow').indexOf(q) < 0; });
  Array.prototype.forEach.call(document.querySelectorAll('.sstab tr.ssgrp'), function (g) {
    var n = g.nextElementSibling, any = false; while (n && !n.classList.contains('ssgrp')) { if (!n.hidden) any = true; n = n.nextElementSibling; } g.hidden = !any;
  });
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-ss]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-ss'), v = b.getAttribute('data-v');
  if (a === 'view') { SS.view = v; SS.form = null; SS.confirm = null; if (!SS.cur) SS.view = 'season'; render(); }
  else if (a === 'season') ssOpen(v);
  else if (a === 'newSeason') { SS.view = 'season'; SS.newSeason = null; render(); }
  else if (a === 'reload') { SS.loaded = false; SV.loaded = false; COR = {}; render(); }
  else if (a === 'save') ssSave();
  else if (a === 'newLiv') { SS.form = { type: 'livraison', mid: null, date: todayIso(), q: {}, na: null }; SS.view = 'form'; render(); }
  else if (a === 'newTr') { var d0 = ssDoc(), st = ssStands(d0, ssCompute(d0).used), de = SS.standSel !== 'all' ? SS.standSel : d0.depot.id, vers = (st.filter(function (s) { return s.id !== de; })[0] || {}).id || '';
    SS.form = { type: 'transfert', mid: null, date: todayIso(), de: de, vers: vers, q: {}, na: null }; SS.view = 'form'; render(); }
  else if (a === 'editLiv') { var mv = ssDoc().mouvements[v]; if (!mv) return; var q = {}; Object.keys(mv.lignes || {}).forEach(function (k) { q[k] = fmtQ(mv.lignes[k]); }); SS.form = { type: mv.type, mid: v, date: mv.date, de: mv.de, vers: mv.vers, q: q, na: null }; SS.view = 'form'; render(); }
  else if (a === 'force') ssSubmitLiv(true);
  else if (a === 'stand') { SS.standSel = v; render(); }
  else if (a === 'mvf') { SS.mvFilter = v; render(); }
  else if (a === 'sales') { COR = {}; svLoad(); }
  else if (a === 'askDel') { SS.confirm = { id: v }; render(); }
  else if (a === 'cancel') { SS.confirm = null; render(); }
  else if (a === 'delLiv') { var t0 = (ssDoc().mouvements[v] || {}).type; SS.confirm = null; ssOp([{ t: 'mv', id: v, v: null }]); toast(t0 === 'transfert' ? 'Transfert supprimé' : 'Livraison supprimée'); }
  else if (a === 'naOpen') { var c0 = SS.cat && SS.cat.categories[0]; SS.form.na = { libelle: '', cat: c0 ? c0.id : '__new', newCat: '', prix: '' }; render(); var i0 = document.getElementById('naLib'); if (i0) i0.focus(); }
  else if (a === 'naClose') { SS.form.na = null; render(); }
  else if (a === 'naAdd') ssAddArticle();
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.hasAttribute('data-ssq') && SS.form) { var aq = t.getAttribute('data-ssq'), pq = parseQ(t.value); SS.form.q[aq] = t.value; SS.form.warn = null; if (SS.avail) t.classList.toggle('bad', pq > 0 && pq > (SS.avail[aq] || 0)); var s = document.getElementById('ssSum'); if (s) s.innerHTML = ssSumText(); }
  else if (t.hasAttribute('data-ssn') && SS.form && SS.form.na) { var k = t.getAttribute('data-ssn'); SS.form.na[k] = t.value; if (k === 'cat') { var w = document.getElementById('naNewWrap'); if (w) w.hidden = t.value !== '__new'; } }
  else if (t.getAttribute('data-ssf') === 'date' && SS.form) SS.form.date = t.value;
  else if ((t.getAttribute('data-ssf') === 'de' || t.getAttribute('data-ssf') === 'vers') && SS.form) { SS.form[t.getAttribute('data-ssf')] = t.value; SS.form.warn = null; render(); }
  else if (t.getAttribute('data-ssf') === 'find') ssFilter(t.value);
});
document.addEventListener('submit', function (e) {
  var f = e.target.closest('[data-ss-form]'); if (!f) return;
  e.preventDefault();
  if (f.getAttribute('data-ss-form') === 'liv') ssSubmitLiv(); else ssSubmitSeason();
});
/* Entrée dans une quantité : passer à la suivante au lieu d'enregistrer la livraison */
document.addEventListener('keydown', function (e) {
  var t = e.target; if (e.key !== 'Enter' || !t.hasAttribute || !t.hasAttribute('data-ssq')) return;
  e.preventDefault();
  var all = Array.prototype.filter.call(document.querySelectorAll('[data-ssq]'), function (x) { return !x.closest('tr').hidden; }), i = all.indexOf(t);
  if (all[i + 1]) all[i + 1].focus(); else t.blur();
});
/* ---------- Gestion d’événement › Historique de vente ----------
   Un fichier de ventes de la Caisse (dépôt ventes, dossier sapin/, ou fichier de l'appareil),
   affiché comme l'Historique de la caisse, mais de la première à la dernière vente de la journée. */
var HS = { files: null, loading: false, err: null, sel: null, data: null, name: null, busy: false, loadErr: null };
/* Fichier de ventes Sapins à l'ancien emplacement (racine de sapin/, avant la caisse v42) */
function svIsOld(path) { return /^sapin\/[^/]+\.json$/i.test(path || ''); }
/* Ranger les anciens fichiers : GET (contenu + sha), PUT au nouveau chemin (si absent), puis DELETE de l'ancien avec son sha */
function svTidy() {
  var tok = getToken(); if (!tok || (HS.mv && HS.mv.busy)) return;
  var old = (HS.files || []).filter(function (f) { return svIsOld(f.path); }), have = {};
  (HS.files || []).forEach(function (f) { if (/^sapin\/ventes\/[^/]+$/i.test(f.path)) have[f.path.split('/').pop()] = 1; });
  HS.mv = { busy: true, done: 0, total: old.length }; render();
  var moved = 0, skipped = 0, failed = 0, i = 0;
  function enc(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  function next() {
    if (i >= old.length) {
      HS.mv = { res: moved + ' fichier' + (moved > 1 ? 's' : '') + ' rangé' + (moved > 1 ? 's' : '') + ' dans sapin/ventes/' + (skipped ? ', ' + skipped + ' laissé' + (skipped > 1 ? 's' : '') + ' (déjà présent' + (skipped > 1 ? 's' : '') + ' sous le même nom)' : '') + (failed ? ', ' + failed + ' en erreur' : '') + '.' };
      HS.files = null; SV.loaded = false; FA.files = null; hsList(); return;
    }
    var f = old[i++], name = f.path.split('/').pop(), np = 'sapin/ventes/' + name;
    if (have[name]) { skipped++; HS.mv.done++; render(); next(); return; }
    ghFetch('/repos/' + SALES_REPO + '/contents/' + enc(f.path), {}, tok).then(function (j) {
      return ghFetch('/repos/' + SALES_REPO + '/contents/' + enc(np), { method: 'PUT', body: JSON.stringify({ message: 'Rangement dans sapin/ventes/ (Admin)', content: String(j.content || '').replace(/\s/g, '') }) }, tok)
        .then(function () { return ghFetch('/repos/' + SALES_REPO + '/contents/' + enc(f.path), { method: 'DELETE', body: JSON.stringify({ message: 'Rangement dans sapin/ventes/ (Admin) : ancien fichier', sha: j.sha }) }, tok); });
    }).then(function () { moved++; }, function (e) { if (e && e.status === 422) skipped++; else failed++; }).then(function () { HS.mv.done++; render(); next(); });
  }
  next();
}
function hsParse(f) {
  var name = f.path.split('/').pop(), m = /^(\d{4}-\d{2}-\d{2})_([^_]+)_([^_]+)_([^_.]+)\.json$/i.exec(name), b = bghParse(f.path);
  var stand = m ? m[3].replace(/-/g, ' ') : b.label;
  return { path: f.path, sha: f.sha, date: m ? m[1] : b.date, pdv: m ? m[2] : '', stand: stand.charAt(0).toUpperCase() + stand.slice(1), app: m ? m[4] : '' };
}
function hsList() {
  var tok = getToken(); if (!tok || HS.loading) return;
  HS.loading = true; HS.err = null; render();
  ghFetch('/repos/' + SALES_REPO + '/git/trees/HEAD?recursive=1', {}, tok).then(function (t) {
    HS.files = (t.tree || []).filter(function (x) { return x.type === 'blob' && /^sapin\//.test(x.path) && !/^sapin\/(stock|caisse|commandes|factures|livraisons)\//.test(x.path) && /\.json$/i.test(x.path); })
      .map(function (x) { return hsParse(x); }).sort(function (a, b) { return (b.date || '') < (a.date || '') ? -1 : (b.date || '') > (a.date || '') ? 1 : a.stand.localeCompare(b.stand); });
    HS.loading = false;
    if (!HS.sel && !HS.data && HS.files.length) hsOpen(HS.files[0].path); else render();
  }, function (e) { if (e.status === 409) { HS.files = []; HS.loading = false; render(); return; } HS.loading = false; HS.files = []; HS.err = bghErr(e); render(); });
}
function hsOpen(path) {
  HS.sel = path; HS.busy = true; HS.loadErr = null; render();
  bghRaw(path, getToken()).then(function (txt) {
    if (HS.sel !== path) return;
    var d = null; try { d = JSON.parse(txt); } catch (e) {}
    HS.busy = false;
    if (!d || d.format !== 'agri-garden-caisse/ventes' || !Array.isArray(d.ventes)) { HS.data = null; HS.loadErr = 'Ce fichier n’est pas un export de ventes de la Caisse.'; }
    else { HS.data = d; HS.name = path; }
    render();
  }, function (e) { if (HS.sel !== path) return; HS.busy = false; HS.loadErr = bghErr(e); render(); });
}
function hsLocal(file) {
  var rd = new FileReader();
  rd.onload = function () {
    var d = null; try { d = JSON.parse(rd.result); } catch (e) {}
    HS.sel = null;
    if (!d || d.format !== 'agri-garden-caisse/ventes' || !Array.isArray(d.ventes)) { HS.data = null; HS.loadErr = '« ' + file.name + ' » n’est pas un export de ventes de la Caisse.'; }
    else { HS.data = d; HS.name = file.name; HS.loadErr = null; }
    render();
  };
  rd.readAsText(file);
}
function hsDisc(r) { if (!r) return ''; return r.type === 'pourcentage' ? '−' + String(r.valeur).replace('.', ',') + ' %' : '−' + money(+r.valeur || 0); }
function hsNum(id) { var m = /-(\d+)$/.exec(id || ''); return m ? String(+m[1]) : (id || '?'); }
function hsPay(p) { p = p || {}; return p.mode === 'a-facturer' ? 'À facturer' : p.mode === 'deja-paye' ? 'Déjà payé (commande)' : p.mode === 'cash' ? 'Cash' : p.mode === 'bancontact' ? 'Bancontact' : p.mode === 'mixte' ? 'Mixte · cash ' + money(+p.cash || 0) + ' + Bancontact ' + money(+p.bancontact || 0) : esc(p.mode || ''); }
function hsDm(iso) { return iso ? iso.slice(8, 10) + '/' + iso.slice(5, 7) : ''; }
function renderSapHist() {
  var el = document.getElementById('mod');
  if (HS.files === null && !HS.loading && getToken()) { hsList(); return; }
  var opts = '';
  if (HS.files && HS.files.length) {
    var byDay = {}; HS.files.forEach(function (f) { var k = f.date || 'sans-date'; (byDay[k] = byDay[k] || []).push(f); });
    opts = '<select id="hsSel" data-hs="sel" aria-label="Fichier de ventes">' + (HS.sel ? '' : '<option value="">Choisir un fichier…</option>') + Object.keys(byDay).sort().reverse().map(function (d) {
      return '<optgroup label="' + esc(d === 'sans-date' ? 'Sans date' : longDate(d) + ' ' + d.slice(0, 4)) + '">' + byDay[d].map(function (f) {
        return '<option value="' + esc(f.path) + '"' + (HS.sel === f.path ? ' selected' : '') + '>' + esc((f.date ? shortDate(f.date) + ' · ' : '') + f.stand + (f.app ? ' (appareil ' + f.app + ')' : '') + (svIsOld(f.path) ? ' · ancien emplacement' : '')) + '</option>'; }).join('') + '</optgroup>';
    }).join('') + '</select>';
  }
  var picker = '<div class="hspick">' + (opts ? '<label class="fl" for="hsSel">Fichier de ventes</label>' + opts : '') +
    '<div class="cbtns">' + (getToken() ? '<button class="ghost sm" data-hs="reload"' + (HS.loading ? ' disabled' : '') + '>' + (HS.loading ? 'Chargement…' : 'Actualiser la liste') + '</button>' : '') +
    '<label class="ghost sm lab">Ouvrir un fichier de l’appareil<input type="file" accept=".json,application/json" data-hsfile></label></div></div>';
  var nOld = (HS.files || []).filter(function (f) { return svIsOld(f.path); }).length;
  var mv = HS.mv;
  var tidy = !getToken() || !(nOld || mv) ? '' : '<div class="hstidy">' + (mv && mv.busy ? '<span>Rangement… ' + mv.done + ' / ' + mv.total + '</span>'
    : mv && mv.res ? '<span>' + esc(mv.res) + '</span> <button class="ghost sm" data-hs="mvOk">OK</button>'
    : mv && mv.ask ? '<span>Déplacer ' + nOld + ' fichier' + (nOld > 1 ? 's' : '') + ' de <span class="mono">sapin/</span> vers <span class="mono">sapin/ventes/</span> ? Un fichier déjà présent dans <span class="mono">sapin/ventes/</span> sous le même nom n’est pas touché.</span> <button class="ghost sm" data-hs="mvGo">Ranger</button> <button class="ghost sm" data-hs="mvNo">Annuler</button>'
    : '<span>' + nOld + ' fichier' + (nOld > 1 ? 's' : '') + ' de ventes à l’ancien emplacement (<span class="mono">sapin/</span>).</span> <button class="ghost sm" data-hs="mvAsk">Ranger les anciens fichiers de ventes</button>') + '</div>';
  var band = '<div class="band"><div class="band-top"><h1>Historique de vente</h1></div>' + picker + tidy + '</div>';
  var main = '';
  if (!getToken()) main += '<div class="alerts"><div class="alert">Appareil verrouillé : la liste des fichiers du dépôt n’est pas disponible. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button> Vous pouvez aussi ouvrir un fichier de l’appareil.</div></div>';
  if (HS.err) main += '<div class="alerts"><div class="alert err">' + HS.err + '</div></div>';
  if (HS.loadErr) main += '<div class="alerts"><div class="alert err">' + esc(HS.loadErr) + '</div></div>';
  if (HS.busy) main += '<section><p class="empty">Chargement du fichier…</p></section>';
  else if (HS.data) main += vSapHist(HS.data);
  else if (HS.files && !HS.files.length && !HS.err) main += '<section><p class="empty">Aucun fichier de ventes de la Caisse sur le serveur pour l’instant.</p></section>';
  el.innerHTML = band + '<main>' + main + '</main>' + vToast();
}
function vSapHist(d) {
  var all = d.ventes.filter(function (v) { return v && typeof v.horodatage === 'string'; }).slice().sort(function (a, b) { return a.horodatage < b.horodatage ? -1 : a.horodatage > b.horodatage ? 1 : 0; });
  var ok = all.filter(function (v) { return !v.annulation; }), nAnn = all.length - ok.length, tot = ok.reduce(function (s, v) { return s + (+v.total || 0); }, 0);
  var cash = ok.reduce(function (s, v) { return s + (+(v.paiement || {}).cash || 0); }, 0), bc = ok.reduce(function (s, v) { return s + (+(v.paiement || {}).bancontact || 0); }, 0);
  var day = d.date || (all[0] && all[0].horodatage.slice(0, 10)) || '', pv = d.pointDeVente || {};
  if (day) fsEnsure(day.slice(0, 4));
  var h = '<section class="hsec"><div class="row-between"><h3>Ventes du ' + esc(day ? dmy(day) : '?') + (pv.nom ? ' · ' + esc(pv.nom) : '') + '</h3>' +
    (d.miseAJour ? '<span class="faint">Fichier mis à jour le ' + esc(hsDm(d.miseAJour)) + ' à ' + esc(String(d.miseAJour).slice(11, 16)) + '</span>' : '') + '</div>' +
    '<div class="hsum2"><strong>' + ok.length + ' vente' + (ok.length > 1 ? 's' : '') + ' · ' + money(tot) + '</strong><span class="faint">Cash ' + money(cash) + ' · Bancontact ' + money(bc) + '</span>' +
    (nAnn ? '<span class="faint">' + nAnn + ' vente' + (nAnn > 1 ? 's' : '') + ' annulée' + (nAnn > 1 ? 's' : '') + ', non comptée' + (nAnn > 1 ? 's' : '') + '</span>' : '') + '</div>';
  if (!all.length) return h + '<p class="empty">Aucune vente ce jour-là.</p></section>';
  var ids = {}; all.forEach(function (v) { ids[v.id] = v; });
  h += '<div class="hstable">' + all.map(function (v) {
    var lines = (v.lignes || []).map(function (l) { return '<span>' + (+l.quantite || 0) + ' × ' + esc(l.libelle || '') + (l.remise ? ' <em class="hsrem">(' + hsDisc(l.remise) + ')</em>' : '') + (l.articleLibre || !l.produitId ? ' <span class="tag">article libre</span>' : '') + (l.offre ? ' <span class="tag">offert</span>' : '') + '</span>'; });
    if (v.remiseTicket) lines.push('<span class="hsrem">Remise ticket ' + hsDisc(v.remiseTicket) + '</span>');
    var la = v.livraisonAjoutee, an = v.annulation, notes = [];
    if (la) notes.push('<span class="hsliv">Livraison ajoutée le ' + esc(hsDm(la.horodatage)) + ' à ' + esc(String(la.horodatage || '').slice(11, 16)) + ' · ' + money(+la.montant || 0) + (la.paiement ? ' (' + hsPay(la.paiement) + ')' : '') + '</span>');
    if (v.venteLiee) notes.push('<span class="hsliv">Livraison de la vente n° ' + esc(hsNum(v.venteLiee)) + (ids[v.venteLiee] ? ' (' + esc(ids[v.venteLiee].horodatage.slice(11, 16)) + ')' : '') + '</span>');
    all.forEach(function (o) { if (o.venteLiee === v.id && !o.annulation) notes.push('<span class="hsliv">Livraison payée à part : vente n° ' + esc(hsNum(o.id)) + ' (' + esc(o.horodatage.slice(11, 16)) + ')</span>'); });
    if (v.commande && typeof v.commande === 'object') notes.push('<span class="hsliv">Commande n° ' + esc(v.commande.numero || '?') + ' retirée' + (+v.commande.dejaPaye ? ' · ' + money(+v.commande.dejaPaye) + ' déjà payés à la commande' : '') + ' (stock déjà retiré par la commande)</span>');
    if (v.livraison && typeof v.livraison === 'object') notes.push('<span class="hsliv">Livrer à ' + esc([v.livraison.nom, v.livraison.adresse, v.livraison.telephone].filter(Boolean).join(' · ')) + '</span>');
    if (v.facture && typeof v.facture === 'object') { var fst = faStatus(v, day); notes.push('<span class="hsfac">Facture : ' + esc([v.facture.societe, v.facture.tva].filter(Boolean).join(' · ') || 'données incomplètes') + ' · ' + esc(fst.t) + (v.facture.modifieeLe ? ' · corrigée le ' + esc(hsDm(v.facture.modifieeLe)) : '') + '</span>'); }
    if (an) notes.push('<span class="hsann">Annulée à ' + esc(String(an.horodatage || '').slice(11, 16)) + (an.horodatage && an.horodatage.slice(0, 10) !== day ? ' le ' + esc(hsDm(an.horodatage)) : '') + (an.motif ? ' · ' + esc(an.motif) : '') + '</span>');
    return '<div class="hsale' + (an ? ' cancelled' : '') + '"><span class="hh"><b>' + esc(v.horodatage.slice(11, 16)) + '</b><small>n° ' + esc(hsNum(v.id)) + '</small></span>' +
      '<div class="hl">' + lines.join('') + notes.join('') + '</div><span class="hpm">' + hsPay(v.paiement) + '</span><span class="htt">' + money(+v.total || 0) + '</span></div>';
  }).join('') + '</div>' + (HS.name ? '<p class="hint">Fichier : ' + esc(HS.name) + '</p>' : '') + '</section>';
  return h;
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-hs]'); if (!b || b.disabled || b.tagName === 'SELECT') return;
  var ha = b.getAttribute('data-hs');
  if (ha === 'reload') { HS.files = null; hsList(); }
  else if (ha === 'mvAsk') { HS.mv = { ask: true }; render(); }
  else if (ha === 'mvNo' || ha === 'mvOk') { HS.mv = null; render(); }
  else if (ha === 'mvGo') svTidy();
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t.getAttribute && t.getAttribute('data-hs') === 'sel' && t.value) hsOpen(t.value);
  else if (t.hasAttribute && t.hasAttribute('data-hsfile') && t.files && t.files[0]) { hsLocal(t.files[0]); t.value = ''; }
});
/* ================= Gestion d’événement › Caisse (fichier de caisse partagé avec la Caisse) =================
   ventes/sapin/caisse/<AAAA-MM-JJ>_<pdvId>.json : fond, retraits, apports et comptages d'un stand pour un jour.
   Les saisies sont rangées par identifiant (objet « entrees ») : l'Admin et la tablette relisent le fichier,
   ajoutent ou retirent seulement leurs saisies, puis réécrivent avec le sha (jamais d'écrasement).
   Les ventes cash viennent du fichier de ventes de la tablette (champ caisse.ventesCash, sinon calculées). */
var CX_FMT = 'agri-garden-caisse/caisse', CX_DIR = 'sapin/caisse';
var CX_COINS = ['500', '200', '100', '50', '20', '10', '5', '2', '1', '0.5', '0.2', '0.1', '0.05']; // pas de pièces de 1 et 2 cents (arrondi aux 5 cents en Belgique)
var CX_RETRAITS = ['Dépôt au coffre', 'Remboursement client', 'Dépense', 'Autre'];
var CX_APPORTS = ['Ajout de monnaie', 'Autre'];
var CX = { date: null, pdv: null, cat: null, catErr: null, catLoading: false, path: null, doc: null, sha: null, ops: [], loading: false, saving: false, err: null, sales: null, salesLoading: false, form: null, confirm: null };
var CXFILES = {}; // fichiers de caisse lus pour le Bilan : { path: { sha, doc } }
function cxPath(date, pdv) { return CX_DIR + '/' + date + '_' + pdv + '.json'; }
function cxKey(path) { return KP + 'admin-caisse:' + path; }
function cxNorm(d) { d = d && typeof d === 'object' ? d : {}; if (!d.entrees || typeof d.entrees !== 'object' || Array.isArray(d.entrees)) d.entrees = {}; return d; }
function cxApply(doc, op) { if (op.t === 'add') doc.entrees[op.id] = op.v; else if (op.t === 'del') delete doc.entrees[op.id]; return doc; }
function cxDoc() { var d = cxNorm(clone(CX.doc || {})); CX.ops.forEach(function (o) { cxApply(d, o); }); return d; }
function cxR2(x) { return Math.round(x * 100) / 100; }
/* Résumé au même format que le champ « caisse » des fichiers de ventes (utilisé par le Bilan) */
function cxSummary(doc, ventesCash) {
  var E = Object.keys(doc.entrees).map(function (id) { var e = doc.entrees[id]; return e ? Object.assign({ id: id }, e) : null; }).filter(Boolean)
    .sort(function (a, b) { return (a.horodatage || '') < (b.horodatage || '') ? -1 : (a.horodatage || '') > (b.horodatage || '') ? 1 : 0; });
  var fonds = E.filter(function (e) { return e.type === 'fond'; }), fond = fonds[fonds.length - 1] || null;
  var mv = E.filter(function (e) { return e.type === 'retrait' || e.type === 'apport'; }).map(function (e) { return { id: e.id, type: e.type, montant: +e.montant || 0, motif: e.motif || '', horodatage: e.horodatage, source: e.source }; });
  var comps = E.filter(function (e) { return e.type === 'comptage'; });
  comps.forEach(function (k) { if (+k.recette > 0) mv.push({ id: k.id + '-recette', type: 'retrait', montant: +k.recette, motif: 'Recette de fin de journée', horodatage: k.horodatage, auto: true, source: k.source }); });
  mv.sort(function (a, b) { return (a.horodatage || '') < (b.horodatage || '') ? -1 : 1; });
  var ap = mv.filter(function (m) { return m.type === 'apport'; }).reduce(function (s, m) { return s + m.montant; }, 0);
  var re = mv.filter(function (m) { return m.type === 'retrait'; }).reduce(function (s, m) { return s + m.montant; }, 0);
  var fd = fond ? +fond.montant || 0 : 0, vc = +ventesCash || 0, last = comps[comps.length - 1] || null;
  return { source: 'fichier-caisse', fondDeCaisse: fd, ventesCash: vc, apports: cxR2(ap), retraits: cxR2(re), attendu: cxR2(fd + vc + ap - re),
    compte: last ? +last.montant : null, ecart: last ? +last.ecart : null, laissePourDemain: last && typeof last.laisse === 'number' ? last.laisse : null,
    fond: fond ? { montant: fd, horodatage: fond.horodatage, detail: fond.detail || null, source: fond.source } : null, mouvements: mv,
    comptages: comps.map(function (k) { return { id: k.id, horodatage: k.horodatage, montant: +k.montant, detail: k.detail || null, attendu: +k.attendu, ecart: +k.ecart, laisse: k.laisse, recette: +k.recette || 0, attenduApres: +k.attenduApres, viaFond: !!k.viaFond, source: k.source }; }),
    entrees: E };
}
/* Ventes cash du stand ce jour-là, lues dans le fichier de ventes de la tablette (le plus récent) */
function cxSalesCash(d) {
  if (d && d.caisse && typeof d.caisse.ventesCash === 'number') return { v: d.caisse.ventesCash, exact: true };
  var v = 0; (d.ventes || []).forEach(function (x) { if (x && !x.annulation) v += +(x.paiement || {}).cash || 0; });
  return { v: cxR2(v), exact: false };
}
function cxLoadSales() {
  var date = CX.date, pdv = CX.pdv, tok = getToken(); if (!tok) return;
  CX.salesLoading = true;
  var lst = function (dir) { return ghFetch('/repos/' + SALES_REPO + '/contents/' + dir, {}, tok).then(function (l) { return Array.isArray(l) ? l : []; }, function (e) { if (e.status === 404) return []; throw e; }); };
  Promise.all([lst('sapin/ventes'), lst('sapin')]).then(function (ls) { return ls[0].concat(ls[1]); }).then(function (l) {
    var hits = (Array.isArray(l) ? l : []).filter(function (f) { return f.type === 'file' && f.name.indexOf(date + '_' + pdv + '_') === 0 && /\.json$/i.test(f.name); });
    return Promise.all(hits.map(function (f) { return bghRaw(f.path, tok).then(function (t) { try { return JSON.parse(t); } catch (e) { return null; } }); }));
  }, function (e) { if (e.status === 404) return []; throw e; }).then(function (docs) {
    if (CX.date !== date || CX.pdv !== pdv) return;
    var best = null; docs.forEach(function (d) { if (d && d.format === 'agri-garden-caisse/ventes' && (!best || (d.miseAJour || '') > (best.miseAJour || ''))) best = d; });
    var sc = best ? cxSalesCash(best) : null;
    CX.sales = best ? { v: sc.v, exact: sc.exact, at: best.miseAJour || '', n: (best.ventes || []).filter(function (x) { return x && !x.annulation; }).length, tiroir: best.caisse && best.caisse.source !== 'fichier-caisse' && Array.isArray(best.caisse.comptages) ? best.caisse : null } : { v: 0, none: true };
    CX.salesLoading = false; render();
  }).catch(function (e) { CX.salesLoading = false; CX.sales = { v: 0, err: bghErr(e) }; render(); });
}
function cxLoadCat() {
  if (CX.catLoading) return; CX.catLoading = true;
  ghGetCatalogue(SAPIN_REPO, getToken()).then(function (r) { CX.cat = r.json ? normalizeCat(r.json) : null; CX.catErr = r.json ? null : 'Le catalogue de la Caisse n’est pas encore publié.'; CX.catLoading = false; render(); },
    function (e) { CX.catLoading = false; CX.catErr = ghErrText(e, 'de lire'); render(); });
}
function cxOpen() {
  if (!CX.date || !CX.pdv) return;
  var path = cxPath(CX.date, CX.pdv), loc = null;
  CX.path = path; CX.doc = null; CX.sha = null; CX.err = null; CX.sales = null; CX.form = null; CX.confirm = null;
  try { loc = JSON.parse(lsGet(cxKey(path)) || 'null'); } catch (e) {}
  CX.ops = loc && Array.isArray(loc.ops) ? loc.ops : [];
  if (!getToken()) { CX.doc = loc && loc.doc ? loc.doc : null; render(); return; }
  CX.loading = true; render();
  ssGet(path).then(function (r) {
    if (CX.path !== path) return;
    CX.loading = false; CX.doc = r ? cxNorm(r.json) : (loc && loc.doc) || null; CX.sha = r ? r.sha : null; render();
    if (CX.ops.length) cxSave();
  }, function (e) { if (CX.path !== path) return; CX.loading = false; CX.doc = loc && loc.doc || null; CX.err = ssErrText(e); render(); });
  cxLoadSales();
}
function cxPersist() { lsSet(cxKey(CX.path), CX.ops.length ? JSON.stringify({ doc: CX.doc, ops: CX.ops }) : null); }
function cxSave(tries) {
  if (!CX.path || CX.saving || !CX.ops.length) return;
  if (!getToken()) { CX.err = 'Appareil verrouillé : la saisie est gardée sur cet appareil. Déverrouillez-le dans Paramètres pour l’enregistrer sur le serveur.'; cxPersist(); render(); return; }
  var path = CX.path, ops = CX.ops.slice(), stand = cxStandName(CX.pdv);
  CX.saving = true; CX.err = null; render();
  ssGet(path).then(function (r) {
    var base = r ? cxNorm(r.json) : cxNorm({ format: CX_FMT, formatVersion: 1, date: CX.date, pointDeVente: { id: CX.pdv, nom: stand }, creeLe: new Date().toISOString() });
    ops.forEach(function (o) {
      /* décompte : attendu et écart recalculés sur la dernière version (saisies de la tablette comprises) */
      if (o.t === 'add' && o.v && o.v.type === 'comptage' && o.v.source === 'admin' && !o.v.fige) {
        var S0 = cxSummary(base, CX.sales ? CX.sales.v : 0); o.v.attendu = S0.attendu; o.v.ecart = cxR2(o.v.montant - S0.attendu); o.v.attenduApres = cxR2(S0.attendu - o.v.recette);
      }
      cxApply(base, o);
    });
    base.majLe = new Date().toISOString(); base.majPar = 'admin';
    return ssPut(path, base, r && r.sha, 'Caisse ' + stand + ' du ' + dmy(CX.date) + ' (Admin)').then(function (res) { return { doc: base, sha: res && res.content && res.content.sha }; });
  }).then(function (x) {
    if (CX.path !== path) { CX.saving = false; return; }
    CX.saving = false; CX.doc = x.doc; CX.sha = x.sha; CX.ops = CX.ops.slice(ops.length); cxPersist(); render(); if (CX.ops.length) cxSave();
  }, function (e) {
    CX.saving = false;
    if ((e.status === 409 || e.status === 422) && (tries || 0) < 2) { cxSave((tries || 0) + 1); return; }
    CX.err = ssErrText(e); cxPersist(); render();
  });
}
function cxOp(op) { CX.ops.push(op); cxPersist(); cxSave(); }
window.addEventListener('online', function () { if (CX.ops.length) cxSave(); });
function cxStands() { return CX.cat ? CX.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : []; }
function cxStandName(id) { var p = (CX.cat ? CX.cat.pointsDeVente : []).filter(function (x) { return x.id === id; })[0]; return p ? p.nom : id; }
function cxNowIso() { var d = new Date(), o = -d.getTimezoneOffset(), sg = o >= 0 ? '+' : '-'; o = Math.abs(o); return todayIso() + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0') + sg + String(Math.floor(o / 60)).padStart(2, '0') + ':' + String(o % 60).padStart(2, '0'); }
function cxId(type) { return type + '-admin-' + new Date().toISOString().replace(/\D/g, '').slice(0, 14) + '-' + Math.random().toString(36).slice(2, 6); }
function cxDetailTotal(det) { var t = 0; Object.keys(det || {}).forEach(function (k) { var n = parseInt(det[k], 10); if (n > 0) t += n * +k; }); return cxR2(t); }

/* ---------- Rendu ---------- */
function renderSapCaisse() {
  var el = document.getElementById('mod');
  if (!CX.date) CX.date = todayIso();
  if (!CX.cat && !CX.catErr && getToken()) cxLoadCat();
  var st = cxStands();
  if (!CX.pdv && st.length) { CX.pdv = (st.filter(function (p) { return /spy/i.test(p.nom); })[0] || st[0]).id; }
  if (CX.pdv && CX.path !== cxPath(CX.date, CX.pdv) && !CX.loading) { cxOpen(); return; }
  var band = '<div class="band"><div class="band-top"><h1>Caisse</h1></div><div class="cxpick">' +
    '<div><label class="fl" for="cxDate">Jour</label><input type="date" id="cxDate" data-cx="date" value="' + esc(CX.date) + '"></div>' +
    '<div class="cxstands"><span class="fl">Point de vente</span><div class="rsel">' + (st.length ? st.map(function (p) { return '<button class="rchip' + (CX.pdv === p.id ? ' on' : '') + '" data-cx="pdv" data-v="' + esc(p.id) + '">' + esc(p.nom) + '</button>'; }).join('') : '<span class="soon-lead" style="margin:0">' + (CX.catLoading ? 'Chargement des points de vente…' : 'Points de vente indisponibles.') + '</span>') + '</div></div></div></div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : la caisse enregistrée sur le serveur ne peut pas être lue. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (CX.catErr) alerts.push('<div class="alert err">' + CX.catErr + '</div>');
  if (CX.err) alerts.push('<div class="alert err">' + CX.err + ' <button class="btn sm" data-cx="retry">Réessayer</button></div>');
  var main = alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '';
  if (!CX.pdv) { el.innerHTML = band + '<main>' + main + '</main>' + vToast(); return; }
  if (CX.loading) { el.innerHTML = band + '<main>' + main + '<section><p class="empty">Chargement de la caisse…</p></section></main>' + vToast(); return; }
  var doc = cxDoc(), vc = CX.sales ? CX.sales.v : 0, S = cxSummary(doc, vc), last = S.comptages[S.comptages.length - 1];
  var recount = last && Math.abs(S.attendu - last.attenduApres) >= 0.005;
  var badges = [!S.fond ? '<span class="cbadge warn">Fond non saisi</span>' : '', !last ? '<span class="cbadge err">Non comptée</span>' : recount ? '<span class="cbadge warn">À recompter</span>' : '<span class="cbadge ok2">Comptée</span>'].join(' ');
  var salesTxt = CX.salesLoading ? 'lecture des ventes…' : !CX.sales ? '' : CX.sales.err ? '<span class="bad">' + CX.sales.err + '</span>' : CX.sales.none ? 'aucun fichier de ventes de la tablette pour ce jour' : CX.sales.n + ' vente' + (CX.sales.n > 1 ? 's' : '') + (CX.sales.at ? ', fichier reçu le ' + esc(hsDm(CX.sales.at)) + ' à ' + esc(String(CX.sales.at).slice(11, 16)) : '') + (CX.sales.exact ? '' : ' (calculées depuis les ventes : ancienne version de la caisse)');
  var stat = CX.saving ? '<span class="sv">Enregistrement…</span>' : CX.ops.length ? '<span class="sv warn">' + CX.ops.length + ' saisie' + (CX.ops.length > 1 ? 's' : '') + ' pas encore sur le serveur</span>' : (doc.majLe ? '<span class="good">Enregistré</span> <span class="faint">(' + esc(dmy(doc.majLe.slice(0, 10))) + ', ' + esc(doc.majPar === 'admin' ? 'Admin' : 'caisse') + ')</span>' : '<span class="faint">Rien de saisi pour ce jour</span>');
  main += '<section class="cxsum"><div class="row-between"><h3>' + esc(cxStandName(CX.pdv)) + ' · ' + esc(longDate(CX.date)) + '</h3><span>' + badges + '</span></div>' +
    '<p class="hint">' + stat + (salesTxt ? ' · Ventes cash : ' + salesTxt : '') + ' <button class="ghost sm ssre" data-cx="reload">Actualiser</button></p>' +
    '<div class="cxgrid">' +
      cxTile('Fond de caisse', money(S.fondDeCaisse), S.fond ? 'saisi ' + esc(cTime(S.fond.horodatage, CX.date)) : 'non saisi') +
      cxTile('Ventes cash', money(vc), CX.sales && !CX.sales.none ? 'tablette' : '—') +
      cxTile('Apports', '+' + money(S.apports), '') +
      cxTile('Retraits', '−' + money(S.retraits), S.mouvements.filter(function (m) { return m.auto; }).length ? 'dont recettes ' + money(S.mouvements.filter(function (m) { return m.auto; }).reduce(function (s, m) { return s + m.montant; }, 0)) : '') +
      cxTile('Attendu en caisse', money(S.attendu), 'fond + ventes cash + apports − retraits', 'em') +
      (last ? cxTile('Dernier décompte', money(last.montant), 'écart ' + cEcart(last.ecart) + (typeof last.laisse === 'number' ? ' · laissé ' + money(last.laisse) : ''), '') : '') +
    '</div>' + (recount ? '<div class="alert">Depuis le dernier décompte, l’attendu a changé de ' + money(S.attendu - last.attenduApres) + ' (ventes, retraits ou apports après le comptage) : recomptez.</div>' : '') +
    '<div class="cbtns cxacts"><button class="pick" data-cx="form" data-v="fond">' + (S.fond ? 'Modifier le fond' : 'Fond de caisse') + '</button><button class="pick" data-cx="form" data-v="retrait">Retrait</button><button class="pick" data-cx="form" data-v="apport">Ajout</button><button class="pick" data-cx="form" data-v="comptage">Décompte final</button></div></section>';
  if (CX.form) main += vCxForm(S);
  main += vCxJournal(S);
  el.innerHTML = band + '<main>' + main + '</main>' + vToast();
  if (CX.form && CX.form.focus) { var fi = document.getElementById(CX.form.focus); CX.form.focus = null; if (fi) { fi.focus(); fi.scrollIntoView({ block: 'center' }); } }
}
function cxTile(l, v, s, cls) { return '<div class="cxt' + (cls ? ' ' + cls : '') + '"><span class="l">' + l + '</span><strong class="num">' + v + '</strong>' + (s ? '<span class="s">' + s + '</span>' : '') + '</div>'; }
function cxAmount(f) { return f.det ? cxDetailTotal(f.det) : parsePrice(f.montant); }
function vCxCount(f) {
  return '<label class="tog cxdt"><input type="checkbox" data-cxf="useDet"' + (f.det ? ' checked' : '') + '>Compter par billets et pièces</label>' +
    (f.det ? '<div class="coins">' + CX_COINS.map(function (k) { var v = +k; return '<label class="coin"><span>' + (v < 1 ? money(v) : v + ' €') + '</span><input type="text" inputmode="numeric" data-cxc="' + k + '" value="' + esc(f.det[k] || '') + '" placeholder="0" autocomplete="off"></label>'; }).join('') + '</div>'
      : '<label class="fl" for="cxMontant">Montant (€)</label><input type="text" inputmode="decimal" id="cxMontant" data-cxf="montant" value="' + esc(f.montant || '') + '" placeholder="0,00" autocomplete="off">');
}
function vCxForm(S) {
  var f = CX.form, k = f.kind, title = { fond: 'Fond de caisse', retrait: 'Retrait', apport: 'Ajout (apport)', comptage: 'Décompte final' }[k];
  var h = '<section class="cxform"><h3>' + title + '</h3><form data-cx-form="1" class="ssform">';
  h += '<p class="hint">Heure enregistrée : celle de l’enregistrement' + (CX.date !== todayIso() ? ' (aujourd’hui ' + esc(dmy(todayIso())) + ', saisie pour le ' + esc(dmy(CX.date)) + ')' : '') + '.</p>';
  if (k === 'fond' || k === 'comptage') h += vCxCount(f);
  else h += '<label class="fl" for="cxMontant">Montant (€)</label><input type="text" inputmode="decimal" id="cxMontant" data-cxf="montant" value="' + esc(f.montant || '') + '" placeholder="0,00" autocomplete="off">';
  if (k === 'retrait' || k === 'apport') {
    var list = k === 'retrait' ? CX_RETRAITS : CX_APPORTS;
    h += '<span class="fl">Motif</span><div class="rsel cxmot">' + list.map(function (m) { return '<button type="button" class="chip' + (f.motif === m ? ' on' : '') + '" data-cx="motif" data-v="' + esc(m) + '">' + esc(m) + '</button>'; }).join('') + '</div>' +
      '<div id="cxAutreW"' + (f.motif === 'Autre' ? '' : ' hidden') + '><label class="fl" for="cxAutre">Précisez</label><input type="text" id="cxAutre" data-cxf="autre" value="' + esc(f.autre || '') + '" maxlength="80"></div>';
  }
  if (k === 'comptage') {
    var a = cxAmount(f), att = S.attendu;
    h += '<p class="cxlive num" id="cxLive">' + cxLive(a, att) + '</p>' +
      '<label class="fl" for="cxLaisse">Laissé pour demain (€)</label><div class="row2"><input type="text" inputmode="decimal" id="cxLaisse" data-cxf="laisse" value="' + esc(f.laisse || '') + '" placeholder="obligatoire" autocomplete="off">' +
      '<button type="button" class="btn sm" data-cx="laisse0">Tout retirer (0 €)</button><button type="button" class="btn sm" data-cx="laisseAll">Tout laisser</button></div>' +
      '<p class="hint" id="cxRet">' + cxRetTxt(a, parsePrice(f.laisse)) + '</p>';
  }
  h += '<div class="cbtns"><button class="pick" type="submit" id="cxSave"' + (cxCanSave(f) ? '' : ' disabled') + '>Enregistrer</button><button class="btn" type="button" data-cx="cancelForm">Annuler</button></div></form></section>';
  return h;
}
/* Décompte final : Enregistrer reste grisé tant que le laissé pour demain n'est pas rempli (et valide) */
function cxCanSave(f) {
  if (!f || f.kind !== 'comptage') return true;
  var a = cxAmount(f), l = String(f.laisse || '').trim() === '' ? NaN : parsePrice(f.laisse);
  return !isNaN(a) && a >= 0 && !isNaN(l) && l >= 0 && l <= a + 0.004;
}
function cxLive(a, att) { if (isNaN(a)) return 'Attendu en caisse : <strong>' + money(att) + '</strong>'; var e = cxR2(a - att); return 'Compté <strong>' + money(a) + '</strong> · attendu ' + money(att) + ' · écart ' + cEcart(e); }
function cxRetTxt(a, l) { if (isNaN(a) || isNaN(l)) return 'Retiré (recette) = compté − laissé.'; if (l > a + 0.004) return '<span class="bad">Le laissé dépasse le compté.</span>'; return 'Retiré (recette) : <strong>' + money(a - l) + '</strong>, noté comme « Recette de fin de journée ».'; }
function vCxJournal(S) {
  var E = S.entrees.slice().reverse();
  var h = '<section><h3>Journal de la journée</h3><p class="lead">Saisies de l’Admin et de la tablette, de la plus récente à la plus ancienne. Le dernier fond et le dernier décompte font foi.</p>';
  if (!E.length) return h + '<p class="empty">Aucune saisie.</p></section>';
  var lastF = S.fond, lastC = S.comptages[S.comptages.length - 1];
  return h + '<div class="cxjr">' + E.map(function (e) {
    var t = { fond: 'Fond de caisse', retrait: 'Retrait', apport: 'Ajout', comptage: 'Décompte' }[e.type] || e.type, conf = CX.confirm === e.id;
    var old = (e.type === 'fond' && lastF && lastF.horodatage !== e.horodatage) || (e.type === 'comptage' && lastC && lastC.id !== e.id);
    var det = e.type === 'comptage' ? 'compté ' + money(+e.montant) + ' · attendu ' + money(+e.attendu) + ' · écart ' + cEcart(+e.ecart) + (typeof e.laisse === 'number' ? ' · laissé ' + money(e.laisse) + ' · retiré ' + money(+e.recette || 0) : '') : money(+e.montant || 0) + (e.motif ? ' · ' + esc(e.motif) : '');
    return '<div class="cxe' + (old ? ' old' : '') + (conf ? ' danger' : '') + '"><span class="h num">' + esc(cTime(e.horodatage, CX.date)) + '</span><div class="b"><strong>' + t + '</strong>' + (old ? ' <span class="faint">(remplacé)</span>' : '') + (e.viaFond ? ' <span class="cbadge">avec le fond du lendemain</span>' : '') + '<span class="d">' + det + '</span>' + (cBillets(e.detail) || '') + '</div>' +
      '<span class="src">' + (e.source === 'admin' ? 'Admin' : 'Tablette') + '</span>' +
      (conf ? '<span class="cbtns"><button class="btn danger sm" data-cx="del" data-v="' + esc(e.id) + '">Supprimer</button><button class="btn sm" data-cx="nodel">Annuler</button></span>' : '<button class="x" data-cx="askDel" data-v="' + esc(e.id) + '" aria-label="Supprimer">Supprimer</button>') + '</div>';
  }).join('') + '</div></section>';
}
function cxSubmit() {
  var f = CX.form, k = f.kind, a = (k === 'fond' || k === 'comptage') ? cxAmount(f) : parsePrice(f.montant);
  if (isNaN(a) || a < 0 || (k !== 'fond' && k !== 'comptage' && !(a > 0))) { toast('Indiquez un montant valide'); return; }
  var iso = cxNowIso(), id = cxId(k), v = { type: k, montant: cxR2(a), horodatage: iso, source: 'admin', saisiLe: new Date().toISOString() };
  if (f.det) v.detail = Object.keys(f.det).reduce(function (o, c) { var n = parseInt(f.det[c], 10); if (n > 0) o[c] = String(n); return o; }, {});
  if (k === 'retrait' || k === 'apport') {
    if (!f.motif) { toast('Choisissez un motif'); return; }
    if (f.motif === 'Autre' && !(f.autre || '').trim()) { toast('Précisez le motif'); return; }
    v.motif = f.motif === 'Autre' ? 'Autre : ' + f.autre.trim() : f.motif;
  }
  if (k === 'comptage') {
    var l = parsePrice(f.laisse);
    if (isNaN(l) || l < 0) { toast('Indiquez le montant laissé pour demain (0 si vous emportez tout)'); return; }
    if (l > a + 0.004) { toast('Le laissé dépasse le compté'); return; }
    var S = cxSummary(cxDoc(), CX.sales ? CX.sales.v : 0);
    v.attendu = S.attendu; v.ecart = cxR2(a - S.attendu); v.laisse = cxR2(l); v.recette = cxR2(a - l); v.attenduApres = cxR2(S.attendu - v.recette);
  }
  CX.form = null; cxOp({ t: 'add', id: id, v: v });
  toast({ fond: 'Fond de caisse enregistré', retrait: 'Retrait enregistré', apport: 'Ajout enregistré', comptage: 'Décompte enregistré' }[k]);
}
function cxRefreshLive() {
  var f = CX.form; if (!f || f.kind !== 'comptage') return;
  var a = cxAmount(f), S = cxSummary(cxDoc(), CX.sales ? CX.sales.v : 0), e1 = document.getElementById('cxLive'), e2 = document.getElementById('cxRet');
  if (e1) e1.innerHTML = cxLive(a, S.attendu); if (e2) e2.innerHTML = cxRetTxt(a, parsePrice(f.laisse));
  var sb = document.getElementById('cxSave'); if (sb) sb.disabled = !cxCanSave(f);
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-cx]'); if (!b || b.disabled || b.tagName === 'INPUT') return;
  var a = b.getAttribute('data-cx'), v = b.getAttribute('data-v');
  if (a === 'pdv') { CX.pdv = v; CX.path = null; render(); }
  else if (a === 'reload' || a === 'retry') { if (CX.ops.length && a === 'retry') cxSave(); else { CX.path = null; render(); } }
  else if (a === 'form') { if (v === 'comptage' && getToken() && CX.path && !CX.saving) { var pth = CX.path; ssGet(pth).then(function (r) { if (r && CX.path === pth) { CX.doc = cxNorm(r.json); CX.sha = r.sha; if (CX.form) { var fc = document.activeElement && document.activeElement.id; render(); var el2 = fc && document.getElementById(fc); if (el2) el2.focus(); } } }, function () {}); }
    var n = new Date(); CX.form = { kind: v, montant: '', det: null, motif: v === 'apport' ? 'Ajout de monnaie' : '', autre: '', laisse: '', focus: 'cxMontant' }; render(); }
  else if (a === 'cancelForm') { CX.form = null; render(); }
  else if (a === 'motif') { CX.form.motif = v; render(); if (v === 'Autre') { var i = document.getElementById('cxAutre'); if (i) i.focus(); } }
  else if (a === 'laisse0' || a === 'laisseAll') { var am = cxAmount(CX.form); CX.form.laisse = a === 'laisse0' ? '0' : isNaN(am) ? '' : String(am).replace('.', ','); var il = document.getElementById('cxLaisse'); if (il) il.value = CX.form.laisse; cxRefreshLive(); }
  else if (a === 'askDel') { CX.confirm = v; render(); }
  else if (a === 'nodel') { CX.confirm = null; render(); }
  else if (a === 'del') { CX.confirm = null; cxOp({ t: 'del', id: v }); toast('Saisie supprimée'); }
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.getAttribute && t.getAttribute('data-cx') === 'date' && t.value) { CX.date = t.value; CX.path = null; render(); return; }
  if (!CX.form) return;
  if (t.hasAttribute('data-cxf')) {
    var k = t.getAttribute('data-cxf');
    if (k === 'useDet') { CX.form.det = t.checked ? {} : null; render(); return; }
    CX.form[k] = t.value; cxRefreshLive();
  } else if (t.hasAttribute('data-cxc')) { CX.form.det[t.getAttribute('data-cxc')] = t.value; cxRefreshLive(); }
});
document.addEventListener('change', function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-cxf') === 'useDet') { CX.form.det = t.checked ? {} : null; render(); } });
document.addEventListener('submit', function (e) { if (!e.target.closest('[data-cx-form]')) return; e.preventDefault(); cxSubmit(); });

/* ---------- Bilan : le fichier de caisse partagé, s'il existe, remplace le champ « caisse » du fichier de ventes ---------- */
function cxBilanLoad(paths) {
  var tok = getToken(); if (!tok) return;
  var todo = paths.filter(function (p) { var c = CXFILES[p.path]; return !c || (c.sha !== p.sha && !c.loading); });
  if (!todo.length) return;
  todo.forEach(function (p) { CXFILES[p.path] = Object.assign(CXFILES[p.path] || {}, { loading: true }); });
  Promise.all(todo.map(function (p) { return bghRaw(p.path, tok).then(function (t) { var d = null; try { d = JSON.parse(t); } catch (e) {} CXFILES[p.path] = { sha: p.sha, doc: d && d.format === CX_FMT ? cxNorm(d) : null }; }, function () { CXFILES[p.path] = { sha: p.sha, doc: null, err: true }; }); }))
    .then(function () { render(); });
}
function cxForBilan(day, pdv, salesData) {
  var path = cxPath(day, pdv), c = CXFILES[path];
  if (!c || !c.doc) return null;
  return cxSummary(c.doc, cxSalesCash(salesData).v);
}
function ctxHomeStatus(c, def) {
  var st = BIL_CUR === c ? { FILES: FILES } : BIL_ST[c];
  var n = st ? st.FILES.filter(function (f) { return f.status === 'ok'; }).length : 0;
  return n ? n + ' fichier' + (n > 1 ? 's' : '') + ' de ventes chargé' + (n > 1 ? 's' : '') : def;
}
/* ================= Gestion d’événement › Commandes (commandes de clients) =================
   Un fichier par année dans le dépôt privé des ventes : sapin/commandes/<AAAA>.json.
   Les commandes sont rangées par identifiant (objet « commandes ») ; chaque appareil relit le fichier,
   applique ses modifications et réécrit avec le sha (comme le stock) : la Caisse pourra s'y ajouter plus tard. */
var CO_FMT = 'agri-garden-caisse/commandes', CO_DIR = 'sapin/commandes';
var CO_STATUTS = [{ id: 'a-preparer', nom: 'À préparer' }, { id: 'prete', nom: 'Prête' }, { id: 'livree', nom: 'Livrée / retirée' }, { id: 'annulee', nom: 'Annulée' }];
var CO_PAY = [{ id: '', nom: 'Pas encore payé' }, { id: 'cash', nom: 'Cash' }, { id: 'bancontact', nom: 'Bancontact' }, { id: 'virement', nom: 'Virement' }];
var CO = { year: null, years: null, cat: null, catErr: null, catLoading: false, path: null, doc: null, ops: [], loading: false, saving: false, err: null, filter: 'actives', q: '', form: null, confirm: null };
function coPath(y) { return CO_DIR + '/' + y + '.json'; }
function coKey(path) { return KP + 'admin-commandes:' + path; }
function coNorm(d) { d = d && typeof d === 'object' ? d : {}; if (!d.commandes || typeof d.commandes !== 'object' || Array.isArray(d.commandes)) d.commandes = {}; return d; }
function coApply(doc, op) { if (op.t === 'set') doc.commandes[op.id] = op.v; else if (op.t === 'del') delete doc.commandes[op.id]; return doc; }
function coDoc() { var d = coNorm(clone(CO.doc || {})); CO.ops.forEach(function (o) { coApply(d, o); }); return d; }
function coNextNum(doc) { var m = 0; Object.keys(doc.commandes).forEach(function (k) { var c = doc.commandes[k]; if (c && +c.numero > m) m = +c.numero; }); return m + 1; }
function coStatut(id) { return (CO_STATUTS.filter(function (s) { return s.id === id; })[0] || CO_STATUTS[0]).nom; }
function coPersist() { lsSet(coKey(CO.path), CO.ops.length ? JSON.stringify({ doc: CO.doc, ops: CO.ops }) : null); }
function coLoadCat() {
  if (CO.catLoading) return; CO.catLoading = true;
  ghGetCatalogue(SAPIN_REPO, getToken()).then(function (r) { CO.cat = r.json ? normalizeCat(r.json) : null; CO.catErr = r.json ? null : 'Le catalogue de la Caisse n’est pas encore publié.'; CO.catLoading = false; render(); },
    function (e) { CO.catLoading = false; CO.catErr = ghErrText(e, 'de lire'); render(); });
}
function coYears() {
  if (!getToken() || CO.years) return;
  CO.years = [];
  ghFetch('/repos/' + SALES_REPO + '/contents/' + CO_DIR, {}, getToken()).then(function (l) {
    CO.years = (Array.isArray(l) ? l : []).map(function (f) { var m = /^(\d{4})\.json$/.exec(f.name); return m ? m[1] : null; }).filter(Boolean); render();
  }, function () {});
}
function coOpen() {
  var path = coPath(CO.year), loc = null;
  CO.path = path; CO.doc = null; CO.err = null; CO.form = null; CO.confirm = null;
  try { loc = JSON.parse(lsGet(coKey(path)) || 'null'); } catch (e) {}
  CO.ops = loc && Array.isArray(loc.ops) ? loc.ops : [];
  if (!getToken()) { CO.doc = loc && loc.doc || null; render(); return; }
  CO.loading = true; render();
  ssGet(path).then(function (r) {
    if (CO.path !== path) return;
    CO.loading = false; CO.doc = r ? coNorm(r.json) : (loc && loc.doc) || null; render();
    if (CO.ops.length) coSave();
  }, function (e) { if (CO.path !== path) return; CO.loading = false; CO.doc = loc && loc.doc || null; CO.err = ssErrText(e); render(); });
}
function coSave(tries) {
  if (!CO.path || CO.saving || !CO.ops.length) return;
  if (!getToken()) { CO.err = 'Appareil verrouillé : les commandes sont gardées sur cet appareil. Déverrouillez-le dans Paramètres pour les enregistrer sur le serveur.'; coPersist(); render(); return; }
  var path = CO.path, ops = CO.ops.slice(), year = CO.year;
  CO.saving = true; CO.err = null; render();
  ssGet(path).then(function (r) {
    var base = r ? coNorm(r.json) : coNorm({ format: CO_FMT, formatVersion: 1, annee: +year, creeLe: new Date().toISOString() });
    ops.forEach(function (o) {
      if (o.t === 'set' && o.v && !o.v.numero) { o.v.numero = coNextNum(base); }
      var cur = o.t === 'set' && o.v && base.commandes[o.id];
      if (cur && cur.encaissement && !o.v.encaissement) { o.v.encaissement = cur.encaissement; o.v.paye = cur.paye; o.v.statut = cur.statut; o.v.historique = cur.historique; }
      coApply(base, o);
    });
    base.majLe = new Date().toISOString(); base.majPar = 'admin';
    return ssPut(path, base, r && r.sha, 'Commandes ' + year + ' (Admin)').then(function () { return base; });
  }).then(function (doc) {
    if (CO.path !== path) { CO.saving = false; return; }
    CO.saving = false; CO.doc = doc; CO.ops = CO.ops.slice(ops.length); COR[year] = { doc: doc, loaded: true }; coPersist(); render(); if (CO.ops.length) coSave();
  }, function (e) {
    CO.saving = false;
    if ((e.status === 409 || e.status === 422) && (tries || 0) < 2) { coSave((tries || 0) + 1); return; }
    CO.err = ssErrText(e); coPersist(); render();
  });
}
function coOp(op) { CO.ops.push(op); coPersist(); coSave(); }
window.addEventListener('online', function () { if (CO.ops.length) coSave(); });
function coList(doc) {
  return Object.keys(doc.commandes).map(function (id) { var c = doc.commandes[id]; return c ? Object.assign({ id: id }, c) : null; }).filter(Boolean);
}
function coDate(c) { return c.mode === 'retrait' ? (c.retrait && c.retrait.date) || '' : (c.livraison && c.livraison.date) || ''; }
function coReste(c) { return Math.round(((+c.total || 0) - (c.paye && +c.paye.montant || 0)) * 100) / 100; }
function coProducts() {
  var out = []; if (!CO.cat) return out;
  CO.cat.categories.forEach(function (k) { if (k.actif === false) return; var items = k.produits.filter(function (p) { return p.actif !== false; }).map(function (p) { return { id: p.id, libelle: (k.prefixe === false || isLivProduct(p) ? '' : k.nom + ' ') + p.libelle, prix: +p.prix || 0, cat: k.nom }; }); if (items.length) out.push({ nom: k.nom, items: items }); });
  return out;
}

/* ---------- Rendu ---------- */
/* Commandes d'une année pour le stock et les livraisons : la version ouverte dans l'onglet Commandes (avec ses modifications locales), sinon une lecture seule */
var COR = {};
function coDocFor(y) {
  y = String(y);
  if (CO.path === coPath(y) && (CO.doc || CO.ops.length)) return coDoc();
  var r = COR[y];
  if (!r) {
    r = COR[y] = { doc: null, loading: false, loaded: false };
    var loc = null; try { loc = JSON.parse(lsGet(coKey(coPath(y))) || 'null'); } catch (e) {}
    if (loc && loc.doc) { var d0 = coNorm(clone(loc.doc)); (loc.ops || []).forEach(function (o) { coApply(d0, o); }); r.doc = d0; }
    if (getToken()) { r.loading = true; ssGet(coPath(y)).then(function (x) { r.loading = false; r.loaded = true; if (x) r.doc = coNorm(x.json); render(); }, function () { r.loading = false; r.loaded = true; }); }
  }
  return coNorm(clone(r.doc || {}));
}
/* Quantités des commandes (non annulées) par stand et par article, hors ligne Livraison :
   livraison -> stand de stockage (depotId), retrait -> stand du retrait. Les ventes de la caisse liées à une commande (vente.commande) ne sont pas déduites une 2e fois (svSummary). */
function coStandOf(c, depotId) { return c.mode === 'retrait' ? (c.retrait && c.retrait.stand && c.retrait.stand.id) || null : depotId; }
function coQty(doc, depotId) {
  var q = {}, per = {}, names = {}, n = 0, pcs = 0;
  Object.keys(doc.commandes).forEach(function (id) { var c = doc.commandes[id]; if (!c || c.statut === 'annulee') return; var sid = coStandOf(c, depotId); if (!sid) return; var used = 0;
    (c.lignes || []).forEach(function (l) { if (!l.produitId || isLivLine(l)) return; var o = q[sid] || (q[sid] = {}), k = +l.quantite || 0; o[l.produitId] = (o[l.produitId] || 0) + k; used += k; });
    if (used) { n++; pcs += used; var pp = per[sid] || (per[sid] = { n: 0, pcs: 0, liv: 0, ret: 0 }); pp.n++; pp.pcs += used; pp[c.mode === 'retrait' ? 'ret' : 'liv']++; if (c.mode === 'retrait' && c.retrait.stand.nom) names[sid] = c.retrait.stand.nom; } });
  return { q: q, per: per, names: names, n: n, pcs: pcs };
}
function renderSapCommandes() {
  var el = document.getElementById('mod');
  if (!CO.year) CO.year = String(new Date().getFullYear());
  if (!CO.cat && !CO.catErr && getToken()) coLoadCat();
  coYears();
  if (CO.path !== coPath(CO.year) && !CO.loading) { coOpen(); return; }
  var years = (CO.years || []).concat([CO.year, String(new Date().getFullYear())]).filter(function (y, i, a) { return a.indexOf(y) === i; }).sort().reverse();
  var doc = coDoc(), all = coList(doc);
  var stat = CO.saving ? '<span class="sv">Enregistrement…</span>' : CO.ops.length ? '<span class="sv warn">' + CO.ops.length + ' modification' + (CO.ops.length > 1 ? 's' : '') + ' pas encore sur le serveur</span>' : doc.majLe ? '<span class="sv ok">Enregistré sur le serveur</span>' : '';
  var band = '<div class="band"><div class="band-top"><h1>Commandes</h1></div>' +
    '<div class="rsel ssbar" role="group" aria-label="Année">' + years.map(function (y) { return '<button class="rchip' + (y === CO.year ? ' on' : '') + '" data-co="year" data-v="' + esc(y) + '">' + esc(y) + '</button>'; }).join('') + '<button class="rchip" data-co="reload">Actualiser</button></div>' +
    (stat ? '<p class="soon-lead">' + stat + '</p>' : '') + '</div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : les commandes enregistrées sur le serveur ne peuvent pas être lues. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (CO.catErr) alerts.push('<div class="alert err">' + CO.catErr + '</div>');
  if (CO.err) alerts.push('<div class="alert err">' + CO.err + ' <button class="btn sm" data-co="retry">Réessayer</button></div>');
  var main = alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '';
  if (CO.loading) { el.innerHTML = band + '<main>' + main + '<section><p class="empty">Chargement des commandes…</p></section></main>' + vToast(); return; }
  if (CO.form) { el.innerHTML = band + '<main>' + main + vCoForm() + '</main>' + vToast(); coAfter(); return; }
  var cnt = { actives: 0, 'a-preparer': 0, prete: 0, livree: 0, annulee: 0, toutes: all.length };
  all.forEach(function (c) { cnt[c.statut || 'a-preparer']++; if (c.statut !== 'livree' && c.statut !== 'annulee') cnt.actives++; });
  var F0 = [['actives', 'À traiter'], ['a-preparer', 'À préparer'], ['prete', 'Prêtes'], ['livree', 'Livrées / retirées'], ['annulee', 'Annulées'], ['toutes', 'Toutes']];
  var q = (CO.q || '').trim().toLowerCase();
  var list = all.filter(function (c) {
    var st = c.statut || 'a-preparer';
    if (CO.filter === 'actives' && (st === 'livree' || st === 'annulee')) return false;
    if (CO.filter !== 'actives' && CO.filter !== 'toutes' && st !== CO.filter) return false;
    if (q) { var hay = [c.numero, c.client && c.client.nom, c.client && c.client.tel, c.client && c.client.email, c.livraison && c.livraison.adresse].join(' ').toLowerCase(); if (hay.indexOf(q) < 0) return false; }
    return true;
  }).sort(function (a, b) { var da = coDate(a) || '9999', db = coDate(b) || '9999'; return da < db ? -1 : da > db ? 1 : (a.numero || 0) - (b.numero || 0); });
  var h = '<section><div class="row-between"><h3>Commandes ' + esc(CO.year) + '</h3><div class="cbtns"><button class="pick" data-co="new">+ Nouvelle commande</button><button class="btn" data-co="csv"' + (all.length ? '' : ' disabled') + '>Exporter pour Excel</button></div></div>' +
    '<div class="rsel sschips" role="group" aria-label="Statut">' + F0.map(function (f) { return '<button class="chip' + (CO.filter === f[0] ? ' on' : '') + '" data-co="filter" data-v="' + f[0] + '">' + f[1] + ' <span class="num">(' + cnt[f[0]] + ')</span></button>'; }).join('') + '</div>' +
    '<input type="text" class="cosearch" data-co-q placeholder="Rechercher : nom, téléphone, n°, adresse…" value="' + esc(CO.q) + '" autocomplete="off">' +
    '<p class="hint">Stock (sauf commandes annulées) : une commande en livraison est retirée du stand de stockage et apparaît dans l’onglet Livraisons ; une commande en retrait est retirée du stock du stand choisi, et la Caisse de ce stand l’encaisse sans la retirer une deuxième fois.</p>';
  if (!list.length) h += '<p class="empty">' + (all.length ? 'Aucune commande ne correspond.' : 'Aucune commande pour ' + esc(CO.year) + '.') + '</p>';
  var lastD = null;
  list.forEach(function (c) {
    var d = coDate(c) || '';
    if (d !== lastD) { h += '<h4 class="codate' + (d ? ' cap' : '') + '">' + (d ? esc(longDate(d)) + ' ' + esc(d.slice(0, 4)) : 'Sans date') + '</h4>'; lastD = d; }
    h += vCoCard(c);
  });
  el.innerHTML = band + '<main>' + main + h + '</section></main>' + vToast();
}
function vCoCard(c) {
  var st = c.statut || 'a-preparer', cl = c.client || {}, reste = coReste(c), conf = CO.confirm && CO.confirm.id === c.id ? CO.confirm.kind : null, enc = c.encaissement && typeof c.encaissement === 'object' ? c.encaissement : null;
  var where = c.mode === 'retrait' ? 'Retrait à <strong>' + esc((c.retrait && c.retrait.stand && c.retrait.stand.nom) || '?') + '</strong>' : 'Livraison : <strong>' + esc((c.livraison && c.livraison.adresse) || '?') + '</strong>' + (c.livraison && c.livraison.creneau ? ' · ' + esc(c.livraison.creneau) : '');
  var next = enc ? null : st === 'a-preparer' ? ['prete', 'Marquer prête'] : st === 'prete' ? ['livree', c.mode === 'retrait' ? 'Marquer retirée' : 'Marquer livrée'] : null;
  return '<div class="cocard st-' + st + (conf ? ' danger' : '') + '"><div class="row-between"><span><strong>n° ' + esc(c.numero || '…') + ' · ' + esc(cl.nom || '?') + '</strong>' + (cl.tel ? ' · <a href="tel:' + esc(cl.tel.replace(/\s/g, '')) + '">' + esc(cl.tel) + '</a>' : '') + (cl.email ? ' · <a href="mailto:' + esc(cl.email) + '">' + esc(cl.email) + '</a>' : '') + '</span>' +
    '<span class="costat st-' + st + '">' + esc(c.mode === 'retrait' && st === 'livree' ? 'Retirée' : st === 'livree' ? 'Livrée' : coStatut(st)) + '</span></div>' +
    '<p>' + where + '</p>' +
    '<p class="coart">' + (c.lignes || []).map(function (l) { return esc(l.quantite + ' × ' + l.libelle); }).join(' · ') + '</p>' +
    '<p class="num"><strong>' + money(+c.total || 0) + '</strong>' + (c.paye && +c.paye.montant ? ' · payé ' + money(+c.paye.montant) + (c.paye.mode && !(Array.isArray(c.paye.paiements) && c.paye.paiements.length) ? ' (' + esc((CO_PAY.filter(function (x) { return x.id === c.paye.mode; })[0] || {}).nom || c.paye.mode) + ')' : '') : '') + (reste > 0.004 ? ' · <span class="bad">reste ' + money(reste) + '</span>' : reste < -0.004 ? ' · <span class="warnt">trop payé ' + money(-reste) + '</span>' : ' · <span class="good">payé</span>') + '</p>' +
    (c.paye && Array.isArray(c.paye.paiements) && c.paye.paiements.length ? '<p class="copays">' + c.paye.paiements.map(function (x) { return esc(coPayTxt(x)); }).join(' · ') + '</p>' : '') +
    (c.note ? '<p class="faint">' + esc(c.note) + '</p>' : '') + (enc ? '<p class="coenc">Encaissée à la caisse' + (enc.pointDeVente && enc.pointDeVente.nom ? ' de ' + esc(enc.pointDeVente.nom) : '') + (enc.horodatage ? ' le ' + esc(hsDm(enc.horodatage)) + ' à ' + esc(String(enc.horodatage).slice(11, 16)) : '') + (enc.venteId ? ' · vente n° ' + esc(hsNum(enc.venteId)) : '') + (enc.montant != null ? ' · ' + money(+enc.montant || 0) + (enc.paiement && enc.paiement.mode ? ' (' + esc(hsPayTxt(enc.paiement)) + ')' : '') : '') + '</p>' : '') +
    (CO.payForm && CO.payForm.id === c.id ? vCoPayForm(c) : conf ? '<div class="cbtns"><span>' + (conf === 'del' ? (enc ? 'Cette commande a déjà été encaissée à la caisse. ' : '') + 'Supprimer définitivement cette commande ?' : 'Annuler cette commande ?') + '</span><button class="btn danger sm" data-co="' + (conf === 'del' ? 'del' : 'cancelOrder') + '" data-v="' + esc(c.id) + '">' + (conf === 'del' ? 'Supprimer' : 'Annuler la commande') + '</button><button class="btn sm" data-co="noconf">Non</button></div>'
      : '<div class="cbtns">' + (next ? '<button class="pick sm2" data-co="status" data-v="' + esc(c.id) + '" data-s="' + next[0] + '">' + next[1] + '</button>' : '') +
        (!enc && st !== 'annulee' && reste > 0.004 ? '<button class="btn sm cogood" data-co="payOpen" data-v="' + esc(c.id) + '">Marquer payée</button>' : '') + (enc ? '' : '<button class="btn sm" data-co="edit" data-v="' + esc(c.id) + '">Modifier</button>' +
        (st !== 'annulee' && st !== 'livree' ? '<button class="btn sm" data-co="askCancel" data-v="' + esc(c.id) + '">Annuler</button>' : '<button class="btn sm" data-co="status" data-v="' + esc(c.id) + '" data-s="a-preparer">Remettre à préparer</button>')) +
        '<button class="x" data-co="askDel" data-v="' + esc(c.id) + '">Supprimer</button></div>') + '</div>';
}
/* Paiement noté après coup (ex. après la livraison) : par virement ou au livreur. Un paiement au stand s'encode sur la tablette du stand (Commandes › Encaisser). */
var CO_VIA = [{ id: 'virement', nom: 'Par virement' }, { id: 'livreur', nom: 'Au livreur' }];
function coPayTxt(x) {
  var via = x.via === 'stand' ? 'au stand' + (x.stand && x.stand.nom ? ' de ' + x.stand.nom : '') : x.via === 'livreur' ? 'au livreur' : x.via === 'virement' ? 'par virement' : x.via === 'caisse' ? 'à la caisse' : 'à la commande';
  return (money(+x.montant || 0) + ' ' + via + (x.mode ? ' (' + (x.mode === 'cash' ? 'cash' : x.mode === 'bancontact' ? 'Bancontact' : x.mode) + ')' : '') + (x.le ? ' le ' + hsDm(x.le) : '')).replace(/ /g, ' ');
}
function vCoPayForm(c) {
  var f = CO.payForm, stands = CO.cat ? CO.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [], reste = coReste(c);
  return '<div class="copay"><span class="fl">Paiement reçu<span class="req" aria-hidden="true"> *</span></span><div class="rsel" role="group" aria-label="Où le paiement a été fait (obligatoire)">' +
    CO_VIA.map(function (v) { return '<button type="button" class="chip' + (f.via === v.id ? ' on' : '') + '" data-co="payVia" data-v="' + v.id + '">' + v.nom + '</button>'; }).join('') + '</div>' +
    (f.via === 'livreur' ? '<span class="fl">Mode</span><div class="rsel"><button type="button" class="chip' + (f.mode === 'cash' ? ' on' : '') + '" data-co="payMode" data-v="cash">Cash</button><button type="button" class="chip' + (f.mode === 'bancontact' ? ' on' : '') + '" data-co="payMode" data-v="bancontact">Bancontact</button></div>' : '') +
    '<label class="fl" for="coPayM">Montant (€)</label><input type="text" inputmode="decimal" id="coPayM" data-copf="montant" value="' + esc(f.montant) + '" autocomplete="off"><p class="hint">Reste à payer : ' + money(reste) + '. Un montant plus petit note un paiement partiel.</p>' +
    '<p class="hint">Paiement au stand : il s’encode sur la tablette du stand (onglet Commandes › Encaisser), pas ici.</p>' +
    '<div class="cbtns"><button class="pick sm2" data-co="paySave" data-v="' + esc(c.id) + '"' + (f.via ? '' : ' disabled') + '>Enregistrer le paiement</button><button class="btn sm" data-co="payCancel">Annuler</button></div></div>';
}
function coPaySave(id) {
  var f = CO.payForm, c = coDoc().commandes[id]; if (!c || !f) return;
  if (f.via !== 'virement' && f.via !== 'livreur') { toast('Choisissez : par virement ou au livreur'); return; }
  var m = parsePrice(f.montant); if (isNaN(m) || m <= 0) { toast('Montant invalide'); return; }
  var stand = f.via === 'stand' ? (CO.cat ? CO.cat.pointsDeVente : []).filter(function (p) { return p.id === f.stand; })[0] : null;
  var v = clone(c), now = new Date().toISOString(), pay = v.paye && typeof v.paye === 'object' ? v.paye : { montant: 0, mode: '' };
  var entry = { le: now, montant: Math.round(m * 100) / 100, via: f.via, source: 'admin' };
  if (stand) entry.stand = { id: stand.id, nom: stand.nom };
  if (f.via === 'livreur') entry.mode = f.mode || 'cash';
  pay.paiements = (Array.isArray(pay.paiements) ? pay.paiements : (+pay.montant ? [{ montant: +pay.montant, via: pay.mode === 'virement' ? 'virement' : 'commande', mode: pay.mode && pay.mode !== 'virement' ? pay.mode : undefined }] : [])).concat([entry]);
  pay.montant = Math.round(((+pay.montant || 0) + entry.montant) * 100) / 100;
  pay.mode = f.via === 'virement' ? 'virement' : entry.mode; pay.lieu = f.via;
  v.paye = pay; v.modifieLe = now; v.historique = (v.historique || []).concat([{ paiement: entry.montant, via: f.via, le: now }]);
  CO.payForm = null; coOp({ t: 'set', id: id, v: v });
  toast(coReste(v) > 0.004 ? 'Paiement partiel noté · reste ' + money(coReste(v)) : 'Commande marquée payée');
}
function coTotal(f) { var t = 0; Object.keys(f.q).forEach(function (pid) { var n = parseQ(f.q[pid]); var p = f.prix[pid]; if (n > 0 && p != null) t += n * p; }); return Math.round(t * 100) / 100; }
function vCoForm() {
  var f = CO.form, prods = coProducts(), stands = CO.cat ? CO.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  var rows = prods.map(function (g) { return '<tr class="ssgrp"><td colspan="3">' + esc(g.nom) + '</td></tr>' + g.items.map(function (it) {
    f.prix[it.id] = f.prix[it.id] != null ? f.prix[it.id] : it.prix; f.lib[it.id] = f.lib[it.id] || it.libelle;
    return '<tr><td><label for="coq-' + esc(it.id) + '">' + esc(it.libelle) + '</label></td><td class="r num">' + money(f.prix[it.id]) + '</td><td class="r"><input type="text" inputmode="numeric" class="qty num" id="coq-' + esc(it.id) + '" data-coq="' + esc(it.id) + '" value="' + esc(f.q[it.id] || '') + '" placeholder="0" autocomplete="off"></td></tr>'; }).join(''); }).join('');
  /* articles d'une commande existante qui ne sont plus dans le catalogue */
  Object.keys(f.q).forEach(function (pid) { if (!prods.some(function (g) { return g.items.some(function (i) { return i.id === pid; }); })) rows += '<tr><td>' + esc(f.lib[pid] || pid) + ' <span class="faint">(plus au catalogue)</span></td><td class="r num">' + money(f.prix[pid] || 0) + '</td><td class="r"><input type="text" inputmode="numeric" class="qty num" data-coq="' + esc(pid) + '" value="' + esc(f.q[pid] || '') + '"></td></tr>'; });
  return '<section class="coform"><h3>' + (f.id ? 'Modifier la commande n° ' + esc(f.numero || '') : 'Nouvelle commande') + '</h3><form data-co-form="1">' +
    '<div class="cogrid"><div><label class="fl" for="coNom">Nom du client<span class="req" aria-hidden="true"> *</span></label><input type="text" id="coNom" data-cof="nom" value="' + esc(f.nom) + '" required autocomplete="off"></div>' +
    '<div><label class="fl" for="coTel">Téléphone</label><input type="text" inputmode="tel" id="coTel" data-cof="tel" value="' + esc(f.tel) + '" autocomplete="off"></div>' +
    '<div><label class="fl" for="coMail">E-mail</label><input type="text" inputmode="email" id="coMail" data-cof="email" value="' + esc(f.email) + '" autocomplete="off"></div></div>' +
    '<span class="fl">Remise au client<span class="req" aria-hidden="true"> *</span></span><div class="rsel" role="group" aria-label="Remise au client (obligatoire)"><button type="button" class="chip' + (f.mode === 'livraison' ? ' on' : '') + '" data-co="mode" data-v="livraison">Livraison</button><button type="button" class="chip' + (f.mode === 'retrait' ? ' on' : '') + '" data-co="mode" data-v="retrait">Retrait sur un stand</button></div>' +
    (!f.mode ? '<p class="hint">Choisissez Livraison ou Retrait sur un stand.</p>' : f.mode === 'livraison'
      ? '<div class="cogrid"><div class="wide"><label class="fl" for="coAdr">Adresse de livraison<span class="req" aria-hidden="true"> *</span></label><input type="text" id="coAdr" data-cof="adresse" aria-required="true" value="' + esc(f.adresse) + '" autocomplete="off"></div><div><label class="fl" for="coDate">Date de livraison</label><input type="date" id="coDate" data-cof="date" value="' + esc(f.date) + '"></div><div><label class="fl" for="coCren">Créneau</label><input type="text" id="coCren" data-cof="creneau" value="' + esc(f.creneau) + '" placeholder="Ex. 14h–16h" autocomplete="off"></div></div>'
      : '<div class="cogrid"><div><label class="fl" for="coStand">Stand</label><select id="coStand" data-cof="stand">' + stands.map(function (p) { return '<option value="' + esc(p.id) + '"' + (f.stand === p.id ? ' selected' : '') + '>' + esc(p.nom) + '</option>'; }).join('') + '</select></div><div><label class="fl" for="coDate">Date de retrait</label><input type="date" id="coDate" data-cof="date" value="' + esc(f.date) + '"></div></div>') +
    '<span class="fl">Articles<span class="req" aria-hidden="true"> *</span> <span class="faint">(au moins un)</span></span>' + (rows ? '<div class="scroll"><table class="stab bil sstab"><thead><tr><th>Article</th><th class="r">Prix</th><th class="r">Quantité</th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '<p class="empty">Catalogue de la Caisse indisponible.</p>') +
    '<p class="num cototal" id="coTot">Total : <strong>' + money(coTotal(f)) + '</strong></p>' +
    '<div class="cogrid"><div><label class="fl" for="coPaye">Déjà payé (€)</label><input type="text" inputmode="decimal" id="coPaye" data-cof="paye" value="' + esc(f.paye) + '" placeholder="0,00" autocomplete="off"></div>' +
    '<div><label class="fl" for="coPm">Paiement</label><select id="coPm" data-cof="pmode">' + CO_PAY.map(function (p) { return '<option value="' + p.id + '"' + (f.pmode === p.id ? ' selected' : '') + '>' + esc(p.nom) + '</option>'; }).join('') + '</select></div>' +
    (f.id ? '<div><label class="fl" for="coSt">Statut</label><select id="coSt" data-cof="statut">' + CO_STATUTS.map(function (s) { return '<option value="' + s.id + '"' + (f.statut === s.id ? ' selected' : '') + '>' + esc(s.nom) + '</option>'; }).join('') + '</select></div>' : '') + '</div>' +
    '<label class="fl" for="coNote">Remarque</label><input type="text" id="coNote" data-cof="note" value="' + esc(f.note) + '" maxlength="200" autocomplete="off" placeholder="Ex. sonner deux fois"><p class="reqnote"><span class="req">*</span> champ obligatoire</p>' +
    '<div class="cbtns"><button class="pick" type="submit">' + (f.id ? 'Enregistrer les modifications' : 'Enregistrer la commande') + '</button><button class="btn" type="button" data-co="cancelForm">Annuler</button></div></form></section>';
}
function coAfter() { var f = CO.form; if (f && f.focus) { var i = document.getElementById(f.focus); f.focus = null; if (i) i.focus(); } }
/* Article « Livraison » du catalogue : quantité 1 par défaut quand on choisit Livraison, retirée si on repasse en retrait (si elle avait été mise automatiquement) */
function coLivId() { var id = null; if (CO.cat) CO.cat.categories.forEach(function (k) { k.produits.forEach(function (p) { if (!id && p.actif !== false && isLivProduct(p)) id = p.id; }); }); return id; }
function coSetMode(m) {
  var f = CO.form, lid = coLivId(); f.mode = m; if (!lid) return;
  var cur = parseQ(f.q[lid] || '');
  if (m === 'livraison' && !cur) { f.q[lid] = '1'; f.livAuto = true; }
  else if (m === 'retrait' && f.livAuto && String(f.q[lid]) === '1') { delete f.q[lid]; f.livAuto = false; }
}
function coSubmit() {
  var f = CO.form, nom = (f.nom || '').trim();
  if (!nom) { toast('Indiquez le nom du client'); return; }
  if (f.mode !== 'livraison' && f.mode !== 'retrait') { toast('Choisissez la remise au client : livraison ou retrait'); return; }
  var lignes = [], bad = false;
  Object.keys(f.q).forEach(function (pid) { var n = parseQ(f.q[pid]); if (n == null || n === 0) return; if (isNaN(n) || n < 0 || Math.round(n) !== n) { bad = true; return; } var pu = +f.prix[pid] || 0; lignes.push({ produitId: pid, libelle: f.lib[pid] || pid, prixUnitaire: pu, quantite: n, total: Math.round(pu * n * 100) / 100 }); });
  if (bad) { toast('Quantités : nombres entiers'); return; }
  if (!lignes.length) { toast('Ajoutez au moins un article'); return; }
  if (f.mode === 'livraison' && !(f.adresse || '').trim()) { toast('Indiquez l’adresse de livraison'); return; }
  var paye = String(f.paye || '').trim() === '' ? 0 : parsePrice(f.paye);
  if (isNaN(paye) || paye < 0) { toast('Montant payé invalide'); return; }
  var old = f.id ? coDoc().commandes[f.id] : null, now = new Date().toISOString(), stand = (CO.cat ? CO.cat.pointsDeVente : []).filter(function (p) { return p.id === f.stand; })[0];
  var st = f.id ? f.statut : 'a-preparer';
  var v = { numero: old ? old.numero : null, creeLe: old ? old.creeLe : now, source: old ? old.source || 'admin' : 'admin',
    client: { nom: nom, tel: (f.tel || '').trim(), email: (f.email || '').trim() }, mode: f.mode,
    livraison: f.mode === 'livraison' ? { adresse: f.adresse.trim(), date: f.date || '', creneau: (f.creneau || '').trim() } : null,
    retrait: f.mode === 'retrait' ? { stand: stand ? { id: stand.id, nom: stand.nom } : { id: f.stand, nom: f.stand }, date: f.date || '' } : null,
    lignes: lignes, total: Math.round(lignes.reduce(function (s, l) { return s + l.total; }, 0) * 100) / 100,
    paye: { montant: Math.round(paye * 100) / 100, mode: paye > 0 ? f.pmode || '' : '' }, statut: st, note: (f.note || '').trim(),
    historique: (old && old.historique ? old.historique.slice() : []).concat(!old ? [{ statut: st, le: now }] : old.statut !== st ? [{ statut: st, le: now }] : []) };
  if (old) v.modifieLe = now;
  if (old && old.paye && Array.isArray(old.paye.paiements) && Math.abs((+old.paye.montant || 0) - v.paye.montant) < 0.005) { v.paye.paiements = old.paye.paiements; v.paye.mode = old.paye.mode; v.paye.lieu = old.paye.lieu; } // détail des paiements gardé si le montant payé n'a pas changé
  var id = f.id || 'cmd-' + now.replace(/\D/g, '').slice(0, 14) + '-' + Math.random().toString(36).slice(2, 6);
  CO.form = null; coOp({ t: 'set', id: id, v: v });
  toast(old ? 'Commande modifiée' : 'Commande enregistrée');
}
function coSetStatus(id, s) {
  var c = coDoc().commandes[id]; if (!c) return;
  var v = clone(c), now = new Date().toISOString(); v.statut = s; v.modifieLe = now; v.historique = (v.historique || []).concat([{ statut: s, le: now }]);
  coOp({ t: 'set', id: id, v: v });
}
function coCsv() {
  var rows = [['N°', 'Statut', 'Client', 'Téléphone', 'E-mail', 'Mode', 'Adresse / stand', 'Date', 'Créneau', 'Articles', 'Total (€)', 'Payé (€)', 'Paiement', 'Reste (€)', 'Remarque', 'Encaissée à la caisse', 'Paiements']];
  coList(coDoc()).sort(function (a, b) { return (a.numero || 0) - (b.numero || 0); }).forEach(function (c) {
    var cl = c.client || {};
    rows.push([c.numero || '', coStatut(c.statut), cl.nom || '', cl.tel || '', cl.email || '', c.mode === 'retrait' ? 'Retrait' : 'Livraison', c.mode === 'retrait' ? (c.retrait && c.retrait.stand && c.retrait.stand.nom) || '' : (c.livraison && c.livraison.adresse) || '', coDate(c), c.livraison && c.livraison.creneau || '', (c.lignes || []).map(function (l) { return l.quantite + ' x ' + l.libelle; }).join(', '), +c.total || 0, c.paye && +c.paye.montant || 0, c.paye && c.paye.mode || '', coReste(c), c.note || '', c.encaissement ? [c.encaissement.pointDeVente && c.encaissement.pointDeVente.nom, c.encaissement.horodatage && String(c.encaissement.horodatage).slice(0, 16).replace('T', ' '), c.encaissement.venteId].filter(Boolean).join(' · ') : '', c.paye && Array.isArray(c.paye.paiements) ? c.paye.paiements.map(coPayTxt).join(' ; ') : '']);
  });
  download('commandes_' + CO.year + '.csv', rows); toast('Fichier pour Excel téléchargé');
}
function coFormFrom(c) {
  var f = { id: c ? c.id : null, numero: c ? c.numero : null, nom: '', tel: '', email: '', mode: '', adresse: '', date: '', creneau: '', stand: '', q: {}, prix: {}, lib: {}, paye: '', pmode: '', statut: 'a-preparer', note: '', focus: 'coNom' };
  var st = CO.cat ? CO.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  f.stand = (st.filter(function (p) { return /spy/i.test(p.nom); })[0] || st[0] || {}).id || '';
  if (c) {
    var cl = c.client || {}; f.nom = cl.nom || ''; f.tel = cl.tel || ''; f.email = cl.email || ''; f.mode = c.mode || 'livraison';
    if (c.livraison) { f.adresse = c.livraison.adresse || ''; f.date = c.livraison.date || ''; f.creneau = c.livraison.creneau || ''; }
    if (c.retrait) { f.stand = c.retrait.stand && c.retrait.stand.id || f.stand; f.date = c.retrait.date || ''; }
    (c.lignes || []).forEach(function (l) { f.q[l.produitId] = String(l.quantite); f.prix[l.produitId] = +l.prixUnitaire || 0; f.lib[l.produitId] = l.libelle; });
    f.paye = c.paye && +c.paye.montant ? String(c.paye.montant).replace('.', ',') : ''; f.pmode = c.paye && c.paye.mode || ''; f.statut = c.statut || 'a-preparer'; f.note = c.note || '';
  }
  return f;
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-co]'); if (!b || b.disabled || b.tagName === 'INPUT') return;
  var a = b.getAttribute('data-co'), v = b.getAttribute('data-v');
  if (a === 'year') { CO.year = v; CO.path = null; render(); }
  else if (a === 'reload') { CO.years = null; CO.cat = null; CO.catErr = null; CO.path = null; render(); }
  else if (a === 'retry') coSave();
  else if (a === 'filter') { CO.filter = v; render(); }
  else if (a === 'new') { CO.form = coFormFrom(null); render(); window.scrollTo(0, 0); }
  else if (a === 'edit') { var c = coDoc().commandes[v]; if (c) { CO.form = coFormFrom(Object.assign({ id: v }, c)); render(); window.scrollTo(0, 0); } }
  else if (a === 'cancelForm') { CO.form = null; render(); }
  else if (a === 'mode') { coSetMode(v); render(); }
  else if (a === 'status') { coSetStatus(v, b.getAttribute('data-s')); toast(coStatut(b.getAttribute('data-s'))); }
  else if (a === 'askCancel') { CO.confirm = { id: v, kind: 'cancel' }; render(); }
  else if (a === 'askDel') { CO.confirm = { id: v, kind: 'del' }; render(); }
  else if (a === 'noconf') { CO.confirm = null; render(); }
  else if (a === 'payOpen') { var pc = coDoc().commandes[v]; if (pc) { var st0 = CO.cat ? CO.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [], sd = pc.mode === 'retrait' && pc.retrait && pc.retrait.stand ? pc.retrait.stand.id : ((st0.filter(function (p) { return /spy/i.test(p.nom); })[0] || st0[0] || {}).id || ''); CO.confirm = null; CO.payForm = { id: v, via: '', stand: sd, mode: 'cash', montant: String(coReste(Object.assign({ id: v }, pc))).replace('.', ',') }; render(); } }
  else if (a === 'payVia') { CO.payForm.via = v; render(); }
  else if (a === 'payMode') { CO.payForm.mode = v; render(); }
  else if (a === 'payCancel') { CO.payForm = null; render(); }
  else if (a === 'paySave') coPaySave(v);
  else if (a === 'cancelOrder') { CO.confirm = null; coSetStatus(v, 'annulee'); toast('Commande annulée'); }
  else if (a === 'del') { CO.confirm = null; coOp({ t: 'del', id: v }); toast('Commande supprimée'); }
  else if (a === 'csv') coCsv();
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t.hasAttribute && t.hasAttribute('data-co-q')) { CO.q = t.value; var pos = t.selectionStart; render(); var i = document.querySelector('[data-co-q]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) {} } return; }
  if (!CO.form) return;
  if (t.hasAttribute('data-cof')) CO.form[t.getAttribute('data-cof')] = t.value;
  else if (t.hasAttribute('data-coq')) { CO.form.q[t.getAttribute('data-coq')] = t.value; var el = document.getElementById('coTot'); if (el) el.innerHTML = 'Total : <strong>' + money(coTotal(CO.form)) + '</strong>'; }
});
document.addEventListener('change', function (e) { var t = e.target; if (CO.form && t.hasAttribute && t.hasAttribute('data-cof') && t.tagName === 'SELECT') CO.form[t.getAttribute('data-cof')] = t.value; if (CO.payForm && t.hasAttribute && t.hasAttribute('data-copf')) CO.payForm[t.getAttribute('data-copf')] = t.value; });
document.addEventListener('input', function (e) { var t = e.target; if (CO.payForm && t.hasAttribute && t.hasAttribute('data-copf')) CO.payForm[t.getAttribute('data-copf')] = t.value; });
document.addEventListener('submit', function (e) { if (!e.target.closest('[data-co-form]')) return; e.preventDefault(); coSubmit(); });
document.addEventListener('keydown', function (e) {
  var t = e.target; if (e.key !== 'Enter' || !t.hasAttribute || !t.hasAttribute('data-coq')) return;
  e.preventDefault(); var all = Array.prototype.slice.call(document.querySelectorAll('[data-coq]')), i = all.indexOf(t); if (all[i + 1]) all[i + 1].focus(); else t.blur();
});

/* ================= Factures (Caisse v36) et suivi =================
   Les données de facturation viennent des fichiers de ventes (vente.facture) ; le suivi (facture établie, payée par virement)
   est gardé à part dans sapin/factures/<AAAA>.json, jamais dans les fichiers de ventes (la tablette les réécrit en entier). */
/* ================= Suivis tenus par l'Admin (factures, livraisons) =================
   Un fichier par année dans le dépôt ventes, indexé par id de vente, jamais dans les fichiers de ventes (la tablette les réécrit).
   Opérations champ par champ fusionnées sur la dernière version (relecture + PUT avec sha, 3 réessais), file d'attente hors ligne. */
function mkSuivi(dir, fmt, label, lsPrefix) {
  var M = { years: {} };
  function path(y) { return dir + '/' + y + '.json'; }
  function key(y) { return lsPrefix + path(y); }
  function norm(d) { d = d && typeof d === 'object' ? d : {}; if (!d.suivi || typeof d.suivi !== 'object' || Array.isArray(d.suivi)) d.suivi = {}; return d; }
  function apply(doc, op) { doc.suivi[op.id] = Object.assign({}, doc.suivi[op.id] || {}, op.champs, { modifieLe: op.le }); return doc; }
  M.state = function (y) {
    y = String(y); if (M.years[y]) return M.years[y];
    var st = M.years[y] = { doc: null, ops: [], loading: false, saving: false, err: null, loaded: false }, loc = null;
    try { loc = JSON.parse(lsGet(key(y)) || 'null'); } catch (e) {}
    if (loc) { st.doc = loc.doc || null; st.ops = Array.isArray(loc.ops) ? loc.ops : []; }
    return st;
  };
  function persist(y) { var st = M.state(y); lsSet(key(y), st.ops.length ? JSON.stringify({ doc: st.doc, ops: st.ops }) : null); }
  M.ensure = function (y) {
    var st = M.state(y); if (st.loaded || st.loading || !getToken()) return st;
    st.loading = true;
    ssGet(path(y)).then(function (r) { st.loading = false; st.loaded = true; st.doc = r ? norm(r.json) : st.doc; render(); if (st.ops.length) M.save(y); },
      function (e) { st.loading = false; st.loaded = true; st.err = ssErrText(e); render(); });
    return st;
  };
  M.doc = function (y) { var st = M.state(y), d = norm(clone(st.doc || {})); st.ops.forEach(function (o) { apply(d, o); }); return d; };
  M.get = function (id, day) { if (!id || !day) return {}; return M.doc(String(day).slice(0, 4)).suivi[id] || {}; };
  M.save = function (y, tries) {
    var st = M.state(y); if (st.saving || !st.ops.length) return;
    if (!getToken()) { st.err = 'Appareil verrouillé : le suivi est gardé sur cet appareil. Déverrouillez-le dans Paramètres pour l’enregistrer sur le serveur.'; persist(y); render(); return; }
    var ops = st.ops.slice(); st.saving = true; st.err = null; render();
    ssGet(path(y)).then(function (r) {
      var base = r ? norm(r.json) : norm({ format: fmt, formatVersion: 1, annee: +y, creeLe: new Date().toISOString() });
      ops.forEach(function (o) { apply(base, o); });
      base.majLe = new Date().toISOString(); base.majPar = 'admin';
      return ssPut(path(y), base, r && r.sha, label + ' ' + y + ' (Admin)').then(function () { return base; });
    }).then(function (doc) {
      st.saving = false; st.doc = doc; st.loaded = true; st.ops = st.ops.slice(ops.length); persist(y); render(); if (st.ops.length) M.save(y);
    }, function (e) {
      st.saving = false;
      if ((e.status === 409 || e.status === 422) && (tries || 0) < 3) { M.save(y, (tries || 0) + 1); return; }
      st.err = ssErrText(e); persist(y); render();
    });
  };
  M.op = function (id, day, champs) { var y = String(day).slice(0, 4), st = M.state(y); st.ops.push({ id: id, champs: champs, le: new Date().toISOString() }); persist(y); M.save(y); };
  window.addEventListener('online', function () { Object.keys(M.years).forEach(function (y) { if (M.years[y].ops.length) M.save(y); }); });
  return M;
}
var FSUIVI = mkSuivi('sapin/factures', 'agri-garden-caisse/factures-suivi', 'Suivi des factures', KP + 'admin-factsuivi:');
var LSUIVI = mkSuivi('sapin/livraisons', 'agri-garden-caisse/livraisons-suivi', 'Suivi des livraisons', KP + 'admin-livsuivi:');
function fsState(y) { return FSUIVI.state(y); }
function fsEnsure(y) { return FSUIVI.ensure(y); }
function fsGet(id, day) { return FSUIVI.get(id, day); }
function fsSave(y) { FSUIVI.save(y); }
function fsOp(id, day, champs) { FSUIVI.op(id, day, champs); }
function faStatus(v, day) {
  var f = v.facture || {}, np = vNonPaye(v), sv = fsGet(v.id, day);
  if (np > 0 && sv.virement) return { k: 'vir', t: 'Payée (virement)', np: 0, vir: np };
  if (np > 0) return { k: 'np', t: 'Non payée · reste ' + money(np), np: np };
  if (f.paiement) return { k: 'later', t: 'Payée au stand le ' + hsDm(f.paiement.horodatage) + (f.paiement.mode ? ' (' + hsPayTxt(f.paiement) + ')' : ''), np: 0 };
  return { k: 'ok', t: 'Payée au stand', np: 0 };
}
function hsPayTxt(p) { p = p || {}; return p.mode === 'cash' ? 'cash' : p.mode === 'bancontact' ? 'Bancontact' : p.mode === 'mixte' ? 'cash ' + money(+p.cash || 0) + ' + Bancontact ' + money(+p.bancontact || 0) : p.mode === 'a-facturer' ? 'à facturer' : p.mode === 'deja-paye' ? 'déjà payé' : String(p.mode || ''); }

/* ---------- Gestion d’événement › Factures ---------- */
var FA = { year: null, files: null, data: {}, loading: false, err: null, at: null, f: { stand: 'all', pay: 'all', est: 'all', from: '', to: '' }, open: null };
function faExtract(d) {
  if (!d || d.format !== 'agri-garden-caisse/ventes' || !Array.isArray(d.ventes)) return { ok: false };
  var fp = d.pointDeVente || {}, out = { ok: true, key: (fp.id || '?') + '|' + (d.date || ''), maj: d.miseAJour || '', ventes: [] };
  d.ventes.forEach(function (v) { if (v && !v.annulation && typeof v.horodatage === 'string' && ((v.facture && typeof v.facture === 'object') || (v.lignes || []).some(isLivLine))) out.ventes.push({ v: v, pv: v.pointDeVente || fp }); });
  return out; // en mémoire seulement : noms, adresses et e-mails ne sont pas gardés dans le navigateur
}
function faLoad() {
  var tok = getToken(); if (!tok || FA.loading) return;
  FA.loading = true; FA.err = null; render();
  ghFetch('/repos/' + SALES_REPO + '/git/trees/HEAD?recursive=1', {}, tok).then(function (t) { return t; }, function (e) { if (e.status === 409) return { tree: [] }; throw e; }).then(function (t) {
    var files = (t.tree || []).filter(function (x) { return x.type === 'blob' && /^sapin\//.test(x.path) && !/^sapin\/(stock|caisse|commandes|factures|livraisons)\//.test(x.path) && /\.json$/i.test(x.path); });
    var todo = files.filter(function (f) { return !FA.data[f.sha]; }), i = 0;
    function next() {
      if (i >= todo.length) return Promise.resolve();
      var f = todo[i++];
      return bghRaw(f.path, tok).then(function (txt) { var s; try { s = faExtract(JSON.parse(txt)); } catch (e) { s = { ok: false }; } FA.data[f.sha] = s; }, function () {}).then(next);
    }
    return Promise.all([next(), next(), next(), next(), next(), next()]).then(function () { FA.files = files; FA.loading = false; FA.at = new Date(); render(); });
  }).catch(function (e) { FA.loading = false; FA.files = FA.files || []; FA.err = bghErr(e); render(); });
}
function faAll() {
  var best = {};
  (FA.files || []).forEach(function (f) { var s = FA.data[f.sha]; if (!s || !s.ok) return; if (!best[s.key] || s.maj > best[s.key].maj) best[s.key] = s; });
  var seen = {}, out = [];
  Object.keys(best).forEach(function (k) { best[k].ventes.forEach(function (x) { if (!x.v.facture || typeof x.v.facture !== 'object' || seen[x.v.id]) return; seen[x.v.id] = 1; out.push({ v: x.v, day: x.v.horodatage.slice(0, 10), pvId: x.pv.id || '?', pvNom: x.pv.nom || x.pv.id || '?' }); }); });
  return out.sort(function (a, b) { return a.v.horodatage < b.v.horodatage ? -1 : a.v.horodatage > b.v.horodatage ? 1 : 0; });
}
function faLines(v) { return (v.lignes || []).map(function (l) { return (+l.quantite || 0) + ' × ' + (l.libelle || ''); }); }
function faCopyText(x) {
  var v = x.v, f = v.facture || {}, st = faStatus(v, x.day), sv = fsGet(v.id, x.day);
  var t = (Array.isArray(f.champs) ? f.champs.map(function (c) { return c.titre + ' : ' + (c.valeur || ''); }) : ['Société : ' + (f.societe || ''), 'Adresse : ' + (f.adresse || ''), 'TVA : ' + (f.tva || ''), 'E-mail : ' + (f.email || '')]).concat(['',
    'Vente du ' + dmy(x.day) + ' à ' + v.horodatage.slice(11, 16) + ' · ' + x.pvNom + ' · n° ' + hsNum(v.id) + ' (' + v.id + ')', 'Articles :']);
  (v.lignes || []).forEach(function (l) { t.push('  ' + (+l.quantite || 0) + ' × ' + (l.libelle || '') + ' à ' + money(+l.prixUnitaire || 0) + ' = ' + money(+l.total || 0)); });
  t.push('Total : ' + money(+v.total || 0), 'Paiement : ' + st.t);
  if (sv.numero) t.push('N° de facture : ' + sv.numero);
  return t.join('\n').replace(/ /g, ' ');
}
function faCopy(txt) {
  function fb() { var ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(ok ? 'Copié : collez-le dans le logiciel de facturation' : 'Copie impossible sur cet appareil'); }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast('Copié : collez-le dans le logiciel de facturation'); }, fb); else fb();
}
function faFiltered(all) {
  var f = FA.f;
  return all.filter(function (x) {
    if (x.day.slice(0, 4) !== FA.year) return false;
    if (f.from && x.day < f.from) return false; if (f.to && x.day > f.to) return false;
    if (f.stand !== 'all' && x.pvId !== f.stand) return false;
    var st = faStatus(x.v, x.day), sv = fsGet(x.v.id, x.day);
    if (f.pay === 'np' && st.k !== 'np') return false; if (f.pay === 'ok' && st.k === 'np') return false;
    if (f.est === 'non' && sv.etablie) return false; if (f.est === 'oui' && !sv.etablie) return false;
    return true;
  });
}
function renderSapFactures() {
  var el = document.getElementById('mod');
  if (FA.files === null && !FA.loading && getToken()) { faLoad(); return; }
  var all = faAll(), years = {};
  all.forEach(function (x) { years[x.day.slice(0, 4)] = 1; });
  var yl = Object.keys(years).sort().reverse(); if (!FA.year) FA.year = yl[0] || String(new Date().getFullYear()); if (yl.indexOf(FA.year) < 0) yl.unshift(FA.year);
  var st = fsEnsure(FA.year), f = FA.f;
  var stat = st.saving ? '<span class="sv">Enregistrement du suivi…</span>' : st.ops.length ? '<span class="sv warn">' + st.ops.length + ' modification' + (st.ops.length > 1 ? 's' : '') + ' du suivi pas encore sur le serveur</span>' : '';
  var band = '<div class="band"><div class="band-top"><h1>Factures à établir</h1></div>' +
    '<div class="rsel ssbar" role="group" aria-label="Saison">' + yl.map(function (y) { return '<button class="rchip' + (y === FA.year ? ' on' : '') + '" data-fa="year" data-v="' + esc(y) + '">' + esc(y) + '</button>'; }).join('') +
    '<button class="rchip" data-fa="reload"' + (FA.loading ? ' disabled' : '') + '>' + (FA.loading ? 'Lecture des ventes…' : 'Relire les ventes') + '</button></div>' +
    '<p class="soon-lead">' + (FA.at ? 'Ventes lues à ' + String(FA.at.getHours()).padStart(2, '0') + ':' + String(FA.at.getMinutes()).padStart(2, '0') + '. ' : '') + stat + '</p></div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : les fichiers de ventes ne peuvent pas être lus. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (FA.err) alerts.push('<div class="alert err">' + FA.err + '</div>');
  if (st.err) alerts.push('<div class="alert err">Suivi des factures : ' + st.err + ' <button class="btn sm" data-fa="retry">Réessayer</button></div>');
  var main = alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '';
  if (FA.loading && !FA.files) { el.innerHTML = band + '<main>' + main + '<section><p class="empty">Lecture des fichiers de ventes de la Caisse…</p></section></main>' + vToast(); return; }
  var ofYear = all.filter(function (x) { return x.day.slice(0, 4) === FA.year; }), stands = {};
  ofYear.forEach(function (x) { stands[x.pvId] = x.pvNom; });
  var list = faFiltered(all), np = 0, nEt = 0;
  list.forEach(function (x) { np += faStatus(x.v, x.day).np; if (!fsGet(x.v.id, x.day).etablie) nEt++; });
  function chips(key, opts) { return opts.map(function (o) { return '<button class="chip' + (f[key] === o[0] ? ' on' : '') + '" data-fa="f" data-k="' + key + '" data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>'; }).join(''); }
  var sk = Object.keys(stands).sort(function (a, b) { return String(a).localeCompare(String(b), undefined, { numeric: true }); });
  var h = '<section><div class="row-between"><h3>Factures demandées ' + esc(FA.year) + '</h3><div class="cbtns"><button class="btn" data-fa="csv"' + (list.length ? '' : ' disabled') + '>Exporter pour Excel</button></div></div>' +
    '<div class="fagrp"><span class="fl">Période</span><div class="fadates"><input type="date" data-fa-d="from" value="' + esc(f.from) + '" aria-label="Du"><span>au</span><input type="date" data-fa-d="to" value="' + esc(f.to) + '" aria-label="Au">' + (f.from || f.to ? '<button class="btn sm" data-fa="nodates">Toute la saison</button>' : '') + '</div></div>' +
    (sk.length > 1 ? '<div class="fagrp"><span class="fl">Stand</span><div class="rsel">' + chips('stand', [['all', 'Tous']].concat(sk.map(function (k) { return [k, stands[k]]; }))) + '</div></div>' : '') +
    '<div class="fagrp"><span class="fl">Paiement</span><div class="rsel">' + chips('pay', [['all', 'Toutes'], ['np', 'Non payées'], ['ok', 'Payées']]) + '</div></div>' +
    '<div class="fagrp"><span class="fl">Facture</span><div class="rsel">' + chips('est', [['all', 'Toutes'], ['non', 'Pas encore établies'], ['oui', 'Établies']]) + '</div></div>' +
    '<p class="num fasum"><strong>' + list.length + '</strong> facture' + (list.length > 1 ? 's' : '') + ' · <strong>' + nEt + '</strong> à établir · non payé <strong>' + money(np) + '</strong></p>';
  if (!list.length) h += '<p class="empty">' + (ofYear.length ? 'Aucune facture ne correspond aux filtres.' : 'Aucune facture demandée en ' + esc(FA.year) + ' dans les fichiers de la Caisse.') + '</p>';
  h += list.map(vFaCard).join('');
  el.innerHTML = band + '<main>' + main + h + '</section></main>' + vToast();
}
function vFaCard(x) {
  var v = x.v, f = v.facture || {}, st = faStatus(v, x.day), sv = fsGet(v.id, x.day), id = esc(v.id);
  return '<div class="facard st-' + st.k + '"><div class="row-between"><span><strong>' + esc(shortDate(x.day)) + ' ' + esc(v.horodatage.slice(11, 16)) + '</strong> · ' + esc(x.pvNom) + ' · vente n° ' + esc(hsNum(v.id)) + '</span><span class="fastat st-' + st.k + '">' + esc(st.t) + '</span></div>' +
    (Array.isArray(f.champs) ? faChampsHtml(f) : '') + (Array.isArray(f.champs) ? '' : '<div class="fainfo"><div><strong>' + esc(f.societe || '(société non indiquée)') + '</strong>' + (f.adresse ? '<br>' + esc(f.adresse) : '') + '</div><div>' + (f.tva ? 'TVA ' + esc(f.tva) : '<span class="faint">TVA non indiquée</span>') + (f.email ? '<br><a href="mailto:' + esc(f.email) + '">' + esc(f.email) + '</a>' : '') + '</div></div>') +
    '<p class="coart">' + faLines(v).map(esc).join(' · ') + '</p>' +
    '<p class="num"><strong>' + money(+v.total || 0) + '</strong>' + (f.horodatage ? ' <span class="faint">· données encodées le ' + esc(hsDm(f.horodatage)) + ' à ' + esc(String(f.horodatage).slice(11, 16)) + (f.modifieeLe ? ', corrigées le ' + esc(hsDm(f.modifieeLe)) + ' à ' + esc(String(f.modifieeLe).slice(11, 16)) : '') + '</span>' : '') + '</p>' +
    '<div class="fasuivi"><label class="chk"><input type="checkbox" data-fa-c="etablie" data-id="' + id + '" data-day="' + esc(x.day) + '"' + (sv.etablie ? ' checked' : '') + '> Facture établie</label>' +
    (sv.etablie ? '<input type="text" class="fanum" placeholder="N° de facture (facultatif)" data-fa-n="1" data-id="' + id + '" data-day="' + esc(x.day) + '" value="' + esc(sv.numero || '') + '" autocomplete="off" aria-label="N° de facture">' : '') +
    (vNonPaye(v) > 0 ? '<label class="chk"><input type="checkbox" data-fa-c="virement" data-id="' + id + '" data-day="' + esc(x.day) + '"' + (sv.virement ? ' checked' : '') + '> Payée par virement</label>' : '') +
    '<button class="btn sm" data-fa="copy" data-id="' + id + '">Copier</button></div></div>';
}
function faCsv() {
  var rows = [['Date', 'Heure', 'Stand', 'N° vente', 'ID vente', 'Société', 'Adresse', 'TVA', 'E-mail', 'Articles', 'Total (€)', 'Payée au stand', 'Reste dû (€)', 'Statut', 'Facture établie', 'N° de facture', 'Payée par virement', 'Encodée le', 'Corrigée le', 'Autres données']];
  faFiltered(faAll()).forEach(function (x) {
    var v = x.v, f = v.facture || {}, st = faStatus(v, x.day), sv = fsGet(v.id, x.day);
    rows.push([x.day, v.horodatage.slice(11, 16), x.pvNom, hsNum(v.id), v.id, f.societe || '', f.adresse || '', f.tva || '', f.email || '', faLines(v).join(', '), +v.total || 0, f.payee === false ? 'non' : 'oui', vNonPaye(v), st.t.replace(/ /g, ' '), sv.etablie ? 'oui' : '', sv.numero || '', sv.virement ? 'oui' : '', f.horodatage || '', f.modifieeLe || '', faChampsTxt(f)]);
  });
  download('factures_' + FA.year + (FA.f.from || FA.f.to ? '_' + (FA.f.from || 'debut') + '_' + (FA.f.to || 'fin') : '') + '.csv', rows); toast('Fichier pour Excel téléchargé');
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-fa]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-fa');
  if (a === 'year') { FA.year = b.getAttribute('data-v'); FA.f.stand = 'all'; render(); }
  else if (a === 'reload') { FA.files === null ? faLoad() : (FA.loading || faLoad()); }
  else if (a === 'retry') fsSave(FA.year);
  else if (a === 'f') { FA.f[b.getAttribute('data-k')] = b.getAttribute('data-v'); render(); }
  else if (a === 'nodates') { FA.f.from = ''; FA.f.to = ''; render(); }
  else if (a === 'csv') faCsv();
  else if (a === 'copy') { var x = faAll().filter(function (y) { return y.v.id === b.getAttribute('data-id'); })[0]; if (x) faCopy(faCopyText(x)); }
});
document.addEventListener('change', function (e) {
  var t = e.target; if (!t.getAttribute) return;
  if (t.hasAttribute('data-fa-d')) { FA.f[t.getAttribute('data-fa-d')] = t.value; render(); }
  else if (t.hasAttribute('data-fa-c')) {
    var k = t.getAttribute('data-fa-c'), ch = {}; ch[k] = t.checked; ch[k + 'Le'] = t.checked ? new Date().toISOString() : null;
    fsOp(t.getAttribute('data-id'), t.getAttribute('data-day'), ch); toast(k === 'etablie' ? (t.checked ? 'Facture marquée établie' : 'Facture remise « à établir »') : (t.checked ? 'Marquée payée par virement' : 'Virement retiré'));
  }
  else if (t.hasAttribute('data-fa-n')) { var cur = fsGet(t.getAttribute('data-id'), t.getAttribute('data-day')); if ((cur.numero || '') !== t.value.trim()) { fsOp(t.getAttribute('data-id'), t.getAttribute('data-day'), { numero: t.value.trim() }); toast('N° de facture enregistré'); } }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-fa-n')) e.target.blur(); });

/* Bilan des ventes : paiements par stand et par jour (cash, Bancontact, à facturer) */
function vPaiements(S) {
  if (F.caisse !== 'sapin' || !(S.nFact || S.np || S.vir)) return '';
  var rows = Object.keys(S.pay).map(function (k) { return S.pay[k]; }).sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : a.bar.localeCompare(b.bar); });
  var vir = S.vir > 0;
  function tr(r, cls, lab) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + lab + '</td><td class="r num">' + money(r.cash) + '</td><td class="r num">' + money(r.bc) + '</td><td class="r num">' + (r.np ? '<strong class="bad">' + money(r.np) + '</strong>' : money(0)) + '</td>' + (vir ? '<td class="r num">' + money(r.vir) + '</td>' : '') + '<td class="r num"><strong>' + money(r.total) + '</strong></td><td class="r num">' + (r.nFact || '—') + '</td></tr>'; }
  return '<section><h3>Paiements par stand et par jour</h3><p class="lead">Une vente « à facturer » compte dans le total du jour de la vente, mais ni en cash ni en Bancontact tant qu’elle n’est pas payée. Payée plus tard au stand, son paiement est repris ici au jour de la vente (la caisse du jour du paiement le compte dans ses ventes cash).</p>' +
    '<div class="scroll"><table class="stab bil"><thead><tr><th>Jour</th><th class="r">Cash</th><th class="r">Bancontact</th><th class="r">À facturer (non payé)</th>' + (vir ? '<th class="r">Virement</th>' : '') + '<th class="r">Total</th><th class="r">Factures</th></tr></thead><tbody>' +
    rows.map(function (r) { return tr(r, '', esc(shortDate(r.day)) + '<span class="sub">' + esc(r.bar) + '</span>'); }).join('') + (rows.length > 1 ? tr({ cash: S.cash, bc: S.bc, np: S.np, vir: S.vir, total: S.total, nFact: S.nFact }, 'tot', 'Total') : '') + '</tbody></table></div></section>';
}

/* ---------- Gestion d’événement › Livraisons : toutes les livraisons de la saison, avec leur statut ---------- */
var LV = { year: null, f: { stand: 'all', st: 'all', from: '', to: '', q: '' } };
function lvAll() {
  var best = {};
  (FA.files || []).forEach(function (f) { var s = FA.data[f.sha]; if (!s || !s.ok) return; if (!best[s.key] || s.maj > best[s.key].maj) best[s.key] = s; });
  var seen = {}, out = [];
  Object.keys(best).forEach(function (k) { best[k].ventes.forEach(function (x) { if (!(x.v.lignes || []).some(isLivLine) || seen[x.v.id]) return; seen[x.v.id] = 1; out.push({ v: x.v, id: x.v.id, yr: x.v.horodatage.slice(0, 4), day: x.v.horodatage.slice(0, 10), t: x.v.horodatage.slice(11, 16), pvId: x.pv.id || '?', pvNom: x.pv.nom || x.pv.id || '?' }); }); });
  if (LV.year && FEAT('commandes')) { var cd = coDocFor(LV.year); coList(cd).forEach(function (c) { if (c.mode !== 'livraison' || c.statut === 'annulee') return; var L = c.livraison || {};
    out.push({ cmd: c, id: c.id, yr: LV.year, day: L.date || '', t: L.creneau || '', pvId: '_cmd', pvNom: 'Commandes' }); }); }
  return out.sort(function (a, b) { var da = a.day || '9999', db = b.day || '9999'; return da < db ? -1 : da > db ? 1 : a.t < b.t ? -1 : a.t > b.t ? 1 : 0; });
}
function lvArts(v) { return (v.lignes || []).filter(function (l) { return !isLivLine(l); }).map(function (l) { return (+l.quantite || 0) + ' × ' + (l.libelle || ''); }); }
function lvPay(x) { var np = vNonPaye(x.v); if (!np) return { k: 'ok', t: 'Payée' }; if (x.v.facture && fsGet(x.v.id, x.day).virement) return { k: 'ok', t: 'Payée (virement)' }; return { k: 'np', t: 'Reste à payer ' + money(np) }; }
function lvDone(x) { return x.cmd ? x.cmd.statut === 'livree' : !!LSUIVI.get(x.id, x.day).livree; }
function lvFiltered(all) {
  var f = LV.f, q = (f.q || '').trim().toLowerCase();
  return all.filter(function (x) {
    if (x.yr !== LV.year) return false;
    if (f.from && x.day < f.from) return false; if (f.to && x.day > f.to) return false;
    if (f.stand !== 'all' && x.pvId !== f.stand) return false;
    var done = lvDone(x);
    if (f.st === 'todo' && done) return false; if (f.st === 'done' && !done) return false;
    if (q) { var c = x.cmd ? { nom: (x.cmd.client || {}).nom, adresse: (x.cmd.livraison || {}).adresse, telephone: (x.cmd.client || {}).tel } : x.v.livraison || {}, hay = [c.nom, c.adresse, c.telephone, x.cmd ? 'commande ' + x.cmd.numero : hsNum(x.v.id), x.pvNom].join(' ').toLowerCase(); if (hay.indexOf(q) < 0) return false; }
    return true;
  });
}
function renderSapLivraisons() {
  var el = document.getElementById('mod');
  if (FA.files === null && !FA.loading && getToken()) { faLoad(); return; }
  if (!LV.year) { var ys = {}; lvAll().forEach(function (x) { if (x.yr) ys[x.yr] = 1; }); LV.year = Object.keys(ys).sort().reverse()[0] || String(new Date().getFullYear()); }
  if (CO.path !== coPath(LV.year) && !CO.loading && !CO.saving && !CO.form && !CO.ops.length) { CO.year = LV.year; coOpen(); return; }
  var all = lvAll(), years = {};
  all.forEach(function (x) { if (x.yr) years[x.yr] = 1; });
  var yl = Object.keys(years).sort().reverse(); if (yl.indexOf(LV.year) < 0) yl.unshift(LV.year);
  var st = LSUIVI.ensure(LV.year); fsEnsure(LV.year);
  var f = LV.f;
  var stat = st.saving ? '<span class="sv">Enregistrement…</span>' : st.ops.length ? '<span class="sv warn">' + st.ops.length + ' modification' + (st.ops.length > 1 ? 's' : '') + ' pas encore sur le serveur</span>' : '';
  var band = '<div class="band"><div class="band-top"><h1>Livraisons</h1></div>' +
    '<div class="rsel ssbar" role="group" aria-label="Saison">' + yl.map(function (y) { return '<button class="rchip' + (y === LV.year ? ' on' : '') + '" data-lv="year" data-v="' + esc(y) + '">' + esc(y) + '</button>'; }).join('') +
    '<button class="rchip" data-lv="reload"' + (FA.loading ? ' disabled' : '') + '>' + (FA.loading ? 'Lecture des ventes…' : 'Relire les ventes') + '</button></div>' +
    '<p class="soon-lead">' + (FA.at ? 'Ventes lues à ' + String(FA.at.getHours()).padStart(2, '0') + ':' + String(FA.at.getMinutes()).padStart(2, '0') + '. ' : '') + stat + '</p></div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : les fichiers de ventes ne peuvent pas être lus. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (FA.err) alerts.push('<div class="alert err">' + FA.err + '</div>');
  if (st.err) alerts.push('<div class="alert err">Suivi des livraisons : ' + st.err + ' <button class="btn sm" data-lv="retry">Réessayer</button></div>');
  var main = alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '';
  if (FA.loading && !FA.files) { el.innerHTML = band + '<main>' + main + '<section><p class="empty">Lecture des fichiers de ventes de la Caisse…</p></section></main>' + vToast(); return; }
  var ofYear = all.filter(function (x) { return x.yr === LV.year; }), stands = {}, cnt = { all: 0, todo: 0, done: 0 };
  ofYear.forEach(function (x) { stands[x.pvId] = x.pvNom; });
  var f0 = LV.f.st; LV.f.st = 'all'; lvFiltered(all).forEach(function (x) { cnt.all++; lvDone(x) ? cnt.done++ : cnt.todo++; }); LV.f.st = f0;
  var list = lvFiltered(all);
  function chips(key, opts) { return opts.map(function (o) { return '<button class="chip' + (f[key] === o[0] ? ' on' : '') + '" data-lv="f" data-k="' + key + '" data-v="' + esc(o[0]) + '">' + o[1] + '</button>'; }).join(''); }
  var sk = Object.keys(stands).sort(function (a, b) { return String(a).localeCompare(String(b), undefined, { numeric: true }); });
  var h = '<section class="livlist"><div class="row-between"><h3>Livraisons ' + esc(LV.year) + '</h3><div class="cbtns noprint"><button class="btn" data-lv="print"' + (list.length ? '' : ' disabled') + '>Imprimer la liste</button><button class="btn" data-lv="csv"' + (list.length ? '' : ' disabled') + '>Exporter pour le livreur</button></div></div>' +
    '<div class="noprint"><div class="fagrp"><span class="fl">Période</span><div class="fadates"><input type="date" data-lv-d="from" value="' + esc(f.from) + '" aria-label="Du"><span>au</span><input type="date" data-lv-d="to" value="' + esc(f.to) + '" aria-label="Au">' + (f.from || f.to ? '<button class="btn sm" data-lv="nodates">Toute la saison</button>' : '') + '</div></div>' +
    (sk.length > 1 ? '<div class="fagrp"><span class="fl">Stand</span><div class="rsel">' + chips('stand', [['all', 'Tous']].concat(sk.map(function (k) { return [k, esc(stands[k])]; }))) + '</div></div>' : '') +
    '<div class="fagrp"><span class="fl">Statut</span><div class="rsel">' + chips('st', [['all', 'Toutes <span class="num">(' + cnt.all + ')</span>'], ['todo', 'À livrer <span class="num">(' + cnt.todo + ')</span>'], ['done', 'Livrées <span class="num">(' + cnt.done + ')</span>']]) + '</div></div>' +
    '<input type="text" class="cosearch" data-lv-q placeholder="Rechercher : nom, adresse, téléphone, n° de vente…" value="' + esc(f.q) + '" autocomplete="off"></div>';
  if (!list.length) h += '<p class="empty">' + (ofYear.length ? 'Aucune livraison ne correspond aux filtres.' : 'Aucune livraison en ' + esc(LV.year) + ' dans les fichiers de la Caisse.') + '</p>';
  var last = null;
  list.forEach(function (x) { if (x.day !== last) { var n = list.filter(function (y) { return y.day === x.day; }).length; h += '<h4 class="codate' + (x.day ? ' cap' : '') + '">' + (x.day ? esc(longDate(x.day)) + ' ' + esc(x.day.slice(0, 4)) : 'Date de livraison non fixée') + ' <span class="faint num">· ' + n + ' livraison' + (n > 1 ? 's' : '') + '</span></h4>'; last = x.day; } h += x.cmd ? vLvCmdCard(x) : vLvCard(x); });
  el.innerHTML = band + '<main>' + main + h + '</section></main>' + vToast();
}
function vLvCard(x) {
  var v = x.v, c = v.livraison && typeof v.livraison === 'object' ? v.livraison : null, sv = LSUIVI.get(v.id, x.day), done = !!sv.livree, pay = lvPay(x), id = esc(v.id), dd = esc(x.day);
  return '<div class="lvcard' + (done ? ' done' : '') + '"><div class="row-between"><span><strong>' + esc(v.horodatage.slice(11, 16)) + '</strong> · ' + esc(x.pvNom) + ' · vente n° ' + esc(hsNum(v.id)) + '</span>' +
    '<span class="lvstat' + (done ? ' done' : '') + '">' + (done ? 'Livrée' + (sv.livreeLe ? ' le ' + esc(hsDm(sv.livreeLe)) : '') : 'À livrer') + '</span></div>' +
    '<p>' + (c ? '<strong>' + esc(c.nom || '(nom non indiqué)') + '</strong>' + (c.adresse ? ' · ' + esc(c.adresse) : '') + (c.telephone ? ' · <a href="tel:' + esc(String(c.telephone).replace(/\s/g, '')) + '">' + esc(c.telephone) + '</a>' : '') : '<span class="faint">Coordonnées non enregistrées (ancienne version de la caisse)</span>') + '</p>' +
    '<p class="coart">' + (lvArts(v).map(esc).join(' · ') || '—') + '</p>' +
    '<p class="num"><span class="' + (pay.k === 'np' ? 'bad' : 'good') + '">' + esc(pay.t) + '</span>' + (v.livraisonAjoutee ? ' · <span class="faint">livraison ajoutée le ' + esc(hsDm(v.livraisonAjoutee.horodatage)) + '</span>' : '') + (v.facture ? ' · <span class="faint">facture ' + esc(v.facture.societe || '') + '</span>' : '') + '</p>' +
    '<div class="fasuivi"><label class="chk"><input type="checkbox" data-lv-c="1" data-id="' + id + '" data-day="' + dd + '"' + (done ? ' checked' : '') + '> Livrée</label>' +
    '<input type="text" class="lvnote" placeholder="Remarque (facultatif)" data-lv-n="1" data-id="' + id + '" data-day="' + dd + '" value="' + esc(sv.note || '') + '" maxlength="200" autocomplete="off" aria-label="Remarque"></div></div>';
}
function vLvCmdCard(x) {
  var c = x.cmd, cl = c.client || {}, L = c.livraison || {}, done = c.statut === 'livree', sv = LSUIVI.get(c.id, x.day || x.yr), reste = coReste(c), id = esc(c.id);
  var last = done && (c.historique || []).filter(function (h) { return h.statut === 'livree'; }).pop();
  return '<div class="lvcard cmd' + (done ? ' done' : '') + '"><div class="row-between"><span><span class="mvtag tr">Commande</span> <strong>n° ' + esc(c.numero || '…') + '</strong>' + (L.creneau ? ' · ' + esc(L.creneau) : '') + '</span>' +
    '<span class="lvstat' + (done ? ' done' : '') + '">' + (done ? 'Livrée' + (last ? ' le ' + esc(hsDm(last.le)) : '') : c.statut === 'prete' ? 'À livrer · prête' : 'À livrer · à préparer') + '</span></div>' +
    '<p><strong>' + esc(cl.nom || '?') + '</strong>' + (L.adresse ? ' · ' + esc(L.adresse) : '') + (cl.tel ? ' · <a href="tel:' + esc(String(cl.tel).replace(/\s/g, '')) + '">' + esc(cl.tel) + '</a>' : '') + '</p>' +
    '<p class="coart">' + ((c.lignes || []).filter(function (l) { return !isLivLine(l); }).map(function (l) { return esc(l.quantite + ' × ' + l.libelle); }).join(' · ') || '—') + '</p>' +
    '<p class="num">' + (reste > 0.004 ? '<span class="bad">Reste à payer ' + money(reste) + '</span>' : '<span class="good">Payée</span>') + (c.note ? ' · <span class="faint">' + esc(c.note) + '</span>' : '') + '</p>' +
    '<div class="fasuivi"><label class="chk"><input type="checkbox" data-lv-cmd="' + id + '"' + (done ? ' checked' : '') + '> Livrée</label>' +
    '<input type="text" class="lvnote" placeholder="Remarque (facultatif)" data-lv-n="1" data-id="' + id + '" data-day="' + esc(x.day || x.yr) + '" value="' + esc(sv.note || '') + '" maxlength="200" autocomplete="off" aria-label="Remarque">' +
    '<button class="btn sm" data-a="sub" data-v="sapin/commandes">Voir les commandes</button></div></div>';
}
function lvCsv() {
  var rows = [['Jour', 'Heure', 'Stand', 'N° vente', 'Nom', 'Adresse', 'Téléphone', 'Articles à livrer', 'Paiement', 'Reste à payer (€)', 'Livraison ajoutée après coup', 'Statut', 'Livrée le', 'Remarque']];
  lvFiltered(lvAll()).forEach(function (x) {
    if (x.cmd) { var k = x.cmd, kc = k.client || {}, kl = k.livraison || {}, ks = LSUIVI.get(k.id, x.day || x.yr), kr = coReste(k);
      rows.push([x.day, kl.creneau || '', 'Commande', 'commande ' + (k.numero || ''), kc.nom || '', kl.adresse || '', kc.tel || '', (k.lignes || []).filter(function (l) { return !isLivLine(l); }).map(function (l) { return l.quantite + ' x ' + l.libelle; }).join(', '), kr > 0.004 ? 'Reste à payer' : 'Payée', kr > 0.004 ? kr : '', '', k.statut === 'livree' ? 'Livrée' : 'À livrer', '', ks.note || k.note || '']); return; }
    var v = x.v, c = v.livraison || {}, sv = LSUIVI.get(v.id, x.day), pay = lvPay(x);
    rows.push([x.day, v.horodatage.slice(11, 16), x.pvNom, hsNum(v.id), c.nom || '', c.adresse || '', c.telephone || '', lvArts(v).join(', '), pay.t.replace(/ /g, ' '), pay.k === 'np' ? vNonPaye(v) : '', v.livraisonAjoutee ? 'oui' : '', sv.livree ? 'Livrée' : 'À livrer', sv.livreeLe ? String(sv.livreeLe).slice(0, 10) : '', sv.note || '']); });
  download('livraisons_' + LV.year + (LV.f.from || LV.f.to ? '_' + (LV.f.from || 'debut') + '_' + (LV.f.to || 'fin') : '') + '.csv', rows); toast('Liste des livraisons téléchargée');
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-lv]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-lv');
  if (a === 'year') { LV.year = b.getAttribute('data-v'); LV.f.stand = 'all'; render(); }
  else if (a === 'reload') { if (!FA.loading) faLoad(); }
  else if (a === 'retry') LSUIVI.save(LV.year);
  else if (a === 'f') { LV.f[b.getAttribute('data-k')] = b.getAttribute('data-v'); render(); }
  else if (a === 'nodates') { LV.f.from = ''; LV.f.to = ''; render(); }
  else if (a === 'csv') lvCsv();
  else if (a === 'print') { document.body.classList.add('printliv'); window.print(); setTimeout(function () { document.body.classList.remove('printliv'); }, 500); }
});
document.addEventListener('change', function (e) {
  var t = e.target; if (!t.getAttribute) return;
  if (t.hasAttribute('data-lv-d')) { LV.f[t.getAttribute('data-lv-d')] = t.value; render(); }
  else if (t.hasAttribute('data-lv-cmd')) { var cid = t.getAttribute('data-lv-cmd'), cc = coDoc().commandes[cid]; if (!cc || CO.path !== coPath(LV.year)) { toast('Commande introuvable : actualisez'); render(); return; } coSetStatus(cid, t.checked ? 'livree' : 'prete'); toast(t.checked ? 'Commande marquée livrée' : 'Commande remise « à livrer »'); }
  else if (t.hasAttribute('data-lv-c')) { LSUIVI.op(t.getAttribute('data-id'), t.getAttribute('data-day'), { livree: t.checked, livreeLe: t.checked ? new Date().toISOString() : null }); toast(t.checked ? 'Livraison marquée livrée' : 'Livraison remise « à livrer »'); }
  else if (t.hasAttribute('data-lv-n')) { var cur = LSUIVI.get(t.getAttribute('data-id'), t.getAttribute('data-day')); if ((cur.note || '') !== t.value.trim()) { LSUIVI.op(t.getAttribute('data-id'), t.getAttribute('data-day'), { note: t.value.trim() }); toast('Remarque enregistrée'); } }
});
document.addEventListener('input', function (e) {
  var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-lv-q')) return;
  LV.f.q = t.value; var pos = t.selectionStart; render(); var i = document.querySelector('[data-lv-q]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) {} }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-lv-n')) e.target.blur(); });

/* ================= Gestion d’événement › Ticket : apparence du ticket de la Caisse =================
   Fichier ticket.json publié dans le dépôt de la caisse, à côté de catalogue.json : la caisse le relit
   avec le catalogue. Rien de secret (tout est imprimé sur le ticket). Publication automatique ~1,5 s après une modification. */
var TK_FMT = 'agri-garden-caisse/ticket', TK_FILE = 'ticket.json', TK_DRAFT = KP + 'admin-ticket-brouillon';
var TK_DEF = { logoTaille: 'moyen', logo: '', nom: 'Caisse', nomGrand: false, entete: 'centre',
  activite: '', adresse: [], telephone: '', email: '', tva: '', site: '',
  messageEntete: '', afficher: { numero: true, date: true, pdv: true, nbArticles: true, paiement: true, rendu: true },
  separateur: '-', tauxTVA: 0, merci: 'Merci et joyeuses fêtes !', saison: '', saisonDu: '', saisonAu: '',
  message: '', qrLien: '', qrTexte: '', mention: 'Ce ticket n’est pas une facture.', papier: '80' };
var TK = { loaded: false, loading: false, sha: null, version: 0, pub: null, draft: null, pending: false, busy: false, err: null, loadErr: null, timer: null, publieLe: null };
var LOGO_TK_PREV = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAYAAAAFAAQAAAACdVJamAAANIUlEQVR42u2bT4wc2V3HP6+63F0rjdwFkbINcdy1IgcOJGrlgBz+uJ8hh72xBw6Iy05QJDY3b3JZRV76ebMie0CsJXLJaQaUQw4IGchhhSCusRfkQ8ADpxxgp8berCZA4hp7Vls9rq4fh1fV/6vrNWg5pQ7zp6a/9fv/99UoYbvL42eA/zfA5JV6hKxeD0QYSc21hsKTARSf3oLC27LpUnW+VHiuQif227Nt1ep/7IbznO/HH7tr5NsCLpXfjSvgutmSwo4FKFeA7GzW1gqgSLYVendLQB7D2ZwTNsZDJiMDfZE76+NhBXBcANCpA6x4sdwFYLzvGqJp9Yc9R5amsnYds0bY4K3rI1F98O0v/dU2APkF5KUthBaJaT1wFDrlKyIieZ3QK4lsesMrnHxp3Kp+Olqvr9ZSfP3jJ79Y6Xcc63UKXGRJnkuDKbHn02aWznvTz9P5qoNa4/lf8n6jluS5rPa3tSw96S3Id6ORpX+ypQ1VGrHJ0sVwGhEjEZF81BBxhYb9axEMr/0xpiZTz6MfiUh5q86VFgPIhzFqCCBfdQygjH8ZADAMsmbn24FDvmMTvc4dAmgsYmil/Uq1kyYZrOsepkw0BgctFX1J6Ziu5F2JEXnWGKL35FHcpStiagGLVD/LJSCF6xoFNxrj4aJBh58AuiBMDhsBSmui/waIIzh70SEvdateLGcUDx1y6z9MVRyLjpuTABO/unEcqcIhL+UKsZkn4lddcmuqJBtK0RdZ23CuyqA8/iuhOAE6TqlS+bx/m8l/Aj0ngA8/hPPAuZtRAVEPWs6dQGDQcOYZ9MfVwpXdUswLkSuFsSHYr22YVgECcL2WWW+1p8wsZztugA9RgdnUDywDUrgQ1HdXawxn8BIyzDatdEhYZ7ZVwEMNscnFmaWdAezTLgwT7QSI4D80rQ/hw32nbubxAzkWkY7I8ZHrHHcZyOCDcEtvDRInQNbU/NVTCB29dfbgW06A8P8wgEeu8VBdeksKE7e+9enUvj9w672DqIqeiaPQyZZaKoDbQMbX3WSYyFhaucixvOwmg/ARvH+Lbu2YvPyEo2OJGUome657DY8rgD9ydY30fTpJzL+x7wiIAuiDVq7zdFIAiHIuKFEX4PwQ9JmTlh7nQxF5tCfvSctpBpKiKyJvDwtPho5p5vMgt+GCfmacWCquDyUtRtBuOVK4+K48z8NXi3M31/ioGMYM845I9imneRrFULj5GrS/7EThqQxFJJMtlmqb1iBrLB007Cm89TfOt8l8mnKz4QZQpMDJFhRMBBxuQyEA9mtzwCoF7YPo+lZgxTJHuUguMnI2XNjSfEhtK7C63MyC473gNVFbLGhzhmsHrJr16Xl79tVJS/5m3/BqHDXdAmA2rVvXACYxwHfdl8zlKOpuuPZLgNQl7zUsfTcAip3U3b0DoHXve87Lzci2TZ9zBRRxDJxkHVfABE4gou1aUM7teBWpxBHgU4a0a41L0RykwMBxz3fyPAwhr5n7Vikcnm/ef9dMWfj8qZvzFUOb6R9LNnJyvmLajvpufeuZrhoz9T0nlh6WxeeO5G7x8Jf4VuzT59y09HY5Gcfh8+v7xSXA5A/uEgEy6kbmxEGGLP85eSAieda/KscOzckjeXb6WETG6fDOaK0llgDflI/yPxSRZ3eHe1L0m7X0FkHrV4DsnwH1SqPQkwHwU+DsNsDvNwLymLR4GfiRBviUadLSqYhIOhL5tgyPRKTbJMMTgCCGc2u1v25i6TuQQALfsgl/oBsAbwH4LyEv2kDqvrQZIECEF1PcLu/87mZAMYAkU79HXo1kn9ycNXI7vWmyivfWZrU+rb4lInv2dGC4Ua2p/XJhroPb3SjD+zb8O+bhdE4cbAQEJRXtT+tubyPgsBx3o/vzS94NAFMOfulsSG5vBEQlIDK15xMLANEllSCajtNevAFQVE8L9JYT+7PZY1cql7du5C70SvpfC8iaTo6XfenpvPMczQ7ca33prH51sJ6lgDWHyL0NgKbpfgVwuE4rO45VlC/5zVrqV4OlSDH9y3iDliKAUw3c8+injRSKkYjkV5U9udy9ZKtDvoGCAfK/PYpOI5H8hb9p1FIBMH4wOA67MLn8y+UHTC3AA/CKfCQpzNrQuDaRKYD2zXd+HcDfTWtmxiWZxnc+sBqId8o7e7VC277kvjWduvO0ZpE1w9ojlmRnMW829RrjvZ/YH07/rNFwT0VEng1l8zUH+GhWF9cn7rUsnV9sOP/36n932/OdLFWLTYBsyfLRthR+6ASwribKc0hkj8V2F7tAqxjKI6cj874UtOyZ6tjFDhJRfC1fl7Vr3DsfVabeq+l0lyicmZkaPOOgpR9PdyCDmkOUJcAvTi3Rq1noLLM03YGENd7nLe9+qnTh14xN3vKMJXoa4ZnTPF2IiCQiuYwe1Vg6785/Oi+Ps4vRXPAt2iHP5pu+CTDhDBVPS9ixX3+Q6tMGciawO42NZEnoLF+esU7AMJg+LNrQexfVI+NNo2WxvCiPIdlwwpEu/Jo09A+LLPk+MWCGi3wva2m2AGplVrk6XvhUb9HSMSv7JUnn56WkvxxABuD0oBuNvfJAODCc+oh61Uy98UDfnJfhpgo5P5ny2YFbEw239zn9MnDgwW+ayLJkGEoOxLQyJSKSdkREoCvQFUPSL2AUX6dTshRXcVmU8gdWE2dAJoZrFLBPyvmMpXR2wjnzkqKcEI44g5R9xAIMSWUuPUOfWXxRlHeyOTtEyxYKS5Splg8J5DAo3xJRQNxJZzpL7JeZi0WxSoAf2I8IpNDbAcU1RCllSbYUMTtkKgYuUtBqEdtnhmB2PdtnV4/1ox0MfMJLL14Bcz3xSha9svYYBf5gmhwPJgzQEL1J2AaM9vHRFiAhooAoeG5aDmNCDQloIoWoyTTAvfnwac9VoeB1BegrCRi8nAEBUVKylC+GhQa48G5pFW2jXJchuK6WxQBvxNNY1Pj7ypT28VgO6ipOFqqD8aYjy9IeqdWSRJcPCQFiA0xm8edbpyumLXFOP4FrZJB2S0MXOUHlQDX1+OrSqSqDKgF6oO6ytISOWcn1epY1sou/sW5FZ5Qky1vbiiW1NAVEqzPiLM7sTwfES1QMwSwJeuzYSRjwSEMM3B/P7dYT+7B4xnzIe4u0zDhgpbUys/wccWdqhwRIFtq1IEMIFw5GNSaZo6BXDngLRXZW0YnVnN6tj6SLyXrCGYzLArEvBuInS/oKq6Joo1CFXiVTdPwEzEFYSeQRQ1TF05N1x97hwlhgKWT+8vbe95ccoz0FGA20qieUb3fQ8+ASxPb5EXMxDYQ56cW5aVTDrprvZsJZp+KV+urOpU8ilCG2DheU86VekGEpRnu04UqbvPTBxJttHzyq9/AUAT6vWUftQSdrYTQqpkClNwC6t+bbH1UzYSy8BXg0a3QLJQ7XA/nfvvuz7/jxuAK84gjIyqMpaRXSKhwAQeZVe5xzRxqWwsSHVt78abmQb6elwv2VKrPY6OZAZ5PBEvoiImmrNFzLNBAIeQiQFpUvZbXvRlc9FyMRiVXlGp3aI5CpQ+yXab1icrPvFVZGVP1/WKwc67VyJj7irtbCdjbuhhMb9K4ADYZ0C4CCmCRwB4ghQQfgcRwBBBIujOmnS7aPYhBC8NhPAUxhAd+yO8V1+4C0QNsJBSBviIYwIYPdsmsGrmbR4tLNrL4kl6u4ynwQlcnzunWdJF0JZsi8Mkm+RUg35di8y5M3uT/+PKDGIU/kwut/dM6BefcNfJ88rbqZXACzd/PWb3HI5AvZA0g5OaN7Of/7+/fkoP/bo+L1c0haE0tBExL8OSaDu+RojCJJJkJKQnzEyWVi75mxM54HbxUF+EjrRlSWoBi8OCn8jBSKDlxJlOwS7wAeY/qA5xU7V4U3dZolPc1rfCO88WvKC3vkvRt8EXg5M72pL0Xge4MoNNA6+UwbiP8k4O+CC+Yzl/1dzRtgDmejZXgDQH3BIAHJfvyCIfd/J3onGwS7Hk9eLZQCfdpnYAE5QJHz4l4A+DetN//8iTrUGRp1S0PKgKis+p33gnc0FGj4fsikbVfgKWgzZ/OgnBO8stJPXSkP7DtGCdKqhiFb976vQOGD+IcP4GXp/quf/FKJF+5mPR+IKfp/YbP2hLjUkgdkmBAv12U5D7ngVxNltDpPK0hvQcIJEWa/apqiE3zUbGL3DB4epApQQWz9Vcl1202cBPrfbQen589uPTgGSPzkRygM/cLq5GqE/f8H78dLSXOsMXCX0xzg07f8sExD/oGfLTTULfDxoI0HvpeZHjerhaBP1Pas1GoxTXvleG0UeteA2VEmAaJeT5X9T3xnZdXyTXtUV4zuyU05yofT84FufnXYlfxYHotI3oauVACHK29D3wI6WwA8QALnFB7hVSeJrn3MNoVdgYbpKx3NVwdkqwYrR5VjWeRY5ybfsDJ0Y9ey5W8ndESwHeCSDrd9ozxa9zrShuvh5S0BP/s3XNfrfwBuFXq58sVx5QAAAABJRU5ErkJggg==';
function tkNorm(t) {
  var o = clone(TK_DEF); t = t && typeof t === 'object' ? t : {};
  Object.keys(TK_DEF).forEach(function (k) { if (t[k] === undefined) return; if (k === 'afficher') Object.keys(TK_DEF.afficher).forEach(function (a) { if (t.afficher && t.afficher[a] !== undefined) o.afficher[a] = !!t.afficher[a]; }); else if (k === 'adresse') o.adresse = [String((t.adresse || [])[0] || ''), String((t.adresse || [])[1] || '')]; else o[k] = t[k]; });
  if (['aucun', 'petit', 'moyen', 'grand'].indexOf(o.logoTaille) < 0) o.logoTaille = 'moyen';
  if (o.papier !== '58') o.papier = '80'; if (o.entete !== 'gauche') o.entete = 'centre'; if (!/^[-.=*~]$/.test(o.separateur)) o.separateur = '-';
  o.tauxTVA = Math.max(0, Math.min(30, +o.tauxTVA || 0));
  return o;
}
function tkCur() { return TK.draft || TK.pub || clone(TK_DEF); }
function tkLoad() {
  if (TK.loading) return; TK.loading = true; TK.loadErr = null;
  try { var d = JSON.parse(lsGet(TK_DRAFT) || 'null'); if (d && d.t) { TK.draft = tkNorm(d.t); TK.pending = true; } } catch (e) {}
  ghFetch('/repos/' + SAPIN_REPO + '/contents/' + TK_FILE, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      TK.loading = false; TK.loaded = true; TK.sha = r.sha;
      if (r.json && r.json.format === TK_FMT) { TK.pub = tkNorm(r.json.ticket); TK.version = +r.json.version || 0; TK.publieLe = r.json.majLe || null; } else TK.pub = null;
      render(); if (TK.pending) tkSchedule(300);
    }, function (e) { TK.loading = false; TK.loaded = true; TK.loadErr = ghErrText(e, 'de lire'); render(); });
}
function tkSet(path, v) {
  var t = clone(tkCur()), k = path.split('.');
  if (k[0] === 'adr1' || k[0] === 'adr2') t.adresse[k[0] === 'adr1' ? 0 : 1] = v;
  else if (k[0] === 'afficher') t.afficher[k[1]] = !!v;
  else t[k[0]] = k[0] === 'tauxTVA' ? (v === '' ? 0 : +v) : v;
  TK.draft = tkNorm(t); TK.pending = true; TK.err = null; lsSet(TK_DRAFT, JSON.stringify({ t: TK.draft }));
  tkRefresh(); tkSchedule(1500);
}
function tkSchedule(ms) { clearTimeout(TK.timer); TK.timer = setTimeout(tkPublish, ms); }
function tkPublish() {
  if (!TK.pending) return;
  if (TK.busy) { tkSchedule(800); return; }
  if (!getToken()) { TK.err = 'Appareil verrouillé : déverrouillez-le dans Paramètres pour publier.'; tkRefresh(); return; }
  TK.busy = true; tkRefresh();
  var snap = JSON.stringify(TK.draft), url = '/repos/' + SAPIN_REPO + '/contents/' + TK_FILE;
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, TK.version || 0) + 1, file = { format: TK_FMT, formatVersion: 1, version: v, majLe: new Date().toISOString(), majPar: 'admin', ticket: JSON.parse(snap) };
      var body = { message: 'Ticket v' + v + ' (Admin)', content: utf8b64(JSON.stringify(file, null, 1) + '\n') }; if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function (res) { return { file: file, sha: res && res.content && res.content.sha }; });
    })
    .then(function (x) {
      TK.busy = false; TK.version = x.file.version; TK.publieLe = x.file.majLe; TK.sha = x.sha || TK.sha; TK.pub = tkNorm(x.file.ticket);
      if (JSON.stringify(TK.draft) === snap) { TK.pending = false; TK.draft = null; lsSet(TK_DRAFT, null); } else tkSchedule(300);
      tkRefresh();
    }, function (e) { TK.busy = false; TK.err = e && e.status === 409 ? 'Conflit : réessai…' : ghErrText(e, 'de publier'); if (e && (e.status === 409 || e.status === 422)) tkSchedule(800); tkRefresh(); });
}
window.addEventListener('online', function () { if (TK.pending) tkSchedule(300); });
function tkStatus() {
  if (TK.busy) return '<span class="faint">Publication…</span>';
  if (TK.pending) return '<span class="warnt">Pas encore publié' + (TK.err ? ' : ' + esc(TK.err) : '') + '</span> <button class="btn sm" data-tk="pub">Publier maintenant</button>';
  if (TK.version) return '<span class="good">Publié pour les caisses · version ' + TK.version + (TK.publieLe ? ' du ' + esc(dmy(TK.publieLe.slice(0, 10)).slice(0, 5)) + ' à ' + esc(new Date(TK.publieLe).toTimeString().slice(0, 5)) : '') + '</span>';
  return '<span class="faint">Rien de publié : les caisses gardent leur ticket intégré (valeurs ci-dessous).</span>';
}
function tkRefresh() { var p = document.getElementById('tkPrev'); if (p) p.innerHTML = vTkPreview(tkCur()); var s = document.getElementById('tkStatus'); if (s) s.innerHTML = tkStatus(); }
/* Aperçu : même mise en page que la Caisse (vente d'exemple : 2 articles, livraison, payé en cash) */
function vTkPreview(T) {
  var W = T.papier === '58' ? 32 : 48, sep = Array(W + 1).join(T.separateur), sep2 = Array(W + 1).join('='), A = T.afficher, al = T.entete === 'gauche' ? 'left' : 'center';
  var lw = { petit: 45, moyen: 66, grand: 88 }[T.logoTaille] || 66;
  function row(a, b, cls) { return '<div class="tkrow' + (cls ? ' ' + cls : '') + '"><span>' + esc(a) + '</span><span>' + esc(b) + '</span></div>'; }
  function opt(v, lab) { return v ? '<div>' + esc(v) + '</div>' : '<div class="tkmiss">[' + lab + ' à compléter]</div>'; }
  var saisonOn = T.saison && tkSaisonActive(T);
  var h = '<div class="tkpap" style="max-width:' + (W === 32 ? 230 : 320) + 'px"><div style="text-align:' + al + '">' +
    (T.logoTaille !== 'aucun' ? '<img src="' + (T.logo || LOGO_TK_PREV) + '" alt="" style="width:' + lw + '%;filter:grayscale(1) contrast(1.5)">' : '') +
    (T.logoTaille === 'aucun' || T.nomGrand ? '<div class="tkbig">' + esc(T.nom || 'Caisse') + '</div>' : '') +
    (T.activite ? '<div><b>' + esc(T.activite) + '</b></div>' : '') + opt(T.adresse[0], 'Adresse') + (T.adresse[1] ? '<div>' + esc(T.adresse[1]) + '</div>' : '') +
    opt(T.telephone, 'Téléphone') + opt(T.email, 'E-mail') + opt(T.tva ? 'TVA ' + T.tva : '', 'N° TVA') + (T.site ? '<div>' + esc(T.site) + '</div>' : '') +
    (T.messageEntete ? '<div style="margin-top:6px"><b>' + esc(T.messageEntete) + '</b></div>' : '') + '</div><br>' +
    (A.numero || A.date ? row(A.numero ? 'Ticket n° 12' : '', A.date ? '05/12/2026 14:32' : '') : '') + (A.pdv ? '<div class="tkl">Point de vente : Stand 1</div>' : '') +
    '<div class="tksep">' + sep2 + '</div>' + '<div class="tkl">Article A</div>' + row('   2 x 49,00', '98,00') + row('Article B', '10,00') + '<div class="tkl">----------</div>' + row('Livraison', '5,00') +
    '<div class="tksep">' + sep + '</div>' + row('TOTAL', '113,00 EUR', 'tktot') + (T.tauxTVA > 0 ? row('dont TVA ' + String(T.tauxTVA).replace('.', ',') + ' %', money(113 - 113 / (1 + T.tauxTVA / 100)).replace(/\s?€/, '')) : '') +
    (A.nbArticles ? '<div class="tkl">4 articles</div>' : '') + '<div class="tksep">' + sep + '</div>' + (A.paiement ? row('Cash', '113,00') : '') + (A.rendu ? row('Reçu', '120,00') + row('Rendu', '7,00') : '') + '<br>' +
    '<div style="text-align:center">' + (T.saison ? '<div><b>' + esc(T.saison) + '</b>' + (saisonOn ? '' : ' <span class="tkmiss">(hors période)</span>') + '</div>' : '') +
    (T.merci ? '<div><b>' + esc(T.merci) + '</b></div>' : '') + (T.message ? '<div class="tkmsg">' + esc(T.message).replace(/\n/g, '<br>') + '</div>' : '') +
    (T.qrLien ? '<div><span class="tkqr" title="' + esc(T.qrLien) + '">QR</span></div>' + (T.qrTexte ? '<div>' + esc(T.qrTexte) + '</div>' : '') : '') +
    (T.mention ? '<div class="tkmiss" style="font-style:normal">' + esc(T.mention) + '</div>' : '') + '</div></div>';
  return h;
}
function tkSaisonActive(T) {
  if (!T.saisonDu || !T.saisonAu) return true;
  function md(s) { var m = /^(\d{1,2})\/(\d{1,2})$/.exec(String(s).trim()); return m ? (+m[2]) * 100 + (+m[1]) : null; }
  var a = md(T.saisonDu), b = md(T.saisonAu), d = new Date(), n = (d.getMonth() + 1) * 100 + d.getDate();
  if (a == null || b == null) return true; return a <= b ? n >= a && n <= b : n >= a || n <= b;
}
function renderSapTicket() {
  var el = document.getElementById('mod');
  if (!TK.loaded && !TK.loading) { if (getToken()) { tkLoad(); } else { TK.loaded = true; try { var d0 = JSON.parse(lsGet(TK_DRAFT) || 'null'); if (d0 && d0.t) { TK.draft = tkNorm(d0.t); TK.pending = true; } } catch (e) {} } }
  var T = tkCur();
  function fld(lab, path, val, ph, extra) { return '<label class="fl">' + lab + '</label><input type="text" data-tk-f="' + path + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + ' autocomplete="off">'; }
  function sel(lab, path, val, opts) { return '<label class="fl">' + lab + '</label><select data-tk-f="' + path + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function chk(lab, path, on) { return '<label class="tkchk"><input type="checkbox" data-tk-f="' + path + '"' + (on ? ' checked' : '') + '> ' + esc(lab) + '</label>'; }
  function hd(x) { return '<h4 class="tkh">' + x + '</h4>'; }
  var band = '<div class="band"><div class="band-top"><h1>Ticket</h1></div><p class="soon-lead">Apparence du ticket imprimé par la Caisse. Publié dans <span class="mono">ticket.json</span>, à côté du catalogue : les caisses le reprennent avec le catalogue.</p></div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : les modifications sont gardées ici et publiées après le déverrouillage. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (TK.loadErr) alerts.push('<div class="alert err">' + TK.loadErr + ' <button class="btn sm" data-tk="reload">Réessayer</button></div>');
  if (TK.loading) { el.innerHTML = band + '<main><section><p class="empty">Lecture du ticket publié…</p></section></main>' + vToast(); return; }
  var form = hd('Logo et en-tête') +
    '<label class="fl">Logo du ticket</label><div class="tkrow2"><input type="file" id="tkLogo" accept="image/*">' + (T.logo ? '<button class="btn sm danger" data-tk="logoDel">Retirer (logo de l’app)</button>' : '') + '</div><p class="hint">Sans logo propre : le logo de l’app. Préférez un logo noir sur fond blanc, bien contrasté (imprimé en noir et blanc).</p>' +
    '<div class="tkgrid"><div>' + sel('Taille du logo', 'logoTaille', T.logoTaille, [['aucun', 'Pas de logo'], ['petit', 'Petit'], ['moyen', 'Moyen'], ['grand', 'Grand']]) + '</div><div>' + sel('En-tête', 'entete', T.entete, [['centre', 'Centré'], ['gauche', 'À gauche']]) + '</div></div>' +
    fld('Nom en grand (sans logo, ou sous le logo)', 'nom', T.nom, 'Votre commerce') + chk('Nom en grand aussi sous le logo', 'nomGrand', T.nomGrand) +
    hd('Coordonnées') + fld('Activité (sous le logo)', 'activite', T.activite, 'Ex. Boulangerie, food truck…') +
    fld('Adresse, ligne 1', 'adr1', T.adresse[0], 'Rue…') + fld('Adresse, ligne 2', 'adr2', T.adresse[1], 'Code postal et commune') +
    '<div class="tkgrid"><div>' + fld('Téléphone', 'telephone', T.telephone, '', ' inputmode="tel"') + '</div><div>' + fld('E-mail', 'email', T.email, '', ' inputmode="email"') + '</div></div>' +
    '<div class="tkgrid"><div>' + fld('N° de TVA', 'tva', T.tva, 'BE 0000.000.000') + '</div><div>' + fld('Site', 'site', T.site, 'Vide = non imprimé') + '</div></div>' +
    fld('Message d’en-tête', 'messageEntete', T.messageEntete, 'Ex. Bienvenue !') +
    hd('Contenu') + '<div class="tkchks">' + chk('N° de ticket', 'afficher.numero', T.afficher.numero) + chk('Date et heure', 'afficher.date', T.afficher.date) + chk('Point de vente', 'afficher.pdv', T.afficher.pdv) +
    chk('Nombre d’articles', 'afficher.nbArticles', T.afficher.nbArticles) + chk('Mode de paiement', 'afficher.paiement', T.afficher.paiement) + chk('Montant reçu et rendu', 'afficher.rendu', T.afficher.rendu) + '</div>' +
    '<div class="tkgrid"><div>' + fld('TVA incluse (%)', 'tauxTVA', T.tauxTVA || '', '0 = ne pas afficher', ' inputmode="decimal"') + '</div><div>' + sel('Séparateurs', 'separateur', T.separateur, [['-', '- - - tirets'], ['.', '. . . points'], ['=', '= = = doubles'], ['*', '* * * étoiles'], ['~', '~ ~ ~ vagues']]) + '</div></div>' +
    '<p class="hint">Toujours imprimés : articles, livraison en dernier, total, commande, livraison ajoutée, « à facturer », duplicata, vente annulée.</p>' +
    hd('Bas du ticket') + fld('Message de fin', 'merci', T.merci, 'Ex. Merci et joyeuses fêtes !') +
    fld('Message saisonnier', 'saison', T.saison, 'Ex. Joyeux Noël !') + '<div class="tkgrid"><div>' + fld('Du (JJ/MM)', 'saisonDu', T.saisonDu, '01/12') + '</div><div>' + fld('Au (JJ/MM)', 'saisonAu', T.saisonAu, '31/12') + '</div></div>' +
    '<label class="fl">Texte libre</label><textarea data-tk-f="message" rows="3" maxlength="400" placeholder="Ex. Conseil : arrosez votre sapin chaque jour.">' + esc(T.message) + '</textarea>' +
    fld('Lien du QR code', 'qrLien', T.qrLien, 'Ex. lien du formulaire newsletter') + fld('Texte sous le QR code', 'qrTexte', T.qrTexte, 'Ex. Inscrivez-vous à notre newsletter') +
    fld('Mention', 'mention', T.mention, 'Ex. Ce ticket n’est pas une facture.') +
    hd('Imprimante') + sel('Largeur du papier', 'papier', T.papier, [['80', '80 mm (48 caractères)'], ['58', '58 mm (32 caractères)']]) +
    '<p class="hint">Champs vides : non imprimés. Le QR code est dessiné par l’imprimante (ici un carré « QR »). Les caisses reprennent le ticket publié à l’ouverture, avec la vérification du catalogue.</p>' +
    '<div class="cbtns"><button class="btn" data-tk="reset">Revenir au ticket d’origine</button>' + (TK.pending && TK.pub ? '<button class="btn" data-tk="undo">Annuler les modifications non publiées</button>' : '') + '</div>';
  el.innerHTML = band + '<main>' + (alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '') +
    '<section><p class="hint" id="tkStatus">' + tkStatus() + '</p><div class="tkwrap"><div class="tkform">' + form + '</div><div class="tkside"><div class="fl">Aperçu</div><div id="tkPrev">' + vTkPreview(T) + '</div></div></div></section></main>' + vToast();
}
document.addEventListener('input', function (e) {
  var t = e.target; if (!t.hasAttribute || !t.hasAttribute('data-tk-f') || t.tagName === 'SELECT' || t.type === 'checkbox') return;
  tkSet(t.getAttribute('data-tk-f'), t.value);
});
document.addEventListener('change', function (e) {
  var t = e.target; if (!t.getAttribute) return;
  if (t.hasAttribute('data-tk-f') && (t.tagName === 'SELECT' || t.type === 'checkbox')) { tkSet(t.getAttribute('data-tk-f'), t.type === 'checkbox' ? t.checked : t.value); if (t.getAttribute('data-tk-f') === 'logoTaille') render(); }
  else if (t.id === 'tkLogo' && t.files && t.files[0]) {
    var fr = new FileReader(); fr.onload = function () { var im = new Image(); im.onload = function () {
      var r = Math.min(1, 800 / im.width, 300 / im.height), cv = document.createElement('canvas'); cv.width = Math.round(im.width * r); cv.height = Math.round(im.height * r);
      var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      tkSet('logo', cv.toDataURL('image/png').length > 200000 ? cv.toDataURL('image/jpeg', 0.85) : cv.toDataURL('image/png')); render(); toast('Logo du ticket remplacé');
    }; im.onerror = function () { toast('Image illisible'); }; im.src = fr.result; }; fr.readAsDataURL(t.files[0]);
  }
});
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-tk]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-tk');
  if (a === 'pub') tkPublish();
  else if (a === 'reload') { TK.loaded = false; TK.loadErr = null; render(); }
  else if (a === 'logoDel') { tkSet('logo', ''); render(); }
  else if (a === 'reset') { TK.draft = clone(TK_DEF); TK.pending = true; lsSet(TK_DRAFT, JSON.stringify({ t: TK.draft })); tkSchedule(1500); render(); toast('Ticket d’origine remis'); }
  else if (a === 'undo') { TK.draft = null; TK.pending = false; TK.err = null; lsSet(TK_DRAFT, null); clearTimeout(TK.timer); render(); toast('Modifications annulées'); }
});

/* ================= Gestion d’événement › Offres (ex. 1 article offert par vente, 50 au total, sur un stand) =================
   Fichier offres.json publié dans le dépôt de la caisse, à côté de catalogue.json ; la Caisse l'applique.
   Ligne offerte dans une vente : { produitId, libelle, prixUnitaire: 0, quantite, total: 0, offre: { id, libelle, prixNormal } }. */
var OF_FMT = 'agri-garden-caisse/offres', OF_FILE = 'offres.json';
var OF = { loaded: false, loading: false, sha: null, version: 0, list: [], err: null, cat: null, catErr: null, form: null, busy: false, confirm: null, majLe: null };
function ofLoad() {
  if (OF.loading) return; OF.loading = true; OF.err = null;
  var pCat = ghGetCatalogue(SAPIN_REPO, getToken()).then(function (r) { OF.cat = r.json ? normalizeCat(r.json) : null; OF.catErr = r.json ? null : 'Le catalogue de la Caisse n’est pas encore publié.'; }, function (e) { OF.catErr = ghErrText(e, 'de lire'); });
  var pOf = ghFetch('/repos/' + SAPIN_REPO + '/contents/' + OF_FILE, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) { OF.sha = r.sha; OF.list = r.json && r.json.format === OF_FMT && Array.isArray(r.json.offres) ? r.json.offres : []; OF.version = r.json && +r.json.version || 0; OF.majLe = r.json && r.json.majLe || null; }, function (e) { OF.err = ghErrText(e, 'de lire'); });
  Promise.all([pCat, pOf]).then(function () { OF.loading = false; OF.loaded = true; render(); });
}
/* Écriture : relire, remplacer la liste par celle de l'écran, PUT avec sha (2 réessais sur conflit) */
function ofPublish(list, msg, tries) {
  if (!getToken()) { toast('Déverrouillez l’appareil dans Paramètres'); return; }
  OF.busy = true; render();
  var url = '/repos/' + SAPIN_REPO + '/contents/' + OF_FILE;
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, OF.version || 0) + 1, file = { format: OF_FMT, formatVersion: 1, version: v, majLe: new Date().toISOString(), majPar: 'admin', offres: list };
      var body = { message: 'Offres v' + v + ' (Admin) : ' + msg, content: utf8b64(JSON.stringify(file, null, 1) + '\n') }; if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function (res) { return { file: file, sha: res && res.content && res.content.sha }; });
    })
    .then(function (x) { OF.busy = false; OF.list = x.file.offres; OF.version = x.file.version; OF.majLe = x.file.majLe; OF.sha = x.sha; OF.form = null; OF.confirm = null; render(); toast('Offres publiées pour les caisses'); },
      function (e) { OF.busy = false; if ((e.status === 409 || e.status === 422) && (tries || 0) < 2) { ofPublish(list, msg, (tries || 0) + 1); return; } OF.err = ghErrText(e, 'de publier'); render(); });
}
/* Nombre de pièces offertes par offre, d'après les fichiers de ventes (doublon stand + jour : le plus récent gagne) */
function ofCounts() {
  var res = {}; if (!SV.loaded) return null;
  var cache = svCache(), best = {};
  SV.files.forEach(function (f) { var s = cache[f.sha]; if (!s || !s.ok) return; if (!best[s.key] || s.maj > best[s.key].maj) best[s.key] = s; });
  Object.keys(best).forEach(function (k) { var o = best[k].offres || {}; Object.keys(o).forEach(function (id) { res[id] = (res[id] || 0) + o[id]; }); });
  return res;
}
function ofProducts() { var out = []; if (OF.cat) OF.cat.categories.forEach(function (k) { k.produits.forEach(function (p) { if (!isLivProduct(p)) out.push({ id: p.id, libelle: (k.prefixe === false ? '' : k.nom + ' ') + p.libelle, prix: +p.prix || 0 }); }); }); return out; }
function ofProdName(id) { var p = ofProducts().filter(function (x) { return x.id === id; })[0]; return p ? p.libelle : id; }
function renderSapOffres() {
  var el = document.getElementById('mod');
  if (!OF.loaded && !OF.loading && getToken()) { ofLoad(); }
  if (getToken() && !SV.loaded && !SV.loading) svLoad();
  var band = '<div class="band"><div class="band-top"><h1>Offres</h1></div><p class="soon-lead">Remises appliquées automatiquement par la caisse sur un article ou une catégorie d’articles (pourcentage ou montant en euros, 100 % = offert), dans un stand ou dans tous les stands. Publié dans <span class="mono">offres.json</span>, à côté du catalogue.</p></div>';
  var alerts = [];
  if (!getToken()) alerts.push('<div class="alert">Appareil verrouillé : les offres publiées ne peuvent pas être lues. <button class="btn sm" data-a="go" data-v="parametres">Déverrouiller</button></div>');
  if (OF.err) alerts.push('<div class="alert err">' + OF.err + '</div>');
  if (OF.catErr) alerts.push('<div class="alert err">' + OF.catErr + '</div>');
  var main = alerts.length ? '<div class="alerts">' + alerts.join('') + '</div>' : '';
  if (OF.loading || (!OF.loaded && getToken())) { el.innerHTML = band + '<main>' + main + '<section><p class="empty">Lecture des offres…</p></section></main>' + vToast(); return; }
  if (OF.form) { el.innerHTML = band + '<main>' + main + vOfForm() + '</main>' + vToast(); return; }
  var cnt = ofCounts(), today = todayIso();
  var h = '<section><div class="row-between"><h3>Offres publiées</h3><div class="cbtns"><button class="pick" data-of="new"' + (OF.cat ? '' : ' disabled') + '>+ Nouvelle offre</button>' + (getToken() ? '<button class="btn" data-of="reload">Actualiser</button>' : '') + '</div></div>' +
    '<p class="hint">' + (OF.version ? 'Version ' + OF.version + (OF.majLe ? ' du ' + esc(dmy(OF.majLe.slice(0, 10))) : '') + '. ' : 'Aucune offre publiée. ') + (cnt ? 'Compteurs d’après les fichiers de ventes envoyés par les caisses' + (SV.at ? ' (lus à ' + String(SV.at.getHours()).padStart(2, '0') + ':' + String(SV.at.getMinutes()).padStart(2, '0') + ')' : '') + '. <button class="ghost sm" data-of="sales">Relire les ventes</button>' : SV.loading ? 'Lecture des ventes…' : '') + '</p>';
  if (!OF.list.length) h += '<p class="empty">Aucune offre.</p>';
  h += OF.list.map(function (o) {
    var n = cnt ? cnt[o.id] || 0 : null, q = +o.quantite || 0, reste = q ? Math.max(0, q - (n || 0)) : null, conf = OF.confirm === o.id;
    var st = !o.actif ? ['off', 'Désactivée'] : o.du && today < o.du ? ['wait', 'Pas encore commencée'] : o.au && today > o.au ? ['off', 'Terminée (date)'] : q && n != null && n >= q ? ['off', 'Épuisée'] : ['on', 'En cours'];
    return '<div class="ofcard st-' + st[0] + '"><div class="row-between"><strong>' + esc(o.libelle || 'Offre') + '</strong><span class="ofstat st-' + st[0] + '">' + st[1] + '</span></div>' +
      '<p>' + ofCibleTxt(o) + (o.maxParVente ? ' · ' + o.maxParVente + ' par vente au plus' : '') + (o.pdv && o.pdv.id === '_all' ? ' · <strong>tous les stands' : ' · stand <strong>' + esc((o.pdv && o.pdv.nom) || '?')) + '</strong>' + (o.du || o.au ? ' · ' + (o.du ? 'du ' + esc(dmy(o.du)) : '') + (o.au ? ' au ' + esc(dmy(o.au)) : '') : '') + '</p>' +
      (q ? '<div class="ofbar"><i style="width:' + Math.min(100, (n || 0) / q * 100) + '%"></i></div><p class="num"><strong>' + (n == null ? '…' : n) + ' / ' + q + '</strong> en offre' + (reste != null && n != null ? ' · reste ' + reste : '') + (o.prixNormal ? ' · remise accordée ' + money((n || 0) * (o.prixNormal - ofPrice(o, o.prixNormal))) : '') + '</p>' : '<p class="num">' + (n == null ? '…' : n) + ' en offre' + ' (sans limite)</p>') +
      (conf ? '<div class="cbtns"><span>Supprimer cette offre ? Les caisses arrêteront de l’appliquer.</span><button class="btn danger sm" data-of="del" data-v="' + esc(o.id) + '">Supprimer</button><button class="btn sm" data-of="noconf">Non</button></div>'
        : '<div class="cbtns"><button class="btn sm" data-of="edit" data-v="' + esc(o.id) + '">Modifier</button><button class="btn sm" data-of="toggle" data-v="' + esc(o.id) + '">' + (o.actif ? 'Désactiver' : 'Activer') + '</button><button class="x" data-of="askDel" data-v="' + esc(o.id) + '">Supprimer</button></div>') + '</div>';
  }).join('') + '<p class="hint">Sur la tablette, la remise est appliquée automatiquement (une ligne « offre » séparée sur le ticket et dans la vente) tant qu’il reste des pièces en offre, puis l’offre s’arrête. Il sort du stock comme une vente. Les caisses appliquent les offres après leur mise à jour.</p></section>';
  el.innerHTML = band + '<main>' + main + h + '</main>' + vToast();
}
function vOfForm() {
  var f = OF.form, prods = ofProducts(), pdvs = OF.cat ? OF.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  function fld(lab, k, val, extra, req) { return '<label class="fl" for="of-' + k + '">' + lab + (req ? '<span class="req" aria-hidden="true"> *</span>' : '') + '</label><input type="text" id="of-' + k + '" data-off="' + k + '" value="' + esc(val == null ? '' : val) + '"' + (extra || '') + ' autocomplete="off">'; }
  return '<section class="coform"><h3>' + (f.id ? 'Modifier l’offre' : 'Nouvelle offre') + '</h3>' +
    fld('Libellé (imprimé sur le ticket)', 'libelle', f.libelle, ' placeholder="Ex. Gobelet offert"', true) +
    '<div class="cogrid"><div><label class="fl" for="of-produitId">Article offert<span class="req" aria-hidden="true"> *</span></label><select id="of-produitId" data-off="produitId">' + (f.produitId ? '' : '<option value="" selected>— Choisir l’article —</option>') + prods.map(function (p) { return '<option value="' + esc(p.id) + '"' + (f.produitId === p.id ? ' selected' : '') + '>' + esc(p.libelle) + ' (' + money(p.prix) + ')</option>'; }).join('') + '</select></div>' +
    '<div><label class="fl" for="of-pdv">Stand<span class="req" aria-hidden="true"> *</span></label><select id="of-pdv" data-off="pdv">' + (f.pdv ? '' : '<option value="" selected>— Choisir le stand —</option>') + pdvs.map(function (p) { return '<option value="' + esc(p.id) + '"' + (f.pdv === p.id ? ' selected' : '') + '>' + esc(p.nom) + '</option>'; }).join('') + '</select></div></div>' +
    '<div class="cogrid"><div>' + fld('Nombre offert au total', 'quantite', f.quantite, ' inputmode="numeric" placeholder="Vide = sans limite"') + '</div><div>' + fld('Au plus par vente', 'maxParVente', f.maxParVente, ' inputmode="numeric" placeholder="Vide = sans limite"') + '</div></div>' +
    '<div class="cogrid"><div><label class="fl" for="of-du">Du (facultatif)</label><input type="date" id="of-du" data-off="du" value="' + esc(f.du) + '"></div><div><label class="fl" for="of-au">Au (facultatif)</label><input type="date" id="of-au" data-off="au" value="' + esc(f.au) + '"></div></div>' +
    '<label class="tkchk"><input type="checkbox" data-off="actif"' + (f.actif ? ' checked' : '') + '> Offre active</label>' +
    '<p class="reqnote"><span class="req">*</span> champ obligatoire</p>' +
    '<div class="cbtns" style="margin-top:18px"><button class="pick" data-of="save"' + (OF.busy ? ' disabled' : '') + '>' + (OF.busy ? 'Publication…' : 'Enregistrer et publier') + '</button><button class="btn" data-of="cancel">Annuler</button></div></section>';
}
function ofSave() {
  var f = OF.form, lib = (f.libelle || '').trim();
  if (!lib) { toast('Indiquez le libellé'); return; }
  if (!f.produitId || !f.pdv) { toast('Choisissez l’article et le stand'); return; }
  var q = String(f.quantite || '').trim(), m = String(f.maxParVente || '').trim();
  if ((q && !/^\d+$/.test(q)) || (m && !/^\d+$/.test(m)) || q === '0' || m === '0') { toast('Nombres entiers positifs (ou vide)'); return; }
  if (f.du && f.au && f.au < f.du) { toast('La date de fin est avant le début'); return; }
  var pd = (OF.cat.pointsDeVente.filter(function (p) { return p.id === f.pdv; })[0]) || { id: f.pdv, nom: f.pdv }, pr = ofProducts().filter(function (p) { return p.id === f.produitId; })[0];
  var o = { id: f.id || 'offre-' + slug(pd.nom + '-' + (pr ? pr.libelle : f.produitId), 30) + '-' + Math.random().toString(36).slice(2, 6), libelle: lib, produitId: f.produitId, pdv: { id: pd.id, nom: pd.nom },
    quantite: q ? +q : null, maxParVente: m ? +m : null, du: f.du || '', au: f.au || '', actif: !!f.actif, prixNormal: pr ? pr.prix : null, creeLe: f.creeLe || new Date().toISOString() };
  var list = OF.list.filter(function (x) { return x.id !== o.id; }).concat([o]);
  ofPublish(list, (f.id ? 'modification ' : 'nouvelle offre ') + lib);
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-of]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-of'), v = b.getAttribute('data-v');
  if (a === 'new') { OF.form = { id: null, libelle: '', produitId: '', pdv: '', quantite: '', maxParVente: '', du: '', au: '', actif: true }; render(); }
  else if (a === 'edit') { var o = OF.list.filter(function (x) { return x.id === v; })[0]; if (o) { OF.form = { id: o.id, libelle: o.libelle, produitId: o.produitId, pdv: o.pdv && o.pdv.id, quantite: o.quantite ? String(o.quantite) : '', maxParVente: o.maxParVente ? String(o.maxParVente) : '', du: o.du || '', au: o.au || '', actif: !!o.actif, creeLe: o.creeLe, cible: o.categorieId ? 'cat' : 'art', categorieId: o.categorieId || '', remType: ofRemise(o).type, remVal: String(ofRemise(o).valeur) }; render(); } }
  else if (a === 'cancel') { OF.form = null; render(); }
  else if (a === 'save') ofSave();
  else if (a === 'toggle') { var t = OF.list.map(function (x) { return x.id === v ? Object.assign({}, x, { actif: !x.actif }) : x; }); ofPublish(t, 'activer / désactiver'); }
  else if (a === 'askDel') { OF.confirm = v; render(); }
  else if (a === 'noconf') { OF.confirm = null; render(); }
  else if (a === 'del') { ofPublish(OF.list.filter(function (x) { return x.id !== v; }), 'suppression'); }
  else if (a === 'reload') { OF.loaded = false; SV.loaded = false; render(); }
  else if (a === 'sales') { SV.loaded = false; svLoad(); }
});
document.addEventListener('input', function (e) { var t = e.target; if (OF.form && t.hasAttribute && t.hasAttribute('data-off') && t.type !== 'checkbox' && t.tagName !== 'SELECT') OF.form[t.getAttribute('data-off')] = t.value; });
document.addEventListener('change', function (e) { var t = e.target; if (OF.form && t.hasAttribute && t.hasAttribute('data-off')) OF.form[t.getAttribute('data-off')] = t.type === 'checkbox' ? t.checked : t.value; });

function sapHomeStatus() {
  var st = BIL_CUR === 'sapin' ? { FILES: FILES } : BIL_ST.sapin;
  var n = st ? st.FILES.filter(function (f) { return f.status === 'ok'; }).length : 0;
  return n ? n + ' fichier' + (n > 1 ? 's' : '') + ' de ventes chargé' + (n > 1 ? 's' : '') : 'Catalogue et bilan de la Caisse';
}
function renderSoon(m) {
  document.getElementById('mod').innerHTML =
    '<div class="band"><div class="band-top"><h1>' + esc(m.nom) + '<span class="pill">Bientôt</span></h1></div><p class="soon-lead">' + esc(m.desc) + '</p></div>' +
    '<main><section><h3>Ce que ce module permettra</h3><p class="lead">Le module est prévu dans le menu ; il sera construit dans une prochaine étape.</p><ul class="plan">' +
    m.plan.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
    '<p style="margin:18px 0 0"><button class="btn" data-a="go" data-v="accueil">← Retour à l’accueil</button></p></section></main>' + vToast();
}
/* La page entière est redessinée à chaque action : on garde la position de défilement (verticale et
   celle des tableaux qui défilent en largeur), sinon la page, vidée un instant, remonte tout en haut.
   go() remet volontairement en haut quand on change de module. */
function render() {
  featApply();
  var y = window.scrollY || 0, sl = Array.prototype.map.call(document.querySelectorAll('#mod .scroll'), function (e) { return e.scrollLeft; });
  var app = document.getElementById('app'); if (app.offsetHeight) app.style.minHeight = app.offsetHeight + 'px'; // évite l'écrasement de la hauteur pendant le redessin
  _render();
  featPruneAdmin(app);
  app.style.minHeight = '';
  var sc = document.querySelectorAll('#mod .scroll'); if (sc.length === sl.length) Array.prototype.forEach.call(sc, function (e, i) { if (sl[i]) e.scrollLeft = sl[i]; });
  if (Math.abs((window.scrollY || 0) - y) > 1) window.scrollTo(0, y);
}
function _render() {
  var mm = modById(MOD), ctx = mm && mm.ctx ? mm.ctx : BIL_CUR;
  bilUse(ctx); catUse(ctx);
  document.getElementById('app').innerHTML = vShell() + '<div id="mod"></div>';
  var nv = document.querySelector('.nav'), on = nv && nv.querySelector('button.on');
  if (on && on.offsetLeft + on.offsetWidth > nv.clientWidth) nv.scrollLeft = on.offsetLeft - 8; // onglet actif visible sur téléphone
  var sn = document.querySelector('.subnav'), son = sn && sn.querySelector('.rchip.on');
  if (son && son.offsetLeft + son.offsetWidth > sn.clientWidth) sn.scrollLeft = son.offsetLeft - 8;
  var m = modById(MOD);
  if (!m) renderHome();
  else if (m.ready) m.render();
  else renderSoon(m);
}


/* ================= Publication GitHub : clé chiffrée ================= */
/* Jeton GitHub chiffré (AES-GCM, clé dérivée de la phrase de passe par PBKDF2-SHA256).
   null = pas encore installée : la préparer dans Paramètres > Préparer la clé chiffrée. */
var CLE_CHIFFREE = null; // clé du client : gérée par le socle commun
/* Clés supplémentaires : autres jetons GitHub chiffrés avec la MÊME phrase de passe (un seul déverrouillage pour tous). */
var CLES_SUPP = [];
var TOKEN_KEY = KP + 'admin-gh-token', LOCAL_CLE_KEY = KP + 'admin-cle-chiffree', TOKENS_KEY = KP + 'admin-gh-tokens', MAP_KEY = KP + 'admin-gh-map';
var tokensMem = null;
var tokenMem = null;
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function getToken() { return lsGet(TOKEN_KEY) || tokenMem; }
function getTokens() { try { var t = JSON.parse(lsGet(TOKENS_KEY) || 'null'); if (Array.isArray(t) && t.length) return t; } catch (e) {} if (tokensMem && tokensMem.length) return tokensMem; var one = getToken(); return one ? [one] : []; }
var TOKNAMES_KEY = KP + 'admin-gh-tokens-noms', CLENAMES_KEY = KP + 'admin-cle-noms';
function getTokenNames() { try { var n = JSON.parse(lsGet(TOKNAMES_KEY) || '[]'); return Array.isArray(n) ? n : []; } catch (e) { return []; } }
function tokenName(i) { var n = getTokenNames()[i]; return n || 'jeton ' + (i + 1); }
function setTokens(list, names) { lsSet(TOKNAMES_KEY, list && list.length && names ? JSON.stringify(names) : list && list.length ? lsGet(TOKNAMES_KEY) : null); list = list && list.length ? list : null; tokensMem = list; tokenMem = list ? list[0] : null; lsSet(TOKENS_KEY, list ? JSON.stringify(list) : null); lsSet(TOKEN_KEY, list ? list[0] : null); lsSet(MAP_KEY, null); }
function setToken(t) { setTokens(t ? [t] : null); }
function addToken(t, nom) { var l = getTokens().slice(), n = getTokenNames().slice(); while (n.length < l.length) n.push(''); if (l.indexOf(t) < 0) { l.push(t); n.push(nom || ''); } setTokens(l, n); }
/* Jeton à utiliser pour un dépôt (établi par « Tester l'accès aux dépôts », fait aussi au déverrouillage) */
function tokenFor(repo) { var ts = getTokens(); if (ts.length < 2) return ts[0] || null; var m = {}; try { m = JSON.parse(lsGet(MAP_KEY) || '{}'); } catch (e) {} return ts[m[repo]] || ts[0]; }
function localCles() { var l = lsGet(LOCAL_CLE_KEY); if (!l) return []; try { var o = JSON.parse(l); return Array.isArray(o) ? o : [o]; } catch (e) { return []; } }
/* Clés installées dans l'app mais retirées sur cet appareil (on ne peut pas les enlever du code depuis la page) */
var CLEHIDE_KEY = KP + 'admin-cle-retirees';
function hiddenCles() { try { var l = JSON.parse(lsGet(CLEHIDE_KEY) || '[]'); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
function allEmbeddedCles() { return (CLE_CHIFFREE ? [CLE_CHIFFREE] : []).concat(CLES_SUPP); }
function embeddedCles() { var hid = hiddenCles(); return allEmbeddedCles().filter(function (c) { return hid.indexOf(String(c.data || '').slice(0, 24)) < 0; }); }
function pendingLocalCles() { var emb = allEmbeddedCles(); return localCles().filter(function (c) { return !emb.some(function (x) { return x.data === c.data; }); }); }
function allCles() { return embeddedCles().concat(pendingLocalCles()); }
function getCle() { return allCles()[0] || null; }
/* Nom d'une clé chiffrée : nom donné sur cet appareil, sinon champ « nom » de la clé, sinon « Clé n ». Le nom n'est pas secret. */
function cleSig(c) { return String(c && c.data || '').slice(0, 24); }
function cleAliases() { try { return JSON.parse(lsGet(CLENAMES_KEY) || '{}') || {}; } catch (e) { return {}; } }
function cleLabel(c, i) { var a = cleAliases()[cleSig(c)]; return a || (c && c.nom) || (i === 0 ? 'Clé principale' : 'Clé ' + (i + 1)); }
function normPass(p) { return String(p || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase(); }
function b64e(buf) { var s = '', a = new Uint8Array(buf); for (var i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s); }
function b64d(str) { var s = atob(str), a = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function deriveKey(pass, salt, iter) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(normPass(pass)), 'PBKDF2', false, ['deriveKey']).then(function (base) {
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  });
}
function encryptToken(token, pass) {
  var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), iter = 600000;
  return deriveKey(pass, salt, iter).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, new TextEncoder().encode(token.trim())); })
    .then(function (ct) { return { v: 1, kdf: 'PBKDF2-SHA256', iter: iter, salt: b64e(salt), iv: b64e(iv), data: b64e(ct) }; });
}
function decryptToken(blob, pass) {
  return deriveKey(pass, b64d(blob.salt), blob.iter).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(blob.iv) }, k, b64d(blob.data)); })
    .then(function (pt) { return new TextDecoder().decode(pt); });
}
function passStrength(p) {
  var n = normPass(p), words = n.split(' ').filter(function (w) { return w.length >= 3; }).length;
  if (n.length >= 24 && words >= 4) return { ok: true, t: 'Phrase solide.' };
  if (n.length >= 20) return { ok: true, t: 'Acceptable. Quatre mots ou plus, c’est mieux.' };
  return { ok: false, t: 'Trop courte : au moins 20 caractères, idéalement 4 à 5 mots sans lien entre eux.' };
}

/* ================= GitHub ================= */
var REPOS = [
  { id: 'depot/bar', nom: 'Caisse Bar', format: 'caisse-bar/catalogue' },
  { id: DEPOT_CAISSE, nom: 'Caisse', format: 'agri-garden-caisse/catalogue' },
  { id: 'depot/soiree', nom: 'Caisse Soirée', format: 'chlorophylle-caisse/catalogue' }
];
/* Catalogue de la Caisse Soirée (Chlorophylle) : entrées, tickets (prix de la case, cases par carte), boissons en cases.
   En mémoire, les boissons sont rangées dans « categories » (comme les autres caisses) ; elles redeviennent « boissons » à la publication. */
var SOIREE_FMT = 'chlorophylle-caisse/catalogue';
function isSoiree(d) { return !!d && d.format === SOIREE_FMT; }
function prixCase(d) { return d && d.tickets && +d.tickets.prixCase > 0 ? +d.tickets.prixCase : 0; }
function repoById(id) { return REPOS.filter(function (r) { return r.id === id; })[0] || REPOS[0]; }
function utf8b64(s) { return btoa(unescape(encodeURIComponent(s))); }
function b64utf8(s) { return decodeURIComponent(escape(atob(String(s).replace(/\s/g, '')))); }
function GhError(status, msg) { this.status = status; this.message = msg; }
function ghFetch(path, opts, token) {
  opts = opts || {};
  var h = { 'Accept': 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
  if (token && !opts.exact) { var rm = /^\/repos\/([^/]+\/[^/?]+)/.exec(path); if (rm) token = tokenFor(rm[1]) || token; }
  if (token) h.Authorization = 'Bearer ' + token;
  if (opts.body) h['Content-Type'] = 'application/json';
  return fetch('https://api.github.com' + path, { method: opts.method || 'GET', headers: h, body: opts.body, cache: 'no-store' })
    .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new GhError(r.status, j.message || ''); return j; }); },
      function () { throw new GhError(0, 'network'); });
}
function ghGetCatalogue(repo, token) {
  return ghFetch('/repos/' + repo + '/contents/catalogue.json', {}, token).then(function (j) {
    return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) };
  }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; });
}
function ghErrText(e, action) {
  if (!e || e.status === undefined) return 'Erreur inattendue : ' + esc(e && e.message || e);
  if (e.status === 0) return 'Pas de réseau : impossible de joindre le serveur. Vérifiez la connexion internet de l’appareil.';
  if (e.status === 401) return 'GitHub refuse le jeton : il a expiré ou a été révoqué. Créez un nouveau jeton et une nouvelle clé dans Paramètres.';
  if (e.status === 403 || e.status === 404) return 'Le jeton n’a pas le droit ' + (action || 'd’écrire') + ' dans ce dépôt. Vérifiez qu’il donne accès au dépôt avec la permission « Contents : Read and write ».';
  if (e.status === 409 || e.status === 422) return 'Le catalogue a changé sur le serveur pendant l’envoi. Rechargez-le, refaites vos modifications et publiez à nouveau.';
  return 'GitHub a répondu une erreur ' + e.status + (e.message ? ' (' + esc(e.message) + ')' : '') + '.';
}

/* ================= Catalogue : données ================= */
function clone(x) { return JSON.parse(JSON.stringify(x)); }
function todayIso() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function exampleCatalogue(repo) {
  if (repo.format === SOIREE_FMT) return normalizeCat({ format: SOIREE_FMT, formatVersion: 1, version: 1, date: '2026-10-21', exemple: true, soiree: 'Soirée',
    entrees: [{ id: 'entree', libelle: 'Entrée', prix: 15, ordre: 1, actif: true }, { id: 'vip', libelle: 'Table VIP', prix: 300, ordre: 2, actif: true }],
    tickets: { prixCase: 3, casesParCarte: 18 },
    boissons: [{ id: 'softs', nom: 'Softs', ordre: 1, actif: true, produits: [{ id: 'eau-plate', libelle: 'Eau plate', format: 'verre', cases: 1, ordre: 1, actif: true }, { id: 'coca', libelle: 'Coca-Cola', format: 'verre', cases: 1, ordre: 2, actif: true }] },
      { id: 'bieres', nom: 'Bières', ordre: 2, actif: true, produits: [{ id: 'jupiler', libelle: 'Jupiler', format: 'verre', cases: 1, ordre: 1, actif: true }, { id: 'desperados', libelle: 'Desperados', format: 'verre', cases: 2, ordre: 2, actif: true }] },
      { id: 'bulles', nom: 'Bulles', ordre: 3, actif: true, produits: [{ id: 'cava', libelle: 'Cava', format: 'verre', cases: 2, ordre: 1, actif: true }, { id: 'cava-btl', libelle: 'Cava', format: 'bouteille', cases: 10, ordre: 2, actif: true }] }] });
  if (repo.id === DEPOT_CAISSE) return { format: repo.format, formatVersion: 1, version: 0, date: todayIso(), exemple: true,
    pointsDeVente: [{ id: 'pdv1', nom: 'Point de vente 1', actif: true }], categories: [] };
  if (false) return { format: repo.format, formatVersion: 1, version: 1, date: '2026-10-13', exemple: true,
    pointsDeVente: [{ id: 'pdv1', nom: 'Point de vente 1', actif: true }, { id: 'pdv2', nom: 'Point de vente 2', actif: true }],
    categories: [{ id: 'nord', nom: 'Nordmann', ordre: 1, actif: true, produits: [{ id: 'n1', libelle: '100–125 cm', prix: 39, ordre: 1, actif: true }, { id: 'n2', libelle: '125–150 cm', prix: 49, ordre: 2, actif: true }, { id: 'n3', libelle: '150–175 cm', prix: 59, ordre: 3, actif: true }] },
      { id: 'acc', nom: 'Accessoires', ordre: 2, actif: true, prefixe: false, produits: [{ id: 'a1', libelle: 'Article offert', prix: 10, ordre: 1, actif: true }, { id: 'a2', libelle: 'Pied métal', prix: 15, ordre: 2, actif: false }] }] };
  return { format: repo.format, formatVersion: 1, version: 1, date: '2026-10-16', exemple: true,
    pointsDeVente: [{ id: 'pdv1', nom: 'Bar 1', actif: true }, { id: 'pdv2', nom: 'Bar 2', actif: true }],
    categories: [
      { id: 'softs', nom: 'Softs', ordre: 1, actif: true, prefixe: false, produits: [{ id: 's1', libelle: 'Eau plate', prix: 2, ordre: 1, actif: true }, { id: 's2', libelle: 'Eau pétillante', prix: 2, ordre: 2, actif: true }, { id: 's3', libelle: 'Cola', prix: 2.5, ordre: 3, actif: true }, { id: 's4', libelle: 'Jus d’orange', prix: 2.5, ordre: 4, actif: true }] },
      { id: 'bieres', nom: 'Bières', ordre: 2, actif: true, prefixe: false, produits: [{ id: 'b1', libelle: 'Bière pression 25 cl', prix: 2.5, ordre: 1, actif: true }, { id: 'b2', libelle: 'Bière pression 50 cl', prix: 4.5, ordre: 2, actif: true }, { id: 'b3', libelle: 'Bière spéciale', prix: 4, ordre: 3, actif: true }] },
      { id: 'vins', nom: 'Vins', ordre: 3, actif: true, prefixe: false, produits: [{ id: 'v1', libelle: 'Verre de vin rouge', prix: 4, ordre: 1, actif: true }, { id: 'v2', libelle: 'Verre de vin blanc', prix: 4, ordre: 2, actif: true }, { id: 'v4', libelle: 'Bouteille de vin', prix: 18, ordre: 3, actif: true }] },
      { id: 'cocktails', nom: 'Cocktails', ordre: 4, actif: true, prefixe: false, produits: [{ id: 'cocktails-mojito', libelle: 'Mojito', prix: 7, ordre: 1, actif: true }, { id: 'cocktails-spritz', libelle: 'Spritz', prix: 8, ordre: 2, actif: true }] }] };
}
function normalizeCat(d) {
  if (!d || typeof d !== 'object') throw new Error('Ce fichier n’est pas un catalogue.');
  if (d.format === SOIREE_FMT) {
    var cs = clone(d); cs.categories = Array.isArray(cs.categories) ? cs.categories : Array.isArray(cs.boissons) ? cs.boissons : null; delete cs.boissons;
    if (!cs.categories) throw new Error('Catalogue de la Caisse Soirée sans liste « boissons ».');
    cs.pointsDeVente = []; cs.entrees = Array.isArray(cs.entrees) ? cs.entrees : []; cs.tickets = cs.tickets && typeof cs.tickets === 'object' ? cs.tickets : { prixCase: 3, casesParCarte: 18 };
    cs.entrees.forEach(function (e) { if (e.actif === undefined) e.actif = true; }); cs.entrees.sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); });
    cs.categories.forEach(function (k) { if (k.actif === undefined) k.actif = true; if (!Array.isArray(k.produits)) k.produits = [];
      k.produits.forEach(function (p) { if (p.actif === undefined) p.actif = true; if (!p.format) p.format = 'verre'; }); k.produits.sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); }); });
    cs.categories.sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); });
    return cs;
  }
  if (typeof d.format !== 'string' || !/\/catalogue$/.test(d.format) || !Array.isArray(d.categories)) throw new Error('Ce fichier n’est pas un catalogue de caisse (champ « format » ou liste « categories » absent).');
  var c = clone(d);
  c.pointsDeVente = Array.isArray(c.pointsDeVente) ? c.pointsDeVente : [];
  c.pointsDeVente.forEach(function (p) { if (p.actif === undefined) p.actif = true; });
  c.categories.forEach(function (k) { if (k.actif === undefined) k.actif = true; if (!Array.isArray(k.produits)) k.produits = [];
    k.produits.forEach(function (p) { if (p.actif === undefined) p.actif = true; }); k.produits.sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); }); });
  c.categories.sort(function (a, b) { return (a.ordre || 0) - (b.ordre || 0); });
  return c;
}
/* Ce qui est réellement publié : ordre recalculé, version et date mises à jour, plus de marque « exemple » */
function finalizeCat(d, version) {
  var c = clone(d);
  delete c.exemple; c.version = version; c.date = todayIso();
  if (isSoiree(c)) {
    c.entrees.forEach(function (e, i) { e.ordre = i + 1; e.prix = Math.round(e.prix * 100) / 100; });
    c.categories.forEach(function (k, i) { k.ordre = i + 1; k.produits.forEach(function (p, j) { p.ordre = j + 1; p.cases = Math.round(p.cases); if (p.jetons) p.jetons = jtCleanA(p.jetons); }); });
    c.tickets = soTicketsOut(c.tickets);
    var o = { format: c.format, formatVersion: c.formatVersion || 1, version: c.version, date: c.date, soiree: c.soiree || '', entrees: c.entrees, tickets: c.tickets, boissons: c.categories };
    Object.keys(c).forEach(function (k) { if (!(k in o) && k !== 'categories' && k !== 'pointsDeVente') o[k] = c[k]; });
    return o;
  }
  c.categories.forEach(function (k, i) { k.ordre = i + 1; k.produits.forEach(function (p, j) { p.ordre = j + 1; p.prix = caBarre(c, k) ? 0 : Math.round(p.prix * 100) / 100; if (p.jetons) p.jetons = jtCleanA(p.jetons); if (p.cases != null && !(p.cases > 0)) delete p.cases; }); });
  if (c.tickets) c.tickets = soTicketsOut(c.tickets);
  var out = { format: c.format, formatVersion: c.formatVersion || 1, version: c.version, date: c.date };
  Object.keys(c).forEach(function (k) { if (!(k in out)) out[k] = c[k]; });
  return out;
}
function comparable(d) { if (!d) return ''; var c = finalizeCat(d, 0); delete c.date; return JSON.stringify(c); }

/* Catalogue : « main » (Bar, Soirée) et « sapin » (Gestion d’événement › Catalogue), chacun avec son état. */
var SAPIN_REPO = DEPOT_CAISSE;
var CAT_CUR = 'bar', CAT_ST = {};
var CTX_REPO = { bar: 'depot/bar', soiree: 'depot/soiree', sapin: SAPIN_REPO };
function catRepos() { return REPOS.filter(function (r) { return r.id === CTX_REPO[CAT_CUR]; }); }
function catUse(c) {
  if (c === CAT_CUR) return;
  CAT_ST[CAT_CUR] = CAT;
  CAT = CAT_ST[c] || { repo: CTX_REPO[c] || REPOS[0].id, data: null, base: null, sha: null, source: null, loading: false, msg: null, confirm: null, busy: false };
  if (CAT.loading && !CAT.data) CAT.loading = false; // chargement interrompu : relancé à l'affichage
  CAT_CUR = c;
}
var CAT = { repo: REPOS[0].id, data: null, base: null, sha: null, source: null, loading: false, msg: null, confirm: null, busy: false };
function draftKey() { return KP + 'admin-cat-draft:' + CAT.repo; }
function saveDraft() { if (CAT.data) lsSet(draftKey(), JSON.stringify({ data: CAT.data, base: CAT.base, sha: CAT.sha, source: CAT.source })); }
function dirty() { return CAT.data && comparable(CAT.data) !== comparable(CAT.base); }
function loadCatFor(repoId, forceGithub) {
  var C = CAT;
  C.repo = repoId; C.msg = null; C.confirm = null;
  var dr = !forceGithub && lsGet(draftKey());
  if (dr) { try { var o = JSON.parse(dr); if (o.data && o.data.format === repoById(repoId).format) { C.data = o.data; C.base = o.base; C.sha = o.sha; C.source = o.source; render(); return; } lsSet(draftKey(), null); } catch (e) {} }
  C.loading = true; C.data = null; render();
  ghGetCatalogue(repoId, getToken()).then(function (r) {
    if (C.repo !== repoId) return; // une autre caisse a été choisie entre-temps
    C.loading = false;
    if (r.json && r.json.format !== repoById(repoId).format) { C.data = exampleCatalogue(repoById(repoId)); C.base = null; C.sha = null; C.source = 'exemple'; C.msg = { err: true, t: 'Le catalogue.json du dépôt ' + esc(repoId) + ' n\u2019a pas le format attendu (' + esc(r.json.format || '?') + ' au lieu de ' + esc(repoById(repoId).format) + '). Un catalogue d\u2019exemple est affiché ; vérifiez le dépôt avant de publier.' }; render(); return; }
    if (!r.json) { C.data = exampleCatalogue(repoById(repoId)); C.base = null; C.sha = null; C.source = 'exemple'; C.msg = { t: 'Aucun catalogue publié pour l’instant. Ajoutez les catégories et les articles, puis publiez : la caisse les recevra.' }; }
    else { C.base = normalizeCat(r.json); C.data = clone(C.base); C.sha = r.sha; C.source = 'github'; lsSet(draftKey(), null); toast('Catalogue version ' + C.base.version + ' chargé depuis le serveur'); return; }
    render();
  }, function (e) {
    if (C.repo !== repoId) return;
    C.loading = false;
    if (!C.data) { C.data = exampleCatalogue(repoById(repoId)); C.base = null; C.sha = null; C.source = 'exemple'; }
    C.msg = { err: true, t: ghErrText(e, 'de lire') + (C.source === 'exemple' ? ' Un catalogue d’exemple est affiché en attendant.' : '') };
    render();
  });
}
function uid(prefix, taken) { var i = 1, id; do { id = prefix + i++; } while (taken[id]); return id; }
function slug(s, n) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, n || 16).replace(/-$/, '') || 'cat'; }
function allProductIds() { var t = {}; CAT.data.categories.forEach(function (k) { k.produits.forEach(function (p) { t[p.id] = 1; }); }); return t; }
function parsePrice(s) { var v = String(s).replace(/\s|€/g, '').replace(',', '.'); return v === '' || isNaN(+v) ? NaN : +v; }
function catErrors(d) {
  var e = [], seenP = {}, seenC = {};
  if (!d) return e;
  if (isSoiree(d)) {
    var t = d.tickets || {}, seenE = {};
    if (soJM(d)) e = e.concat(soJetErrors(d));
    if (!soJM(d) && !(+t.prixCase > 0)) e.push('Tickets : le prix d\u2019une case doit être un montant supérieur à 0.');
    if (!soJM(d) && !(Math.round(+t.casesParCarte) === +t.casesParCarte && +t.casesParCarte > 0)) e.push('Tickets : le nombre de cases par carte doit être un nombre entier supérieur à 0.');
    d.entrees.forEach(function (x, i) { var n = String(x.libelle || '').trim();
      if (!n) e.push('Entrée n° ' + (i + 1) + ' : le libellé est vide.');
      if (typeof x.prix !== 'number' || isNaN(x.prix) || x.prix < 0) e.push('Entrée « ' + (n || 'n° ' + (i + 1)) + ' » : le prix n\u2019est pas un montant valide.');
      if (seenE[x.id]) e.push('Identifiant d\u2019entrée en double : ' + x.id + '.'); seenE[x.id] = 1; });
    if (!d.categories.length) e.push('Le catalogue n\u2019a aucune catégorie de boissons.');
    d.categories.forEach(function (k, i) {
      var kn = String(k.nom || '').trim() || 'catégorie n° ' + (i + 1);
      if (!String(k.nom || '').trim()) e.push('Catégorie n° ' + (i + 1) + ' : le nom est vide.');
      if (seenC[k.id]) e.push('Identifiant de catégorie en double : ' + k.id + '.'); seenC[k.id] = 1;
      k.produits.forEach(function (p, j) { var pn = String(p.libelle || '').trim();
        if (!pn) e.push(kn + ', boisson n° ' + (j + 1) + ' : le libellé est vide.');
        if (!soJM(d) && !(Math.round(p.cases) === p.cases && p.cases >= 1)) e.push(kn + ', ' + (pn || 'boisson n° ' + (j + 1)) + ' : le nombre de cases doit être un entier (1 ou plus).');
        if (seenP[p.id]) e.push('Identifiant de boisson en double : ' + p.id + ' (' + (pn || '?') + ').'); seenP[p.id] = 1; });
    });
    return e;
  }
  if (!d.pointsDeVente.some(function (p) { return p.actif; })) e.push('Aucun point de vente visible : les caisses ne pourraient pas être configurées.');
  d.pointsDeVente.forEach(function (p, i) { if (!String(p.nom || '').trim()) e.push('Point de vente n° ' + (i + 1) + ' : le nom est vide.'); });
  if (!d.categories.length) e.push('Le catalogue n’a aucune catégorie.');
  e = e.concat(caBarSetErrors(d));
  d.categories.forEach(function (k, i) {
    var kn = String(k.nom || '').trim() || 'catégorie n° ' + (i + 1);
    if (!String(k.nom || '').trim()) e.push('Catégorie n° ' + (i + 1) + ' : le nom est vide.');
    if (seenC[k.id]) e.push('Identifiant de catégorie en double : ' + k.id + '.'); seenC[k.id] = 1;
    k.produits.forEach(function (p, j) {
      var pn = String(p.libelle || '').trim();
      if (!pn) e.push(kn + ', article n° ' + (j + 1) + ' : le libellé est vide.');
      if (caBarre(d, k)) { var be = caBarErr(d, p); if (be) e.push(kn + ', ' + (pn || 'article n° ' + (j + 1)) + ' : ' + be); }
      else if (typeof p.prix !== 'number' || isNaN(p.prix) || p.prix < 0) e.push(kn + ', ' + (pn || 'article n° ' + (j + 1)) + ' : le prix n’est pas un montant valide.');
      if (seenP[p.id]) e.push('Identifiant d’article en double : ' + p.id + ' (' + (pn || '?') + ').'); seenP[p.id] = 1;
    });
  });
  return e;
}
function catDiff(base, cur) {
  var out = { add: [], rem: [], prix: [], other: 0 };
  if (isSoiree(cur)) {
    var bs = base && isSoiree(base) ? base : null;
    function idxS(d) { var m = {}; if (d) d.categories.forEach(function (k) { k.produits.forEach(function (p) { m[p.id] = { p: p, k: k.nom }; }); }); return m; }
    function lab(p) { return p.libelle + (p.format === 'bouteille' ? ' (bouteille)' : ''); }
    var A = idxS(bs), B = idxS(cur);
    Object.keys(B).forEach(function (id) { if (!A[id]) out.add.push(lab(B[id].p)); else { var x = A[id].p, y = B[id].p;
      if (soJM(cur) && JSON.stringify(jtCleanA(x.jetons)) !== JSON.stringify(jtCleanA(y.jetons))) out.prix.push(lab(y) + ' : prix en jetons modifié');
      else if (!soJM(cur) && x.cases !== y.cases) out.prix.push(lab(y) + ' : ' + x.cases + ' → ' + y.cases + ' case' + (y.cases > 1 ? 's' : ''));
      else if (x.libelle !== y.libelle || x.format !== y.format || !!x.actif !== !!y.actif || A[id].k !== B[id].k) out.other++; } });
    Object.keys(A).forEach(function (id) { if (!B[id]) out.rem.push(lab(A[id].p)); });
    var ea = {}; (bs ? bs.entrees : []).forEach(function (x) { ea[x.id] = x; });
    cur.entrees.forEach(function (x) { var o = ea[x.id]; if (!o) out.add.push('Entrée ' + x.libelle); else if (Math.abs(o.prix - x.prix) > 0.001) out.prix.push('Entrée « ' + x.libelle + ' » : ' + money(o.prix) + ' → ' + money(x.prix)); else if (o.libelle !== x.libelle || !!o.actif !== !!x.actif) out.other++; delete ea[x.id]; });
    Object.keys(ea).forEach(function (k) { out.rem.push('Entrée ' + ea[k].libelle); });
    if (bs && +bs.tickets.prixCase !== +cur.tickets.prixCase) out.prix.push('Prix d\u2019une case : ' + money(+bs.tickets.prixCase) + ' → ' + money(+cur.tickets.prixCase));
    if (bs && +bs.tickets.casesParCarte !== +cur.tickets.casesParCarte) out.prix.push('Cases par carte : ' + bs.tickets.casesParCarte + ' → ' + cur.tickets.casesParCarte);
    if (bs && soJM(bs) !== soJM(cur)) out.prix.push('Boissons payées en ' + (soJM(cur) ? 'jetons' : 'cases'));
    if (bs && soJM(cur) && JSON.stringify(soTicketsOut(bs.tickets).jetons) !== JSON.stringify(soTicketsOut(cur.tickets).jetons)) out.prix.push('Jetons modifiés : ' + soJets(cur).map(function (j) { return j.libelle + ' ' + money(+j.prix || 0); }).join(', '));
    if (bs && (bs.soiree || '') !== (cur.soiree || '')) out.prix.push('Nom de la soirée : ' + (bs.soiree || '—') + ' → ' + (cur.soiree || '—'));
    return out;
  }
  function idx(d) { var m = {}; if (d) d.categories.forEach(function (k) { k.produits.forEach(function (p) { m[p.id] = { p: p, k: k.nom }; }); }); return m; }
  var a = idx(base), b = idx(cur);
  Object.keys(b).forEach(function (id) {
    if (!a[id]) out.add.push(b[id].p.libelle);
    else { var x = a[id].p, y = b[id].p;
      if (Math.abs(x.prix - y.prix) > 0.001) out.prix.push(y.libelle + ' : ' + money(x.prix) + ' → ' + money(y.prix));
      else if (x.libelle !== y.libelle || !!x.actif !== !!y.actif || a[id].k !== b[id].k) out.other++; }
  });
  Object.keys(a).forEach(function (id) { if (!b[id]) out.rem.push(a[id].p.libelle); });
  return out;
}

/* ================= Catalogue : rendu ================= */
function catStatusLine() {
  if (!CAT.data) return CAT.loading ? 'Chargement depuis le serveur…' : '';
  var s = CAT.base ? 'En ligne : version ' + CAT.base.version + ' du ' + CAT.base.date.split('-').reverse().join('/') : (CAT.source === 'exemple' ? 'Catalogue d’exemple, pas encore publié' : 'Chargé depuis un fichier');
  return s + (dirty() ? ' · <strong>modifications non publiées</strong>' : CAT.base ? ' · à jour' : '');
}
function nextVersion() { return Math.max(CAT.base ? CAT.base.version : 0, CAT.data ? CAT.data.version || 0 : 0) + 1; }
function renderCatalogue() {
  var el = document.getElementById('mod');
  if (!CAT.data && !CAT.loading) { loadCatFor(CAT.repo); return; }
  var errs = catErrors(CAT.data), canPub = CAT.data && !errs.length && (dirty() || !CAT.base) && !CAT.busy, unlocked = !!getToken();
  var reps = catRepos();
  var band = '<div class="band"><div class="band-top"><h1>' + (ENTV() ? 'Entrées' : CAT_CUR === 'sapin' ? 'Catalogue' : CAT_CUR === 'soiree' ? 'Catalogue de la soirée' : 'Catalogue du bar') + '</h1></div>' +
    '<div class="cat-bar">' + (reps.length > 1 ? '<div class="rsel" role="group" aria-label="Caisse">' : '<div class="rsel" hidden>') + reps.map(function (r) { return '<button class="rchip' + (CAT.repo === r.id ? ' on' : '') + '" data-c="repo" data-v="' + r.id + '">' + esc(r.nom) + '</button>'; }).join('') + '</div>' +
    '<p class="cat-status num" id="catStatus">' + catStatusLine() + '</p>' +
    '<div class="cat-acts"><button class="ghost" data-c="reload"' + (CAT.loading ? ' disabled' : '') + '>Recharger</button>' +
    '<label class="ghost lab">Importer un fichier<input type="file" accept=".json,application/json" data-catfile></label>' +
    (CAT.data ? '<button class="ghost" data-c="catExport" title="Fichier JSON, réimportable (Importer un fichier)">Exporter</button><button class="ghost" data-c="catCsv">Exporter pour Excel</button>' : '') +
    (unlocked ? '<button class="pick" id="pubBtn" data-c="askPublish"' + (canPub ? '' : ' disabled') + '>Publier la version ' + nextVersion() + '</button>'
      : '<button class="pick" data-a="go" data-v="parametres">Déverrouiller la publication</button>') + '</div></div></div>';
  if (!CAT.data) { el.innerHTML = band + '<main><section><p class="empty">Chargement du catalogue…</p></section></main>' + vToast(); return; }
  el.innerHTML = band + '<main>' + '<div class="alerts" id="catAlerts">' + vCatAlerts(errs) + '</div>' + vPublishPanel() + (ENTV() ? vEntreesEd() + (dirty() ? '<div class="addcat"><button class="btn" data-c="askRevert">Annuler toutes les modifications</button></div>' : '') : vModeBar() + (isSoiree(CAT.data) ? vSoireeTop() : vBarSettings(CAT.data) + vPdv()) +
    (FEAT('entrees') && CAT.data.categories.some(function (k) { return k.entrees === true; }) ? '<p class="hint">Les entrées (types et prix) se règlent dans Gestion d’événement › Entrées.</p>' : '') +
    CAT.data.categories.map(function (k, ci) { return FEAT('entrees') && k.entrees === true ? '' : vCategory(k, ci); }).join('') +
    '<div class="addcat"><button class="btn" data-c="catAdd">+ Ajouter une catégorie</button>' + (dirty() ? '<button class="btn" data-c="askRevert">Annuler toutes les modifications</button>' : '') + '</div>') +
    (CAT.confirm && CAT.confirm.type === 'revert' ? '<div class="alerts"><div class="alert confirm">Revenir au catalogue ' + (CAT.base ? 'en ligne (version ' + CAT.base.version + ')' : 'd’exemple') + ' et perdre les modifications ? <span class="cbtns"><button class="btn danger" data-c="revert">Tout annuler</button><button class="btn" data-c="cancel">Garder mes modifications</button></span></div></div>' : '') +
    '</main>' + vToast();
}
function vCatAlerts(errs) {
  var h = '';
  if (CAT.msg) h += '<div class="alert' + (CAT.msg.err ? ' err' : CAT.msg.ok ? ' ok' : '') + '">' + CAT.msg.t + '</div>';
  if (errs.length) h += '<div class="alert err"><strong>À corriger avant de publier :</strong><ul>' + errs.slice(0, 8).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + (errs.length > 8 ? '<li>… et ' + (errs.length - 8) + ' autre(s)</li>' : '') + '</ul></div>';
  return h;
}
function vPublishPanel() {
  if (!CAT.confirm || CAT.confirm.type !== 'publish') return '';
  var d = catDiff(CAT.base, CAT.data), r = repoById(CAT.repo), lines = [];
  if (d.add.length) lines.push('Ajoutés : ' + d.add.map(esc).join(', '));
  if (d.rem.length) lines.push('Retirés : ' + d.rem.map(esc).join(', '));
  d.prix.forEach(function (p) { lines.push((isSoiree(CAT.data) ? 'Changé : ' : 'Prix : ') + esc(p)); });
  if (d.other) lines.push(d.other + ' autre(s) article(s) modifié(s) (libellé, visibilité ou catégorie)');
  if (!lines.length) lines.push('Ordre, catégories ou points de vente modifiés.');
  return '<section class="pubpanel"><h3>Publier la version ' + nextVersion() + ' sur ' + esc(r.nom) + ' ?</h3>' +
    '<p class="lead">Le fichier catalogue.json du dépôt <span class="mono">' + esc(r.id) + '</span> sera remplacé. Les caisses proposeront « Nouveau catalogue disponible » 1 à 2 minutes après.</p>' +
    (CAT.source !== 'github' ? '<div class="alert">Ce catalogue n’a pas été chargé depuis le serveur : il remplacera entièrement la version en ligne.</div>' : '') +
    '<ul class="plan">' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
    '<div class="cbtns"><button class="pick" data-c="publish"' + (CAT.busy ? ' disabled' : '') + '>' + (CAT.busy ? 'Publication…' : 'Publier') + '</button><button class="btn" data-c="cancel"' + (CAT.busy ? ' disabled' : '') + '>Annuler</button></div></section>';
}
function vSoireeTop() {
  var d = CAT.data, t = d.tickets, pc = prixCase(d);
  var rows = d.entrees.map(function (x, i) {
    return '<tr class="' + (x.actif ? '' : 'off') + '"><td><input type="text" id="ent-' + esc(x.id) + '" aria-label="Libellé de l\u2019entrée" data-cf="e.libelle" data-i="' + i + '" value="' + esc(x.libelle) + '"></td>' +
      '<td class="r"><input type="text" inputmode="decimal" class="price num" aria-label="Prix en euros" data-cf="e.prix" data-i="' + i + '" value="' + (isNaN(x.prix) ? '' : String(x.prix).replace('.', ',')) + '"></td>' +
      '<td class="c"><input type="checkbox" aria-label="Visible en caisse" data-cf="e.actif" data-i="' + i + '"' + (x.actif ? ' checked' : '') + '></td>' +
      '<td class="r ord"><button data-c="eUp" data-i="' + i + '" aria-label="Monter"' + (i ? '' : ' disabled') + '>↑</button><button data-c="eDown" data-i="' + i + '" aria-label="Descendre"' + (i < d.entrees.length - 1 ? '' : ' disabled') + '>↓</button><button class="x" data-c="eDel" data-i="' + i + '" aria-label="Supprimer ' + esc(x.libelle) + '">✕</button></td></tr>';
  }).join('');
  return '<section><h3>Soirée</h3><div class="sogrid">' +
      '<label class="fl" for="soNom">Nom de la soirée<input type="text" id="soNom" data-cf="so.nom" value="' + esc(d.soiree || '') + '"></label>' +
      (soJM(d) ? '</div>' + vJetonsEd(d) + '</section>' :
      '<label class="fl" for="soPc">Prix d\u2019une case (€)<input type="text" inputmode="decimal" class="num" id="soPc" data-cf="so.prixCase" value="' + String(t.prixCase == null ? '' : t.prixCase).replace('.', ',') + '"></label>' +
      '<label class="fl" for="soCc">Cases par carte<input type="text" inputmode="numeric" class="num" id="soCc" data-cf="so.casesParCarte" value="' + esc(t.casesParCarte == null ? '' : t.casesParCarte) + '"></label></div>' +
      '<p class="hint" id="soCarte">Une carte de tickets vaut ' + (pc && +t.casesParCarte ? money(pc * t.casesParCarte) : '—') + '.</p></section>') +
    '<section><h3>Entrées</h3><p class="lead">Les tarifs proposés à la caisse Entrées.</p><div class="scroll"><table class="ptab"><thead><tr><th>Entrée</th><th class="r">Prix (€)</th><th class="c">Visible</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="4" class="empty">Aucune entrée.</td></tr>') + '</tbody></table></div>' +
    '<button class="btn" data-c="eAdd">+ Ajouter une entrée</button></section>' +
    '<p class="lead" style="grid-column:span 12;margin:0">' + (soJM(d) ? 'Boissons : le prix se compte en jetons de chaque type (le bar reçoit ces jetons).' : 'Boissons : le prix se compte en cases à barrer (1 case = <span id="soCase">' + (pc ? money(pc) : '—') + '</span>).') + '</p>';
}
function vPdv() {
  return '<section><h3>Points de vente</h3><p class="lead">Chaque appareil de caisse est assigné une fois à l’un d’eux. Masquer un point de vente le retire du choix sur les appareils.</p>' +
    '<div class="pdvs">' + CAT.data.pointsDeVente.map(function (p, i) {
      return '<div class="pdv"><input type="text" id="pdv-' + i + '" aria-label="Nom du point de vente" data-cf="pdv.nom" data-i="' + i + '" value="' + esc(p.nom) + '">' +
        '<label class="tog"><input type="checkbox" data-cf="pdv.actif" data-i="' + i + '"' + (p.actif ? ' checked' : '') + '>Visible</label><span class="faint mono">' + esc(p.id) + '</span></div>';
    }).join('') + '</div><button class="btn" data-c="pdvAdd">+ Ajouter un point de vente</button></section>';
}
function vCategory(k, ci) {
  var n = CAT.data.categories.length, conf = CAT.confirm && CAT.confirm.type === 'catDel' && CAT.confirm.ci === ci;
  var so = isSoiree(CAT.data), kb = !so && caBarre(CAT.data, k), pc = prixCase(CAT.data), jm = (so || kb) && soJM(CAT.data);
  var rows = k.produits.map(function (p, pi) {
    return '<tr class="' + (p.actif ? '' : 'off') + '"><td><input type="text" id="lib-' + esc(p.id) + '" aria-label="Libellé" data-cf="p.libelle" data-ci="' + ci + '" data-pi="' + pi + '" value="' + esc(p.libelle) + '">' + (!so && k.entrees === true ? '<select class="featsel" aria-label="Compte" data-cf="p.compte" data-ci="' + ci + '" data-pi="' + pi + '"><option value="personne"' + (p.compte !== 'table' ? ' selected' : '') + '>Compte 1 personne</option><option value="table"' + (p.compte === 'table' ? ' selected' : '') + '>Compte 1 table</option></select>' : '') + '</td>' +
      (so || kb ? (so ? '<td><select aria-label="Format" data-cf="p.format" data-ci="' + ci + '" data-pi="' + pi + '"><option value="verre"' + (p.format !== 'bouteille' ? ' selected' : '') + '>Verre</option><option value="bouteille"' + (p.format === 'bouteille' ? ' selected' : '') + '>Bouteille</option></select></td>' : '') +
        (jm ? soJetCells(p, ci, pi) : '<td class="r"><input type="text" inputmode="numeric" class="price num" id="cases-' + esc(p.id) + '" aria-label="Nombre de cases" data-cf="p.cases" data-ci="' + ci + '" data-pi="' + pi + '" value="' + (isNaN(p.cases) ? '' : p.cases) + '"></td>' +
        '<td class="r num faint" id="eq-' + esc(p.id) + '">' + (pc && p.cases > 0 ? money(p.cases * pc) : '—') + '</td>')
      : '<td class="r"><input type="text" inputmode="decimal" class="price num" id="prix-' + esc(p.id) + '" aria-label="Prix en euros" data-cf="p.prix" data-ci="' + ci + '" data-pi="' + pi + '" value="' + (isNaN(p.prix) ? '' : String(p.prix).replace('.', ',')) + '"></td>') +
      '<td class="c"><input type="checkbox" aria-label="Visible en caisse" data-cf="p.actif" data-ci="' + ci + '" data-pi="' + pi + '"' + (p.actif ? ' checked' : '') + '></td>' +
      '<td class="r ord"><button data-c="pUp" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Monter"' + (pi ? '' : ' disabled') + '>↑</button><button data-c="pDown" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Descendre"' + (pi < k.produits.length - 1 ? '' : ' disabled') + '>↓</button><button class="x" data-c="pDel" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Supprimer ' + esc(p.libelle) + '">✕</button></td></tr>';
  }).join('');
  return '<section class="catsec' + (k.actif ? '' : ' off') + '"><div class="cathead"><input type="text" class="cname" id="cat-' + esc(k.id) + '" aria-label="Nom de la catégorie" data-cf="c.nom" data-ci="' + ci + '" value="' + esc(k.nom) + '">' +
    '<div class="ctools"><label class="tog"><input type="checkbox" data-cf="c.actif" data-ci="' + ci + '"' + (k.actif ? ' checked' : '') + '>Visible</label>' +
    (!so && caMode(CAT.data) !== 'argent' ? '<label class="tog" title="Articles payés au bar en ' + caMode(CAT.data) + ' (pas en €)"><input type="checkbox" data-cf="c.barre" data-ci="' + ci + '"' + (k.barre === true ? ' checked' : '') + '>Payée au bar</label>' : '') +
    (true ? '' : '<label class="tog" title="Articles qui comptent des entrées (personnes ou tables) ; avec les préventes : bouton « Scanner une prévente »"><input type="checkbox" data-cf="c.entrees" data-ci="' + ci + '"' + (k.entrees === true ? ' checked' : '') + '>Entrées</label>') +
    (so ? '' : '<label class="tog" title="Afficher le nom de la catégorie devant l’article dans le panier et les ventes"><input type="checkbox" data-cf="c.prefixe" data-ci="' + ci + '"' + (k.prefixe !== false ? ' checked' : '') + '>Nom devant l’article</label>') +
    '<span class="ord"><button data-c="cUp" data-ci="' + ci + '" aria-label="Monter la catégorie"' + (ci ? '' : ' disabled') + '>↑</button><button data-c="cDown" data-ci="' + ci + '" aria-label="Descendre la catégorie"' + (ci < n - 1 ? '' : ' disabled') + '>↓</button><button class="x" data-c="askCatDel" data-ci="' + ci + '">Supprimer</button></span></div></div>' +
    (conf ? '<div class="alert confirm">Supprimer « ' + esc(k.nom) + ' » et ses ' + k.produits.length + ' article(s) ? <span class="cbtns"><button class="btn danger" data-c="catDel" data-ci="' + ci + '">Supprimer</button><button class="btn" data-c="cancel">Annuler</button></span></div>' : '') +
    '<div class="scroll"><table class="ptab' + (so ? ' so' : '') + '"><thead><tr><th>' + (so ? 'Boisson' : 'Article') + '</th>' + (so || kb ? (so ? '<th>Format</th>' : '') + (jm ? soJetHead() : '<th class="r">Cases</th><th class="r">Soit</th>') : '<th class="r">Prix (€)</th>') + '<th class="c">Visible</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="' + (so ? (jm ? 5 + soJets(CAT.data).length : 6) : 4) + '" class="empty">Aucun article.</td></tr>') + '</tbody></table></div>' +
    '<button class="btn" data-c="pAdd" data-ci="' + ci + '">+ Ajouter ' + (so ? 'une boisson' : 'un article') + '</button></section>';
}
/* Après une saisie : on met à jour seulement l'état, les alertes et le bouton Publier (le focus reste dans le champ) */
function catSoftRefresh() {
  saveDraft();
  var errs = catErrors(CAT.data), a = document.getElementById('catAlerts'), s = document.getElementById('catStatus'), b = document.getElementById('pubBtn');
  if (a) a.innerHTML = vCatAlerts(errs);
  if (s) s.innerHTML = catStatusLine();
  if (b) { b.disabled = !(!errs.length && (dirty() || !CAT.base) && !CAT.busy); b.textContent = 'Publier la version ' + nextVersion(); }
}
function publishCat() {
  var C = CAT;
  var token = getToken(); if (!token) { go('parametres'); return; }
  var r = repoById(C.repo);
  if (!C.data || C.data.format !== r.format) { C.confirm = null; C.msg = { err: true, t: 'Publication bloquée : le catalogue affiché n\u2019est pas celui de la ' + esc(r.nom) + '. Rechargez-le depuis le serveur.' }; render(); return; }
  C.busy = true; C.msg = null; render();
  ghGetCatalogue(r.id, token).then(function (cur) {
    if (cur.json && cur.json.format !== r.format) throw { status: -1 };
    if (C.source === 'github' && C.sha && cur.sha !== C.sha) throw new GhError(409, 'conflict');
    var v = Math.max(cur.json ? cur.json.version || 0 : 0, C.base ? C.base.version : 0, C.data.version || 0) + 1;
    var out = finalizeCat(C.data, v), body = { message: 'Catalogue v' + v + ' (Admin)', content: utf8b64(JSON.stringify(out, null, 2) + '\n') };
    if (cur.sha) body.sha = cur.sha;
    return ghFetch('/repos/' + r.id + '/contents/catalogue.json', { method: 'PUT', body: JSON.stringify(body) }, token).then(function (res) {
      C.base = normalizeCat(out); C.data = clone(C.base); C.sha = res.content && res.content.sha; C.source = 'github'; C.busy = false; C.confirm = null;
      lsSet(draftKey(), null);
      C.msg = { ok: true, t: 'Version ' + v + ' publiée sur ' + esc(r.nom) + '. Les caisses la proposeront dans 1 à 2 minutes.' };
      toast('Catalogue version ' + v + ' publié');
    });
  }).catch(function (e) {
    C.busy = false; C.confirm = null;
    C.msg = { err: true, t: e && e.status === -1 ? 'Publication bloquée : le catalogue en ligne de ' + esc(r.nom) + ' n\u2019a pas le format attendu.' : ghErrText(e) + (e && e.status === 409 ? ' Vos modifications sont gardées ici en attendant.' : '') };
    render();
  });
}
function catExportName(ext) { var n = slug(themeGet().nom || 'catalogue') || 'catalogue'; return 'catalogue_' + n + (isSoiree(CAT.data) ? '_soiree' : '') + '_' + todayIso() + '.' + ext; }
function catExport() { if (!CAT.data) return; saveJson(catExportName('json'), finalizeCat(CAT.data, CAT.data.version || 0)); toast('Catalogue exporté'); }
function catCsv() {
  var d = CAT.data; if (!d) return; var so = isSoiree(d), rows = [];
  if (so) { rows.push(['Type', 'Catégorie', 'Article', 'Format', 'Cases', 'Prix (€)', 'Visible']); (d.entrees || []).forEach(function (e) { rows.push(['Entrée', '', e.libelle, '', '', e.prix, e.actif === false ? 'non' : 'oui']); }); }
  else { rows.push(['Type', 'Catégorie', 'Article', 'Prix (€)', 'Visible']); (d.pointsDeVente || []).forEach(function (p) { rows.push(['Point de vente', '', p.nom, '', p.actif === false ? 'non' : 'oui']); }); }
  (d.categories || []).forEach(function (k) { (k.produits || []).forEach(function (p) { rows.push(so ? ['Boisson', k.nom, p.libelle, p.format || '', p.cases || 0, '', (k.actif === false || p.actif === false) ? 'non' : 'oui'] : ['Article', k.nom, p.libelle, p.prix, (k.actif === false || p.actif === false) ? 'non' : 'oui']); }); });
  download(catExportName('csv'), rows); toast('Catalogue exporté pour Excel');
}
function catClick(el) {
  var c = el.getAttribute('data-c'), ci = +el.getAttribute('data-ci'), pi = +el.getAttribute('data-pi'), v = el.getAttribute('data-v'), d = CAT.data;
  function mv(arr, i, j) { var x = arr.splice(i, 1)[0]; arr.splice(j, 0, x); }
  if (c === 'catExport') { catExport(); return; }
  if (c === 'catCsv') { catCsv(); return; }
  if (c === 'repo') { if (v !== CAT.repo) loadCatFor(v); return; }
  if (c === 'reload') { if (dirty() && !(CAT.confirm && CAT.confirm.type === 'reload')) { CAT.confirm = { type: 'reload' }; CAT.msg = { t: 'Recharger depuis le serveur remplacera vos modifications non publiées. <span class="cbtns"><button class="btn danger" data-c="reload">Recharger quand même</button><button class="btn" data-c="cancel">Annuler</button></span>' }; render(); return; } loadCatFor(CAT.repo, true); return; }
  if (c === 'cancel') { CAT.confirm = null; if (CAT.msg && /data-c="reload"/.test(CAT.msg.t)) CAT.msg = null; render(); return; }
  if (c === 'askPublish') { CAT.confirm = { type: 'publish' }; render(); window.scrollTo(0, 0); return; }
  if (c === 'publish') { publishCat(); return; }
  if (/^modeBar/.test(c)) { modeBarClick(c, el.getAttribute('data-v')); return; }
  if (c === 'askRevert') { CAT.confirm = { type: 'revert' }; render(); return; }
  if (c === 'revert') { CAT.data = CAT.base ? clone(CAT.base) : exampleCatalogue(repoById(CAT.repo)); CAT.confirm = null; lsSet(draftKey(), null); toast('Modifications annulées'); return; }
  if (c === 'askCatDel') { CAT.confirm = { type: 'catDel', ci: ci }; render(); return; }
  if (c === 'catDel') { d.categories.splice(ci, 1); CAT.confirm = null; }
  else if (c === 'cUp') mv(d.categories, ci, ci - 1);
  else if (c === 'cDown') mv(d.categories, ci, ci + 1);
  else if (c === 'pUp') mv(d.categories[ci].produits, pi, pi - 1);
  else if (c === 'pDown') mv(d.categories[ci].produits, pi, pi + 1);
  else if (c === 'pDel') d.categories[ci].produits.splice(pi, 1);
  else if (c === 'eAdd') { var te = {}; d.entrees.forEach(function (x) { te[x.id] = 1; }); var eid = uid('entree', te); d.entrees.push({ id: eid, libelle: '', prix: NaN, ordre: d.entrees.length + 1, actif: true }); saveDraft(); render(); var fe = document.getElementById('ent-' + eid); if (fe) fe.focus(); return; }
  else if (/^j(Add|Del|Up|Down)$/.test(c)) { if (soJetClick(c, el, d) === true) return; }
  else if (c === 'eDel') d.entrees.splice(+el.getAttribute('data-i'), 1);
  else if (c === 'eUp') { var ei = +el.getAttribute('data-i'); mv(d.entrees, ei, ei - 1); }
  else if (c === 'eDown') { var ej = +el.getAttribute('data-i'); mv(d.entrees, ej, ej + 1); }
  else if (c === 'pAdd') { var k = d.categories[ci]; var id = uid(slug(k.id).slice(0, 8) + '-', allProductIds()); k.produits.push(isSoiree(d) ? { id: id, libelle: '', format: 'verre', cases: NaN, jetons: {}, ordre: k.produits.length + 1, actif: true } : { id: id, libelle: '', prix: NaN, ordre: k.produits.length + 1, actif: true }); saveDraft(); render(); var f = document.getElementById('lib-' + id); if (f) f.focus(); return; }
  else if (c === 'entInit') { var np = entInit(d); saveDraft(); render(); var fi = document.getElementById('lib-' + np); if (fi) fi.focus(); return; }
  else if (c === 'catAdd') { var t = {}; d.categories.forEach(function (x) { t[x.id] = 1; }); var cid = uid('cat', t); d.categories.push({ id: cid, nom: '', ordre: d.categories.length + 1, actif: true, produits: [] }); saveDraft(); render(); var g = document.getElementById('cat-' + cid); if (g) { g.focus(); g.scrollIntoView({ block: 'center' }); } return; }
  else if (c === 'pdvAdd') { var tp = {}; d.pointsDeVente.forEach(function (x) { tp[x.id] = 1; }); d.pointsDeVente.push({ id: uid('pdv', tp), nom: '', actif: true }); saveDraft(); render(); var h = document.getElementById('pdv-' + (d.pointsDeVente.length - 1)); if (h) h.focus(); return; }
  saveDraft(); render();
}
/* ================= v29 : catalogue de soirée en mode « jetons » ================= */
function soJM(d) { return !!(d && d.tickets && d.tickets.mode === 'jetons'); }
function soJets(d, all) { var l = (d && d.tickets && Array.isArray(d.tickets.jetons)) ? d.tickets.jetons : []; return all ? l : l.filter(function (j) { return j.actif !== false; }); }
function jtCleanA(m) { var o = {}; Object.keys(m || {}).forEach(function (k) { var n = Math.round(+m[k] || 0); if (n > 0) o[k] = n; }); return o; }
function soJetVal(d, m) { var v = 0; soJets(d, true).forEach(function (j) { v += (+j.prix || 0) * ((m || {})[j.id] || 0); }); return Math.round(v * 100) / 100; }
var JET_COLORS = ['#E0B262', '#E4405F', '#5B8DEF', '#6FC3A0', '#9B6FD0', '#F57C00'];
function vJetonsEd(d) {
  var L = soJets(d, true);
  var rows = L.map(function (j, i) {
    return '<tr class="' + (j.actif !== false ? '' : 'off') + '"><td><input type="text" id="jet-' + esc(j.id) + '" aria-label="Nom du jeton" data-cf="j.libelle" data-i="' + i + '" value="' + esc(j.libelle || '') + '" placeholder="ex. Jeton rouge"></td>' +
      '<td class="r"><input type="text" inputmode="decimal" class="price num" aria-label="Valeur en euros" data-cf="j.prix" data-i="' + i + '" value="' + (isNaN(j.prix) || j.prix == null ? '' : String(j.prix).replace('.', ',')) + '"></td>' +
      '<td class="c"><input type="color" aria-label="Couleur" data-cf="j.couleur" data-i="' + i + '" value="' + esc(/^#[0-9a-f]{6}$/i.test(j.couleur || '') ? j.couleur : JET_COLORS[i % JET_COLORS.length]) + '" style="width:48px;height:34px;padding:2px;border:1px solid var(--line);border-radius:8px"></td>' +
      '<td class="c"><input type="checkbox" aria-label="Visible en caisse" data-cf="j.actif" data-i="' + i + '"' + (j.actif !== false ? ' checked' : '') + '></td>' +
      '<td class="r ord"><button data-c="jUp" data-i="' + i + '" aria-label="Monter"' + (i ? '' : ' disabled') + '>↑</button><button data-c="jDown" data-i="' + i + '" aria-label="Descendre"' + (i < L.length - 1 ? '' : ' disabled') + '>↓</button><button class="x" data-c="jDel" data-i="' + i + '" aria-label="Supprimer">✕</button></td></tr>';
  }).join('');
  return '<h4 style="margin:14px 0 4px">Jetons</h4><p class="hint">Chaque jeton a une valeur et une couleur. À la caisse Jetons, on les vend par type et quantité, ou à partir d’un budget. Au bar, chaque boisson coûte un nombre de jetons de chaque type.</p>' +
    '<div class="scroll"><table class="ptab"><thead><tr><th>Jeton</th><th class="r">Valeur (€)</th><th class="c">Couleur</th><th class="c">Visible</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="5" class="empty">Aucun jeton : ajoutez-en au moins un.</td></tr>') + '</tbody></table></div>' +
    '<button class="btn" data-c="jAdd">+ Ajouter un jeton</button>';
}
function soJetHead() { return soJets(CAT.data).map(function (j) { return '<th class="r" title="Nombre de jetons « ' + esc(j.libelle) + ' »"><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + esc(j.couleur || '#888') + ';margin-right:4px"></span>' + esc(j.libelle || '?') + '</th>'; }).join('') + '<th class="r">Soit</th>'; }
function soJetCells(p, ci, pi) {
  var m = p.jetons || {};
  return soJets(CAT.data).map(function (j) { return '<td class="r"><input type="text" inputmode="numeric" class="price num" style="max-width:70px" aria-label="Jetons ' + esc(j.libelle) + '" data-cf="p.jet" data-j="' + esc(j.id) + '" data-ci="' + ci + '" data-pi="' + pi + '" value="' + (m[j.id] || '') + '"></td>'; }).join('') +
    '<td class="r num faint" id="eq-' + esc(p.id) + '">' + (soJetVal(CAT.data, m) ? money(soJetVal(CAT.data, m)) : '—') + '</td>';
}
function soTicketsOut(t) {
  var o = { prixCase: Math.round(+t.prixCase * 100) / 100, casesParCarte: Math.round(+t.casesParCarte) };
  if (t.mode === 'cases') o.mode = 'cases';
  if (t.mode === 'jetons') { o.mode = 'jetons'; o.jetons = (t.jetons || []).map(function (j, i) { return { id: j.id, libelle: String(j.libelle || '').trim(), prix: Math.round(+j.prix * 100) / 100, couleur: j.couleur || JET_COLORS[i % JET_COLORS.length], ordre: i + 1, actif: j.actif !== false }; }); }
  else if (Array.isArray(t.jetons) && t.jetons.length) o.jetons = t.jetons; // gardés si l'on revient aux jetons
  return o;
}
function soJetErrors(d) {
  var e = [], seen = {}, act = soJets(d);
  if (!act.length) e.push('Jetons : ajoutez au moins un jeton visible.');
  soJets(d, true).forEach(function (j, i) { var n = String(j.libelle || '').trim();
    if (!n) e.push('Jeton n° ' + (i + 1) + ' : le nom est vide.');
    if (!(+j.prix > 0)) e.push('Jeton « ' + (n || 'n° ' + (i + 1)) + ' » : la valeur doit être un montant supérieur à 0.');
    if (seen[j.id]) e.push('Identifiant de jeton en double : ' + j.id + '.'); seen[j.id] = 1; });
  d.categories.forEach(function (k) { if (k.actif === false) return; k.produits.forEach(function (p) { if (p.actif === false) return; var m = jtCleanA(p.jetons), ok = act.some(function (j) { return m[j.id] > 0; });
    if (!ok) e.push((k.nom || 'Catégorie') + ', ' + (p.libelle || 'boisson') + ' : indiquez le prix en jetons (au moins un jeton visible).'); }); });
  return e;
}
function soJetInput(f, el, d) {
  var i = +el.getAttribute('data-i'), val = el.type === 'checkbox' ? el.checked : el.value, L = soJets(d, true);
  if (f === 'so.mode') { d.tickets.mode = val === 'jetons' ? 'jetons' : 'cases'; if (d.tickets.mode === 'jetons' && !L.length) d.tickets.jetons = [{ id: 'jeton-1', libelle: 'Jeton', prix: 2, couleur: JET_COLORS[0], actif: true }]; saveDraft(); render(); return true; }
  if (f === 'c.entrees') { d.categories[+el.getAttribute('data-ci')].entrees = !!val; saveDraft(); render(); return true; }
  if (f === 'p.compte') { d.categories[+el.getAttribute('data-ci')].produits[+el.getAttribute('data-pi')].compte = val === 'table' ? 'table' : 'personne'; return true; }
  if (f === 'c.barre') { d.categories[+el.getAttribute('data-ci')].barre = !!val; saveDraft(); render(); return true; }
  if (f === 'j.libelle') { L[i].libelle = val; return true; }
  if (f === 'j.prix') { L[i].prix = parsePrice(val); soJetEqRefresh(d); return true; }
  if (f === 'j.couleur') { L[i].couleur = val; return true; }
  if (f === 'j.actif') { L[i].actif = val; saveDraft(); render(); return true; }
  if (f === 'p.jet') { var p = d.categories[+el.getAttribute('data-ci')].produits[+el.getAttribute('data-pi')], n = parseInt(val, 10); p.jetons = p.jetons || {}; if (n > 0) p.jetons[el.getAttribute('data-j')] = n; else delete p.jetons[el.getAttribute('data-j')]; soJetEqRefresh(d); return true; }
  return false;
}
function soJetEqRefresh(d) { d.categories.forEach(function (k) { k.produits.forEach(function (p) { var q = document.getElementById('eq-' + p.id), v = soJetVal(d, p.jetons); if (q && soJM(d)) q.textContent = v ? money(v) : '—'; }); }); }
function soJetClick(c, el, d) {
  var i = +el.getAttribute('data-i'), L = d.tickets.jetons = soJets(d, true);
  if (c === 'jAdd') { var t = {}; L.forEach(function (x) { t[x.id] = 1; }); var id = uid('jeton-', t); L.push({ id: id, libelle: '', prix: NaN, couleur: JET_COLORS[L.length % JET_COLORS.length], actif: true }); saveDraft(); render(); var f = document.getElementById('jet-' + id); if (f) f.focus(); return true; }
  if (c === 'jDel') { L.splice(i, 1); return 'r'; }
  if (c === 'jUp') { mv(L, i, i - 1); return 'r'; }
  if (c === 'jDown') { mv(L, i, i + 1); return 'r'; }
  return false;
}
/* Bilan de soirée (fichiers des appareils) : jetons vendus et reçus au bar */
function vSoirJetons(R) {
  var ids = Object.keys(R.jt.info);
  if (!ids.length) return '';
  var rows = ids.map(function (k) { var j = R.jt.info[k], a = R.jt.vendus[k] || 0, b = R.jt.recus[k] || 0;
    return '<tr><td><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + esc(j.couleur || '#888') + ';margin-right:6px"></span>' + esc(j.libelle) + ' <span class="faint">(' + money(j.prix) + ')</span></td><td class="r num">' + a + '</td><td class="r num">' + money(a * j.prix) + '</td><td class="r num">' + b + '</td><td class="r num' + (a - b < 0 ? ' warn' : '') + '">' + (a - b) + '</td></tr>'; }).join('');
  return '<section><h3>Jetons</h3><p class="lead">Jetons vendus à la caisse Jetons et reçus au bar des Boissons. L’écart correspond aux jetons encore en poche (ou à des fichiers manquants s’il est négatif).</p>' +
    '<div class="scroll"><table><thead><tr><th>Jeton</th><th class="r">Vendus</th><th class="r">Montant</th><th class="r">Reçus au bar</th><th class="r">Écart</th></tr></thead><tbody>' + rows +
    '<tr class="tot"><td>Total</td><td class="r num">' + R.jt.nv + '</td><td class="r num">' + money(R.jt.recette) + '</td><td class="r num">' + R.jt.nr + '</td><td class="r num">' + (R.jt.nv - R.jt.nr) + '</td></tr></tbody></table></div></section>';
}

/* ================= v30/v31 : mode de paiement au bar (un seul type d'app) ================= */
var MODES_BAR = [['argent', 'Argent', 'Tout se paie en € (articles, boissons…)'], ['cases', 'Cases', 'Boissons payées au bar en cases ; cartes à cases vendues en €'], ['jetons', 'Jetons', 'Boissons payées au bar en jetons ; jetons de plusieurs valeurs vendus en €']];
var MODEBAR_ASK = null;
function vModeBar() {
  var soi = SOIREE && CAT.data && isSoiree(CAT.data), m = soi ? (soJM(CAT.data) ? 'jetons' : 'cases') : caMode(CAT.data);
  return '<section><h3>Mode de paiement au bar</h3><p class="lead">' + (soi ? 'Cette app utilise encore l’ancien écran Soirée. Choisir « Argent » la passe sur l’écran Caisse (la conversion des catalogues de soirée viendra ensuite).' : 'Argent : tout se paie en €. Cases ou Jetons : les catégories cochées « Payée au bar » se paient en cases ou en jetons, et la caisse vend les cartes ou les jetons en €.') + ' À publier avec le catalogue.</p>' +
    '<div class="apmode" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + MODES_BAR.map(function (x) { return '<button class="apmod' + (m === x[0] ? ' on' : '') + '" data-c="modeBar" data-v="' + x[0] + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('') + '</div>' +
    (MODEBAR_ASK ? '<div class="alert confirm">Passer cette app sur l’écran Caisse (mode Argent) ? Les tablettes changent d’écran à leur prochaine relecture des réglages ; le catalogue de la Caisse sera utilisé. Les ventes déjà enregistrées ne changent pas. <span class="cbtns"><button class="btn" data-c="modeBarGo" data-v="argent">Oui, changer</button><button class="btn" data-c="modeBarNo">Annuler</button></span></div>' : '') + '</section>';
}
function modeBarClick(c, v) {
  if (c === 'modeBarNo') { MODEBAR_ASK = null; render(); return; }
  var soi = SOIREE && CAT.data && isSoiree(CAT.data), cf = featCfg();
  if (soi && v === 'argent') {
    if (c === 'modeBar') { MODEBAR_ASK = 'argent'; render(); return; }
    cf.ecran = 'caisse'; cf.modeBar = 'argent'; cf.pending = true; cf.err = null; featSave(cf);
    window.ADMIN_MODE_RELOAD = false; modeSet('argent'); ecranSet('caisse'); location.hash = '#sapin/catalogue'; location.reload(); return; // réglage publié au rechargement
  }
  MODEBAR_ASK = null;
  if (soi) { CAT.data.tickets.mode = v === 'jetons' ? 'jetons' : 'cases'; if (v === 'jetons' && !soJets(CAT.data, true).length) CAT.data.tickets.jetons = [{ id: 'jeton-1', libelle: 'Jeton', prix: 2, couleur: JET_COLORS[0], actif: true }]; }
  else caModeSet(CAT.data, v);
  saveDraft(); modeSet(v); cf.modeBar = v; featChanged(cf); render();
}

/* ================= v31 : catalogue de la Caisse avec paiement au bar en cases ou en jetons ================= */
function caMode(d) { var m = d && d.tickets && d.tickets.mode; return m === 'cases' || m === 'jetons' ? m : 'argent'; }
function caBarre(d, k) { return !isSoiree(d) && caMode(d) !== 'argent' && k && k.barre === true; }
function caBarErr(d, p) {
  if (caMode(d) === 'cases') return Math.round(p.cases) === p.cases && p.cases >= 1 ? '' : 'le nombre de cases doit être un entier (1 ou plus).';
  var m = jtCleanA(p.jetons); return soJets(d).some(function (j) { return m[j.id] > 0; }) ? '' : 'indiquez le prix en jetons (au moins un jeton visible).';
}
function caBarSetErrors(d) {
  var m = caMode(d), e = [];
  if (m === 'cases') { var t = d.tickets; if (!(+t.prixCase > 0)) e.push('Cartes : le prix d’une case doit être un montant supérieur à 0.'); if (!(Math.round(+t.casesParCarte) === +t.casesParCarte && +t.casesParCarte > 0)) e.push('Cartes : le nombre de cases par carte doit être un entier supérieur à 0.'); }
  if (m === 'jetons') { var seen = {}; if (!soJets(d).length) e.push('Jetons : ajoutez au moins un jeton visible.'); soJets(d, true).forEach(function (j, i) { var n = String(j.libelle || '').trim(); if (!n) e.push('Jeton n° ' + (i + 1) + ' : le nom est vide.'); if (!(+j.prix > 0)) e.push('Jeton « ' + (n || 'n° ' + (i + 1)) + ' » : la valeur doit être un montant supérieur à 0.'); if (seen[j.id]) e.push('Identifiant de jeton en double : ' + j.id + '.'); seen[j.id] = 1; }); }
  if (m !== 'argent' && !d.categories.some(function (k) { return k.barre === true && k.actif !== false; })) e.push('Paiement au bar en ' + m + ' : cochez « Payée au bar » sur au moins une catégorie (ex. Boissons).');
  return e;
}
function vBarSettings(d) {
  var m = caMode(d), t = d.tickets || {}, pc = prixCase(d);
  if (m === 'argent') return '';
  return '<section><h3>' + (m === 'cases' ? 'Cartes à cases' : 'Paiement en jetons') + '</h3><p class="lead">Les catégories cochées « Payée au bar » se paient en ' + (m === 'cases' ? 'cases barrées' : 'jetons') + '. La caisse ajoute une catégorie « ' + (m === 'cases' ? 'Cartes' : 'Jetons') + ' » pour les vendre en €, avec une aide « Budget du client ».</p>' +
    (m === 'cases' ? '<div class="sogrid"><label class="fl" for="soPc">Prix d’une case (€)<input type="text" inputmode="decimal" class="num" id="soPc" data-cf="so.prixCase" value="' + String(t.prixCase == null ? '' : t.prixCase).replace('.', ',') + '"></label>' +
      '<label class="fl" for="soCc">Cases par carte<input type="text" inputmode="numeric" class="num" id="soCc" data-cf="so.casesParCarte" value="' + esc(t.casesParCarte == null ? '' : t.casesParCarte) + '"></label></div>' +
      '<p class="hint" id="soCarte">Une carte vaut ' + (pc && +t.casesParCarte ? money(pc * t.casesParCarte) : '—') + '.</p>' : vJetonsEd(d)) + '</section>';
}
function caModeSet(d, v) { /* Caisse : le mode est dans le catalogue (à publier) */
  d.tickets = d.tickets || {};
  if (v === 'argent') { delete d.tickets.mode; return; }
  d.tickets.mode = v;
  if (v === 'cases') { if (!(+d.tickets.prixCase > 0)) d.tickets.prixCase = 3; if (!(+d.tickets.casesParCarte > 0)) d.tickets.casesParCarte = 18; }
  if (v === 'jetons' && !soJets(d, true).length) d.tickets.jetons = [{ id: 'jeton-1', libelle: 'Jeton', prix: 2, couleur: JET_COLORS[0], actif: true }];
  if (!d.categories.some(function (k) { return k.barre === true; })) d.categories.forEach(function (k) { if (/boisson|bar|bi[eè]re|soft|vin|cocktail/i.test(k.nom || '')) k.barre = true; });
}
/* Bilan de la Caisse : cartes et cases, ou jetons (vendus en € / reçus au bar) */
function vBarBilan(list) {
  var cv = 0, cb = 0, jv = {}, jr = {}, info = {};
  list.forEach(function (s) { var v = s.v; if (v.annulation) return;
    cv += +v.casesVendues || 0; cb += +v.totalCases || 0;
    Object.keys(v.jetonsVendus || {}).forEach(function (k) { jv[k] = (jv[k] || 0) + (+v.jetonsVendus[k] || 0); });
    Object.keys(v.totalJetons || {}).forEach(function (k) { jr[k] = (jr[k] || 0) + (+v.totalJetons[k] || 0); });
    Object.keys(v.jetonsInfo || {}).forEach(function (k) { info[k] = v.jetonsInfo[k]; });
    (v.lignes || []).forEach(function (l) { if (/^_j_/.test(l.produitId || '')) info[l.produitId.slice(3)] = { libelle: String(l.libelle || '').replace(/^Jeton /, ''), prix: +l.prixUnitaire || 0 }; }); });
  var ids = Object.keys(jv).concat(Object.keys(jr)).filter(function (k, i, a) { return a.indexOf(k) === i; });
  if (!cv && !cb && !ids.length) return '';
  if (!ids.length) return '<section><h3>Cartes à cases</h3><p class="lead">Cases vendues en € (cartes et cases) et cases barrées au bar. L’écart correspond aux cases encore sur les cartes (ou à des fichiers manquants s’il est négatif).</p><div class="kpis">' +
    '<div class="kpi"><span>Cases vendues</span><b>' + cv + '</b></div><div class="kpi"><span>Cases barrées</span><b>' + cb + '</b></div><div class="kpi' + (cv - cb < 0 ? ' warn' : '') + '"><span>Non barrées</span><b>' + (cv - cb) + '</b></div></div></section>';
  var nv = 0, nr = 0, rows = ids.map(function (k) { var j = info[k] || { libelle: k, prix: 0 }, a = jv[k] || 0, b = jr[k] || 0; nv += a; nr += b; return '<tr><td>' + esc(j.libelle) + ' <span class="faint">(' + money(j.prix) + ')</span></td><td class="r num">' + a + '</td><td class="r num">' + money(a * j.prix) + '</td><td class="r num">' + b + '</td><td class="r num">' + (a - b) + '</td></tr>'; }).join('');
  return '<section><h3>Jetons</h3><p class="lead">Jetons vendus en € et reçus au bar. L’écart correspond aux jetons encore en poche (ou à des fichiers manquants s’il est négatif).</p><div class="scroll"><table><thead><tr><th>Jeton</th><th class="r">Vendus</th><th class="r">Montant</th><th class="r">Reçus au bar</th><th class="r">Écart</th></tr></thead><tbody>' + rows +
    '<tr class="tot"><td>Total</td><td class="r num">' + nv + '</td><td></td><td class="r num">' + nr + '</td><td class="r num">' + (nv - nr) + '</td></tr></tbody></table></div></section>';
}

/* ================= v32 : préventes (QR codes) et entrées — Admin ================= */
function frDate(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); return m ? m[3] + "/" + m[2] + "/" + m[1] : (iso || ""); }
var PV = { loaded: false, pub: null, sha: null, msg: null, imp: null, add: false, busy: false, test: '' };
function pvUrl() { return '/repos/' + DEPOT_CAISSE + '/contents/preventes.json'; }
function pvPubLoad() {
  PV.loaded = 'loading';
  ghFetch(pvUrl(), {}, getToken()).then(function (j) {
    PV.sha = j.sha;
    if (j.content) return JSON.parse(b64utf8(j.content));
    return fetch('https://api.github.com' + pvUrl(), { headers: { Accept: 'application/vnd.github.raw' }, cache: 'no-store' }).then(function (r) { return r.json(); }); // fichier de plus de 1 Mo
  }).then(function (d) { PV.pub = d && d.billets ? d : null; PV.loaded = true; render(); },
    function (e) { PV.loaded = true; if (e && e.status === 404) { PV.pub = null; PV.sha = null; } else PV.msg = { err: true, t: 'Lecture de la liste impossible (' + (e && e.status || 'réseau') + ').' }; render(); });
}
function pvDraft() { return pvCfg(featCfg().preventes || {}); }
function pvSetCfg(k, v, soft) {
  var c = featCfg(); c.preventes = Object.assign({}, pvDraft(), c.preventes || {}); c.preventes[k] = v;
  if (soft) { c.pending = true; c.err = null; featSave(c); clearTimeout(FEAT_PUB.timer); FEAT_PUB.timer = setTimeout(featPublish, 1200); pvTestRefresh(); }
  else featChanged(c);
}
function pvTestHtml() {
  var t = PV.test; if (!t.trim()) return '<span class="faint">Collez ou tapez le contenu d’un QR de prévente pour vérifier le réglage.</span>';
  var q = pvExtract(t, pvDraft()), b = q && q.ok && PV.pub ? PV.pub.billets[q.code] : null;
  return q && q.ok ? '<span class="okt">Code lu : <span class="mono">' + esc(q.code) + '</span></span>' + (PV.pub ? (b ? ' · billet trouvé (' + (b.n || 1) + ' entrée' + ((b.n || 1) > 1 ? 's' : '') + (b.s ? ', ' + frDate(b.s) : '') + (b.p === false ? ', non payé' : '') + ')' : ' · <span class="warnt">absent de la liste</span>') : '')
    : '<span class="warnt">QR non reconnu avec ce réglage</span>' + (q ? ' (lu : <span class="mono">' + esc(String(q.code).slice(0, 80)) + '</span>)' : '');
}
function pvTestRefresh() { var el = document.getElementById('pvTest'); if (el) el.innerHTML = pvTestHtml(); }
function pvStats(b) {
  var ks = Object.keys(b || {}), byD = {}, ne = 0, np = 0;
  ks.forEach(function (k) { var x = b[k]; ne += x.n || 1; if (x.p === false) np++; var d = x.s || ''; byD[d] = (byD[d] || 0) + 1; });
  return { n: ks.length, ne: ne, np: np, dates: Object.keys(byD).sort().map(function (d) { return (d ? frDate(d) : 'sans date') + ' : ' + byD[d]; }) };
}
function renderPreventes() {
  if (!PV.loaded && getToken()) pvPubLoad();
  var c = pvDraft(), st = PV.pub ? pvStats(PV.pub.billets) : null, im = PV.imp ? pvStats(PV.imp.billets) : null;
  function radio(v, t, inp, desc) { return '<label class="tog" style="align-items:flex-start"><input type="radio" name="pvtype" data-pv="type" value="' + v + '"' + (c.type === v ? ' checked' : '') + ' style="margin-top:4px"><span style="display:flex;flex-direction:column;gap:4px;flex:1;min-width:0"><span style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>' + t + '</b>' + (inp || '') + '</span><small class="faint">' + desc + '</small></span></label>'; }
  document.getElementById('mod').innerHTML = '<div style="height:18px"></div><main>' +
    (PV.msg ? '<div class="alert' + (PV.msg.err ? ' err' : '') + '">' + esc(PV.msg.t) + '</div>' : '') +
    '<section><h3>Format des QR codes</h3><p class="lead">Comment la caisse lit un QR de prévente. Réglage publié dans <span class="mono">config.json</span> : toutes les caisses le reçoivent. ' + featPubStatus() + '</p>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' +
      radio('auto', 'Automatique', '', 'Code seul, ou lien de billetterie (paramètre q, code, ticket… ou fin du lien)') +
      radio('tout', 'Tout le contenu du QR', '', 'Le texte entier du QR est le code du billet') +
      radio('lien', 'Paramètre d’un lien', '<input type="text" data-pv="param" value="' + esc(c.param) + '" style="width:110px" aria-label="Nom du paramètre">', 'Ex. https://billetterie…/?q=CODE → paramètre « q »') +
      radio('regex', 'Expression avancée', '<input type="text" data-pv="regex" value="' + esc(c.regex) + '" style="width:min(420px,100%)" class="mono" aria-label="Expression régulière">', 'Expression régulière ; le 1er groupe entre parenthèses est le code') + '</div>' +
      '<div class="aprow" style="margin-top:12px"><div><label class="fl">Format du code</label><select data-pv="format"><option value="libre"' + (c.format === 'libre' ? ' selected' : '') + '>Libre</option><option value="hex32"' + (c.format === 'hex32' ? ' selected' : '') + '>32 caractères (0-9, a-f)</option><option value="chiffres"' + (c.format === 'chiffres' ? ' selected' : '') + '>Chiffres seulement</option></select></div>' +
      '<div><label class="fl">Entrées maximum par QR</label><input type="text" inputmode="numeric" data-pv="max" value="' + c.max + '"></div>' +
      '<div><label class="fl">Prix d’une entrée en prévente (€)</label><input type="text" inputmode="decimal" data-pv="prixEntree" value="' + (c.prixEntree ? String(c.prixEntree).replace('.', ',') : '') + '" placeholder="facultatif"></div></div>' +
      '<p class="hint">Le prix d’une entrée sert à compter les entrées d’un billet quand la liste de la billetterie ne donne que le prix payé.</p>' +
      '<label class="fl">Tester un QR</label><input type="text" data-pv="test" value="' + esc(PV.test) + '" placeholder="Contenu d’un QR de prévente" autocomplete="off"><p class="hint" id="pvTest">' + pvTestHtml() + '</p></section>' +
    '<section><h3>Liste des billets vendus</h3><p class="lead">Facultative. Avec une liste, un QR absent de la liste est signalé « billet inconnu », la date et le paiement sont contrôlés et le nombre d’entrées du billet est proposé. Publiée dans <span class="mono">preventes.json</span>, à côté du catalogue ; les caisses la relisent toutes les 5 minutes.</p>' +
      '<p class="hint">' + (!getToken() ? 'Déverrouillez d’abord l’accès (Paramètres › Sécurité).' : PV.loaded !== true ? 'Lecture de la liste…' : st ? '<span class="okt">Liste publiée : ' + st.n + ' billet' + (st.n > 1 ? 's' : '') + ' (' + st.ne + ' entrée' + (st.ne > 1 ? 's' : '') + ')' + (st.np ? ', ' + st.np + ' non payé' + (st.np > 1 ? 's' : '') : '') + (PV.pub.majLe ? ' · ' + frDate(PV.pub.majLe) : '') + '</span><br>' + esc(st.dates.slice(0, 8).join(' · ')) : 'Aucune liste publiée : seul le format du QR est contrôlé.') + '</p>' +
      '<div class="cbtns"><label class="btn">Importer l’export de la billetterie<input type="file" accept=".csv,.txt,.json,text/csv,text/plain,application/json" data-pvfile hidden></label>' + (st ? (PV.askDel ? '<button class="btn danger" data-pvc="delGo">Oui, retirer la liste</button><button class="btn" data-pvc="delNo">Annuler</button>' : '<button class="btn danger" data-pvc="del">Retirer la liste</button>') : '') + '</div>' +
      '<p class="hint">CSV (séparateur ; , ou tabulation) avec une colonne du code (control, code, qr, billet, ticket…), et si possible le nombre d’entrées (ou le prix), la date et le paiement ; ou un simple fichier de codes. Le code de chaque ligne passe par le réglage ci-dessus.</p>' +
      (PV.imp ? '<div class="alert"><b>' + esc(PV.imp.nom) + '</b> : ' + im.n + ' billet' + (im.n > 1 ? 's' : '') + ' reconnu' + (im.n > 1 ? 's' : '') + ' (' + im.ne + ' entrée' + (im.ne > 1 ? 's' : '') + ')' + (im.np ? ', ' + im.np + ' non payé' + (im.np > 1 ? 's' : '') : '') + (PV.imp.sansEntete ? ' · pas d’en-tête : seuls les codes sont repris' : '') + '<br>' + esc(im.dates.slice(0, 8).join(' · ')) +
        (st ? '<br><label class="tog"><input type="checkbox" data-pv="add"' + (PV.add ? ' checked' : '') + '> Ajouter aux ' + st.n + ' billets déjà publiés (sinon la liste est remplacée)</label>' : '') +
        '<div class="cbtns" style="margin-top:8px"><button class="btn" data-pvc="pub"' + (PV.busy || !im.n ? ' disabled' : '') + '>' + (PV.busy ? 'Publication…' : 'Publier la liste') + '</button><button class="btn" data-pvc="cancel">Annuler</button></div></div>' : '') +
    '</section></main>' + vToast();
}
function pvPublish(billets) {
  PV.busy = true; render();
  var file = { format: 'caisse/preventes', formatVersion: 1, version: ((PV.pub && +PV.pub.version) || 0) + 1, majLe: todayIso(), billets: billets };
  var body = { message: 'Liste des préventes v' + file.version + ' (Admin)', content: utf8b64(JSON.stringify(file)) }; if (PV.sha) body.sha = PV.sha;
  return ghFetch(pvUrl(), { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function (r) { PV.sha = r.content && r.content.sha; PV.pub = file; PV.imp = null; PV.busy = false; PV.msg = null; toast('Liste publiée : ' + Object.keys(billets).length + ' billets'); render(); },
    function (e) { PV.busy = false; PV.msg = { err: true, t: e && e.status === 409 ? 'La liste a changé entre-temps : rechargez la page.' : 'Publication impossible (' + (e && e.status || 'réseau') + ').' }; render(); });
}
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-pvc]'); if (!b || b.disabled) return; var a = b.getAttribute('data-pvc');
  if (a === 'cancel') { PV.imp = null; render(); }
  else if (a === 'pub' && PV.imp) pvPublish(PV.add && PV.pub ? Object.assign({}, PV.pub.billets, PV.imp.billets) : PV.imp.billets);
  else if (a === 'del') { PV.askDel = true; render(); }
  else if (a === 'delNo') { PV.askDel = false; render(); }
  else if (a === 'delGo') { PV.askDel = false; ghFetch(pvUrl(), { method: 'DELETE', body: JSON.stringify({ message: 'Liste des préventes retirée (Admin)', sha: PV.sha }) }, getToken()).then(function () { PV.pub = null; PV.sha = null; toast('Liste retirée'); render(); }, function (er) { PV.msg = { err: true, t: 'Retrait impossible (' + (er && er.status || 'réseau') + ').' }; render(); }); }
});
document.addEventListener('input', function (e) {
  var k = e.target.getAttribute && e.target.getAttribute('data-pv'); if (!k) return;
  if (k === 'test') { PV.test = e.target.value; pvTestRefresh(); return; }
  if (k === 'add') { PV.add = e.target.checked; return; }
  if (k === 'type' || k === 'format') { pvSetCfg(k, e.target.value); return; }
  pvSetCfg(k, k === 'max' ? (parseInt(e.target.value, 10) || 9) : k === 'prixEntree' ? (parseFloat(String(e.target.value).replace(',', '.')) || 0) : e.target.value, true);
});
document.addEventListener('change', function (e) {
  if (!e.target.hasAttribute || !e.target.hasAttribute('data-pvfile') || !e.target.files[0]) return;
  var f = e.target.files[0], rd = new FileReader();
  rd.onload = function () { var r = pvParseList(rd.result, pvDraft()); PV.imp = { nom: f.name, billets: r.billets, sansEntete: !!r.sansEntete }; PV.msg = r.n ? null : { err: true, t: 'Aucun code de billet reconnu dans ce fichier avec le réglage actuel du format.' }; if (!r.n) PV.imp = null; render(); };
  rd.readAsText(f); e.target.value = '';
});
/* Bilan de la Caisse : entrées et préventes */
function vEntreesBilan(list) {
  var R = { pay: 0, inv: 0, tab: 0, pv: 0, force: 0, sans: 0, m: 0 }, any = false;
  list.forEach(function (s) { var v = s.v; if (v.annulation) return;
    if (v.prevente) { if (v.prevente.forcee) R.force++; if (v.prevente.code === '_sansqr') R.sans++; }
    (v.lignes || []).forEach(function (l) { var q = +l.quantite || 0;
      if (l.produitId === '_prevente') { R.pv += q; any = true; }
      else if (l.entree === 'table') { R.tab += q; any = true; R.m += +l.total || 0; }
      else if (l.entree === 'personne') { any = true; if (+l.prixUnitaire > 0) { R.pay += q; R.m += +l.total || 0; } else R.inv += q; } }); });
  if (!any) return '';
  function kpi(l, v, sm) { return '<div class="kpi"><span>' + l + '</span><b>' + v + '</b>' + (sm ? '<small>' + sm + '</small>' : '') + '</div>'; }
  return '<section><h3>Entrées</h3><p class="lead">Articles des catégories « Entrées » et préventes scannées.</p><div class="kpis">' +
    kpi('Entrées totales', R.pay + R.inv + R.pv, 'payantes + invités + préventes') + kpi('Payantes', R.pay, money(R.m)) + kpi('Invités', R.inv, 'entrées à 0 €') +
    kpi('Préventes', R.pv, (R.force ? R.force + ' acceptée' + (R.force > 1 ? 's' : '') + ' malgré une alerte' : 'aucune alerte acceptée') + (R.sans ? ', ' + R.sans + ' sans QR' : '')) + (R.tab ? kpi('Tables', R.tab, '') : '') + '</div></section>';
}

/* ================= v34 : conversion des anciennes apps soirée vers la Caisse ================= */
/* Catalogue de soirée (chlorophylle-caisse/catalogue) → catalogue de la Caisse (entrées, cartes ou jetons, boissons payées au bar) */
function soirToCaisse(sc, old) {
  var t = sc.tickets || {}, jm = t.mode === 'jetons';
  var ents = (sc.entrees || []).filter(function (e) { return e && e.id !== 'prevente-qr'; });
  var used = {}; function uidp(id) { var x = String(id || 'p'), k = x, i = 2; while (used[k]) k = x + '-' + (i++); used[k] = 1; return k; }
  var cats = [{ id: 'entrees', nom: 'Entrées', ordre: 1, actif: true, entrees: true, prefixe: false,
    produits: ents.map(function (e, i) { return { id: uidp(e.id), libelle: e.libelle, prix: +e.prix || 0, compte: e.compte === 'table' || (!e.compte && /vip|table/i.test(String(e.id) + ' ' + e.libelle)) ? 'table' : 'personne', ordre: i + 1, actif: e.actif !== false }; }) }]
    .concat((sc.boissons || []).map(function (k, i) {
      return { id: 'b-' + k.id, nom: k.nom, ordre: i + 2, actif: k.actif !== false, barre: true, prefixe: false,
        produits: (k.produits || []).map(function (p, j) { var o = { id: uidp(p.id), libelle: p.libelle + (p.format === 'bouteille' ? ' (bouteille)' : ''), prix: 0, ordre: j + 1, actif: p.actif !== false }; if (jm) o.jetons = p.jetons || {}; else o.cases = p.cases; return o; }) };
    }));
  return { format: 'agri-garden-caisse/catalogue', formatVersion: 1, version: ((old && +old.version) || 0) + 1, date: todayIso(), convertiDe: 'soiree',
    pointsDeVente: [{ id: 'entree', nom: 'Entrée', actif: true }, { id: 'caisse', nom: jm ? 'Jetons' : 'Tickets', actif: true }, { id: 'bar', nom: 'Bar', actif: true }],
    tickets: jm ? { mode: 'jetons', jetons: t.jetons || [] } : { mode: 'cases', prixCase: +t.prixCase || 3, casesParCarte: +t.casesParCarte || 18 }, categories: cats };
}
var SOIR_CONV = { running: false, done: false };
function soirAutoConvert() {
  if (SOIR_CONV.running || SOIR_CONV.done || !soireeAncienne()) return;
  var c0 = featCfg(); if (c0.converti) { SOIR_CONV.done = true; ecranSet('caisse'); return; }
  var token = getToken(); if (!token) { setTimeout(soirAutoConvert, 3000); return; }
  SOIR_CONV.running = true;
  var urlC = '/repos/' + DEPOT_CAISSE + '/contents/catalogue.json';
  Promise.all([
    ghFetch('/repos/depot/soiree/contents/catalogue.json', {}, token).then(function (j) { return JSON.parse(b64utf8(j.content)); }, function (e) { if (e.status === 404) return null; throw e; }),
    ghFetch(urlC, {}, token).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
  ]).then(function (r) {
    var sc = r[0], cur = r[1];
    if (!sc || (cur.json && (cur.json.categories || []).length && !cur.json.exemple)) return null; // rien à convertir, ou la Caisse a déjà son catalogue
    var cat = soirToCaisse(sc, cur.json), body = { message: 'Conversion du catalogue de soirée en catalogue de caisse (Admin)', content: utf8b64(JSON.stringify(cat, null, 1)) };
    if (cur.sha) body.sha = cur.sha;
    return ghFetch(urlC, { method: 'PUT', body: JSON.stringify(body) }, token).then(function () { return sc; });
  }).then(function (sc) {
    var c = featCfg(); c.f = c.f || {}; c.converti = todayIso(); c.ecran = 'caisse';
    if (sc) {
      var jm = sc.tickets && sc.tickets.mode === 'jetons'; c.modeBar = jm ? 'jetons' : 'cases'; modeSet(c.modeBar);
      [['entrees', true], ['preventes', c.f.preventes !== false], ['cash', true], ['apresMinuit', true], ['stockEvenement', true], ['stock', false], ['commandes', false], ['livraison', false], ['facture', false], ['fond', false], ['prefixe', false], ['multiPdv', true], ['raccourci', false]].forEach(function (x) { c.f[x[0]] = x[1]; });
      var pm = sc.prevente && sc.prevente.modele;
      delete c.stockMode;
      c.preventes = pm ? { type: 'regex', regex: pm, format: 'libre', prixEntree: 12, max: 9 } : { type: 'auto', format: 'hex32', prixEntree: 12, max: 9 };
    }
    featChanged(c); ecranSet('caisse'); SOIR_CONV.running = false; SOIR_CONV.done = true;
    if (typeof CAT !== 'undefined') { CAT.data = null; CAT.base = null; }
    toast(sc ? 'Ancienne soirée convertie : catalogue de la Caisse créé (entrées, ' + (sc.tickets && sc.tickets.mode === 'jetons' ? 'jetons' : 'cartes à cases') + ', boissons payées au bar)' : 'Ancienne soirée passée sur la Caisse');
    render();
  }).catch(function (e) { SOIR_CONV.running = false; setTimeout(soirAutoConvert, 30000); });
}
setTimeout(soirAutoConvert, 1800);
/* Anciens fichiers de ventes de la Caisse Soirée (chlorophylle-caisse/soiree) → fichier de ventes de la Caisse, lisible dans le bilan */
function soirConv(d, ctx) {
  if (!d || d.format !== 'chlorophylle-caisse/soiree' || !Array.isArray(d.enregistrements) || (ctx && ctx !== 'sapin')) return d;
  var ap = d.appareil || {}, pc = +d.prixCase || 0, cpc = +d.casesParCarte || 18, info = {};
  (d.jetons || []).forEach(function (j) { info[j.id] = { libelle: j.libelle, prix: +j.prix || 0, couleur: j.couleur }; });
  var pdv = { id: 'soiree-' + (ap.id || '?'), nom: (ap.nom || 'Appareil') + ' (soirée)' };
  function isTab(l) { return /vip|table/i.test(String(l.produitId) + ' ' + l.libelle); }
  var ventes = d.enregistrements.map(function (r) {
    var v = { id: r.id, horodatage: r.horodatage, pointDeVente: pdv, lignes: [], total: +r.total || 0, paiement: r.paiement || { mode: 'barre', cash: 0, bancontact: 0 } };
    if (r.annulation) v.annulation = r.annulation;
    if (r.type === 'prevente' || r.qr) {
      var n = r.qr ? (r.lignes || []).reduce(function (a, l) { return a + (l.produitId === 'prevente-qr' ? l.quantite : 0); }, 0) : (r.personnes > 0 ? r.personnes : 1);
      v.lignes = [{ produitId: '_prevente', categorie: 'Entrées', libelle: r.sansQR ? 'Prévente sans QR' : 'Prévente QR', prixUnitaire: 0, quantite: n || 1, total: 0, entree: 'personne' }];
      v.paiement = { mode: 'prevente', cash: 0, bancontact: 0 }; v.prevente = { code: r.code || '_sansqr', forcee: !!r.forcee, anomalie: r.anomalie || '' };
    } else if (r.type === 'entree') v.lignes = (r.lignes || []).map(function (l) { return { produitId: l.produitId, categorie: 'Entrées', libelle: l.libelle, prixUnitaire: +l.prixUnitaire || 0, quantite: l.quantite, total: +l.total || 0, remise: null, entree: isTab(l) ? 'table' : 'personne' }; });
    else if (r.type === 'ticket') {
      var pu = +r.prixCase || pc; if (r.cartes) v.lignes.push({ produitId: '_carte', categorie: 'Cartes', libelle: 'Carte de ' + cpc + ' cases', prixUnitaire: pu * cpc, quantite: r.cartes, total: pu * cpc * r.cartes });
      if (r.casesSeules) v.lignes.push({ produitId: '_case', categorie: 'Cartes', libelle: 'Case', prixUnitaire: pu, quantite: r.casesSeules, total: pu * r.casesSeules }); v.casesVendues = +r.cases || 0;
    } else if (r.type === 'jetons') { v.lignes = (r.lignes || []).map(function (l) { return { produitId: '_j_' + l.jetonId, categorie: 'Jetons', libelle: 'Jeton ' + l.libelle, prixUnitaire: +l.prixUnitaire || 0, quantite: l.quantite, total: +l.total || 0 }; }); v.jetonsVendus = r.jetons || {}; v.jetonsInfo = info; }
    else if (r.type === 'commande') {
      v.paiement = { mode: 'barre', cash: 0, bancontact: 0 }; v.total = 0;
      v.lignes = (r.lignes || []).map(function (l) { var o = { produitId: l.produitId, categorie: l.categorie || 'Boissons', libelle: l.libelle + (l.format === 'bouteille' ? ' (bouteille)' : ''), prixUnitaire: 0, quantite: l.quantite, total: 0 }; if (l.totalJetons) { o.jetons = l.jetons; o.totalJetons = l.totalJetons; } else { o.cases = l.cases; o.totalCases = l.totalCases; } return o; });
      if (r.totalJetons) { v.totalJetons = r.totalJetons; v.jetonsInfo = info; } else v.totalCases = +r.totalCases || 0;
    }
    return v;
  });
  return { format: 'agri-garden-caisse/ventes', formatVersion: 1, date: d.soiree, pointDeVente: pdv, miseAJour: d.miseAJour || '', convertiDe: 'soiree', ventes: ventes };
}

/* =============== v36 : heure de la journée, offres (tous les stands, article ou catégorie, % ou €), réserve, champs de facture =============== */
function vJourDebut(cfg) {
  var h = jourDebut(cfg), o = '';
  for (var i = 0; i < 24; i++) o += '<option value="' + i + '"' + (i === h ? ' selected' : '') + '>' + i + ' h</option>';
  return '<label class="fl" for="featJour" style="margin:0">Début et fin de la journée</label> <select id="featJour" class="featsel">' + o + '</select>' +
    '<p class="hint" style="margin:4px 0 0">Une journée va de ' + h + ' h à ' + h + ' h le lendemain' + (h ? ' : une vente à ' + Math.max(0, h - 1) + ' h 30 compte dans la veille.' : ' (comme minuit → minuit).') + '</p>';
}
document.addEventListener('change', function (e) { if (e.target && e.target.id === 'featJour') { var c = featCfg(); c.jourDebut = +e.target.value; featChanged(c); render(); } });

/* ---------- Offres ---------- */
function ofCats() { return OF.cat ? OF.cat.categories.filter(function (k) { return k.actif !== false && (k.produits || []).some(function (p) { return !isLivProduct(p); }); }).map(function (k) { return { id: k.id, nom: k.nom }; }) : []; }
function ofCatName(id) { var k = ofCats().filter(function (x) { return x.id === id; })[0]; return k ? k.nom : id; }
function ofCibleTxt(o) {
  return (o.categorieId ? 'Catégorie : ' + esc(ofCatName(o.categorieId)) : 'Article : ' + esc(ofProdName(o.produitId))) + ' · <strong>' + (ofGratuit(o) ? 'offert' : 'remise ' + esc(ofRemTxt(o))) + '</strong>';
}
function vOfForm() {
  var f = OF.form, prods = ofProducts(), cats = ofCats(), pdvs = OF.cat ? OF.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  if (!f.cible) f.cible = f.categorieId ? 'cat' : 'art';
  if (!f.remType) f.remType = 'pourcent';
  if (f.remVal == null) f.remVal = '100';
  function fld(lab, k, val, extra, req) { return '<label class="fl" for="of-' + k + '">' + lab + (req ? '<span class="req" aria-hidden="true"> *</span>' : '') + '</label><input type="text" id="of-' + k + '" data-off="' + k + '" value="' + esc(val == null ? '' : val) + '"' + (extra || '') + ' autocomplete="off">'; }
  function sel(k, lab, list, cur, ph) { return '<label class="fl" for="of-' + k + '">' + lab + '<span class="req" aria-hidden="true"> *</span></label><select id="of-' + k + '" data-off="' + k + '">' + (cur ? '' : '<option value="" selected>' + ph + '</option>') + list.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (cur === x[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>'; }
  var art = f.cible !== 'cat';
  return '<section class="coform"><h3>' + (f.id ? 'Modifier l’offre' : 'Nouvelle offre') + '</h3>' +
    fld('Libellé (imprimé sur le ticket)', 'libelle', f.libelle, ' placeholder="Ex. −20 % sur les couronnes (offre de lancement)"', true) +
    '<div class="cogrid"><div>' + sel('cible', 'L’offre porte sur', [['art', 'Un article'], ['cat', 'Une catégorie d’articles']], f.cible, '') + '</div><div>' +
      (art ? sel('produitId', 'Article', prods.map(function (p) { return [p.id, p.libelle + ' (' + money(p.prix) + ')']; }), f.produitId, '— Choisir l’article —')
        : sel('categorieId', 'Catégorie', cats.map(function (k) { return [k.id, k.nom]; }), f.categorieId, '— Choisir la catégorie —')) + '</div></div>' +
    '<div class="cogrid"><div>' + sel('remType', 'Type de remise', [['pourcent', 'Pourcentage (%)'], ['euro', 'Montant en euros (€)']], f.remType, '') + '</div><div>' +
      fld(f.remType === 'euro' ? 'Réduction par pièce (€)' : 'Réduction (%) — 100 = offert', 'remVal', f.remVal, ' inputmode="decimal"', true) + '</div></div>' +
    '<div class="cogrid"><div>' + sel('pdv', 'Stand', [['_all', 'Tous les stands']].concat(pdvs.map(function (p) { return [p.id, p.nom]; })), f.pdv, '— Choisir le stand —') + '</div><div></div></div>' +
    '<div class="cogrid"><div>' + fld('Nombre de pièces en offre au total', 'quantite', f.quantite, ' inputmode="numeric" placeholder="Vide = sans limite"') + '</div><div>' + fld('Au plus par vente', 'maxParVente', f.maxParVente, ' inputmode="numeric" placeholder="Vide = sans limite"') + '</div></div>' +
    '<div class="cogrid"><div><label class="fl" for="of-du">Du (facultatif)</label><input type="date" id="of-du" data-off="du" value="' + esc(f.du) + '"></div><div><label class="fl" for="of-au">Au (facultatif)</label><input type="date" id="of-au" data-off="au" value="' + esc(f.au) + '"></div></div>' +
    '<label class="tkchk"><input type="checkbox" data-off="actif"' + (f.actif ? ' checked' : '') + '> Offre active</label>' +
    '<p class="reqnote"><span class="req">*</span> champ obligatoire</p>' +
    '<div class="cbtns" style="margin-top:18px"><button class="pick" data-of="save"' + (OF.busy ? ' disabled' : '') + '>' + (OF.busy ? 'Publication…' : 'Enregistrer et publier') + '</button><button class="btn" data-of="cancel">Annuler</button></div></section>';
}
document.addEventListener('change', function (e) { var t = e.target; if (OF.form && t.getAttribute && (t.getAttribute('data-off') === 'cible' || t.getAttribute('data-off') === 'remType')) { if (t.getAttribute('data-off') === 'remType') OF.form.remVal = t.value === 'euro' ? '' : '100'; render(); } });
function ofSave() {
  var f = OF.form, lib = (f.libelle || '').trim(), art = f.cible !== 'cat';
  if (!lib) { toast('Indiquez le libellé'); return; }
  if ((art ? !f.produitId : !f.categorieId) || !f.pdv) { toast(art ? 'Choisissez l’article et le stand' : 'Choisissez la catégorie et le stand'); return; }
  var rv = +String(f.remVal || '').replace(',', '.');
  if (!(rv > 0) || (f.remType !== 'euro' && rv > 100)) { toast(f.remType === 'euro' ? 'Indiquez la réduction en euros' : 'Pourcentage entre 1 et 100'); return; }
  var q = String(f.quantite || '').trim(), m = String(f.maxParVente || '').trim();
  if ((q && !/^\d+$/.test(q)) || (m && !/^\d+$/.test(m)) || q === '0' || m === '0') { toast('Nombres entiers positifs (ou vide)'); return; }
  if (f.du && f.au && f.au < f.du) { toast('La date de fin est avant le début'); return; }
  var pd = f.pdv === '_all' ? { id: '_all', nom: 'Tous les stands' } : (OF.cat.pointsDeVente.filter(function (p) { return p.id === f.pdv; })[0]) || { id: f.pdv, nom: f.pdv };
  var pr = art ? ofProducts().filter(function (p) { return p.id === f.produitId; })[0] : null, cible = art ? (pr ? pr.libelle : f.produitId) : ofCatName(f.categorieId);
  var o = { id: f.id || 'offre-' + slug(pd.nom + '-' + cible, 30) + '-' + Math.random().toString(36).slice(2, 6), libelle: lib, produitId: art ? f.produitId : '', categorieId: art ? '' : f.categorieId, pdv: { id: pd.id, nom: pd.nom },
    remise: { type: f.remType === 'euro' ? 'euro' : 'pourcent', valeur: Math.round(rv * 100) / 100 },
    quantite: q ? +q : null, maxParVente: m ? +m : null, du: f.du || '', au: f.au || '', actif: !!f.actif, prixNormal: pr ? pr.prix : null, creeLe: f.creeLe || new Date().toISOString() };
  var list = OF.list.filter(function (x) { return x.id !== o.id; }).concat([o]);
  ofPublish(list, (f.id ? 'modification ' : 'nouvelle offre ') + lib);
}

/* ---------- Stock : lieu de stockage = un stand ou une réserve ---------- */
function vSsSeason() {
  var f = SS.newSeason || (SS.newSeason = { nom: 'Saison ' + new Date().getFullYear(), depot: '', reserve: 'Réserve' });
  var pdvs = SS.cat ? SS.cat.pointsDeVente.filter(function (p) { return p.actif !== false; }) : [];
  if (!f.depot) f.depot = pdvs[0] ? pdvs[0].id : '_reserve';
  var h = '<section><h3>' + (SS.seasons.length ? 'Nouvelle saison' : 'Créer le stock de la saison') + '</h3><p class="lead">Un stock par saison. Toutes les livraisons de l’année s’y ajoutent ; la marchandise est stockée au lieu choisi ci-dessous : un stand, ou une réserve hors des stands (entrepôt, hangar…). Elle part ensuite vers les stands par des transferts.</p>';
  return h + '<form class="ssform" data-ss-form="season">' +
    '<label class="fl" for="ssNom">Nom de la saison</label><input type="text" id="ssNom" required value="' + esc(f.nom) + '">' +
    '<label class="fl" for="ssDepot">Lieu de stockage (stock de base)</label><select id="ssDepot">' + pdvs.map(function (p) { return '<option value="' + esc(p.id) + '"' + (f.depot === p.id ? ' selected' : '') + '>Stand : ' + esc(p.nom) + '</option>'; }).join('') +
      '<option value="_reserve"' + (f.depot === '_reserve' ? ' selected' : '') + '>Réserve (hors stand)</option></select>' +
    (f.depot === '_reserve' ? '<label class="fl" for="ssRes">Nom de la réserve</label><input type="text" id="ssRes" value="' + esc(f.reserve || 'Réserve') + '" placeholder="Ex. Hangar, Entrepôt">' : '') +
    '<div class="cbtns"><button class="pick" type="submit">Créer la saison</button>' + (SS.cur ? '<button class="btn" type="button" data-ss="view" data-v="stands">Annuler</button>' : '') + '</div></form></section>';
}
document.addEventListener('change', function (e) {
  if (!e.target || e.target.id !== 'ssDepot' || !SS.newSeason) return;
  var n = document.getElementById('ssNom'), r = document.getElementById('ssRes');
  if (n) SS.newSeason.nom = n.value; if (r) SS.newSeason.reserve = r.value; SS.newSeason.depot = e.target.value; render();
});
function ssSubmitSeason() {
  var nom = (document.getElementById('ssNom').value || '').trim(), dep = document.getElementById('ssDepot').value, re = document.getElementById('ssRes');
  if (!nom) { toast('Indiquez le nom de la saison'); return; }
  var id = slug(nom, 32);
  if (SS.seasons.some(function (s) { return s.id === id; })) { toast('Une saison « ' + nom + ' » existe déjà'); return; }
  var p;
  if (dep === '_reserve') { var rn = ((re && re.value) || '').trim() || 'Réserve'; p = { id: 'reserve-' + (slug(rn, 20) || 'stock'), nom: rn, reserve: true }; }
  else p = SS.cat.pointsDeVente.filter(function (x) { return x.id === dep; })[0] || { id: dep, nom: dep };
  var now = new Date().toISOString();
  var doc = { format: SS_FMT, formatVersion: 1, id: id, nom: nom, creeLe: now, majLe: now, majPar: 'admin', depot: p.reserve ? { id: p.id, nom: p.nom, reserve: true } : { id: p.id, nom: p.nom }, articles: {}, mouvements: {} };
  SS.seasons.unshift({ id: id, doc: doc, sha: null, local: true });
  SS.cur = { id: id, doc: doc, sha: null, ops: [], isNew: true, err: null, saving: false };
  SS.view = 'stands'; SS.newSeason = null; ssPersist(); ssSave();
}

/* ---------- Paramètres › Factures : informations demandées au client ---------- */
var FCH = { d: null };
function fchDraft() { if (!FCH.d) FCH.d = facChamps(featCfg()).map(function (x) { return { id: x.id, titre: x.titre, type: x.type || 'texte', oblig: !!x.oblig }; }); return FCH.d; }
function vFacChamps() {
  var d = fchDraft();
  return '<section><h3>Factures</h3><p class="lead">Informations demandées au client quand une vente est « À facturer » sur la caisse. Pour chacune : son titre (affiché sur la caisse) et le type de donnée (la caisse vérifie la saisie : e-mail, téléphone, TVA…). Publié avec les fonctionnalités dans <span class="mono">config.json</span>.</p>' +
    '<p class="hint">' + featPubStatus() + '</p>' +
    '<table class="stab fchtbl" style="width:100%"><thead><tr><th>Titre</th><th>Type de donnée</th><th>Obligatoire</th><th></th></tr></thead><tbody>' +
    d.map(function (x, i) {
      return '<tr><td><input type="text" data-fch="titre" data-i="' + i + '" value="' + esc(x.titre) + '" placeholder="Ex. Nom de la société" aria-label="Titre" style="width:100%"></td>' +
        '<td><select data-fch="type" data-i="' + i + '" aria-label="Type de donnée">' + FAC_TYPES.map(function (t) { return '<option value="' + t[0] + '"' + (x.type === t[0] ? ' selected' : '') + '>' + t[1] + '</option>'; }).join('') + '</select></td>' +
        '<td><label class="tog"><input type="checkbox" data-fch="oblig" data-i="' + i + '"' + (x.oblig ? ' checked' : '') + '> Oui</label></td>' +
        '<td class="r"><button class="btn sm" data-fchb="up" data-i="' + i + '"' + (i ? '' : ' disabled') + ' aria-label="Monter">↑</button> <button class="btn sm" data-fchb="down" data-i="' + i + '"' + (i < d.length - 1 ? '' : ' disabled') + ' aria-label="Descendre">↓</button> <button class="x" data-fchb="del" data-i="' + i + '">Supprimer</button></td></tr>';
    }).join('') + '</tbody></table>' +
    '<div class="cbtns" style="margin-top:10px"><button class="btn" data-fchb="add">+ Ajouter une information</button><button class="btn sm" data-fchb="def">Informations par défaut</button></div>' +
    '<div class="cbtns" style="margin-top:14px"><button class="pick" data-fchb="save">Enregistrer et publier</button>' + (FCH.d ? '<button class="btn" data-fchb="cancel">Annuler les changements</button>' : '') + '</div></section>';
}
document.addEventListener('input', function (e) { var t = e.target; if (t.getAttribute && t.getAttribute('data-fch') === 'titre') fchDraft()[+t.getAttribute('data-i')].titre = t.value; });
document.addEventListener('change', function (e) {
  var t = e.target, k = t.getAttribute && t.getAttribute('data-fch'); if (!k || k === 'titre') return;
  var x = fchDraft()[+t.getAttribute('data-i')]; if (k === 'type') x.type = t.value; else if (k === 'oblig') x.oblig = !!t.checked;
});
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-fchb]'); if (!b || b.disabled) return;
  var a = b.getAttribute('data-fchb'), i = +b.getAttribute('data-i'), d = fchDraft();
  if (a === 'add') d.push({ id: '', titre: '', type: 'texte', oblig: false });
  else if (a === 'del') d.splice(i, 1);
  else if (a === 'up' && i > 0) d.splice(i - 1, 0, d.splice(i, 1)[0]);
  else if (a === 'down' && i < d.length - 1) d.splice(i + 1, 0, d.splice(i, 1)[0]);
  else if (a === 'def') FCH.d = FAC_DEF.map(function (x) { return Object.assign({}, x); });
  else if (a === 'cancel') FCH.d = null;
  else if (a === 'save') {
    var l = d.map(function (x) { return { id: x.id, titre: String(x.titre || '').trim().slice(0, 60), type: x.type, oblig: !!x.oblig }; });
    if (!l.length) { toast('Gardez au moins une information'); return; }
    if (l.some(function (x) { return !x.titre; })) { toast('Chaque information doit avoir un titre'); return; }
    var seen = {}; l.forEach(function (x) { var base = x.id || 'c-' + (slug(x.titre, 20) || 'info'), id = base, n = 2; while (seen[id]) id = base + '-' + n++; x.id = id; seen[id] = 1; });
    var c = featCfg(); c.facChamps = l; FCH.d = null; featChanged(c); toast('Informations de facture enregistrées : publication pour les caisses');
  }
  render();
});
/* Factures (Gestion d'événement) : données du client selon les champs choisis */
function faChampsHtml(f) { return '<div class="fainfo"><div>' + f.champs.map(function (c, i) { var v = c.valeur ? esc(c.valeur) : '<span class="faint">—</span>'; return i ? esc(c.titre) + ' : ' + v : '<strong>' + v + '</strong> <span class="faint">(' + esc(c.titre) + ')</span>'; }).join('<br>') + '</div></div>'; }
function faChampsTxt(f) { return Array.isArray(f.champs) ? f.champs.filter(function (c) { return ['societe', 'adresse', 'tva', 'email'].indexOf(c.id) < 0; }).map(function (c) { return c.titre + ' : ' + (c.valeur || ''); }).join(' ; ') : ''; }

/* =============== v38 : Gestion d'événement › Entrées (types d'entrée et prix) =============== */
function ENTV() { return MOD === 'sapin' && SUB.sapin === 'entrees'; }
function entRow(k, ci, p, pi, n) {
  return '<tr class="' + (p.actif ? '' : 'off') + '"><td><input type="text" id="lib-' + esc(p.id) + '" aria-label="Type d’entrée" placeholder="Ex. Entrée, Étudiant, Table VIP" data-cf="p.libelle" data-ci="' + ci + '" data-pi="' + pi + '" value="' + esc(p.libelle) + '"></td>' +
    '<td><select class="featsel" style="margin:0" aria-label="Compte" data-cf="p.compte" data-ci="' + ci + '" data-pi="' + pi + '"><option value="personne"' + (p.compte !== 'table' ? ' selected' : '') + '>1 personne</option><option value="table"' + (p.compte === 'table' ? ' selected' : '') + '>1 table</option></select></td>' +
    '<td class="r"><input type="text" inputmode="decimal" class="price num" id="prix-' + esc(p.id) + '" aria-label="Prix en euros" data-cf="p.prix" data-ci="' + ci + '" data-pi="' + pi + '" value="' + (isNaN(p.prix) ? '' : String(p.prix).replace('.', ',')) + '"></td>' +
    '<td class="c"><input type="checkbox" aria-label="Visible en caisse" data-cf="p.actif" data-ci="' + ci + '" data-pi="' + pi + '"' + (p.actif ? ' checked' : '') + '></td>' +
    '<td class="r ord"><button data-c="pUp" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Monter"' + (pi ? '' : ' disabled') + '>↑</button><button data-c="pDown" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Descendre"' + (pi < n - 1 ? '' : ' disabled') + '>↓</button><button class="x" data-c="pDel" data-ci="' + ci + '" data-pi="' + pi + '" aria-label="Supprimer">✕</button></td></tr>';
}
function vEntreesEd() {
  var d = CAT.data, l = [];
  d.categories.forEach(function (k, ci) { if (k.entrees === true) l.push([k, ci]); });
  var h = '<section><h3>Entrées</h3><p class="lead">Types d’entrée vendus sur la caisse (tuile <strong>Entrées</strong> de la page d’accueil) et leur prix. Chaque type compte une personne ou une table ; une entrée à 0 € compte un invité. Ils sont publiés avec le catalogue (bouton Publier ci-dessus).</p>' +
    (FEAT('preventes') ? '<p class="hint">Préventes : format des QR codes et liste des billets vendus dans Gestion d’événement › Préventes.</p>' : '') + '</section>';
  if (!l.length) return h + '<section><p class="empty">Aucun type d’entrée pour l’instant.</p><button class="btn" data-c="entInit">+ Ajouter un type d’entrée</button></section>';
  return h + l.map(function (x) {
    var k = x[0], ci = x[1];
    return '<section class="catsec' + (k.actif ? '' : ' off') + '">' + (l.length > 1 ? '<div class="cathead"><input type="text" class="cname" aria-label="Nom du groupe d’entrées" data-cf="c.nom" data-ci="' + ci + '" value="' + esc(k.nom) + '"></div>' : '') +
      '<div class="scroll"><table class="ptab"><thead><tr><th>Type d’entrée</th><th>Compte</th><th class="r">Prix (€)</th><th class="c">Visible</th><th></th></tr></thead><tbody>' +
      (k.produits.map(function (p, pi) { return entRow(k, ci, p, pi, k.produits.length); }).join('') || '<tr><td colspan="5" class="empty">Aucun type d’entrée.</td></tr>') + '</tbody></table></div>' +
      '<button class="btn" data-c="pAdd" data-ci="' + ci + '">+ Ajouter un type d’entrée</button></section>';
  }).join('');
}
function entInit(d) {
  var t = {}; d.categories.forEach(function (x) { t[x.id] = 1; });
  var cid = t.entrees ? uid('entrees', t) : 'entrees', pid = uid('entree-', allProductIds());
  d.categories.unshift({ id: cid, nom: 'Entrées', ordre: 0, actif: true, entrees: true, prefixe: false, produits: [{ id: pid, libelle: 'Entrée', prix: NaN, ordre: 1, actif: true, compte: 'personne' }] });
  return pid;
}

function catInput(el) {
  var f = el.getAttribute('data-cf'), ci = +el.getAttribute('data-ci'), pi = +el.getAttribute('data-pi'), i = +el.getAttribute('data-i'), d = CAT.data, val = el.type === 'checkbox' ? el.checked : el.value;
  if (soJetInput(f, el, d)) { catSoftRefresh(); return; }
  if (f === 'pdv.nom') d.pointsDeVente[i].nom = val;
  else if (f === 'pdv.actif') d.pointsDeVente[i].actif = val;
  else if (f === 'c.nom') d.categories[ci].nom = val;
  else if (f === 'c.actif') { d.categories[ci].actif = val; el.closest('.catsec').classList.toggle('off', !val); }
  else if (f === 'c.prefixe') { if (val) delete d.categories[ci].prefixe; else d.categories[ci].prefixe = false; }
  else if (f === 'p.libelle') d.categories[ci].produits[pi].libelle = val;
  else if (f === 'p.prix') d.categories[ci].produits[pi].prix = parsePrice(val);
  else if (f === 'p.cases') { var pp = d.categories[ci].produits[pi], cv = parsePrice(val); pp.cases = cv; var eq = document.getElementById('eq-' + pp.id); if (eq) eq.textContent = prixCase(d) && cv > 0 ? money(cv * prixCase(d)) : '—'; }
  else if (f === 'p.format') d.categories[ci].produits[pi].format = val;
  else if (f === 'e.libelle') d.entrees[i].libelle = val;
  else if (f === 'e.prix') d.entrees[i].prix = parsePrice(val);
  else if (f === 'e.actif') { d.entrees[i].actif = val; el.closest('tr').classList.toggle('off', !val); }
  else if (f === 'so.nom') d.soiree = val;
  else if (f === 'so.prixCase' || f === 'so.casesParCarte') {
    d.tickets[f === 'so.prixCase' ? 'prixCase' : 'casesParCarte'] = parsePrice(val);
    var pcx = prixCase(d), sc = document.getElementById('soCarte'), sca = document.getElementById('soCase'); if (sca) sca.textContent = pcx ? money(pcx) : '—'; if (sc) sc.textContent = 'Une carte de tickets vaut ' + (pcx && +d.tickets.casesParCarte ? money(pcx * d.tickets.casesParCarte) : '—') + '.';
    d.categories.forEach(function (k) { k.produits.forEach(function (p) { var q = document.getElementById('eq-' + p.id); if (q) q.textContent = pcx && p.cases > 0 ? money(p.cases * pcx) : '—'; }); });
  }
  else if (f === 'p.actif') { d.categories[ci].produits[pi].actif = val; el.closest('tr').classList.toggle('off', !val); }
  catSoftRefresh();
}
function catImport(file) {
  var rd = new FileReader();
  rd.onload = function () {
    try { var c = normalizeCat(JSON.parse(rd.result)), want = repoById(CAT.repo);
      if (c.format !== want.format) { var other = REPOS.filter(function (x) { return x.format === c.format; })[0]; throw new Error('ce catalogue est celui de la ' + (other ? other.nom : 'caisse « ' + c.format + ' »') + ', pas de la ' + want.nom + '. Choisissez la bonne caisse avant d\u2019importer.'); }
      CAT.data = c; CAT.source = 'fichier'; CAT.confirm = null; CAT.msg = { t: 'Catalogue « ' + esc(file.name) + ' » (version ' + c.version + ') chargé. Il n’est pas encore publié.' }; saveDraft(); render(); }
    catch (e) { CAT.msg = { err: true, t: esc(file.name) + ' : ' + esc(e instanceof SyntaxError ? 'fichier illisible (JSON invalide).' : e.message) }; render(); }
  };
  rd.readAsText(file);
}
function catHomeStatus() {
  if (!CAT.data) return 'Modifier les produits et publier';
  return repoById(CAT.repo).nom + ' · ' + (dirty() ? 'modifications non publiées' : CAT.base ? 'version ' + CAT.base.version + ' en ligne' : 'exemple');
}

/* ================= Paramètres ================= */
var PAR = { msg: null, busy: false, out: null, tests: null };
function renderParametres() {
  var P = SUB.parametres || 'apparence';
  document.getElementById('mod').innerHTML = '<div style="height:18px"></div><main>' + (P === 'apparence' ? vApparence('app') : P === 'ticket' ? vApparence('ticket') : P === 'fonctionnalites' ? vFeatures() : P === 'profils' ? vProfils() : P === 'factures' ? vFacChamps() : vSecuriteHead() +
    vConnexion()) +
    '</main>' + vToast();
}
function vTests() {
  if (!PAR.tests) return '';
  return '<ul class="plan tests">' + PAR.tests.map(function (t) { return '<li><strong>' + esc(t.nom) + '</strong> : ' + t.t + '</li>'; }).join('') + '</ul>';
}
function testRepos() {
  var tokens = getTokens(); PAR.busy = true; PAR.tests = null; render();
  var repos = REPOS.concat([{ id: DATA_REPO, nom: 'Données du stock (' + DATA_REPO.split('/')[1] + ')' }, { id: SALES_REPO, nom: 'Ventes des caisses (' + SALES_REPO.split('/')[1] + ' : Bilan et stock)' }]);
  Promise.all(repos.map(function (r) {
    return Promise.all(tokens.map(function (t, ti) {
      return ghFetch('/repos/' + r.id, { exact: true }, t).then(function (j) { return { ti: ti, ok: true, push: !!(j.permissions && j.permissions.push) }; }, function (e) { return { ti: ti, ok: false, e: e }; });
    })).then(function (res) {
      var best = res.filter(function (x) { return x.ok && (r.lecture || x.push); })[0] || res.filter(function (x) { return x.ok; })[0], tag = tokens.length > 1 && best ? ' <span class="faint">(' + esc(tokenName(best.ti)) + ')</span>' : '';
      if (!best) return { id: r.id, nom: r.nom, t: '<span class="bad">' + ghErrText(res[0] && res[0].e, 'd\u2019accéder') + '</span>' };
      return { id: r.id, ti: best.ti, nom: r.nom, t: (r.lecture ? '<span class="good">lecture autorisée</span>' : best.push ? '<span class="good">écriture autorisée</span>' : '<span class="bad">lecture seule : impossible d\u2019enregistrer</span>') + tag };
    });
  })).then(function (res) {
    var map = {}; res.forEach(function (x) { if (x.ti != null) map[x.id] = x.ti; }); lsSet(MAP_KEY, JSON.stringify(map));
    PAR.busy = false; PAR.tests = res; render();
  });
}
function parSubmit(form) {
  var kind = form.getAttribute('data-p-form');
  if (kind === 'unlock') {
    var pass = document.getElementById('pp').value; PAR.busy = true; PAR.msg = null; render();
    var cles = allCles();
    Promise.all(cles.map(function (c) { return decryptToken(c, pass).then(function (t) { return t; }, function () { return null; }); })).then(function (toks) {
      var ok = [], names = []; toks.forEach(function (t, i) { if (t && ok.indexOf(t) < 0) { ok.push(t); names.push(cleLabel(cles[i], i)); } });
      PAR.busy = false;
      if (!ok.length) { PAR.msg = { err: true, t: 'Phrase de passe incorrecte. Vérifiez les mots et leur ordre.' }; render(); var f = document.getElementById('pp'); if (f) f.focus(); return; }
      setTokens(ok, names);
      PAR.msg = { ok: true, t: 'Appareil déverrouillé' + (ok.length > 1 ? ' (' + ok.length + ' jetons)' : '') + (ok.length < cles.length ? '. ' + (cles.length - ok.length) + ' clé(s) n\u2019ont pas été ouvertes avec cette phrase.' : '.') };
      testRepos();
    });
  } else if (kind === 'prep') {
    var cnom = (document.getElementById('cleNom').value || '').trim().slice(0, 40), tok = document.getElementById('tok').value.trim(), p1 = document.getElementById('np1').value, p2 = document.getElementById('np2').value, also = document.getElementById('alsoUnlock').checked;
    if (!cnom) { PAR.msg = { err: true, t: 'Donnez un nom à la clé pour pouvoir la reconnaître.' }; render(); return; }
    if (!/^(github_pat_|ghp_)[A-Za-z0-9_]{20,}$/.test(tok)) { PAR.msg = { err: true, t: 'Le jeton ne ressemble pas à un jeton GitHub (il commence par « github_pat_ »).' }; render(); return; }
    if (!passStrength(p1).ok) { PAR.msg = { err: true, t: 'Phrase de passe trop courte : au moins 20 caractères.' }; render(); return; }
    if (normPass(p1) !== normPass(p2)) { PAR.msg = { err: true, t: 'Les deux phrases de passe sont différentes.' }; render(); return; }
    PAR.busy = true; PAR.msg = null; render();
    var first = getCle();
    (first ? decryptToken(first, p1).then(function (t) { return t; }, function () { return false; }) : Promise.resolve(null)).then(function (chk) {
      if (chk === false) { PAR.busy = false; PAR.msg = { err: true, t: 'Utilisez la même phrase de passe que la clé déjà installée : ainsi un seul déverrouillage ouvre tous les jetons.' }; render(); return; }
      if (chk && chk === tok) { PAR.busy = false; PAR.msg = { err: true, t: 'Ce jeton est déjà dans la clé installée : rien à ajouter. Pour donner accès à un nouveau dépôt, modifiez simplement ce jeton sur le serveur (Edit).' }; render(); return; }
      return encryptToken(tok, p1).then(function (blob) {
        blob.nom = cnom;
        var list = localCles(); list.push(blob); lsSet(LOCAL_CLE_KEY, JSON.stringify(list)); PAR.out = JSON.stringify(blob);
        if (also) addToken(tok, cnom);
        PAR.busy = false; PAR.msg = { ok: true, t: 'Clé « ' + esc(cnom) + ' » chiffrée et ajoutée. Envoyez-la à Claude pour l\u2019installer dans l\u2019app' + (also ? ' ; cet appareil peut déjà l\u2019utiliser.' : '.') };
        render(); if (also) testRepos();
      });
    }).catch(function (e) { PAR.busy = false; PAR.msg = { err: true, t: 'Chiffrement impossible sur ce navigateur (' + esc(e && e.message || e) + ').' }; render(); });
  }
}
/* ---------- Paramètres › Apparence : theme.json publié à côté de catalogue.json, lu par toutes les caisses ---------- */
var TH_PUB = { busy: false, timer: null };
function thDraft() { var o = themeCopy(); return JSON.parse(JSON.stringify(o.t || {})); }
function thSet(path, v) {
  var o = themeCopy(), t = JSON.parse(JSON.stringify(o.t || {})), k = path.split('.');
  if (k[0] === 'ticket' && (k[1] === 'adr1' || k[1] === 'adr2')) { t.ticket = t.ticket || {}; var ad = (t.ticket.adresse || []).slice(); ad[k[1] === 'adr1' ? 0 : 1] = v; t.ticket.adresse = [ad[0] || '', ad[1] || '']; }
  else { var cur = t; for (var i = 0; i < k.length - 1; i++) { if (!cur[k[i]] || typeof cur[k[i]] !== 'object') cur[k[i]] = {}; cur = cur[k[i]]; } if (v === '' || v == null) delete cur[k[k.length - 1]]; else cur[k[k.length - 1]] = v; }
  if (['couleur', 'accent', 'fond', 'barre', 'tuile', 'police', 'policeTitres', 'forme', 'ombre'].indexOf(k[0]) >= 0) delete t.modele;
  themeSaveCopy({ t: t, version: o.version, publieLe: o.publieLe, pending: true, err: null }); themeApply(); thRefresh(); clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 1200); }
function thModele(id) {
  var m = TH_MODELES.filter(function (x) { return x.id === id; })[0]; if (!m) return; var o = themeCopy(), t = JSON.parse(JSON.stringify(o.t || {}));
  ['couleur', 'accent', 'fond', 'barre', 'tuile', 'police', 'policeTitres', 'forme', 'ombre'].forEach(function (k) { if (m[k] === '' ) delete t[k]; else t[k] = m[k]; }); t.modele = m.id;
  themeSaveCopy({ t: t, version: o.version, publieLe: o.publieLe, pending: true, err: null }); themeApply(); render(); clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 800);
}
function thRefresh() { var p = document.getElementById('apPrev'); if (p) p.innerHTML = vApPreview(); if (typeof apRefresh2 === 'function') apRefresh2(); var st = document.getElementById('apStatus'); if (st) st.innerHTML = thStatus(); var br = document.querySelector('.shell .brand'); if (br) { var im = br.querySelector('img'); if (im) im.src = CLIENT.logoClient || themeLogo('square'); var sp = br.querySelector('.name span'); if (sp && !CLIENT.nomClient) sp.textContent = themeGet().nom; } }
function thPublish() {
  if (TH_PUB.busy) { clearTimeout(TH_PUB.timer); TH_PUB.timer = setTimeout(thPublish, 800); return; }
  var o = themeCopy(); if (!o.pending) return;
  TH_PUB.busy = true; thRefresh();
  var url = '/repos/' + DEPOT_CAISSE + '/contents/theme.json', snap = JSON.stringify(o.t || {});
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, o.version || 0) + 1, file = themeFile(o.t || {}, v), body = { message: 'Apparence v' + v + ' (Admin)', content: utf8b64(JSON.stringify(file, null, 1)) };
      if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return file; });
    })
    .then(function (file) {
      TH_PUB.busy = false; var n = themeCopy(), again = JSON.stringify(n.t || {}) !== snap;
      themeSaveCopy({ t: n.t, version: file.version, publieLe: file.majLe, pending: again, err: null }); thRefresh(); if (again) thPublish();
    }, function (e) { TH_PUB.busy = false; var n = themeCopy(); n.err = e && e.status === 0 ? 'Pas de réseau' : 'Erreur ' + (e && e.status || ''); themeSaveCopy(n); thRefresh(); });
}
function thSync() {
  var o = themeCopy(); if (o.pending) { thPublish(); return; }
  ghFetch('/repos/' + DEPOT_CAISSE + '/contents/theme.json', {}, getToken()).then(function (j) {
    var f = JSON.parse(b64utf8(j.content)), cur = themeCopy();
    if (f.format === THEME_FMT && !cur.pending && +f.version > (cur.version || 0)) { themeSaveCopy({ t: f.apparence || {}, version: +f.version, publieLe: f.majLe }); themeApply(); render(); }
  }, function () {});
}
window.addEventListener('online', function () { if (themeCopy().pending) thPublish(); });
setTimeout(thSync, 350);
function thStatus() {
  var o = themeCopy();
  if (TH_PUB.busy) return '<span class="faint">Publication…</span>';
  if (o.pending) return '<span class="warnt">Pas encore publié' + (o.err ? ' (' + esc(o.err) + ')' : '') + '</span> <button class="btn sm" data-p="thPub">Publier maintenant</button>';
  if (o.version) return '<span class="okt">Publié pour les caisses · version ' + o.version + (o.publieLe ? ' du ' + new Date(o.publieLe).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '') + '</span>';
  return '<span class="faint">Apparence par défaut (rien de publié)</span>';
}
/* QR code de l'aperçu du ticket (qrcode-generator 1.4.4, licence MIT, repris de la Caisse) */
function thQrImg(txt) { try { var q = qrcode(0, 'M'); qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; q.addData(txt); q.make(); return '<img src="' + q.createDataURL(3, 2) + '" alt="QR" style="width:96px;height:96px;image-rendering:pixelated;margin:6px 0">'; } catch (e) { return '<span class="aptk-qr">QR</span>'; } }
function vApPreview(part) {
  part = part || (SUB.parametres === 'ticket' ? 'ticket' : 'app');
  var t = themeGet(), tk = t.ticket;
  if (part === 'app' && SOIREE) {
    var so = themeSoiree(), bgs = so.fond, sf = thMix(bgs, '#ffffff', .06), F2 = TH_FONTS[t.police].css, FT2 = TH_FONTS[t.policeTitres].css;
    return '<div class="apapp" style="font-family:' + F2 + ';background:' + bgs + (t.fondImage ? ';background-image:linear-gradient(rgba(0,0,0,' + t.voile / 100 + '),rgba(0,0,0,' + t.voile / 100 + ')),url(' + t.fondImage + ');background-size:cover' : '') + ';color:#EEF2F7;display:flex;flex-direction:column;gap:10px;align-items:center">' +
      '<img src="' + themeLogo('dark') + '" alt="" style="max-height:44px;max-width:80%;object-fit:contain">' +
      [['Entrées', so.entrees, '0 entrée ce soir'], ['Tickets', so.tickets, '0 case vendue'], ['Boissons', so.boissons, '0 commande']].map(function (x) { return '<div style="width:100%;box-sizing:border-box;background:' + sf + ';border:1px solid ' + thMix(bgs, '#ffffff', .15) + ';border-left:5px solid ' + x[1] + ';border-radius:12px;padding:10px 12px"><b style="font-family:' + FT2 + ';font-size:16px">' + x[0] + '</b><div style="color:' + x[1] + ';font-weight:700;font-size:13px">' + x[2] + '</div></div>'; }).join('') +
      '<span class="apb" style="display:block;width:100%;box-sizing:border-box;text-align:center;background:' + so.boissons + ';color:' + thInk(so.boissons) + '">Encaisser (Boissons)</span></div>';
  }
  if (part === 'app') {
    var F = TH_FONTS[t.police].css, FT = TH_FONTS[t.policeTitres].css, rad = t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '999px' : '10px', trad = t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '20px' : '12px';
    var dk = t.mode === 'sombre', sh = t.ombre ? 'box-shadow:0 4px 14px rgba(0,0,0,.12);' : '', bar = t.barre || (dk ? '#131A22' : '#ffffff'), fond = dk ? (t.sombre.fond || '#0B0F14') : (t.fond || '#F5F7FA'), tuile = dk ? thMix(fond, '#ffffff', .06) : (t.tuile || '#ffffff');
    var cats = (thCatList()[0] || { id: '', nom: 'Boissons', produits: [{ id: '', libelle: 'Article', prix: 2.5 }] }), cc = themeCatStyle(cats.id) || t.couleur, pr = (cats.produits || [])[0] || { libelle: 'Article', prix: 2.5 }, ph = pr.id ? thPhotoGet(pr.id) : '';
    return '<div class="apapp" style="font-family:' + F + ';background:' + fond + (t.fondImage ? ';background-image:linear-gradient(rgba(255,255,255,' + t.voile / 100 + '),rgba(255,255,255,' + t.voile / 100 + ')),url(' + t.fondImage + ');background-size:cover' : '') + '">' +
      '<div class="apbar" style="background:' + bar + ';border-color:' + t.couleur + '"><img src="' + themeLogo('text') + '" alt=""></div>' +
      '<div class="apbtns"><span class="apb" style="background:' + cc + ';color:' + thInk(cc) + ';border-radius:' + rad + ';font-family:' + FT + '">' + esc(themeCatEmoji(cats.id) + cats.nom) + '</span><span class="apb ghost" style="border-color:' + t.couleur + ';color:' + t.couleur + ';border-radius:' + rad + '">Historique</span></div>' +
      '<div class="aptile" style="color:' + thInk(tuile) + ';background:' + tuile + ';border-radius:' + trad + ';' + sh + 'border-top:5px solid ' + cc + '">' + (ph ? '<img src="' + ph + '" alt="">' : '') + '<b style="font-family:' + FT + '">' + esc(pr.libelle) + '</b><span style="color:' + t.couleur + '">' + (Number(pr.prix) || 0).toFixed(2).replace('.', ',') + ' €</span></div>' +
      '<span class="apb" style="display:block;text-align:center;background:' + t.couleur + ';color:' + thInk(t.couleur) + ';border-radius:' + rad + ';margin-top:12px;font-family:' + FT + '">Encaisser</span></div>';
  }
  var W = tk.papier === '58' ? 32 : 48, sep = Array(W + 1).join(tk.separateur), al = tk.entete === 'gauche' ? 'left' : 'center', AF = tk.afficher, lw = { petit: 45, moyen: 66, grand: 88 }[tk.logoTaille];
  function row(a, b, cls) { return '<div class="aptk-row' + (cls ? ' ' + cls : '') + '"><span>' + esc(a) + '</span><span>' + esc(b) + '</span></div>'; }
  var lines = [tk.activite].concat(tk.adresse, [tk.telephone, tk.email, tk.tva ? 'TVA ' + tk.tva : '', tk.site]).filter(Boolean);
  return '<div class="aptk" style="max-width:' + (W === 32 ? 220 : 310) + 'px">' +
    '<div style="text-align:' + al + '">' + (tk.logoTaille !== 'aucun' ? '<img src="' + themeLogo('ticket') + '" alt="" style="width:' + lw + '%;filter:grayscale(1) contrast(1.6)">' : '') +
    (tk.logoTaille === 'aucun' || tk.nomGrand ? '<div class="aptk-big">' + esc(t.nom) + '</div>' : '') + lines.map(function (l) { return '<div>' + esc(l) + '</div>'; }).join('') +
    (tk.messageEntete ? '<div style="margin-top:6px"><b>' + esc(tk.messageEntete) + '</b></div>' : '') + '</div><br>' +
    (AF.numero || AF.date ? row(AF.numero ? 'Ticket n° 0042' : '', AF.date ? new Date().toLocaleDateString('fr-BE') + ' 14:32' : '') : '') + (AF.pdv ? '<div style="text-align:left">Point de vente : Stand</div>' : '') +
    '<div class="aptk-sep">' + Array(W + 1).join('=') + '</div>' + row('Article A', '5,00') + row('2 x Article B', '7,00') + '<div class="aptk-sep">' + sep + '</div>' +
    row('TOTAL', '12,00 EUR', 'aptk-tot') + (tk.tauxTVA > 0 ? row('dont TVA ' + String(tk.tauxTVA).replace('.', ',') + ' %', (12 - 12 / (1 + tk.tauxTVA / 100)).toFixed(2).replace('.', ',')) : '') + (AF.nbArticles ? '<div style="text-align:left">3 articles</div>' : '') +
    '<div class="aptk-sep">' + sep + '</div>' + (AF.paiement ? row('Cash', '12,00') : '') + (AF.rendu ? row('Reçu', '20,00') + row('Rendu', '8,00') : '') + '<br>' +
    (themeSaisonActive(tk) || (tk.saison && SUB.parametres === 'ticket') ? '<div><b>' + esc(tk.saison) + '</b>' + (themeSaisonActive(tk) ? '' : ' <span class="faint">(hors période)</span>') + '</div>' : '') +
    (tk.merci ? '<div><b>' + esc(tk.merci) + '</b></div>' : '') + (tk.message ? '<div style="margin-top:6px">' + esc(tk.message) + '</div>' : '') + (tk.qr ? '<div>' + thQrImg(tk.qr) + '</div>' + (tk.qrTexte ? '<div>' + esc(tk.qrTexte) + '</div>' : '') : '') +
    (tk.mention ? '<div class="faint">' + esc(tk.mention) + '</div>' : '') + '</div>';
}
/* Catégories et articles du catalogue publié (couleurs, emojis, photos) */
function thCatList() {
  /* mode GitHub : toujours le dépôt de l'app */
  var list = (typeof CAT !== 'undefined' && CAT && CAT.repo === DEPOT_CAISSE && CAT.data && CAT.data.categories) ? CAT.data.categories : (TH_CATS || []);
  return list.filter(function (k) { return k.actif !== false; });
}
var TH_CATS = null;
var TH_CATS_AT = 0;
/* catalogue publié relu dans le dépôt (au plus toutes les 20 s, et à chaque « Actualiser ») */
function thLoadCats(force) { if ((!force && TH_CATS && Date.now() - TH_CATS_AT < 20000)) return; TH_CATS_AT = Date.now(); if (!TH_CATS) TH_CATS = []; ghGetCatalogue(DEPOT_CAISSE, getToken()).then(function (r) { TH_CATS = r.json && r.json.categories ? r.json.categories : []; if (MOD === 'parametres') render(); }, function () {}); }
var TH_EMO = null, TH_EMOJIS = [
  ['Boissons', '☕ 🍵 🧃 🥤 🧋 🍺 🍻 🍷 🥂 🍾 🍸 🍹 🥃 🧉 💧 🥛'],
  ['Nourriture', '🍔 🍟 🌭 🍕 🥪 🌮 🥙 🥗 🍝 🍜 🍲 🍛 🍗 🍖 🥩 🧀 🥚 🥐 🥖 🍞 🥨 🧇 🥞 🍳'],
  ['Sucré et fruits', '🍦 🍨 🍧 🍰 🎂 🧁 🍩 🍪 🍫 🍬 🍭 🍮 🍯 🍓 🍎 🍐 🍊 🍋 🍌 🍇 🍉 🍒 🥝 🍍'],
  ['Fêtes et événements', '🎄 🎅 🤶 🎁 🎉 🎊 🎈 🎃 👻 🕯️ ⭐ ❄️ ☃️ 🔥 🎟️ 🎫 🎶 🎵 🎤 🎸 🏆 🥇'],
  ['Boutique', '👕 👚 👗 👖 🧥 🧣 🧤 👟 🧢 👜 🎒 🧸 🪀 📚 ✏️ 🖼️ 🧴 🧼 🕶️ ⌚ 💍'],
  ['Nature et jardin', '🌲 🎋 🌳 🌴 🪴 🌵 💐 🌹 🌷 🌻 🌼 🍀 🍁 🍄 🪵 🌿'],
  ['Services', '🚚 📦 🛒 🛠️ 🔧 🧹 ✂️ 💇 🚗 🅿️ 🏷️ 💳 🧾 📅 ⏰ ♻️ ℹ️'],
  ['Symboles', '✅ ⭐ ❤️ 🧡 💛 💚 💙 💜 🖤 🤍 🟢 🔴 🟡 🔵 🟣 ⚫ 🔶 🔷 ➕ 💯']
];
function vEmoGrid(cid, cur) {
  return '<div class="apemogrid">' + TH_EMOJIS.map(function (g) { return '<div class="apemog"><small>' + esc(g[0]) + '</small><div>' + g[1].split(' ').map(function (e) { return '<button class="' + (e === cur ? 'on' : '') + '" data-p="emoPick" data-cat="' + esc(cid) + '" data-v="' + e + '">' + e + '</button>'; }).join('') + '</div></div>'; }).join('') +
    '<div class="row" style="gap:8px;margin-top:8px"><button class="btn sm" data-p="emoPick" data-cat="' + esc(cid) + '" data-v="">Aucune icône</button><button class="btn sm" data-p="emoOpen" data-v="">Fermer</button></div></div>';
}
function vApparenceV7(part) {
  var t = themeGet(), d = themeCopy().t || {}, tk = (d.ticket || {}), ad = tk.adresse || [], TT = t.ticket;
  function fld(lab, path, val, ph, type, extra) { return '<label class="fl">' + lab + '</label><input type="' + (type || 'text') + '" data-ap="' + path + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + '>'; }
  function sel(lab, path, val, opts) { return '<label class="fl">' + lab + '</label><select data-ap="' + path + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function chk(lab, path, on) { return '<label class="tog"><input type="checkbox" data-ap="' + path + '"' + (on ? ' checked' : '') + '>' + esc(lab) + '</label>'; }
  function clr(lab, path, val, def) { return '<div><label class="fl">' + lab + '</label><div class="aprow" style="gap:6px;flex-wrap:nowrap"><input type="color" data-ap="' + path + '" value="' + (val || def) + '">' + (val ? '<button class="btn sm" data-p="thClr" data-v="' + path + '" title="Revenir à l’automatique">auto</button>' : '<span class="faint">auto</span>') + '</div></div>'; }
  function img(lab, id, has, del, hint) { return '<label class="fl">' + lab + '</label><div class="aprow"><input type="file" id="' + id + '" accept="image/*">' + (has ? '<button class="btn sm danger" data-p="' + del + '">Retirer</button>' : '') + '</div>' + (hint ? '<p class="hint">' + hint + '</p>' : ''); }
  function h(x) { return '<h4 class="aph">' + x + '</h4>'; }
  var fonts = Object.keys(TH_FONTS).map(function (k) { return [k, TH_FONTS[k].nom]; }), form;
  if (part === 'ticket') {
    form = h('Logo et en-tête') + img('Logo du ticket', 'apLogoTk', !!TT.logo, 'thLogoTkDel', 'Sans logo propre : celui de l’app, imprimé en noir et blanc. Préférez un logo noir sur fond blanc, bien contrasté.') +
      '<div class="aprow"><div>' + sel('Taille du logo', 'ticket.logoTaille', TT.logoTaille, [['aucun', 'Pas de logo'], ['petit', 'Petit'], ['moyen', 'Moyen'], ['grand', 'Grand']]) + '</div><div>' + sel('En-tête', 'ticket.entete', TT.entete, [['centre', 'Centré'], ['gauche', 'À gauche']]) + '</div></div>' +
      chk('Nom du commerce en grand sous le logo', 'ticket.nomGrand', TT.nomGrand) +
      h('Coordonnées') + fld('Activité (sous le logo)', 'ticket.activite', tk.activite, 'Ex. Boulangerie, Food truck…') +
      fld('Adresse, ligne 1', 'ticket.adr1', ad[0], 'Rue…') + fld('Adresse, ligne 2', 'ticket.adr2', ad[1], 'Code postal et commune') +
      '<div class="aprow"><div>' + fld('Téléphone', 'ticket.telephone', tk.telephone) + '</div><div>' + fld('E-mail', 'ticket.email', tk.email) + '</div></div>' +
      '<div class="aprow"><div>' + fld('N° de TVA', 'ticket.tva', tk.tva, 'BE 0000.000.000') + '</div><div>' + fld('Site', 'ticket.site', tk.site) + '</div></div>' +
      h('Contenu') + '<div class="apchk">' + chk('N° de ticket', 'ticket.afficher.numero', TT.afficher.numero) + chk('Date et heure', 'ticket.afficher.date', TT.afficher.date) + chk('Point de vente', 'ticket.afficher.pdv', TT.afficher.pdv) +
      chk('Nombre d’articles', 'ticket.afficher.nbArticles', TT.afficher.nbArticles) + chk('Mode de paiement', 'ticket.afficher.paiement', TT.afficher.paiement) + chk('Montant reçu et rendu', 'ticket.afficher.rendu', TT.afficher.rendu) + '</div>' +
      '<div class="aprow"><div>' + fld('TVA incluse (%)', 'ticket.tauxTVA', tk.tauxTVA || '', '0 = ne pas afficher', 'number', ' min="0" max="30" step="0.5"') + '</div><div>' + sel('Séparateurs', 'ticket.separateur', TT.separateur, [['-', '- - - tirets'], ['.', '. . . points'], ['=', '= = = doubles'], ['*', '* * * étoiles'], ['~', '~ ~ ~ vagues']]) + '</div></div>' +
      h('Messages') + fld('Message d’en-tête', 'ticket.messageEntete', tk.messageEntete, 'Ex. Bienvenue chez nous !') +
      fld('Message de fin', 'ticket.merci', tk.merci != null ? tk.merci : THEME_DEF.ticket.merci) +
      fld('Message (bas du ticket)', 'ticket.message', tk.message, 'Ex. Suivez-nous sur Facebook') +
      fld('Message saisonnier', 'ticket.saison', tk.saison, 'Ex. Joyeuses fêtes !') +
      '<div class="aprow"><div>' + fld('Du (JJ/MM)', 'ticket.saisonDu', tk.saisonDu, '01/12') + '</div><div>' + fld('Au (JJ/MM)', 'ticket.saisonAu', tk.saisonAu, '31/12') + '</div></div>' +
      fld('Mention', 'ticket.mention', tk.mention != null ? tk.mention : THEME_DEF.ticket.mention) +
      h('QR code') + fld('Lien du QR code', 'ticket.qr', tk.qr, 'Ex. https://g.page/r/… (avis Google), site, Facebook') + fld('Texte sous le QR code', 'ticket.qrTexte', tk.qrTexte, 'Ex. Donnez-nous votre avis !') +
      h('Imprimante') + sel('Largeur du papier', 'ticket.papier', TT.papier, [['80', '80 mm (48 caractères)'], ['58', '58 mm (32 caractères)']]) +
      '<p class="hint">Le QR code est dessiné par l’imprimante (aperçu : un carré « QR »). Le logo et la largeur sont repris par la caisse à sa prochaine relecture de l’apparence.</p>';
  } else {
    var cats = thCatList(), ctr = [];
    if (t.fond && thContrast(t.fond, '#1C2219') < 4.5) ctr.push('le fond est trop foncé pour le texte');
    if (thContrast(t.couleur, '#ffffff') < 3 && thContrast(t.couleur, '#111111') < 3) ctr.push('la couleur principale contraste peu');
    if (t.tuile && t.fond && thContrast(t.tuile, t.fond) < 1.05) ctr.push('tuiles et fond presque identiques');
    form = h('Style') + '<div class="apmode">' + [['clair', '☀︎ Clair', 'Fond clair, texte foncé'], ['sombre', '☾ Sombre', 'Fond sombre, texte clair']].map(function (m) { return '<button class="apmod' + (t.mode === m[0] ? ' on' : '') + '" data-p="thMode" data-v="' + m[0] + '"><b>' + m[1] + '</b><small>' + m[2] + '</small></button>'; }).join('') + '</div><p class="hint">S’applique à l’Admin et à la Caisse de tous les appareils (la Caisse Soirée reste sombre).</p>' +
      h('Modèles') + '<div class="apmods">' + TH_MODELES.map(function (m) {
        return '<button class="apmod' + (t.modele === m.id ? ' on' : '') + '" data-p="thModele" data-v="' + m.id + '" style="font-family:' + TH_FONTS[m.policeTitres].css + '"><span class="sw" style="background:' + (m.barre === '#FFFFFF' ? m.couleur : m.barre) + '"></span><span class="sw" style="background:' + m.couleur + '"></span><span class="sw" style="background:' + m.accent + '"></span><b>' + esc(m.nom) + '</b></button>'; }).join('') + '</div><p class="hint">Un modèle règle couleurs, polices et formes ; le style (clair ou sombre), le logo, le nom, le ticket, les catégories et les photos sont gardés.</p>' +
      h('Identité') + fld('Nom du commerce', 'nom', d.nom, 'Caisse') + img('Logo', 'apLogo', !!t.logo, 'thLogoDel', 'Sans logo : une icône et le nom du commerce. Image redimensionnée sur l’appareil (800 × 300 au plus).') + chk('Afficher le logo sur la page d’accueil', 'logoAccueil', t.logoAccueil) +
      h(SOIREE ? 'Icône de l’onglet de la Caisse Soirée' : 'Icône de l’onglet de la caisse') + '<div class="apmode" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">' + [['defaut', 'Par défaut', '../' + RACINE.replace(/^\.\.\//, '') + 'core/icons/' + (SOIREE ? 'soiree' : 'caisse') + '-192.png'], ['logo', 'Logo de l’app', t.logo || themeLogo('square')]].concat(CLIENT.logoClient ? [['client', 'Logo du client', CLIENT.logoClient]] : []).concat([['image', 'Image au choix', t.ongletImage]]).map(function (o) {
        return '<button class="apmod apong' + (t.onglet === o[0] ? ' on' : '') + '" data-p="thOnglet" data-v="' + o[0] + '">' + (o[2] ? '<img src="' + o[2] + '" alt="">' : '<span class="apph0" style="width:32px;height:32px;font-size:18px">+</span>') + '<b>' + esc(o[1]) + '</b></button>'; }).join('') + '</div>' +
      (t.onglet === 'image' ? img('Image de l’onglet (carrée de préférence)', 'apOnglet', !!t.ongletImage, 'thOngletDel', '') : '') +
      '<p class="hint">Petite image affichée dans l’onglet du navigateur et dans la liste des onglets de la tablette (aussi pour la Caisse Soirée). L’Admin affiche le logo du client, réglé dans le SuperAdmin.</p>' +
      (SOIREE ? h('Couleurs de la Caisse Soirée') + '<div class="aprow">' + clr('Entrées', 'soiree.entrees', t.soiree.entrees, themeSoiree().entrees) + clr('Tickets', 'soiree.tickets', t.soiree.tickets, themeSoiree().tickets) + clr('Boissons', 'soiree.boissons', t.soiree.boissons, themeSoiree().boissons) + clr('Fond', 'soiree.fond', t.soiree.fond, '#0B0F14') + '</div><p class="hint">Chaque partie garde sa couleur : tuile de l’accueil, boutons, panier et encaissement. La Caisse Soirée reste sombre.</p>' : '') +
      h(SOIREE ? 'Couleurs de l’Admin' : 'Couleurs') + '<div class="aprow">' + clr('Principale', 'couleur', d.couleur, t.couleur) + clr('Accent', 'accent', d.accent, t.accent) + clr('Fond', 'fond', t.fond, '#F5F7FA') + clr('Barre du haut', 'barre', t.barre, '#FFFFFF') + clr('Tuiles', 'tuile', t.tuile, '#FFFFFF') + '</div>' +
      (ctr.length ? '<p class="hint warnt">Lisibilité : ' + ctr.join(' ; ') + '.</p>' : '<p class="hint okt">Contrastes lisibles.</p>') +
      h('Polices') + '<div class="aprow"><div>' + sel('Titres', 'policeTitres', t.policeTitres, fonts) + '</div><div>' + sel('Texte', 'police', t.police, fonts) + '</div></div><p class="hint">Polices de l’appareil (aucun téléchargement, fonctionne hors ligne) : le rendu peut varier un peu d’une tablette à l’autre.</p>' +
      h('Formes') + '<div class="aprow"><div>' + sel('Boutons et tuiles', 'forme', t.forme, [['arrondi', 'Arrondis'], ['carre', 'Carrés'], ['pastille', 'Pastilles']]) + '</div><div>' + sel('Densité', 'densite', t.densite, [['normale', 'Normale'], ['compacte', 'Compacte']]) + '</div></div>' + chk('Ombres sous les tuiles et cartes', 'ombre', t.ombre) +
      h('Fonds d’écran') + '<p class="hint">Deux images au choix, réglées séparément : la page d’accueil et l’écran de vente.</p>' +
      img((SOIREE ? 'Page d’accueil de la Caisse Soirée' : 'Page d’accueil de la caisse'), 'apFond', !!t.fondImage, 'thFondDel', '') + (t.fondImage ? '<label class="fl">Voile pour la lisibilité : ' + t.voile + ' %</label><input type="range" min="0" max="85" step="5" data-ap="voile" value="' + t.voile + '">' : '') +
      img((SOIREE ? 'Écrans de vente (Entrées, Tickets, Boissons)' : 'Écran de vente (zone des articles)'), 'apFondCaisse', !!t.fondCaisse, 'thFondCaisseDel', '') + (t.fondCaisse ? '<label class="fl">Voile pour la lisibilité : ' + t.voileCaisse + ' %</label><input type="range" min="0" max="85" step="5" data-ap="voileCaisse" value="' + t.voileCaisse + '">' : '') +
      (t.mode === 'sombre' ? h('Couleurs du thème sombre') + '<div class="aprow">' + clr('Couleur principale', 'sombre.couleur', t.sombre.couleur, thMix(t.couleur, '#ffffff', .45)) + clr('Fond', 'sombre.fond', t.sombre.fond, '#0B0F14') + '</div>' : '') +
      (SOIREE ? '' : h('Catégories') + (cats.length ? '<p class="hint">Couleur (onglet et liseré des tuiles) et icône affichée devant le nom de la catégorie sur la caisse.</p><div class="apcats">' + cats.map(function (k) { var c = t.categories[k.id] || {};
        return '<div class="apcat"><input type="color" data-ap="categories.' + esc(k.id) + '.couleur" value="' + (c.couleur || t.couleur) + '">' + '<button class="apemo' + (c.emoji ? '' : ' vide') + '" data-p="emoOpen" data-v="' + esc(k.id) + '" title="Icône de la catégorie">' + (c.emoji ? esc(c.emoji) : 'Icône') + '</button><span>' + esc(k.nom) + '</span>' + (c.couleur ? '<button class="btn sm" data-p="thClr" data-v="categories.' + esc(k.id) + '.couleur">auto</button>' : '') + '</div>' + (TH_EMO === k.id ? vEmoGrid(k.id, c.emoji) : ''); }).join('') + '</div>' : '<p class="hint">Publiez d’abord un catalogue.</p>') +
      h('Photos des articles') + (cats.length ? '<div class="apphotos">' + cats.map(function (k) { return (k.produits || []).filter(function (p) { return p.actif !== false && !/^(frais-de-)?livraison$/i.test(slug(p.libelle || '')); }).map(function (p) { var ph = thPhotoGet(p.id);
        return '<div class="apph">' + (ph ? '<img src="' + ph + '" alt="">' : '<span class="apph0">+</span>') + '<small>' + esc(p.libelle) + '</small><label class="btn sm">' + (ph ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" data-photo="' + esc(p.id) + '" hidden></label>' + (ph ? '<button class="btn sm danger" data-p="thPhotoDel" data-v="' + esc(p.id) + '">Retirer</button>' : '') + '</div>'; }).join(''); }).join('') + '</div><p class="hint" id="phStatus">' + phStatus() + '</p>' : '<p class="hint">Publiez d’abord un catalogue.</p>'));
  }
  if (part !== 'ticket') thLoadCats();
  return '<section><h3>' + (part === 'ticket' ? 'Apparence du ticket' : 'Apparence de l’app') + '</h3><p class="lead">' + (part === 'ticket' ? 'Logo, coordonnées, contenu et messages du ticket de caisse.' : (SOIREE ? 'Nom, logo, couleurs des trois parties, polices et fond de la Caisse Soirée et de l’Admin.' : 'Nom, couleurs, polices, formes, fond, catégories et photos de l’Admin et de la Caisse.')) + ' Publié dans <span class="mono">theme.json</span>, à côté du catalogue.</p>' +
    '<p class="hint" id="apStatus">' + thStatus() + '</p>' +
    '<div class="apgrid"><div class="apform">' + form + '</div><div class="apprev"><div class="fl">Aperçu</div><div id="apPrev">' + vApPreview(part) + '</div></div></div></section>';
}
document.addEventListener('input', function (e) { var el = e.target; if (el && el.hasAttribute && el.hasAttribute('data-ap')) { var v = el.type === 'checkbox' ? el.checked : el.type === 'number' || el.type === 'range' ? (el.value === '' ? '' : +el.value) : el.value; thSet(el.getAttribute('data-ap'), v); if (el.type === 'range' && el.previousElementSibling) el.previousElementSibling.textContent = 'Voile pour la lisibilité : ' + el.value + ' %'; } });
/* Images : redimensionnées sur l'appareil */
function thImage(file, maxW, maxH, cover, done) {
  var fr = new FileReader(); fr.onload = function () {
    var im = new Image(); im.onload = function () {
      var cv = document.createElement('canvas'), cx = cv.getContext('2d');
      if (cover) { cv.width = maxW; cv.height = maxH; var r = Math.max(maxW / im.width, maxH / im.height), w = im.width * r, h = im.height * r; cx.fillStyle = '#fff'; cx.fillRect(0, 0, maxW, maxH); cx.drawImage(im, (maxW - w) / 2, (maxH - h) / 2, w, h); done(cv.toDataURL('image/jpeg', 0.72)); return; }
      var r2 = Math.min(1, maxW / im.width, maxH / im.height); cv.width = Math.round(im.width * r2); cv.height = Math.round(im.height * r2); cx.drawImage(im, 0, 0, cv.width, cv.height);
      var url = cv.toDataURL('image/png'); if (url.length > 250000) { cx.globalCompositeOperation = 'destination-over'; cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); url = cv.toDataURL('image/jpeg', 0.8); } done(url);
    }; im.onerror = function () { toast('Image illisible'); }; im.src = fr.result;
  }; fr.readAsDataURL(file);
}
document.addEventListener('change', function (e) {
  var el = e.target; if (!el || !el.files || !el.files[0]) return;
  if (el.id === 'apLogo') thImage(el.files[0], 800, 300, false, function (u) { thSet('logo', u); render(); });
  else if (el.id === 'apLogoTk') thImage(el.files[0], 800, 300, false, function (u) { thSet('ticket.logo', u); render(); });
  else if (el.id === 'apOnglet') thImage(el.files[0], 128, 128, false, function (u) { thSet('ongletImage', u); render(); });
  else if (el.id === 'apFond') thImage(el.files[0], 1600, 1000, false, function (u) { thSet('fondImage', u); render(); });
  else if (el.id === 'apFondCaisse') thImage(el.files[0], 1600, 1000, false, function (u) { thSet('fondCaisse', u); render(); });
  else if (el.hasAttribute('data-photo')) { var pid = el.getAttribute('data-photo'); thImage(el.files[0], 240, 240, true, function (u) { thPhotoSet(pid, u); render(); }); }
});
/* Photos : photos.json publié à part, puis photosVersion dans theme.json (les caisses ne relisent les photos que si elle change) */
var PH_PUB = { busy: false, timer: null };
function thPhotoGet(pid) { return ((photosCopy().photos) || {})[pid] || ''; }
function thPhotoSet(pid, url) { var o = photosCopy(), ph = Object.assign({}, o.photos || {}); if (url) ph[pid] = url; else delete ph[pid]; photosSaveCopy({ photos: ph, version: o.version || 0, pending: true }); clearTimeout(PH_PUB.timer); PH_PUB.timer = setTimeout(phPublish, 800); }
function phStatus() { var o = photosCopy(), n = Object.keys(o.photos || {}).length; return n + ' photo' + (n > 1 ? 's' : '') + ' · ' + (PH_PUB.busy ? 'publication…' : o.pending ? '<span class="warnt">pas encore publiées</span> <button class="btn sm" data-p="phPub">Publier</button>' : o.version ? '<span class="okt">publiées (version ' + o.version + ')</span>' : 'aucune publiée'); }
function phPublish() {
  var o = photosCopy(); if (!o.pending || PH_PUB.busy) return; PH_PUB.busy = true; var st = document.getElementById('phStatus'); if (st) st.innerHTML = phStatus();
  var url = '/repos/' + DEPOT_CAISSE + '/contents/photos.json', snap = JSON.stringify(o.photos || {});
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, v: (JSON.parse(b64utf8(j.content)) || {}).version || 0 }; }, function (e) { if (e.status === 404) return { sha: null, v: 0 }; throw e; })
    .then(function (r) { var v = Math.max(r.v, o.version || 0) + 1, body = { message: 'Photos des articles v' + v + ' (Admin)', content: utf8b64(JSON.stringify({ format: 'caisse/photos', formatVersion: 1, version: v, photos: o.photos || {} })) }; if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return v; }); })
    .then(function (v) { PH_PUB.busy = false; var n = photosCopy(), again = JSON.stringify(n.photos || {}) !== snap; photosSaveCopy({ photos: n.photos, version: v, pending: again }); thSet('photosVersion', v); if (again) phPublish(); else if (MOD === 'parametres') { var s2 = document.getElementById('phStatus'); if (s2) s2.innerHTML = phStatus(); } },
      function () { PH_PUB.busy = false; var s3 = document.getElementById('phStatus'); if (s3) s3.innerHTML = phStatus(); });
}
function featDepTxt(it, f) { if (it.id === 'mixte') return 'Nécessite « Cash » et « Bancontact »'; if ((it.id === 'tiroir' || it.id === 'fond') && !featOn(f, 'cash')) return 'Nécessite « Cash »'; return 'Nécessite « ' + esc(FEAT_DEF[it.req].nom) + ' »'; }
/* =============== v40 : Apparence de l'app en trois parties (Général, Page d'accueil, Page de caisse), deux aperçus =============== */
var AP_TAB = 'general';
function apX() {
  var t = themeGet(), d = themeCopy().t || {};
  function fld(lab, path, val, ph) { return '<label class="fl">' + lab + '</label><input type="text" data-ap="' + path + '" value="' + esc(val == null ? '' : val) + '" placeholder="' + esc(ph || '') + '">'; }
  function sel(lab, path, val, opts) { return '<label class="fl">' + lab + '</label><select data-ap="' + path + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function chk(lab, path, on) { return '<label class="tog"><input type="checkbox" data-ap="' + path + '"' + (on ? ' checked' : '') + '>' + esc(lab) + '</label>'; }
  function clr(lab, path, val, def) { return '<div><label class="fl">' + lab + '</label><div class="aprow" style="gap:6px;flex-wrap:nowrap"><input type="color" data-ap="' + path + '" value="' + (val || def) + '">' + (val ? '<button class="btn sm" data-p="thClr" data-v="' + path + '" title="Revenir à l’automatique">auto</button>' : '<span class="faint">auto</span>') + '</div></div>'; }
  function img(lab, id, has, del, hint) { return '<label class="fl">' + lab + '</label><div class="aprow"><input type="file" id="' + id + '" accept="image/*">' + (has ? '<button class="btn sm danger" ' + del + '>Retirer</button>' : '') + '</div>' + (hint ? '<p class="hint">' + hint + '</p>' : ''); }
  function h(x) { return '<h4 class="aph">' + x + '</h4>'; }
  function choix(key, cur, opts) { return '<div class="apmode" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">' + opts.map(function (o) { return '<button class="apmod apong' + (cur === o[0] ? ' on' : '') + '" data-apx="' + key + '" data-v="' + o[0] + '">' + (o[2] ? '<img src="' + o[2] + '" alt="" style="width:100%;height:40px;object-fit:contain">' : '<span class="apph0" style="width:40px;height:40px;font-size:16px">' + (o[0] === 'aucun' ? '∅' : '+') + '</span>') + '<b>' + esc(o[1]) + '</b></button>'; }).join('') + '</div>'; }
  return { t: t, d: d, fld: fld, sel: sel, chk: chk, clr: clr, img: img, h: h, choix: choix };
}
function vApGeneral(X) {
  var t = X.t, d = X.d, h = X.h, fonts = Object.keys(TH_FONTS).map(function (k) { return [k, TH_FONTS[k].nom]; }), ctr = [];
  if (t.fond && thContrast(t.fond, '#1C2219') < 4.5) ctr.push('le fond est trop foncé pour le texte');
  if (thContrast(t.couleur, '#ffffff') < 3 && thContrast(t.couleur, '#111111') < 3) ctr.push('la couleur principale contraste peu');
  if (t.tuile && t.fond && thContrast(t.tuile, t.fond) < 1.05) ctr.push('tuiles et fond presque identiques');
  return h('Style') + '<div class="apmode">' + [['clair', '☀︎ Clair', 'Fond clair, texte foncé'], ['sombre', '☾ Sombre', 'Fond sombre, texte clair']].map(function (m) { return '<button class="apmod' + (t.mode === m[0] ? ' on' : '') + '" data-p="thMode" data-v="' + m[0] + '"><b>' + m[1] + '</b><small>' + m[2] + '</small></button>'; }).join('') + '</div><p class="hint">S’applique à l’Admin et à la caisse de tous les appareils.</p>' +
    h('Modèles') + '<div class="apmods">' + TH_MODELES.map(function (m) {
      return '<button class="apmod' + (t.modele === m.id ? ' on' : '') + '" data-p="thModele" data-v="' + m.id + '" style="font-family:' + TH_FONTS[m.policeTitres].css + '"><span class="sw" style="background:' + (m.barre === '#FFFFFF' ? m.couleur : m.barre) + '"></span><span class="sw" style="background:' + m.couleur + '"></span><span class="sw" style="background:' + m.accent + '"></span><b>' + esc(m.nom) + '</b></button>'; }).join('') + '</div><p class="hint">Un modèle règle couleurs, polices et formes ; le reste est gardé.</p>' +
    h('Identité') + X.fld('Nom du commerce', 'nom', d.nom, 'Caisse') + X.img('Logo de l’app', 'apLogo', !!t.logo, 'data-p="thLogoDel"', 'Utilisé par défaut sur la page d’accueil, dans la barre de la caisse et sur le ticket. Sans logo : une icône et le nom du commerce.') +
    h('Icône de l’onglet') + '<div class="apmode" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">' + [['defaut', 'Par défaut', '../' + RACINE.replace(/^\.\.\//, '') + 'core/icons/caisse-192.png'], ['logo', 'Logo de l’app', t.logo || themeLogo('square')]].concat(CLIENT.logoClient ? [['client', 'Logo du client', CLIENT.logoClient]] : []).concat([['image', 'Image au choix', t.ongletImage]]).map(function (o) {
      return '<button class="apmod apong' + (t.onglet === o[0] ? ' on' : '') + '" data-p="thOnglet" data-v="' + o[0] + '">' + (o[2] ? '<img src="' + o[2] + '" alt="">' : '<span class="apph0" style="width:32px;height:32px;font-size:18px">+</span>') + '<b>' + esc(o[1]) + '</b></button>'; }).join('') + '</div>' +
    (t.onglet === 'image' ? X.img('Image de l’onglet (carrée de préférence)', 'apOnglet', !!t.ongletImage, 'data-p="thOngletDel"', '') : '') +
    h('Couleurs') + '<div class="aprow">' + X.clr('Principale', 'couleur', d.couleur, t.couleur) + X.clr('Accent', 'accent', d.accent, t.accent) + X.clr('Fond', 'fond', t.fond, '#F5F7FA') + X.clr('Barre du haut', 'barre', t.barre, '#FFFFFF') + X.clr('Tuiles', 'tuile', t.tuile, '#FFFFFF') + '</div>' +
    (ctr.length ? '<p class="hint warnt">Lisibilité : ' + ctr.join(' ; ') + '.</p>' : '<p class="hint okt">Contrastes lisibles.</p>') +
    (t.mode === 'sombre' ? h('Couleurs du thème sombre') + '<div class="aprow">' + X.clr('Couleur principale', 'sombre.couleur', t.sombre.couleur, thMix(t.couleur, '#ffffff', .45)) + X.clr('Fond', 'sombre.fond', t.sombre.fond, '#0B0F14') + '</div>' : '') +
    h('Polices') + '<div class="aprow"><div>' + X.sel('Titres', 'policeTitres', t.policeTitres, fonts) + '</div><div>' + X.sel('Texte', 'police', t.police, fonts) + '</div></div><p class="hint">Polices de l’appareil (fonctionne hors ligne) : le rendu peut varier un peu d’une tablette à l’autre.</p>' +
    h('Formes') + '<div class="aprow"><div>' + X.sel('Boutons et tuiles', 'forme', t.forme, [['arrondi', 'Arrondis'], ['carre', 'Carrés'], ['pastille', 'Pastilles']]) + '</div><div>' + X.sel('Densité', 'densite', t.densite, [['normale', 'Normale'], ['compacte', 'Compacte']]) + '</div></div>' + X.chk('Ombres sous les tuiles et cartes', 'ombre', t.ombre);
}
function vApAccueil(X) {
  var t = X.t, h = X.h;
  return h('Logo de la page d’accueil') + X.choix('logoAcc', t.logoAcc, [['app', 'Logo de l’app', themeLogo('full')], ['image', 'Autre logo', t.logoAccImg], ['aucun', 'Pas de logo', '']]) +
    (t.logoAcc === 'image' ? X.img('Logo de la page d’accueil', 'apLogoAcc', !!t.logoAccImg, 'data-apx="logoAccDel"', 'Image redimensionnée sur l’appareil (800 × 300 au plus). Sans image : le logo de l’app.') : '') +
    h('Fond d’écran de la page d’accueil') + X.img('Image', 'apFond', !!t.fondImage, 'data-p="thFondDel"', '') + (t.fondImage ? '<label class="fl">Voile pour la lisibilité : ' + t.voile + ' %</label><input type="range" min="0" max="85" step="5" data-ap="voile" value="' + t.voile + '">' : '<p class="hint">Sans image : la couleur de fond.</p>') +
    '<p class="hint">Les tuiles (Caisse, Entrées…) prennent la couleur principale et la couleur d’accent (onglet Général).</p>';
}
function vApCaisseForm(X) {
  var t = X.t, h = X.h, cats = thCatList();
  return h('Logo de la barre du haut') + X.choix('logoCaisse', t.logoCaisse, [['app', 'Logo de l’app', themeLogo('text')], ['image', 'Autre logo', t.logoCaisseImg]]) +
    (t.logoCaisse === 'image' ? X.img('Logo de la barre', 'apLogoCaisse', !!t.logoCaisseImg, 'data-apx="logoCaisseDel"', 'Image large et basse de préférence (affichée sur 40 px de haut). Sans image : le logo de l’app.') : '') +
    h('Fond d’écran de la zone des articles') + X.img('Image', 'apFondCaisse', !!t.fondCaisse, 'data-p="thFondCaisseDel"', '') + (t.fondCaisse ? '<label class="fl">Voile pour la lisibilité : ' + t.voileCaisse + ' %</label><input type="range" min="0" max="85" step="5" data-ap="voileCaisse" value="' + t.voileCaisse + '">' : '<p class="hint">Sans image : la couleur de fond.</p>') +
    h('Catégories') + (cats.length ? '<p class="hint">Couleur (onglet et liseré des tuiles) et icône affichée devant le nom de la catégorie.</p><div class="apcats">' + cats.map(function (k) { var c = t.categories[k.id] || {};
      return '<div class="apcat"><input type="color" data-ap="categories.' + esc(k.id) + '.couleur" value="' + (c.couleur || t.couleur) + '">' + '<button class="apemo' + (c.emoji ? '' : ' vide') + '" data-p="emoOpen" data-v="' + esc(k.id) + '" title="Icône de la catégorie">' + (c.emoji ? esc(c.emoji) : 'Icône') + '</button><span>' + esc(k.nom) + '</span>' + (c.couleur ? '<button class="btn sm" data-p="thClr" data-v="categories.' + esc(k.id) + '.couleur">auto</button>' : '') + '</div>' + (TH_EMO === k.id ? vEmoGrid(k.id, c.emoji) : ''); }).join('') + '</div>' : '<p class="hint">Publiez d’abord un catalogue.</p>') +
    h('Photos des articles') + (cats.length ? '<div class="apphotos">' + cats.map(function (k) { return (k.produits || []).filter(function (p) { return p.actif !== false && !/^(frais-de-)?livraison$/i.test(slug(p.libelle || '')); }).map(function (p) { var ph = thPhotoGet(p.id);
      return '<div class="apph">' + (ph ? '<img src="' + ph + '" alt="">' : '<span class="apph0">+</span>') + '<small>' + esc(p.libelle) + '</small><label class="btn sm">' + (ph ? 'Changer' : 'Photo') + '<input type="file" accept="image/*" data-photo="' + esc(p.id) + '" hidden></label>' + (ph ? '<button class="btn sm danger" data-p="thPhotoDel" data-v="' + esc(p.id) + '">Retirer</button>' : '') + '</div>'; }).join(''); }).join('') + '</div><p class="hint" id="phStatus">' + phStatus() + '</p>' : '<p class="hint">Publiez d’abord un catalogue.</p>');
}
/* Aperçus */
function apStyle() {
  var t = themeGet(), dk = t.mode === 'sombre', fond = dk ? (t.sombre.fond || '#0B0F14') : (t.fond || '#F5F7FA'), surf = dk ? thMix(fond, '#ffffff', .06) : (t.tuile || '#ffffff');
  var main = dk ? (t.sombre.couleur || thMix(t.couleur, '#ffffff', .45)) : t.couleur;
  return { t: t, dk: dk, fond: fond, surf: surf, main: main, acc: t.accent, ink: dk ? '#E3E9F0' : '#1F2933', muted: dk ? '#A0ABB8' : '#5B6573', F: TH_FONTS[t.police].css, FT: TH_FONTS[t.policeTitres].css,
    rad: t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '22px' : '14px', sh: t.ombre ? 'box-shadow:0 4px 14px rgba(0,0,0,.12);' : '' };
}
function vApPrevAccueil() {
  var s = apStyle(), t = s.t, lg = themeLogoAccueil(), w = s.dk ? '0,0,0' : '255,255,255', home = s.dk ? s.fond : '#ffffff';
  function tile(ttl, sub, stat, c) { return '<div style="flex:1 1 120px;background:' + s.surf + ';border:1px solid rgba(0,0,0,.08);border-top:6px solid ' + c + ';border-radius:' + s.rad + ';padding:10px 8px;text-align:center;' + s.sh + '"><b style="display:block;font-family:' + s.FT + ';font-size:17px;color:' + s.ink + '">' + ttl + '</b><span style="display:block;font-weight:700;font-size:12px;color:' + c + '">' + sub + '</span><span style="font-size:11px;color:' + s.muted + '">' + stat + '</span></div>'; }
  return '<div class="apapp" style="font-family:' + s.F + ';background:' + home + (t.fondImage ? ';background-image:linear-gradient(rgba(' + w + ',' + t.voile / 100 + '),rgba(' + w + ',' + t.voile / 100 + ')),url(' + t.fondImage + ');background-size:cover;background-position:center' : '') + ';display:flex;flex-direction:column;align-items:center;gap:12px;padding:22px 12px;min-height:220px;justify-content:center">' +
    (lg ? '<img src="' + lg + '" alt="" style="max-width:75%;max-height:70px;object-fit:contain">' : '') +
    '<div style="display:flex;gap:8px;width:100%;flex-wrap:wrap">' + tile('Caisse', 'Ouvrir la caisse', '0 vente aujourd’hui', s.main) + (FEAT('entrees') ? tile('Entrées', 'Caisse des entrées', '0 entrée aujourd’hui', s.acc) : '') + '</div>' +
    '<span style="font-size:12px;font-weight:700;color:' + s.ink + '">Point de vente</span></div>';
}
function vApPrevCaisse() {
  var s = apStyle(), t = s.t, w = s.dk ? '0,0,0' : '255,255,255', bar = t.barre || (s.dk ? '#131A22' : '#ffffff');
  var cats = (thCatList()[0] || { id: '', nom: 'Boissons', produits: [{ id: '', libelle: 'Article', prix: 2.5 }] }), cc = themeCatStyle(cats.id) || s.main, pr = (cats.produits || [])[0] || { libelle: 'Article', prix: 2.5 }, ph = pr.id ? thPhotoGet(pr.id) : '', brad = t.forme === 'carre' ? '3px' : t.forme === 'pastille' ? '999px' : '10px';
  return '<div class="apapp" style="font-family:' + s.F + ';background:' + s.fond + ';padding:0;overflow:hidden">' +
    '<div class="apbar" style="background:' + bar + ';border-color:' + s.main + ';border-radius:0;margin:0"><img src="' + themeLogoCaisse() + '" alt=""></div>' +
    '<div style="padding:10px 12px 14px' + (t.fondCaisse ? ';background-image:linear-gradient(rgba(' + w + ',' + t.voileCaisse / 100 + '),rgba(' + w + ',' + t.voileCaisse / 100 + ')),url(' + t.fondCaisse + ');background-size:cover;background-position:center' : '') + '">' +
    '<div class="apbtns"><span class="apb" style="background:' + cc + ';color:' + thInk(cc) + ';border-radius:' + brad + ';font-family:' + s.FT + '">' + esc(themeCatEmoji(cats.id) + cats.nom) + '</span><span class="apb ghost" style="border-color:' + s.main + ';color:' + s.main + ';border-radius:' + brad + ';background:transparent">Historique</span></div>' +
    '<div class="aptile" style="color:' + s.ink + ';background:' + s.surf + ';border-radius:' + s.rad + ';' + s.sh + 'border-top:5px solid ' + cc + '">' + (ph ? '<img src="' + ph + '" alt="">' : '') + '<b style="font-family:' + s.FT + '">' + esc(pr.libelle) + '</b><span style="color:' + s.main + '">' + (Number(pr.prix) || 0).toFixed(2).replace('.', ',') + ' €</span></div>' +
    '<span class="apb" style="display:block;text-align:center;background:' + s.main + ';color:' + thInk(s.main) + ';border-radius:' + brad + ';margin-top:12px;font-family:' + s.FT + '">Encaisser</span></div></div>';
}
function vApPrevs() {
  return (AP_TAB !== 'caisse' ? '<div class="fl">Aperçu de la page d’accueil</div><div id="apPrevH">' + vApPrevAccueil() + '</div>' : '') +
    (AP_TAB !== 'accueil' ? '<div class="fl"' + (AP_TAB === 'general' ? ' style="margin-top:14px"' : '') + '>Aperçu de la page de caisse</div><div id="apPrevC">' + vApPrevCaisse() + '</div>' : '');
}
function apRefresh2() { var a = document.getElementById('apPrevH'), b = document.getElementById('apPrevC'); if (a) a.innerHTML = vApPrevAccueil(); if (b) b.innerHTML = vApPrevCaisse(); }
function vApparence(part) {
  if (part === 'ticket' || SOIREE) return vApparenceV7(part);
  var X = apX(), tabs = [['general', 'Général'], ['accueil', 'Page d’accueil'], ['caisse', 'Page de caisse']];
  thLoadCats();
  var form = AP_TAB === 'accueil' ? vApAccueil(X) : AP_TAB === 'caisse' ? vApCaisseForm(X) : vApGeneral(X);
  return '<section><h3>Apparence de l’app</h3><p class="lead">Réglages communs (Général), puis la page d’accueil et la page de caisse, chacune avec son logo, son fond et son aperçu. Publié dans <span class="mono">theme.json</span>, à côté du catalogue.</p>' +
    '<p class="hint" id="apStatus">' + thStatus() + '</p>' +
    '<div class="aptabs" role="tablist">' + tabs.map(function (x) { return '<button role="tab" class="' + (AP_TAB === x[0] ? 'on' : '') + '" data-apx="tab" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
    '<div class="apgrid"><div class="apform">' + form + '</div><div class="apprev">' + vApPrevs() + '</div></div></section>';
}
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-apx]'); if (!b) return;
  var a = b.getAttribute('data-apx'), v = b.getAttribute('data-v');
  if (a === 'tab') AP_TAB = v;
  else if (a === 'logoAcc') thSet('logoAcc', v);
  else if (a === 'logoCaisse') thSet('logoCaisse', v);
  else if (a === 'logoAccDel') thSet('logoAccImg', '');
  else if (a === 'logoCaisseDel') thSet('logoCaisseImg', '');
  render();
});
document.addEventListener('change', function (e) {
  var el = e.target; if (!el || !el.files || !el.files[0]) return;
  if (el.id === 'apLogoAcc') thImage(el.files[0], 800, 300, false, function (u) { thSet('logoAccImg', u); render(); });
  else if (el.id === 'apLogoCaisse') thImage(el.files[0], 800, 200, false, function (u) { thSet('logoCaisseImg', u); render(); });
});

function featCount() { var n = 0, on = 0; FEATURES.forEach(function (g) { g.items.forEach(function (it) { n++; if (FEAT(it.id)) on++; }); }); return on + ' fonctionnalités actives sur ' + n; }
/* Paramètres › Fonctionnalités : une carte par groupe, un interrupteur par fonctionnalité */
function vFeatures() {
  var cfg = featCfg(), prods = [];
  /* catalogue publié : dépôt GitHub de l'app (chargé à la demande, comme pour l'Apparence) */
  thLoadCats(); thCatList().forEach(function (k) { (k.produits || []).forEach(function (p) { if (k.actif !== false && p.actif !== false) prods.push({ id: p.id, t: k.nom + ' · ' + p.libelle }); }); });
  return '<section><h3>Fonctionnalités</h3><p class="lead">Choisissez ce que la caisse et l’Admin proposent. Chaque changement est <strong>publié</strong> dans le fichier de réglage <span class="mono">config.json</span>, à côté du catalogue : toutes les caisses le lisent à l’ouverture, toutes les 30 secondes, au retour sur l’app et via ⋮ › Vérifier le catalogue. Une option grisée dépend d’une autre, qui est coupée.</p>' +
    (featProfiles().length ? '<p class="hint">Ce réglage est celui du profil <strong>« Par défaut »</strong>. Les autres profils se règlent dans Paramètres › Profils.</p>' : '') + '<p class="hint">' + featPubStatus() + '</p><p class="hint">' + featCount() + ' · <button class="btn sm" data-p="featAll">Tout activer</button> <button class="btn sm" data-p="featDefault">Réglages par défaut</button></p>' +
    '<div class="featgrid">' + FEATURES.map(function (g) {
      return '<div class="featg"><h4>' + esc(g.nom) + '</h4>' + g.items.filter(function (it) { return it.id !== 'soiree'; }).map(function (it) {
        var own = it.id === 'stock' || it.id === 'stockEvenement' ? featOn(cfg.f, it.id) : featOwnIn(cfg.f, it.id), dep = featDep(cfg.f, it), eff = featOn(cfg.f, it.id);
        var extra = it.id === 'entrees' && own ? '<p class="hint" style="margin:0">Types d’entrée et prix : Gestion d’événement › Entrées. Sur la caisse : tuile « Entrées » sur la page d’accueil.</p>' : it.id === 'apresMinuit' && own ? vJourDebut(cfg) : it.id === 'raccourci' && own ? '<select id="featRac" class="featsel"><option value="">— choisir l’article —</option>' + prods.map(function (p) { return '<option value="' + esc(p.id) + '"' + (cfg.raccourciId === p.id ? ' selected' : '') + '>' + esc(p.t) + '</option>'; }).join('') + '</select>' + ' <button class="btn sm" data-p="catRefresh" title="Relire le catalogue publié">Actualiser</button>' + (prods.length ? '' : '<span class="faint"> (publiez d’abord un catalogue)</span>') : '';
        return '<label class="featit' + (dep ? ' dep' : '') + '"><input type="checkbox" data-p="feat" data-v="' + it.id + '"' + (own ? ' checked' : '') + (dep ? ' disabled' : '') + '><span><b>' + esc(it.nom) + '</b>' +
          (it.desc ? '<small>' + esc(it.desc) + '</small>' : '') + (dep ? '<small class="warnt">' + featDepTxt(it, (typeof f !== 'undefined' && f) || cfg.f) + '</small>' : own && !eff && it.id === 'raccourci' ? '<small class="warnt">Choisissez l’article.</small>' : '') + '</span></label>' + (extra ? '<div style="padding:0 0 8px 30px">' + extra + '</div>' : '');
      }).join('') + '</div>';
    }).join('') + '</div></section>';
}
document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'featRac') { var c = featCfg(); c.raccourciId = e.target.value; featChanged(c); }
});
/* Publication du réglage : config.json dans le dépôt de la caisse (à côté de catalogue.json), version + 1, avec le sha.
   Le réglage reste sur l'appareil (pending) tant que la publication n'a pas réussi. */
var FEAT_PUB = { busy: false, timer: null };
function featSnap(c) { return JSON.stringify([c.f, c.raccourciId || '', c.remiseCodeSha || '', !!c.profilsActifs, c.profils || []]); }
function featChanged(c) { c.pending = true; c.err = null; featSave(c); render(); clearTimeout(FEAT_PUB.timer); FEAT_PUB.timer = setTimeout(featPublish, 600); }
function featPublish() {
  if (FEAT_PUB.busy) { clearTimeout(FEAT_PUB.timer); FEAT_PUB.timer = setTimeout(featPublish, 800); return; }
  var c = featCfg(); if (!c.pending) return;
  FEAT_PUB.busy = true; render();
  var url = '/repos/' + DEPOT_CAISSE + '/contents/config.json', snap = featSnap(c);
  ghFetch(url, {}, getToken()).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; }, function (e) { if (e.status === 404) return { sha: null, json: null }; throw e; })
    .then(function (r) {
      var v = Math.max(r.json && +r.json.version || 0, c.version || 0) + 1, file = featFile(c, v), body = { message: 'Réglage des fonctionnalités v' + v + ' (Admin)', content: utf8b64(JSON.stringify(file, null, 1)) };
      if (r.sha) body.sha = r.sha;
      return ghFetch(url, { method: 'PUT', body: JSON.stringify(body) }, getToken()).then(function () { return file; });
    })
    .then(function (file) {
      FEAT_PUB.busy = false; var n = featCfg(); n.version = file.version; n.publieLe = file.majLe; n.err = null;
      if (featSnap(n) === snap) n.pending = false; else featPublish.again = true; // modifié pendant l'envoi
      featSave(n); render(); if (featPublish.again) { featPublish.again = false; featPublish(); }
    }, function (e) { FEAT_PUB.busy = false; var n = featCfg(); n.err = e && e.status === 0 ? 'Pas de réseau' : 'Erreur ' + (e && e.status || ''); featSave(n); render(); });
}
/* Au démarrage : reprendre un réglage publié depuis un autre appareil (plus récent), ou finir une publication en attente */
function featSync() {
  var c = featCfg(); if (c.pending) { featPublish(); return; }
  ghFetch('/repos/' + DEPOT_CAISSE + '/contents/config.json', {}, getToken()).then(function (j) {
    var f = JSON.parse(b64utf8(j.content)), cur = featCfg();
    if (f.format === CONFIG_FMT && !cur.pending && +f.version > (cur.version || 0)) { var nf = featFromFile(f); nf.publieLe = f.majLe; delete nf.majLe; featSave(nf); render(); }
  }, function () {});
}
window.addEventListener('online', function () { if (featCfg().pending) featPublish(); });
setTimeout(featSync, 300);
function featPubStatus() {
  var c = featCfg();
  if (FEAT_PUB.busy) return '<span class="faint">Publication…</span>';
  if (c.pending) return '<span class="warnt">Pas encore publié' + (c.err ? ' (' + esc(c.err) + ')' : '') + '</span> <button class="btn sm" data-p="featPub">Publier maintenant</button>';
  if (c.version) return '<span class="okt">Publié pour les caisses · version ' + c.version + (c.publieLe ? ' du ' + new Date(c.publieLe).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '') + '</span>';
  return '<span class="faint">Réglages par défaut (rien de publié)</span>';
}
function vRemiseCode() {
  var c = featCfg(), perso = !!c.remiseCodeSha;
  return '<section><h3>Code de remise</h3><p class="lead">Code à 4 chiffres demandé sur la caisse pour accorder une remise sur le ticket (menu ⋮ › Remise ticket). Seule son empreinte est publiée, jamais le code lui-même.</p>' +
    '<p class="hint">' + (perso ? '<span class="okt">Code personnalisé' + (c.remiseCodeLe ? ', changé le ' + new Date(c.remiseCodeLe).toLocaleDateString('fr-BE') : '') + '</span>' : '<span class="warnt">Code par défaut (1234) : changez-le avant d’utiliser la caisse.</span>') +
    (FEAT('codePatron') ? '' : ' · la fonctionnalité « Remise ticket sécurisée » est coupée (Paramètres › Fonctionnalités).') + '</p>' +
    '<div class="aprow"><div><label class="fl">Nouveau code</label><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" id="rc1" placeholder="4 chiffres"></div><div><label class="fl">Retaper le code</label><input type="password" inputmode="numeric" maxlength="4" autocomplete="off" id="rc2"></div></div>' +
    '<div class="cbtns" style="margin-top:12px"><button class="btn" data-p="rcSave">Enregistrer le code</button>' + (perso ? '<button class="btn danger" data-p="rcReset">Revenir au code par défaut</button>' : '') + '</div>' +
    '<p class="hint">Les caisses reçoivent le nouveau code à leur prochaine relecture des réglages (au plus tard 30 secondes, ou ⋮ › Vérifier le catalogue). Ce code freine le personnel, ce n’est pas une protection forte.</p></section>';
}
function vSecuriteHead() {
  return (SOIREE ? '' : vRemiseCode()) + (CLIENT.donnees === 'github' ? '' : '');
}
function vConnexion() {
  var acc = caisseAcces();
  return '<section><h3>Connexion</h3><p class="lead">Les données de ce client (catalogue, réglages, apparence, ventes, stock, caisse, commandes, factures) sont enregistrées dans son dépôt GitHub privé, un dossier par app. La même clé et la même phrase de passe servent à toutes ses apps.</p>' +
    '<p class="hint">Dépôt : <span class="mono">' + esc(acc ? acc.depot : '—') + '</span>' + (acc && acc.le ? ' · appareil déverrouillé le ' + new Date(acc.le).toLocaleDateString('fr-BE') : '') + '</p>' +
    '<div class="cbtns"><button class="btn danger" data-p="caisseLock">Verrouiller cet appareil</button><a class="btn" href="' + RACINE + 'cle.html" target="_blank" rel="noopener">Préparer une nouvelle clé</a></div><p class="hint">Verrouiller retire l’accès de cet appareil pour toutes les apps du client ; la phrase de passe sera redemandée. Nouvelle clé : quand le jeton expire ou si la phrase de passe a fuité (envoyez-la à la personne qui gère votre compte).</p></section>';
}
/* ---------- Paramètres › Profils : plusieurs réglages de fonctionnalités, choisis au lancement de chaque caisse ---------- */
var PRF = { d: null, del: null };
function prfId(nom) { var b = (slug(nom || '') || 'profil').slice(0, 30), id = b, i = 2, ps = featCfg().profils || []; while (id === 'defaut' || ps.some(function (p) { return p.id === id && (!PRF.d || PRF.d.id !== id); })) id = b + '-' + (i++); return id; }
function vFeatGrid(f) {
  return '<div class="featgrid">' + FEATURES.map(function (g) {
    return '<div class="featg"><h4>' + esc(g.nom) + '</h4>' + g.items.map(function (it) {
      var own = featOwnIn(f, it.id), dep = featDep(f, it);
      return '<label class="featit' + (dep ? ' dep' : '') + '"><input type="checkbox" data-p="prfFeat" data-v="' + it.id + '"' + (own ? ' checked' : '') + (dep ? ' disabled' : '') + '><span><b>' + esc(it.nom) + '</b>' + (it.desc ? '<small>' + esc(it.desc) + '</small>' : '') + (dep ? '<small class="warnt">' + featDepTxt(it, (typeof f !== 'undefined' && f) || cfg.f) + '</small>' : '') + '</span></label>';
    }).join('') + '</div>';
  }).join('') + '</div>';
}
function prfCount(f) { var n = 0, on = 0; FEATURES.forEach(function (g) { g.items.forEach(function (it) { n++; if (featOn(f, it.id)) on++; }); }); return on + ' / ' + n + ' fonctionnalités'; }
function vProfils() {
  var c = featCfg(), on = !!c.profilsActifs, ps = c.profils || [];
  var head = '<section><h3>Profils</h3><p class="lead">Un profil est un réglage des fonctionnalités (par exemple « Bar » sans remises, « Responsable » avec tout). Au lancement, chaque ' + (SOIREE ? 'Caisse Soirée' : 'caisse') + ' demande quel profil utiliser et s’en souvient ; on en change par le menu ⋮ › Changer de profil. Un profil peut avoir un mot de passe.</p>' +
    '<p class="hint">' + featPubStatus() + '</p>' +
    '<label class="tog" style="margin-top:8px"><input type="checkbox" data-p="prfOn"' + (on ? ' checked' : '') + '> Utiliser plusieurs profils</label>' +
    (on ? '' : '<p class="hint">Option coupée : un seul profil, « Par défaut » (Paramètres › Fonctionnalités).</p>') + '</section>';
  if (!on) return head;
  if (PRF.d) {
    var d = PRF.d;
    return head + '<section><h3>' + (d.isNew ? 'Nouveau profil' : 'Modifier le profil') + '</h3>' +
      '<div class="aprow"><div><label class="fl">Nom du profil</label><input type="text" id="prfNom" value="' + esc(d.nom) + '" placeholder="Ex. Bar, Responsable, Bénévole"></div>' +
      '<div><label class="fl">Mot de passe ' + (d.mdpSha ? '(défini)' : '(aucun)') + '</label><input type="password" id="prfMdp" autocomplete="new-password" value="' + esc(d.mdp || '') + '" placeholder="' + (d.mdpSha ? 'Laisser vide pour le garder' : 'Facultatif') + '"></div></div>' +
      (d.mdpSha ? '<label class="tog"><input type="checkbox" id="prfMdpDel"' + (d.mdpDel ? ' checked' : '') + '> Retirer le mot de passe (le profil s’ouvrira directement)</label>' : '<p class="hint">Sans mot de passe, le profil s’ouvre directement.</p>') +
      '<h4 class="aph">Fonctionnalités de ce profil</h4><p class="hint">' + prfCount(d.f) + ' · <button class="btn sm" data-p="prfFromDef">Copier le profil « Par défaut »</button> <button class="btn sm" data-p="prfStd">Réglages standard</button></p>' + vFeatGrid(d.f) +
      '<div class="cbtns" style="margin-top:14px"><button class="btn" data-p="prfSave">Enregistrer le profil</button><button class="btn" data-p="prfCancel">Annuler</button></div>' +
      '<p class="hint">Le mot de passe freine un usage non voulu ; ce n’est pas une protection forte (seule son empreinte est publiée).</p></section>';
  }
  return head + '<section><div class="aprow" style="justify-content:space-between;align-items:center"><h3 style="margin:0">Profils de l’app (' + (ps.length + 1) + ')</h3><button class="btn" data-p="prfNew">+ Nouveau profil</button></div>' +
    '<div class="featgrid">' +
      '<div class="featg"><h4>Par défaut</h4><p class="hint">' + prfCount(c.f) + ' · sans mot de passe</p><div class="cbtns"><button class="btn sm" data-p="prfDefGo">Modifier (Fonctionnalités)</button></div></div>' +
      ps.map(function (p) {
        return '<div class="featg"><h4>' + esc(p.nom) + (p.mdpSha ? ' 🔒' : '') + '</h4><p class="hint">' + prfCount(p.f) + ' · ' + (p.mdpSha ? 'avec mot de passe' : 'sans mot de passe') + '</p>' +
          (PRF.del === p.id ? '<div class="alert">Supprimer le profil « ' + esc(p.nom) + ' » ? Les caisses qui l’utilisent redemanderont un profil.</div><div class="cbtns"><button class="btn danger" data-p="prfDelGo" data-v="' + esc(p.id) + '">Oui, supprimer</button><button class="btn" data-p="prfDelNo">Annuler</button></div>'
            : '<div class="cbtns"><button class="btn sm" data-p="prfEdit" data-v="' + esc(p.id) + '">Modifier</button><button class="btn sm danger" data-p="prfDel" data-v="' + esc(p.id) + '">Supprimer</button></div>') + '</div>';
      }).join('') + '</div></section>';
}
function prfClick(act, el) {
  var c = featCfg(), v = el.getAttribute('data-v');
  if (act === 'prfOn') { c.profilsActifs = !!el.checked; if (!c.profils) c.profils = []; PRF.d = null; featChanged(c); return true; }
  if (act === 'prfNew') { PRF.d = { isNew: true, id: '', nom: '', f: featFull(c.f), mdpSha: '' }; render(); return true; }
  if (act === 'prfEdit') { var p = (c.profils || []).filter(function (x) { return x.id === v; })[0]; if (p) PRF.d = { id: p.id, nom: p.nom, f: featFull(p.f), mdpSha: p.mdpSha || '' }; render(); return true; }
  if (act === 'prfCancel') { PRF.d = null; render(); return true; }
  if (act === 'prfFeat') { if (PRF.d) { prfKeep(); PRF.d.f[v] = !!el.checked; render(); } return true; }
  if (act === 'prfFromDef') { if (PRF.d) { prfKeep(); PRF.d.f = featFull(c.f); render(); } return true; }
  if (act === 'prfStd') { if (PRF.d) { prfKeep(); PRF.d.f = featFull({}); render(); } return true; }
  if (act === 'prfDefGo') { location.hash = '#parametres/fonctionnalites'; return true; }
  if (act === 'prfDel') { PRF.del = v; render(); return true; }
  if (act === 'prfDelNo') { PRF.del = null; render(); return true; }
  if (act === 'prfDelGo') { c.profils = (c.profils || []).filter(function (x) { return x.id !== v; }); PRF.del = null; featChanged(c); toast('Profil supprimé'); return true; }
  if (act === 'prfSave') {
    prfKeep(); var d = PRF.d; if (!d) return true;
    if (!d.nom.trim()) { toast('Donnez un nom au profil'); return true; }
    if (/^par d[ée]faut$/i.test(d.nom.trim()) || (c.profils || []).some(function (x) { return x.id !== d.id && x.nom.trim().toLowerCase() === d.nom.trim().toLowerCase(); })) { toast('Ce nom de profil existe déjà'); return true; }
    var id = d.id || prfId(d.nom), mdp = d.mdp || '', del = d.mdpDel;
    (mdp ? profilSha(id, mdp) : Promise.resolve(del ? '' : d.mdpSha || '')).then(function (sha) {
      var cc = featCfg(), list = (cc.profils || []).slice(), np = { id: id, nom: d.nom.trim(), f: featFull(d.f), mdpSha: sha }, i = list.map(function (x) { return x.id; }).indexOf(id);
      if (i >= 0) list[i] = np; else list.push(np); cc.profils = list; PRF.d = null; featChanged(cc); toast('Profil « ' + np.nom + ' » enregistré');
    });
    return true;
  }
  return false;
}
/* valeurs tapées gardées quand l'écran est redessiné */
document.addEventListener('input', function (e) { var t = e.target; if (PRF.d && t && (t.id === 'prfNom' || t.id === 'prfMdp')) prfKeep(); });
document.addEventListener('change', function (e) { if (PRF.d && e.target && e.target.id === 'prfMdpDel') prfKeep(); });
function prfKeep() { var d = PRF.d; if (!d) return; var n = document.getElementById('prfNom'), m = document.getElementById('prfMdp'), x = document.getElementById('prfMdpDel'); if (n) d.nom = n.value; if (m) d.mdp = m.value; if (x) d.mdpDel = x.checked; }
function demoParClick(act, el) {
  if (prfClick(act, el)) return true;
  if (act === 'catRefresh') { if (typeof CAT !== 'undefined' && CAT && CAT.repo === DEPOT_CAISSE) CAT.data = null; TH_CATS = null; thLoadCats(true); toast('Catalogue relu'); return true; }
  if (act === 'caisseLock') { caisseLock(); return true; }
  if (act === 'rcSave') {
    var r1 = (document.getElementById('rc1') || {}).value || '', r2 = (document.getElementById('rc2') || {}).value || '';
    if (!/^\d{4}$/.test(r1)) { toast('Le code doit avoir 4 chiffres'); return true; }
    if (r1 !== r2) { toast('Les deux codes ne sont pas identiques'); return true; }
    crypto.subtle.digest('SHA-256', new TextEncoder().encode('caisse-remise:' + r1)).then(function (b) {
      var h = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), cc = featCfg();
      cc.remiseCodeSha = h; cc.remiseCodeLe = new Date().toISOString(); featChanged(cc); toast('Code de remise enregistré');
    });
    return true;
  }
  if (act === 'rcReset') { var cr = featCfg(); cr.remiseCodeSha = ''; cr.remiseCodeLe = ''; featChanged(cr); toast('Code par défaut (1234)'); return true; }
  if (act === 'feat') { var c = stockMigre(featCfg()), fid = el.getAttribute('data-v'); if (!el.checked && (fid === 'cash' || fid === 'bancontact') && !featOn(c.f, fid === 'cash' ? 'bancontact' : 'cash')) { el.checked = true; toast('Il faut garder au moins un mode de paiement (Cash ou Bancontact)'); return true; } c.f[fid] = !!el.checked; featChanged(c); return true; }
  if (act === 'featAll') { var c2 = featCfg(); delete c2.stockMode; FEATURES.forEach(function (g) { g.items.forEach(function (it) { c2.f[it.id] = true; }); }); featChanged(c2); return true; }
  if (act === 'featDefault') { var c3 = featCfg(); c3.f = {}; delete c3.stockMode; featChanged(c3); return true; }
  if (act === 'featPub') { featPublish(); return true; }
  if (act === 'thPub') { thPublish(); return true; }
  if (act === 'thLogoDel') { thSet('logo', ''); render(); return true; }
  if (act === 'thLogoTkDel') { thSet('ticket.logo', ''); render(); return true; }
  if (act === 'thFondDel') { thSet('fondImage', ''); render(); return true; }
  if (act === 'thFondCaisseDel') { thSet('fondCaisse', ''); render(); return true; }
  if (act === 'thClr') { thSet(el.getAttribute('data-v'), ''); render(); return true; }
  if (act === 'thModele') { thModele(el.getAttribute('data-v')); return true; }
  if (act === 'thPhotoDel') { thPhotoSet(el.getAttribute('data-v'), ''); render(); return true; }
  if (act === 'phPub') { phPublish(); return true; }
  if (act === 'thOnglet') { thSet('onglet', el.getAttribute('data-v') === 'defaut' ? '' : el.getAttribute('data-v')); render(); return true; }
  if (act === 'thOngletDel') { thSet('ongletImage', ''); render(); return true; }
  if (act === 'thMode') { thSet('mode', el.getAttribute('data-v') === 'sombre' ? 'sombre' : ''); render(); return true; }
  if (act === 'emoOpen') { var ev = el.getAttribute('data-v'); TH_EMO = ev && TH_EMO !== ev ? ev : null; render(); return true; }
  if (act === 'emoPick') { thSet('categories.' + el.getAttribute('data-cat') + '.emoji', el.getAttribute('data-v')); TH_EMO = null; render(); return true; }
  return false;
}
function parClick(el) {
  if (demoParClick(el.getAttribute('data-p'), el)) return;
  var p = el.getAttribute('data-p');
  if (p === 'lock') { setToken(null); PAR.tests = null; PAR.msg = { t: 'Appareil verrouillé. La phrase de passe sera demandée pour publier.' }; render(); }
  else if (p === 'test') testRepos();
  else if (p === 'ren') { PAR.rename = +el.getAttribute('data-v'); PAR.del = null; render(); }
  else if (p === 'askDelKey') { PAR.del = +el.getAttribute('data-v'); PAR.rename = null; render(); }
  else if (p === 'delCancel') { PAR.del = null; render(); }
  else if (p === 'unhide') { lsSet(CLEHIDE_KEY, null); PAR.msg = { t: 'Clés de l\u2019app remises sur cet appareil. Déverrouillez à nouveau pour les utiliser.' }; render(); }
  else if (p === 'delKey') {
    var di = +el.getAttribute('data-v'), keys0 = allCles(), dc = keys0[di], nE = embeddedCles().length, lbl = dc ? cleLabel(dc, di) : '';
    if (dc) {
      /* jeton correspondant : même position si chaque clé a donné un jeton au déverrouillage */
      var toks = getTokens(), names = getTokenNames();
      if (toks.length === keys0.length && toks.length > 1) { toks = toks.slice(); names = names.slice(); toks.splice(di, 1); names.splice(di, 1); setTokens(toks, names); }
      else if (toks.length === keys0.length && toks.length === 1) setToken(null);
      if (di < nE) { var hl = hiddenCles(); hl.push(String(dc.data || '').slice(0, 24)); lsSet(CLEHIDE_KEY, JSON.stringify(hl)); }
      else { lsSet(LOCAL_CLE_KEY, JSON.stringify(localCles().filter(function (x) { return x.data !== dc.data; }))); }
      var al = cleAliases(); delete al[cleSig(dc)]; lsSet(CLENAMES_KEY, JSON.stringify(al));
      PAR.tests = null;
    }
    PAR.del = null; toast('Clé « ' + lbl + ' » ' + (di < nE ? 'retirée de cet appareil' : 'supprimée')); render();
  }
  else if (p === 'renCancel') { PAR.rename = null; render(); }
  else if (p === 'renSave') {
    var i = +el.getAttribute('data-v'), c = allCles()[i], v = ((document.getElementById('kRen') || {}).value || '').trim().slice(0, 40);
    if (c) {
      var nEmb = embeddedCles().length;
      if (i >= nEmb) { var lc = localCles(); lc.forEach(function (x) { if (x.data === c.data) { if (v) x.nom = v; else delete x.nom; } }); lsSet(LOCAL_CLE_KEY, JSON.stringify(lc)); }
      var al = cleAliases(); if (v && v !== c.nom) al[cleSig(c)] = v; else delete al[cleSig(c)]; lsSet(CLENAMES_KEY, JSON.stringify(al));
      var tn = getTokenNames(); if (getTokens().length === allCles().length) { tn[i] = cleLabel(c, i); lsSet(TOKNAMES_KEY, JSON.stringify(tn)); }
    }
    PAR.rename = null; toast('Nom de la clé enregistré'); render();
  }
  else if (p === 'copy') {
    var ta = document.getElementById('cleOut-' + (el.getAttribute('data-v') || 0));
    var done = function () { toast('Clé copiée'); }, fail = function () { ta.focus(); ta.select(); toast('Sélectionnée : copiez-la avec Ctrl+C'); };
    try { navigator.clipboard.writeText(ta.value).then(done, fail); } catch (e) { fail(); }
  }
}
document.addEventListener('click', function (e) {
  var c = e.target.closest('[data-c]'); if (c && !c.disabled) { catClick(c); return; }
  var p = e.target.closest('[data-p]'); if (p && !p.disabled) parClick(p);
});
document.addEventListener('input', function (e) {
  if (e.target.hasAttribute('data-cf') && e.target.type !== 'checkbox') catInput(e.target);
  if (e.target.hasAttribute('data-p-strength')) { var s = document.getElementById('strength'), r = passStrength(e.target.value); if (s) { s.textContent = r.t; s.className = 'hint ' + (r.ok ? 'good' : 'bad'); } }
});
document.addEventListener('change', function (e) {
  if (e.target.hasAttribute('data-cf') && e.target.type === 'checkbox') catInput(e.target);
  if (e.target.hasAttribute('data-catfile')) { if (e.target.files[0]) catImport(e.target.files[0]); e.target.value = ''; }
});
document.addEventListener('submit', function (e) { var f = e.target.closest('[data-p-form]'); if (f) { e.preventDefault(); parSubmit(f); } });


/* ================= Module Stock ================= */
/* Un fichier JSON par événement dans le dépôt PRIVÉ DATA_REPO : stock/<id>.json
   Mise à jour par comptage du restant : consommé = début + livré − restant.
   Les modifications sont des « opérations » gardées sur l'appareil puis rejouées sur la dernière version GitHub :
   deux tablettes peuvent compter en même temps sans s'écraser. */
var DATA_REPO = 'depot/admin-donnees';
var UNITES = ['bouteilles', 'fûts', 'caisses', 'bacs', 'pièces', 'litres', 'cartons', 'sacs'];
var STK = { q: '', onlyTodo: false, onlyLow: false, deleting: false, list: null, docs: {}, loading: false, err: null, view: 'list', cur: null, tab: 'jour', day: null, msg: null, confirm: null, timer: null, newForm: null };

function stkPath(id) { return 'stock/' + id + '.json'; }
function ghGetFile(path, token) {
  return ghFetch('/repos/' + DATA_REPO + '/contents/' + path, {}, token).then(function (j) { return { sha: j.sha, json: JSON.parse(b64utf8(j.content)) }; },
    function (e) { if (e.status === 404) return null; throw e; });
}
function ghPutFile(path, json, sha, message, token) {
  var body = { message: message, content: utf8b64(JSON.stringify(json, null, 1) + '\n') }; if (sha) body.sha = sha;
  return ghFetch('/repos/' + DATA_REPO + '/contents/' + path, { method: 'PUT', body: JSON.stringify(body) }, token);
}
function fmtQ(x) { if (x == null || isNaN(x)) return ''; var r = Math.round(x * 100) / 100; return String(r).replace('.', ','); }
function parseQ(s) { var v = String(s).replace(/\s/g, '').replace(',', '.'); if (v === '') return null; return isNaN(+v) ? NaN : +v; }
function dmy(iso) { return iso ? iso.split('-').reverse().join('/') : ''; }
function addDays(iso, n) { var d = dParts(iso); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

/* ---------- Opérations ---------- */
function applyOp(doc, op) {
  if (op.t === 'doc') return clone(op.v);
  if (op.t === 'set') { var o = doc, p = op.p; for (var i = 0; i < p.length - 1; i++) { if (!o[p[i]] || typeof o[p[i]] !== 'object') o[p[i]] = {}; o = o[p[i]]; } if (op.v == null) delete o[p[p.length - 1]]; else o[p[p.length - 1]] = op.v; }
  else if (op.t === 'art') { var k = -1; doc.articles.forEach(function (a, j) { if (a.id === op.v.id) k = j; }); if (k < 0) doc.articles.push(clone(op.v)); else doc.articles[k] = clone(op.v); }
  else if (op.t === 'meta') { doc[op.k] = op.v; }
  else if (op.t === 'day') { if (!doc.jours[op.d]) doc.jours[op.d] = { livraisons: {}, restant: {} }; }
  else if (op.t === 'delday') { var j = doc.jours[op.d]; if (j && !Object.keys(j.livraisons || {}).length && !Object.keys(j.restant || {}).length) delete doc.jours[op.d]; }
  return doc;
}
function curDoc() { var c = STK.cur; return c.ops.reduce(function (d, op) { return applyOp(d, op); }, clone(c.remote)); }
function opsKey(id) { return KP + 'admin-stock-ops:' + id; }
function persistCur() { var c = STK.cur; if (!c || c.demo) return; lsSet(opsKey(c.id), JSON.stringify({ remote: c.remote, sha: c.sha, ops: c.ops, isNew: c.isNew, modLe: c.ops.length ? (c.modLe || new Date().toISOString()) : null, err: c.err || null, errLe: c.err ? new Date().toISOString() : null })); }
/* Événements gardés sur cette tablette (créés ou modifiés mais pas encore enregistrés sur le serveur) */
function stkLocal() {
  var out = [];
  try {
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i); if (!k || k.indexOf(KP + 'admin-stock-ops:') !== 0) continue;
      try {
        var o = JSON.parse(localStorage.getItem(k)); if (!o || !o.remote) continue;
        if (!o.isNew && !(o.ops && o.ops.length)) continue;
        var doc = (o.ops || []).reduce(function (d, op) { return applyOp(d, op); }, clone(o.remote));
        out.push({ id: k.slice((KP + 'admin-stock-ops:').length), doc: doc, isNew: !!o.isNew, n: (o.ops || []).length, err: o.err || null });
      } catch (e) {}
    }
  } catch (e) {}
  return out;
}
function stkLocalReason(x) {
  if (!getToken()) return 'Déverrouillez l’appareil dans Paramètres : il sera envoyé à l’ouverture.';
  if (x.err === 'offline') return 'Pas de connexion lors du dernier essai.';
  if (x.err) return 'Dernier essai : ' + x.err;
  return 'Ouvrez-le pour l’envoyer sur le serveur.';
}
function addOp(op) {
  var c = STK.cur;
  if (op.t === 'set') c.ops = c.ops.filter(function (x) { return !(x.t === 'set' && x.p.join('|') === op.p.join('|')); });
  if (op.t === 'art') c.ops = c.ops.filter(function (x) { return !(x.t === 'art' && x.v.id === op.v.id); });
  if (op.t === 'meta') c.ops = c.ops.filter(function (x) { return !(x.t === 'meta' && x.k === op.k); });
  c.ops.push(op); c.modLe = new Date().toISOString(); c.doc = curDoc(); persistCur(); scheduleSave();
}
function scheduleSave() { clearTimeout(STK.timer); if (STK.cur && !STK.cur.demo && getToken()) STK.timer = setTimeout(function () { saveCur(); }, 6000); stkStatusRefresh(); }
function saveCur(tries) {
  var c = STK.cur; if (!c || c.saving) return;
  clearTimeout(STK.timer);
  if (c.demo) { c.remote = curDoc(); c.ops = []; c.savedAt = new Date(); stkStatusRefresh(); return; }
  var token = getToken(); if (!token || (!c.ops.length && !c.isNew)) { stkStatusRefresh(); return; }
  tries = tries || 0; c.saving = true; c.err = null; stkStatusRefresh();
  var n = c.ops.length, id = c.id;
  ghGetFile(stkPath(id), token).then(function (latest) {
    if (c.isNew && latest) throw { custom: 'Un événement porte déjà cet identifiant sur le serveur. Choisissez un autre nom.' };
    var base = latest ? latest.json : c.remote, next = c.ops.slice(0, n).reduce(function (d, op) { return applyOp(d, op); }, clone(base));
    next.majLe = new Date().toISOString();
    return ghPutFile(stkPath(id), next, latest && latest.sha, 'Stock ' + next.nom + ' (' + (c.isNew ? 'création' : 'mise à jour') + ')', token).then(function (res) {
      c.remote = next; c.sha = res.content && res.content.sha; c.ops = c.ops.slice(n); c.isNew = false; c.saving = false; c.savedAt = new Date();
      c.doc = curDoc(); STK.docs[id] = c.remote; persistCur(); if (!c.ops.length) lsSet(opsKey(id), null);
      if (STK.list && !STK.list.some(function (x) { return x.id === id; })) STK.list.push(c.remote);
      stkStatusRefresh(); if (c.ops.length) scheduleSave();
    });
  }).catch(function (e) {
    c.saving = false;
    if (e && (e.status === 409 || e.status === 422) && tries < 2) return saveCur(tries + 1);
    c.err = e && e.custom ? e.custom : e && e.status === 0 ? 'offline' : stkErr(e);
    persistCur(); stkStatusRefresh();
  });
}
function stkErr(e) {
  if (e && e.status === 404) return 'Le jeton n’a pas accès au dépôt ' + DATA_REPO + '. Créez ce dépôt privé et ajoutez-le au jeton (voir Paramètres).';
  return ghErrText(e);
}

/* ---------- Calculs ---------- */
function stkCalc(doc) {
  var days = Object.keys(doc.jours || {}).sort(), per = {}, fin = {};
  doc.articles.forEach(function (a) {
    var stock = +(doc.stockInitial[a.id] || 0), pend = [];
    per[a.id] = days.map(function (d) {
      var j = doc.jours[d], liv = +((j.livraisons || {})[a.id] || 0), r = (j.restant || {})[a.id], row = { debut: stock, liv: liv, dispo: stock + liv, restant: r == null ? null : +r, conso: null, couvre: [] };
      if (row.restant != null) { row.conso = row.dispo - row.restant; row.couvre = pend; pend = []; stock = row.restant; }
      else { pend = pend.concat([d]); stock = row.dispo; }
      return row;
    });
    fin[a.id] = stock;
  });
  return { days: days, per: per, fin: fin };
}
/* Stock bas : consommé du jour plus grand que le restant compté du même jour -> renvoie le consommé, sinon null */
function lastDayOf(doc) { var l = Object.keys(doc.jours || {}).filter(function (k) { return doc.jours[k] && doc.jours[k].dernier; }).sort(); return l[0] || null; }
function isLastDay(doc, day) { return !!(day && doc.jours[day] && doc.jours[day].dernier); }
function lowAlert(rows, di) { var r = rows[di]; return r && r.restant != null && r.conso != null && r.conso > r.restant + 0.001 ? r.conso : null; }
function lowBadge(q) { return q == null ? '' : '<span class="lowb" title="Il reste moins que ce qui a été consommé ce jour">Stock bas · ' + fmtQ(q) + ' consommé' + (q > 1 ? 's' : '') + ', plus que le restant</span>'; }
function normTxt(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
function dayProgress(doc, d) { var arts = doc.articles.filter(function (a) { return a.actif !== false; }), r = (doc.jours[d] || {}).restant || {}; return { n: arts.filter(function (a) { return r[a.id] != null; }).length, tot: arts.length }; }
function groupArticles(arts) {
  var g = {}, order = [];
  arts.forEach(function (a) { var k = (a.categorie || '').trim() || 'Sans catégorie'; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(a); });
  return order.map(function (k) { return { cat: k, items: g[k] }; });
}

/* ---------- Chargement ---------- */
function stkLoadList() {
  var token = getToken(); if (!token) { STK.list = null; render(); return; }
  STK.loading = true; STK.err = null; render();
  return ghFetch('/repos/' + DATA_REPO + '/contents/stock', {}, token).then(function (files) {
    var js = (files || []).filter(function (f) { return /\.json$/.test(f.name); });
    return Promise.all(js.map(function (f) { return ghGetFile('stock/' + f.name, token).then(function (r) { if (r) STK.docs[r.json.id] = r.json; return r && r.json; }); }));
  }, function (e) { if (e.status === 404 || e.status === 409) return ghFetch('/repos/' + DATA_REPO, {}, token).then(function () { return []; }); throw e; })
    .then(function (docs) { STK.loading = false; STK.list = docs.filter(Boolean); render(); })
    .catch(function (e) { STK.loading = false; STK.err = e.status === 0 ? 'offline' : stkErr(e); STK.list = STK.list || []; render(); });
}
function stkOpen(id) {
  var saved = lsGet(opsKey(id)), o = null; try { o = saved ? JSON.parse(saved) : null; } catch (e) {}
  var remote = o ? o.remote : STK.docs[id];
  STK.cur = { id: id, remote: clone(remote), sha: o ? o.sha : null, ops: o ? o.ops : [], modLe: o ? o.modLe : null, isNew: o ? o.isNew : false, saving: false, savedAt: null, err: null };
  STK.cur.doc = curDoc(); STK.view = 'event'; STK.tab = 'jour'; STK.confirm = null; STK.msg = null;
  var days = Object.keys(STK.cur.doc.jours).sort(); STK.day = days[days.length - 1] || null;
  if (!STK.cur.doc.articles.length) STK.tab = 'articles';
  render(); window.scrollTo(0, 0);
  if (STK.cur.ops.length || STK.cur.isNew) saveCur();
  else if (getToken()) ghGetFile(stkPath(id), getToken()).then(function (r) { if (r && STK.cur && STK.cur.id === id && !STK.cur.ops.length) { STK.cur.remote = r.json; STK.cur.sha = r.sha; STK.cur.doc = curDoc(); STK.docs[id] = r.json; render(); } }, function () {});
}

/* ---------- Export / import de fichiers (secours sans GitHub, transfert entre tablettes) ---------- */
function saveJson(name, obj) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
/* Version la plus complète connue sur cet appareil : GitHub + modifications locales pas encore envoyées */
function stkBestDoc(id) {
  if (STK.cur && STK.cur.id === id && !STK.cur.demo) { var cd = clone(STK.cur.doc); if (STK.cur.ops.length && STK.cur.modLe) cd.majLe = STK.cur.modLe; return cd; }
  var o = null; try { o = JSON.parse(lsGet(opsKey(id)) || 'null'); } catch (e) {}
  if (o && o.remote) { var ld = (o.ops || []).reduce(function (d, op) { return applyOp(d, op); }, clone(o.remote)); if (o.ops && o.ops.length && o.modLe) ld.majLe = o.modLe; return ld; }
  return STK.docs[id] ? clone(STK.docs[id]) : null;
}
function stkCleanDoc(d) { d = clone(d); delete d.demo; return d; }
function stkExportOne(id) {
  var d = stkBestDoc(id); if (!d) { toast('Événement introuvable sur cet appareil'); return; }
  saveJson('stock_' + d.id + '_' + todayIso() + '.json', stkCleanDoc(d));
  toast('Fichier du stock téléchargé');
}
function stkExportAll() {
  var ids = {}; (STK.list || []).forEach(function (d) { ids[d.id] = 1; }); stkLocal().forEach(function (x) { ids[x.id] = 1; });
  var docs = Object.keys(ids).map(stkBestDoc).filter(Boolean).map(stkCleanDoc);
  if (!docs.length) { toast('Aucun stock à exporter sur cet appareil'); return; }
  saveJson('stocks_' + todayIso() + '.json', { format: 'admin/stock-lot', formatVersion: 1, exporteLe: new Date().toISOString(), evenements: docs });
  toast(docs.length + ' stock' + (docs.length > 1 ? 's' : '') + ' exporté' + (docs.length > 1 ? 's' : '') + ' dans un fichier');
}
function stkValid(d) { return d && d.format === 'admin/stock' && typeof d.id === 'string' && /^[a-z0-9-]{1,80}$/.test(d.id) && d.nom && Array.isArray(d.articles) && d.jours && typeof d.jours === 'object' && d.stockInitial && typeof d.stockInitial === 'object'; }
function stkImportFiles(files) {
  files = Array.prototype.slice.call(files || []); if (!files.length) return;
  var docs = [], bad = [], left = files.length;
  files.forEach(function (f) {
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var j = JSON.parse(rd.result), list = j && j.format === 'admin/stock-lot' && Array.isArray(j.evenements) ? j.evenements : [j];
        var ok = list.filter(stkValid); if (!ok.length) throw 0; docs = docs.concat(ok);
      } catch (e) { bad.push(f.name); }
      if (--left === 0) stkImportDocs(docs, bad);
    };
    rd.onerror = function () { bad.push(f.name); if (--left === 0) stkImportDocs(docs, bad); };
    rd.readAsText(f);
  });
}
function stkImportDocs(docs, bad) {
  if (!docs.length) { STK.msg = { err: true, t: 'Aucun stock lisible dans ' + (bad.length > 1 ? 'ces fichiers' : 'ce fichier') + ' (' + esc(bad.join(', ')) + '). Choisissez un fichier exporté depuis le module Stock.' }; render(); return; }
  var go = function () {
    var fresh = [], conf = [];
    docs.forEach(function (d) {
      d = stkCleanDoc(d);
      var local = null; try { local = JSON.parse(lsGet(opsKey(d.id)) || 'null'); } catch (e) {}
      if (local || STK.docs[d.id]) conf.push(d); else fresh.push(d);
    });
    fresh.forEach(function (d) { lsSet(opsKey(d.id), JSON.stringify({ remote: d, sha: null, ops: [], isNew: true, err: null })); });
    STK.imp = conf; STK.view = 'list'; STK.cur = null;
    STK.msg = fresh.length || bad.length ? { t: (fresh.length ? fresh.length + ' stock' + (fresh.length > 1 ? 's importés' : ' importé') + ' sur cette tablette' + (getToken() ? ' : ouvrez-' + (fresh.length > 1 ? 'les' : 'le') + ' pour ' + (fresh.length > 1 ? 'les' : 'l’') + 'enregistrer sur le serveur.' : ' (enregistré' + (fresh.length > 1 ? 's' : '') + ' sur le serveur après déverrouillage).') : '') + (bad.length ? ' Fichier' + (bad.length > 1 ? 's' : '') + ' ignoré' + (bad.length > 1 ? 's' : '') + ' : ' + esc(bad.join(', ')) + '.' : '') } : null;
    render();
  };
  if (getToken() && STK.list === null) { var pr = stkLoadList(); if (pr && pr.then) pr.then(go, go); else go(); } else go();
}
function stkImportReplace(d) {
  var local = null; try { local = JSON.parse(lsGet(opsKey(d.id)) || 'null'); } catch (e) {}
  if (STK.docs[d.id] && !(local && local.isNew)) lsSet(opsKey(d.id), JSON.stringify({ remote: local && local.remote ? local.remote : STK.docs[d.id], sha: local ? local.sha : null, ops: [{ t: 'doc', v: d }], isNew: false, err: null }));
  else lsSet(opsKey(d.id), JSON.stringify({ remote: d, sha: null, ops: [], isNew: true, err: null }));
}
function vStkImp() {
  var d = STK.imp && STK.imp[0]; if (!d) return '';
  var cur = stkBestDoc(d.id) || {}, ndays = function (x) { return Object.keys((x && x.jours) || {}).length; };
  function when(x) { return x && x.majLe ? new Date(x.majLe).toLocaleString('fr-BE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'date inconnue'; }
  var older = cur.majLe && d.majLe && d.majLe < cur.majLe;
  return '<section class="stkpend"><h3>« ' + esc(d.nom) + ' » existe déjà</h3>' +
    '<p class="lead">Sur cet appareil : modifié le ' + when(cur) + ', ' + ndays(cur) + ' jour' + (ndays(cur) > 1 ? 's' : '') + ', ' + (cur.articles || []).length + ' article' + ((cur.articles || []).length > 1 ? 's' : '') + '.<br>Dans le fichier : modifié le ' + when(d) + ', ' + ndays(d) + ' jour' + (ndays(d) > 1 ? 's' : '') + ', ' + d.articles.length + ' article' + (d.articles.length > 1 ? 's' : '') + '.</p>' +
    (older ? '<div class="alert err" style="margin-bottom:12px">Le fichier est plus ancien que la version de cet appareil : le remplacer effacerait les saisies plus récentes.</div>' : '') +
    '<p class="lead">Remplacer met le contenu du fichier à la place de l’événement (sur GitHub aussi, dès que possible).</p>' +
    '<div class="cat-acts"><button class="pick" data-s="impReplace">Remplacer par le fichier</button><button class="btn" data-s="impSkip">Ne pas importer</button></div>' +
    (STK.imp.length > 1 ? '<p class="hint">Encore ' + (STK.imp.length - 1) + ' autre' + (STK.imp.length > 2 ? 's' : '') + ' après celui-ci.</p>' : '') + '</section>';
}
document.addEventListener('change', function (e) { if (e.target.hasAttribute && e.target.hasAttribute('data-s-import')) { stkImportFiles(e.target.files); e.target.value = ''; } });
function demoEvent() {
  var arts = [['a1', 'Jupiler fût 50 L', 'fûts', 'Bières'], ['a2', 'Bière spéciale', 'bouteilles', 'Bières'], ['a3', 'Coca-Cola 33 cl', 'canettes', 'Softs'], ['a4', 'Eau plate 50 cl', 'bouteilles', 'Softs'], ['a5', 'Vin rouge', 'bouteilles', 'Vins'], ['a6', 'Cava', 'bouteilles', 'Bulles'], ['a7', 'Gobelets 25 cl', 'pièces', 'Matériel']];
  var init = { a1: 12, a2: 240, a3: 480, a4: 360, a5: 60, a6: 48, a7: 5000 };
  var d1 = { a1: 7, a2: 150, a3: 310, a4: 250, a5: 41, a6: 30, a7: 3400 }, d2 = { a1: 3, a2: 60, a3: 120, a4: 160, a5: 22, a6: 14, a7: 1500 };
  return { format: 'admin/stock', formatVersion: 1, id: 'exemple', nom: 'Soirée (exemple)', debut: '2026-10-16', statut: 'ouvert', creeLe: '2026-10-16T10:00:00Z', demo: true,
    articles: arts.map(function (a) { return { id: a[0], nom: a[1], unite: a[2], categorie: a[3], actif: true }; }), stockInitial: init,
    jours: { '2026-10-16': { livraisons: {}, restant: d1 }, '2026-10-17': { livraisons: { a1: 4, a3: 240 }, restant: d2 }, '2026-10-18': { livraisons: {}, restant: { a1: 2, a2: 31 } } } };
}

/* ---------- Rendu ---------- */
function renderStock() {
  var el = document.getElementById('mod');
  if (STK.view === 'event' && STK.cur) { el.innerHTML = vStkEvent() + vToast(); if (STK.tab === 'jour') applyStkFilter(); return; }
  if (STK.view === 'new') { el.innerHTML = vStkNew() + vToast(); return; }
  if (getToken() && STK.list === null && !STK.loading && !STK.err) { stkLoadList(); return; }
  el.innerHTML = vStkList() + vToast();
}
function vStkList() {
  var unlocked = !!getToken();
  var band = '<div class="band"><div class="band-top"><h1>Stock</h1></div><p class="soon-lead">Un stock par événement : encodez le stock de départ, comptez le restant chaque jour, clôturez en fin d’événement pour voir la consommation jour par jour.</p>' +
    '<div class="cat-acts" style="max-width:1180px;margin:16px auto 0">' + (unlocked ? '<button class="pick" data-s="new">+ Nouvel événement</button>' : '<button class="pick" data-a="go" data-v="parametres">Déverrouiller l’appareil</button>') +
    '<label class="ghost lab">Importer un fichier<input type="file" accept=".json,application/json" multiple data-s-import></label><button class="ghost" data-s="exportAll">Exporter tout</button>' +
    (unlocked ? '<button class="ghost" data-s="reloadList"' + (STK.loading ? ' disabled' : '') + '>Actualiser</button>' : '') + '</div></div>';
  var body = '';
  if (!unlocked) body += '<div class="alerts"><div class="alert">Le stock est enregistré dans le dépôt privé <span class="mono">' + esc(DATA_REPO) + '</span>. Déverrouillez l’appareil dans Paramètres pour le consulter et le mettre à jour.</div></div>';
  if (STK.err) body += '<div class="alerts"><div class="alert err">' + (STK.err === 'offline' ? ghErrText({ status: 0 }) : STK.err) + '</div></div>';
  if (STK.msg) body += '<div class="alerts"><div class="alert' + (STK.msg.err ? ' err' : '') + '">' + STK.msg.t + '</div></div>';
  body += vStkImp();
  var loc = stkLocal(), onGh = {};
  (STK.list || []).forEach(function (d) { onGh[d.id] = 1; });
  var pend = loc.filter(function (x) { return !onGh[x.id] || x.isNew; }), pendOps = {};
  loc.forEach(function (x) { if (onGh[x.id] && !x.isNew) pendOps[x.id] = x.n; });
  if (pend.length) body += '<section class="stkpend"><h3>Pas encore enregistrés sur le serveur</h3><p class="lead">Ces événements sont gardés sur cette tablette seulement. Ne videz pas les données du navigateur avant qu’ils soient envoyés.</p><div class="evgrid">' +
    pend.map(function (x) { var d = x.doc, days = Object.keys(d.jours || {}).sort();
      return '<div class="evcard"><button class="evopen" data-s="open" data-v="' + esc(x.id) + '"><span class="state warn">' + (x.isNew ? 'Sur cette tablette' : x.n + ' modification' + (x.n > 1 ? 's' : '') + ' non envoyée' + (x.n > 1 ? 's' : '')) + '</span><h3>' + esc(d.nom || x.id) + '</h3>' +
        '<p class="num">' + (d.debut ? dmy(d.debut) + ' · ' : '') + days.length + ' jour' + (days.length > 1 ? 's' : '') + ' · ' + (d.articles || []).length + ' article' + ((d.articles || []).length > 1 ? 's' : '') + '</p><p class="why">' + esc(stkLocalReason(x)) + '</p></button></div>'; }).join('') + '</div></section>';
  if (STK.loading) body += '<section><p class="empty">Chargement des événements…</p></section>';
  else if (unlocked && STK.list) {
    var open = STK.list.filter(function (d) { return d.statut !== 'cloture'; }), closed = STK.list.filter(function (d) { return d.statut === 'cloture'; });
    function card(d) {
      var days = Object.keys(d.jours || {}).sort(), last = days[days.length - 1];
      return '<div class="evcard"><button class="evopen" data-s="open" data-v="' + esc(d.id) + '"><span class="state ' + (d.statut === 'cloture' ? '' : 'ok') + '">' + (d.statut === 'cloture' ? 'Clôturé' : 'En cours') + '</span><h3>' + esc(d.nom) + '</h3>' +
        '<p class="num">' + dmy(d.debut) + (last && last !== d.debut ? ' → ' + dmy(last) : '') + ' · ' + days.length + ' jour' + (days.length > 1 ? 's' : '') + ' · ' + d.articles.length + ' article' + (d.articles.length > 1 ? 's' : '') + '</p>' + (pendOps[d.id] ? '<p class="why">' + pendOps[d.id] + ' modification' + (pendOps[d.id] > 1 ? 's' : '') + ' pas encore envoyée' + (pendOps[d.id] > 1 ? 's' : '') + ' depuis cette tablette</p>' : '') + '</button></div>';
    }
    body += '<section><h3>En cours</h3>' + (open.length ? '<div class="evgrid">' + open.map(card).join('') + '</div>' : '<p class="empty">Aucun événement en cours sur le serveur. Créez-en un avec « Nouvel événement ».</p>') + '</section>';
    if (closed.length) body += '<section><h3>Clôturés</h3><div class="evgrid">' + closed.sort(function (a, b) { return a.debut < b.debut ? 1 : -1; }).map(card).join('') + '</div></section>';
  }
  return band + '<main>' + body + '</main>';
}
function vStkNew() {
  var f = STK.newForm || (STK.newForm = { nom: '', debut: todayIso(), from: '', carry: true });
  var prev = (STK.list || []).slice().sort(function (a, b) { return a.debut < b.debut ? 1 : -1; });
  return '<div class="band"><div class="band-top"><h1>Nouvel événement</h1></div></div><main><section><form class="stkform" data-s-form="new">' +
    '<label class="fl" for="evNom">Nom de l’événement</label><input type="text" id="evNom" required value="' + esc(f.nom) + '" placeholder="Ex. Soirée de Noël 2026">' +
    '<label class="fl" for="evDebut">Premier jour</label><input type="date" id="evDebut" required value="' + esc(f.debut) + '">' +
    (prev.length ? '<label class="fl" for="evFrom">Reprendre les articles de</label><select id="evFrom"><option value="">Aucun : je crée ma liste</option>' + prev.map(function (d) { return '<option value="' + esc(d.id) + '"' + (f.from === d.id ? ' selected' : '') + '>' + esc(d.nom) + ' (' + dmy(d.debut) + ')</option>'; }).join('') + '</select>' +
      '<label class="tog"><input type="checkbox" id="evCarry"' + (f.carry ? ' checked' : '') + '>Avec leur stock restant comme stock de départ</label>' : '') +
    '<div class="cbtns"><button class="pick" type="submit">Créer l’événement</button><button class="btn" type="button" data-s="back">Annuler</button></div></form></section></main>';
}
function stkStatusHtml() {
  var c = STK.cur; if (!c) return '';
  if (c.demo) return '<span class="sv sv-demo">Exemple : rien n’est enregistré sur le serveur</span>';
  if (c.saving) return '<span class="sv">Enregistrement…</span>';
  if (c.err === 'offline') return '<span class="sv warn">Hors ligne : ' + c.ops.length + ' modification' + (c.ops.length > 1 ? 's gardées' : ' gardée') + ' sur l’appareil</span> <button class="ghost sm" data-s="save">Réessayer</button>';
  if (c.err) return '<span class="sv err">' + c.err + '</span> <button class="ghost sm" data-s="save">Réessayer</button>';
  if (!getToken() && c.isNew) return '<span class="sv warn">Pas encore enregistré sur le serveur : déverrouillez l’appareil (gardé sur cette tablette)</span>';
  if (!getToken() && c.ops.length) return '<span class="sv warn">' + c.ops.length + ' modification(s) non enregistrée(s) : déverrouillez l’appareil</span>';
  if (c.isNew) return '<span class="sv warn">Pas encore enregistré sur le serveur</span> <button class="ghost sm" data-s="save">Enregistrer maintenant</button>';
  if (c.ops.length) return '<span class="sv warn">' + c.ops.length + ' modification' + (c.ops.length > 1 ? 's' : '') + ' en attente</span> <button class="ghost sm" data-s="save">Enregistrer maintenant</button>';
  return '<span class="sv ok">Enregistré sur le serveur' + (c.savedAt ? ' à ' + String(c.savedAt.getHours()).padStart(2, '0') + ':' + String(c.savedAt.getMinutes()).padStart(2, '0') : '') + '</span>';
}
function stkStatusRefresh() { var s = document.getElementById('stkStatus'); if (s) s.innerHTML = stkStatusHtml(); }
function vStkEvent() {
  var c = STK.cur, d = c.doc, closed = d.statut === 'cloture';
  var tabs = [['jour', 'Comptage du jour'], ['articles', 'Articles et stock de départ'], ['bilan', closed ? 'Bilan' : 'Bilan et clôture']];
  var band = '<div class="band"><p class="crumb"><button class="linkish" data-s="back">← Tous les événements</button></p><div class="band-top evtitle"><h1>' + esc(d.nom) + (closed ? '<span class="pill">Clôturé</span>' : '') + '</h1>' + (closed ? '<button class="ghost sm delbtn" data-s="askDel" data-v="' + esc(d.id) + '"' + (STK.deleting ? ' disabled' : '') + '>Supprimer</button>' : '') + '</div>' +
    '<p class="cat-status num" style="max-width:1180px;margin:6px auto 0">Depuis le ' + dmy(d.debut) + ' · <span id="stkStatus">' + stkStatusHtml() + '</span>' + (c.demo ? '' : ' <button class="ghost sm" data-s="export">Exporter (fichier)</button>') + '</p>' +
    '<div class="stabs" role="tablist">' + tabs.map(function (t) { return '<button role="tab" aria-selected="' + (STK.tab === t[0]) + '" class="' + (STK.tab === t[0] ? 'on' : '') + '" data-s="tab" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div></div>';
  var body = STK.tab === 'articles' ? vStkArticles(d, closed) : STK.tab === 'bilan' ? vStkBilan(d, closed) : vStkDay(d, closed);
  var delPanel = closed && STK.confirm && STK.confirm.type === 'del' ? '<section class="pubpanel delpanel"><h3>Supprimer « ' + esc(d.nom) + ' » ?</h3><p class="lead">L\u2019événement et tous ses comptages disparaîtront de toutes les tablettes. Exportez d\u2019abord le bilan pour Excel si vous voulez le garder.</p>' +
    '<div class="cbtns"><button class="btn danger" data-s="del" data-v="' + esc(d.id) + '"' + (STK.deleting ? ' disabled' : '') + '>' + (STK.deleting ? 'Suppression…' : 'Supprimer définitivement') + '</button><button class="btn" data-s="cancel"' + (STK.deleting ? ' disabled' : '') + '>Annuler</button></div></section>' : '';
  return band + '<main>' + delPanel + (STK.msg ? '<div class="alerts"><div class="alert' + (STK.msg.err ? ' err' : STK.msg.ok ? ' ok' : '') + '">' + STK.msg.t + '</div></div>' : '') + body + '</main>';
}
function vStkDay(d, closed) {
  var calc = stkCalc(d), days = calc.days, arts = d.articles.filter(function (a) { return a.actif !== false; });
  if (!arts.length) return '<section><h3>Aucun article</h3><p class="lead">Ajoutez d’abord les articles et leur stock de départ.</p><button class="btn" data-s="tab" data-v="articles">Ajouter des articles</button></section>';
  if (STK.day && days.indexOf(STK.day) < 0) STK.day = days[days.length - 1] || null;
  var chips = days.map(function (x) { var p = dayProgress(d, x); return '<button class="chip' + (STK.day === x ? ' on' : '') + '" data-s="day" data-v="' + x + '">' + shortDate(x) + (p.n === p.tot ? ' ✓' : '') + (isLastDay(d, x) ? ' · dernier jour' : '') + '</button>'; }).join('');
  var next = days.length ? addDays(days[days.length - 1], 1) : d.debut, endDay = lastDayOf(d);
  var head = '<section class="dayhead"><div class="fgroup"><span>Jour</span>' + chips + (closed || endDay ? '' : '<button class="chip add" data-s="addDay" data-v="' + next + '">+ ' + shortDate(next) + '</button>') + '</div>' +
    (!closed && endDay ? '<p class="hint" style="margin-top:8px">Le ' + longDate(endDay) + ' est marqué comme dernier jour : pas de jour suivant à ajouter.</p>' : '') +
    (!closed ? '<p class="hint" style="margin-top:8px">Autre date : <input type="date" id="otherDay" aria-label="Ajouter un autre jour"> <button class="btn sm" data-s="addOther">Ajouter</button></p>' : '') + '</section>';
  if (!STK.day) return head + '<section><p class="empty">Ajoutez le premier jour (' + longDate(d.debut) + ') pour commencer le comptage.</p></section>';
  var di = days.indexOf(STK.day), p = dayProgress(d, STK.day), j = d.jours[STK.day], lastFlag = isLastDay(d, STK.day);
  var rows = groupArticles(arts).map(function (g) {
    return '<tr class="cat"><td colspan="5">' + esc(g.cat) + '</td></tr>' + g.items.map(function (a) {
      var r = calc.per[a.id][di], warn = r.conso != null && r.conso < -0.001, low = lastFlag ? null : lowAlert(calc.per[a.id], di);
      return '<tr id="row-' + esc(a.id) + '" class="art' + (low != null ? ' low' : '') + '" data-name="' + esc(normTxt(a.nom + ' ' + (a.categorie || ''))) + '"><td><strong>' + esc(a.nom) + '</strong><span class="sub">' + esc(a.unite || '') + '</span><span data-k="low">' + lowBadge(low) + '</span></td>' +
        '<td class="r num" data-k="debut">' + fmtQ(r.debut) + '</td>' +
        '<td class="r">' + vQtyCell('liv', a, fmtQ((j.livraisons || {})[a.id]), 'livré', 'Livré', closed) + '</td>' +
        '<td class="r">' + vQtyCell('rest', a, fmtQ((j.restant || {})[a.id]), 'à compter', 'Restant compté', closed) + '</td>' +
        '<td class="r num' + (warn ? ' neg' : '') + '" data-k="conso">' + vConsoCell(r) + '</td></tr>';
    }).join('');
  }).join('');
  return head + '<section><div class="row-between"><h3>' + longDate(STK.day).replace(/^./, function (c) { return c.toUpperCase(); }) + '</h3><span class="prog num" id="dayProg">' + p.n + ' / ' + p.tot + ' comptés</span></div>' +
    '<p class="lead">Notez les livraisons du jour et comptez ce qui reste en fin de journée. Consommé = début + livré − restant.</p>' +
    '<label class="tog lastday"><input type="checkbox" id="stkLast"' + (lastFlag ? ' checked' : '') + (closed ? ' disabled' : '') + '>Dernier jour de l\u2019événement : pas d\u2019alerte « stock bas »</label>' +
    '<div class="stkfind"><input type="search" id="stkQ" placeholder="Rechercher un article…" aria-label="Rechercher un article" value="' + esc(STK.q || '') + '" autocomplete="off">' +
    '<label class="tog"><input type="checkbox" id="stkTodo"' + (STK.onlyTodo ? ' checked' : '') + '>À compter seulement</label>' +
    '<label class="tog"><input type="checkbox" id="stkLow"' + (STK.onlyLow ? ' checked' : '') + '>Stock bas seulement</label></div>' +
    '<div class="scroll"><table class="stab"><thead><tr><th>Article</th><th class="r">Début</th><th class="r">Livré</th><th class="r">Restant compté</th><th class="r">Consommé</th></tr></thead><tbody>' + rows + '<tr class="nomatch" hidden><td colspan="5" class="empty">Aucun article ne correspond.</td></tr></tbody></table></div>' +
    (!closed && !Object.keys(j.livraisons || {}).length && !Object.keys(j.restant || {}).length ? '<p style="margin:14px 0 0"><button class="btn danger" data-s="delDay" data-v="' + STK.day + '">Retirer ce jour</button></p>' : '') + '</section>';
}
/* Recherche et filtres du comptage : appliqués sur les lignes déjà affichées (le focus reste dans les champs) */
function applyStkFilter() {
  var tb = document.querySelector('.stab:not(.bil):not(.arts) tbody'); if (!tb) return;
  var q = normTxt(STK.q).trim(), any = false, cat = null, catHas = false;
  function closeCat() { if (cat) cat.hidden = !catHas; }
  Array.prototype.forEach.call(tb.children, function (tr) {
    if (tr.classList.contains('cat')) { closeCat(); cat = tr; catHas = false; return; }
    if (!tr.classList.contains('art')) return;
    var aid = tr.id.slice(4), rest = document.getElementById('rest-' + aid), counted = rest && rest.value.trim() !== '';
    var show = (!q || tr.getAttribute('data-name').indexOf(q) >= 0) && (!STK.onlyTodo || !counted) && (!STK.onlyLow || tr.classList.contains('low'));
    tr.hidden = !show; if (show) { catHas = true; any = true; }
  });
  closeCat();
  var nm = tb.querySelector('.nomatch'); if (nm) nm.hidden = any;
}
/* Champ de quantité + bouton « + » (visible seulement quand le champ a déjà une valeur) pour ajouter un comptage */
function vQtyCell(f, a, val, ph, lab, closed) {
  var id = (f === 'liv' ? 'liv-' : 'rest-') + esc(a.id);
  return '<span class="qwrap"><input type="text" inputmode="decimal" class="qty num' + (f === 'rest' ? ' cnt' : '') + '" id="' + id + '" aria-label="' + lab + ' ' + esc(a.nom) + '" data-sf="' + f + '" data-v="' + esc(a.id) + '" value="' + val + '" placeholder="' + ph + '"' + (closed ? ' disabled' : '') + '>' +
    (closed ? '' : '<button type="button" class="qplus" data-s="plus" data-v="' + id + '" aria-label="Ajouter au ' + lab.toLowerCase() + ' de ' + esc(a.nom) + '" title="Ajouter une quantité"' + (val === '' ? ' hidden' : '') + '>+</button>') + '</span>';
}
function qtyPlusOpen(id) {
  var main = document.getElementById(id); if (!main) return;
  var wrap = main.parentNode; if (wrap.querySelector('.qadd')) { wrap.querySelector('.qadd input').focus(); return; }
  var box = document.createElement('span'); box.className = 'qadd';
  box.innerHTML = '<span class="qsign">+</span><input type="text" inputmode="decimal" class="qty num addin" aria-label="Quantité à ajouter" placeholder="à ajouter"><button type="button" class="btn sm qok">OK</button><button type="button" class="btn sm qx" aria-label="Annuler">✕</button>';
  wrap.appendChild(box);
  var inp = box.querySelector('input'), done = false;
  function close() { done = true; if (box.parentNode) box.parentNode.removeChild(box); }
  function commit() {
    if (done) return; var add = parseQ(inp.value);
    if (add === null) { close(); return; }
    if (isNaN(add) || add < 0) { inp.classList.add('bad'); inp.focus(); return; }
    var base = parseQ(main.value) || 0, tot = Math.round((base + add) * 100) / 100;
    close(); main.value = fmtQ(tot); stkInput(main);
    toast((main.getAttribute('data-sf') === 'liv' ? 'Livré' : 'Restant') + ' : ' + fmtQ(base) + ' + ' + fmtQ(add) + ' = ' + fmtQ(tot));
  }
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); commit(); } else if (e.key === 'Escape') { e.preventDefault(); close(); main.focus(); } });
  inp.addEventListener('blur', function () { setTimeout(function () { if (!done && document.activeElement !== inp && !box.contains(document.activeElement)) commit(); }, 150); });
  box.querySelector('.qok').addEventListener('click', commit);
  box.querySelector('.qx').addEventListener('click', function () { close(); });
  inp.focus();
}
function vConsoCell(r) {
  if (r.conso == null) return '<span class="faint">—</span>';
  return fmtQ(r.conso) + (r.conso < -0.001 ? '<span class="sub">restant &gt; disponible</span>' : '') + (r.couvre.length ? '<span class="sub">inclut ' + r.couvre.map(shortDate).join(', ') + '</span>' : '');
}
function vStkArticles(d, closed) {
  var rows = d.articles.map(function (a) {
    return '<tr class="' + (a.actif === false ? 'off' : '') + '"><td><input type="text" id="an-' + esc(a.id) + '" aria-label="Nom" data-sa="nom" data-v="' + esc(a.id) + '" value="' + esc(a.nom) + '"' + (closed ? ' disabled' : '') + '></td>' +
      '<td><input type="text" list="unites" id="au-' + esc(a.id) + '" aria-label="Unité" data-sa="unite" data-v="' + esc(a.id) + '" value="' + esc(a.unite || '') + '"' + (closed ? ' disabled' : '') + '></td>' +
      '<td><input type="text" list="stkcats" id="ac-' + esc(a.id) + '" aria-label="Catégorie" data-sa="categorie" data-v="' + esc(a.id) + '" value="' + esc(a.categorie || '') + '"' + (closed ? ' disabled' : '') + '></td>' +
      '<td class="r"><input type="text" inputmode="decimal" class="qty num" id="ai-' + esc(a.id) + '" aria-label="Stock de départ" data-sa="init" data-v="' + esc(a.id) + '" value="' + fmtQ(d.stockInitial[a.id]) + '" placeholder="0"' + (closed ? ' disabled' : '') + '></td>' +
      '<td class="c"><input type="checkbox" aria-label="Suivi" data-sa="actif" data-v="' + esc(a.id) + '"' + (a.actif !== false ? ' checked' : '') + (closed ? ' disabled' : '') + '></td></tr>';
  }).join('');
  var cats = {}; d.articles.forEach(function (a) { if (a.categorie) cats[a.categorie] = 1; });
  return '<section><h3>Articles et stock de départ</h3><p class="lead">Le stock de départ est ce que vous avez avant le premier jour. Un article ajouté en cours d’événement : laissez le départ à 0 et notez sa quantité en « Livré » le jour où il arrive. Décochez « Suivi » pour masquer un article sans perdre son historique.</p>' +
    '<datalist id="unites">' + UNITES.map(function (u) { return '<option value="' + u + '">'; }).join('') + '</datalist><datalist id="stkcats">' + Object.keys(cats).map(function (k) { return '<option value="' + esc(k) + '">'; }).join('') + '</datalist>' +
    '<div class="scroll"><table class="stab arts"><thead><tr><th>Article</th><th>Unité</th><th>Catégorie</th><th class="r">Départ</th><th class="c">Suivi</th></tr></thead><tbody>' + (rows || '<tr><td colspan="5" class="empty">Aucun article pour l’instant.</td></tr>') + '</tbody></table></div>' +
    (closed ? '' : '<p style="margin:14px 0 0"><button class="btn" data-s="addArt">+ Ajouter un article</button></p>') + '</section>';
}
function vStkBilan(d, closed) {
  var calc = stkCalc(d), days = calc.days, arts = d.articles;
  if (!days.length || !arts.length) return '<section><p class="empty">Le bilan apparaîtra après le premier comptage.</p></section>';
  var missing = []; days.forEach(function (x) { var p = dayProgress(d, x); if (p.n < p.tot) missing.push(shortDate(x) + ' (' + (p.tot - p.n) + ' non compté' + (p.tot - p.n > 1 ? 's' : '') + ')'); });
  var head = '<thead><tr><th>Article</th><th class="r">Départ</th><th class="r">Livré</th>' + days.map(function (x) { return '<th class="r">' + shortDate(x) + '</th>'; }).join('') + '<th class="r">Total consommé</th><th class="r">Restant</th></tr></thead>';
  var body = groupArticles(arts).map(function (g) {
    return '<tr class="cat"><td colspan="' + (days.length + 5) + '">' + esc(g.cat) + '</td></tr>' + g.items.map(function (a) {
      var rows = calc.per[a.id], liv = rows.reduce(function (s, r) { return s + r.liv; }, 0), tot = rows.reduce(function (s, r) { return s + (r.conso || 0); }, 0);
      var pending = rows.length && rows[rows.length - 1].restant == null;
      return '<tr><td><strong>' + esc(a.nom) + '</strong><span class="sub">' + esc(a.unite || '') + '</span></td><td class="r num">' + fmtQ(+(d.stockInitial[a.id] || 0)) + '</td><td class="r num">' + (liv ? fmtQ(liv) : '<span class="faint">0</span>') + '</td>' +
        rows.map(function (r) { return '<td class="r num' + (r.conso != null && r.conso < -0.001 ? ' neg' : '') + '">' + (r.conso == null ? '<span class="faint">—</span>' : fmtQ(r.conso)) + '</td>'; }).join('') +
        '<td class="r num"><strong>' + fmtQ(tot) + '</strong></td><td class="r num">' + fmtQ(calc.fin[a.id]) + (pending ? '<span class="sub">non compté</span>' : '') + (function () { var li = -1; rows.forEach(function (r, i) { if (r.restant != null) li = i; }); var q = li >= 0 && !isLastDay(d, days[li]) ? lowAlert(rows, li) : null; return q != null ? '<br>' + lowBadge(q) : ''; })() + '</td></tr>';
    }).join('');
  }).join('');
  var clot = '';
  if (!closed) {
    clot = STK.confirm === 'close'
      ? '<section class="pubpanel"><h3>Clôturer « ' + esc(d.nom) + ' » ?</h3><p class="lead">L’événement passe en lecture seule. Vous pourrez le rouvrir si besoin.</p>' + (missing.length ? '<div class="alert">Comptages incomplets : ' + missing.join(', ') + '. Les jours non comptés sont reportés sur le jour compté suivant.</div>' : '') +
        '<div class="cbtns" style="margin-top:12px"><button class="pick" data-s="close">Clôturer</button><button class="btn" data-s="cancel">Annuler</button></div></section>'
      : '<section><h3>Clôture</h3><p class="lead">En fin d’événement, clôturez pour figer les comptages.' + (missing.length ? ' Encore à compter : ' + missing.join(', ') + '.' : ' Tous les jours sont comptés.') + '</p><button class="pick" data-s="askClose">Clôturer l’événement</button></section>';
  } else clot = '<section><h3>Clôturé le ' + dmy((d.clotureLe || '').slice(0, 10)) + '</h3><p class="lead">Les comptages sont figés.</p><button class="btn" data-s="reopen">Rouvrir l’événement</button></section>';
  return '<section><div class="row-between"><h3>Consommation jour par jour</h3><button class="btn" data-s="csv">Exporter pour Excel</button></div>' +
    '<p class="lead">Consommé = début + livré − restant compté. Un « — » signale un jour pas encore compté : sa consommation est comptée le jour compté suivant.</p>' +
    '<div class="scroll"><table class="stab bil">' + head + '<tbody>' + body + '</tbody></table></div></section>' + clot;
}


/* ================= Bilan : charger depuis le serveur privé des ventes ================= */
/* Les caisses envoient leurs exports dans le dépôt privé SALES_REPO. On liste tous les .json du dépôt
   (API git/trees, récursif) et on les range par date trouvée dans le chemin (AAAA-MM-JJ). */
var SALES_REPO = DEPOT_VENTES;
var BGH = { open: false, loading: false, files: null, sel: {}, err: null, busy: false, tab: null };
function bghErr(e) {
  if (e && e.status === 0) return ghErrText(e);
  if (e && (e.status === 404 || e.status === 403)) return 'Le jeton n’a pas accès au dépôt ' + SALES_REPO + '. Ajoutez-le au jeton sur le serveur (voir Paramètres).';
  return ghErrText(e);
}
function bghParse(path) {
  var name = path.split('/').pop(), m = /(\d{4})-?(\d{2})-?(\d{2})/.exec(path), date = m ? m[1] + '-' + m[2] + '-' + m[3] : null;
  var label = name.replace(/\.json$/i, '').replace(/(\d{4})-?(\d{2})-?(\d{2})/, '').replace(/^ventes/i, '').replace(/[_\-]+/g, ' ').trim();
  var parts = path.split('/'), top = parts.length > 1 ? parts[0] : '', sub = parts.length > 2 ? parts.slice(1, -1).join('/') : '';
  if (top === 'soiree') label = label.replace(/\s+[a-z0-9]{3,8}$/i, '') || label;
  if (top === 'sapin') sub = sub === 'ventes' ? '' : sub === '' ? 'ancien emplacement' : sub; // v55 : ventes Sapins rangées dans sapin/ventes/ (caisse v42)
  return { path: path, name: name, date: date, label: label || name, dir: sub, top: top };
}
function bghOpen() {
  BGH.open = true; BGH.err = null;
  var token = getToken(); if (!token) { render(); return; }
  var B = BGH;
  B.loading = true; render();
  ghFetch('/repos/' + SALES_REPO + '/git/trees/HEAD?recursive=1', {}, token).then(function (t) {
    BGH.cxFiles = (t.tree || []).filter(function (x) { return x.type === 'blob' && /^sapin\/caisse\/.+\.json$/i.test(x.path); }).map(function (x) { return { path: x.path, sha: x.sha }; });
    return (t.tree || []).filter(function (x) { return x.type === 'blob' && /\.json$/i.test(x.path) && !/^(sapin\/)?(stock|caisse|commandes|factures|livraisons)\//.test(x.path); }).map(function (x) { var p = bghParse(x.path); p.sha = x.sha; return p; });
  }, function (e) { if (e.status === 409) return []; throw e; }).then(function (l) {
    B.loading = false; B.files = l.sort(function (a, b) { return (a.date || '') < (b.date || '') ? 1 : (a.date || '') > (b.date || '') ? -1 : a.label.localeCompare(b.label); }); render();
  }, function (e) { B.loading = false; B.err = bghErr(e); B.files = []; render(); });
}
function bghRaw(path, token) {
  token = tokenFor(SALES_REPO) || token;
  return fetch('https://api.github.com/repos/' + SALES_REPO + '/contents/' + path.split('/').map(encodeURIComponent).join('/'), { headers: { 'Accept': 'application/vnd.github.raw', 'Authorization': 'Bearer ' + token, 'X-GitHub-Api-Version': '2022-11-28' }, cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new GhError(r.status, ''); return r.text(); }, function () { throw new GhError(0, 'network'); });
}
function fileKey(p) { return p.replace(/\//g, ' › '); }
function bghLoad(paths, soiree, quiet) {
  var token = getToken(); if (!token || !paths.length) return;
  var ctx = BIL_CUR;
  BGH.busy = true; render();
  var have = {}, shaOf = {}; FILES.forEach(function (f) { have[f.name] = f.sha || 1; }); (BGH.files || []).forEach(function (f) { shaOf[f.path] = f.sha; });
  var todo = paths.filter(function (p) { var hv = have[fileKey(p)]; return !hv || (shaOf[p] && hv !== shaOf[p]); }), upd = 0;
  var skipped = 0, lastC = null;
  Promise.all(todo.map(function (p) { return bghRaw(p, token).then(function (txt) { return { p: p, txt: txt }; }); })).then(function (res) { var msg; bilWith(ctx, function () {
    res.forEach(function (r) {
      var entry = { name: fileKey(r.p), data: null, status: 'err', note: '', sha: shaOf[r.p] };
      for (var fi = FILES.length - 1; fi >= 0; fi--) if (FILES[fi].name === entry.name) { FILES.splice(fi, 1); upd++; }
      try { var d = soirConv(JSON.parse(r.txt), ctx); if (okVentes(d) && bilAllowed(ctx).indexOf(caisseOf(d.format)) < 0) entry.note = bilWrongNote(caisseOf(d.format)); else if (okVentes(d)) { entry.data = d; entry.status = 'ok'; entry.caisse = caisseOf(d.format); lastC = entry.caisse; } else entry.note = ERR_FORMAT; } catch (e) { entry.note = 'Fichier illisible (JSON invalide).'; }
      if (entry.status === 'ok' || !quiet) FILES.push(entry); else skipped++;
    });
    if (lastC) F.caisse = lastC;
    dedupe(); fixCaisse(); BGH.busy = false; BGH.open = false; BGH.sel = {};
    F.soiree = defSoiree(); F.bar = 'all';
    var nb = res.length - skipped;
    msg = (nb ? nb + ' fichier' + (nb > 1 ? 's' : '') + ' chargé' + (nb > 1 ? 's' : '') + ' depuis le serveur' + (upd ? ' (dont ' + upd + ' mis à jour)' : '') : res.length ? 'Aucun fichier de ventes lisible pour ce jour' : 'Ces fichiers sont déjà chargés'); });
    toast(msg);
  }, function (e) { bilWith(ctx, function () { BGH.busy = false; BGH.err = bghErr(e); }); render(); });
}
function vGhPanel() {
  if (!BGH.open) return '';
  var h = '<section class="ghpanel"><div class="row-between"><h3>Charger les ventes du serveur</h3><button class="btn sm" data-g="close">Fermer</button></div>';
  if (!getToken()) return h + '<p class="lead">Déverrouillez l’appareil dans Paramètres pour accéder au dépôt privé.</p><button class="btn" data-a="go" data-v="parametres">Aller dans Paramètres</button></section>';
  if (BGH.err) h += '<div class="alert err">' + BGH.err + '</div>';
  if (BGH.loading) return h + '<p class="empty">Chargement de la liste…</p></section>';
  if (!BGH.files || !BGH.files.length || !bghTabs().length) return h + (BGH.err ? '' : '<p class="empty">Aucun fichier de ventes de la ' + CAISSE_LABEL[BIL_CUR] + ' sur le serveur pour l’instant.</p>') + '</section>';
  var tabs = bghTabs(); if (BGH.tab === null || tabs.indexOf(BGH.tab) < 0) BGH.tab = tabs.indexOf(BIL_CUR) >= 0 ? BIL_CUR : tabs[0];
  var days = {}, loaded = {}; BGH.files.forEach(function (f) { if (f.top !== BGH.tab) return; var k = f.date || 'sans-date'; (days[k] = days[k] || []).push(f); }); FILES.forEach(function (f) { loaded[f.name] = f.sha || true; });
  var stale = BGH.files.filter(function (f) { var g = loaded[fileKey(f.path)]; return g && g !== true && f.sha && g !== f.sha; });
  var n = Object.keys(BGH.sel).filter(function (k) { return BGH.sel[k]; }).length;
  h += '<div class="ghtabs" role="tablist" aria-label="Dossiers du serveur">' + tabs.map(function (t) {
      var c = BGH.files.filter(function (f) { return f.top === t; }).length;
      return '<button role="tab" aria-selected="' + (BGH.tab === t) + '" class="' + (BGH.tab === t ? 'on' : '') + '" data-g="tab" data-v="' + esc(t) + '">' + esc(bghTabName(t)) + ' <span class="faint num">' + c + '</span></button>';
    }).join('') + '</div>' +
    (stale.length ? '<div class="alert">' + stale.length + ' fichier' + (stale.length > 1 ? 's' : '') + ' déjà chargé' + (stale.length > 1 ? 's ont' : ' a') + ' été modifié' + (stale.length > 1 ? 's' : '') + ' sur le serveur depuis (livraison ajoutée, caisse comptée après coup…). <button class="btn sm" data-g="refresh">Recharger ' + (stale.length > 1 ? 'ces fichiers' : 'ce fichier') + '</button></div>' : '') +
    '<p class="lead">' + (BGH.tab === 'bar' ? 'Une soirée qui dépasse minuit est répartie sur deux jours : « Charger les ventes » prend le jour et le lendemain.' : BGH.tab === 'soiree' ? 'Un fichier par appareil et par soirée : « Charger les ventes » charge tous les appareils de la soirée.' : '« Charger les ventes » charge les fichiers du jour.') + '</p><div class="ghdays">' +
    Object.keys(days).sort().reverse().map(function (d) {
      return '<div class="ghday"><div class="ghdate"><strong>' + (d === 'sans-date' ? 'Sans date' : longDate(d)) + '</strong>' + (d === 'sans-date' ? '' : '<button class="btn sm" data-g="soiree" data-v="' + d + '">Charger les ventes</button>') + '</div>' +
        days[d].slice().sort(function (a, b) { return a.label.localeCompare(b.label); }).map(function (f) { var g0 = loaded[fileKey(f.path)], old = g0 && g0 !== true && f.sha && g0 !== f.sha, got = g0 && !old;
          return '<label class="tog' + (got ? ' got' : '') + '" title="' + esc(f.path) + '"><input type="checkbox" data-gsel="' + esc(f.path) + '"' + (got ? ' checked disabled' : BGH.sel[f.path] ? ' checked' : '') + '>' + esc(f.label) + (f.dir ? ' <span class="faint">' + esc(f.dir) + '</span>' : '') + (got ? ' <span class="faint">déjà chargé</span>' : old ? ' <span class="warnt">modifié sur le serveur</span>' : '') + '</label>'; }).join('') + '</div>';
    }).join('') + '</div>' +
    '<div class="cbtns" style="margin-top:14px"><button class="pick" data-g="loadSel"' + (n && !BGH.busy ? '' : ' disabled') + '>' + (BGH.busy ? 'Chargement…' : 'Charger la sélection' + (n ? ' (' + n + ')' : '')) + '</button></div></section>';
  return h;
}
function bghSoireePaths(d) { var nx = BGH.tab === 'bar' ? addDays(d, 1) : d; return (BGH.files || []).filter(function (f) { return f.top === BGH.tab && (f.date === d || f.date === nx); }).map(function (f) { return f.path; }); }
/* Onglets = dossier parent (1er niveau) des fichiers : bar, sapin… ; fichiers à la racine -> « Autres » */
function bghTabs() { var o = {}; (BGH.files || []).forEach(function (f) { if (BIL_CUR === 'bar' ? (f.top === 'bar' || f.top === '') : f.top === BIL_CUR) o[f.top] = 1; }); var order = ['bar', 'sapin', 'soiree']; return Object.keys(o).sort(function (a, b) { var ia = order.indexOf(a), ib = order.indexOf(b); return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || (a === '' ? 1 : b === '' ? -1 : a.localeCompare(b)); }); }
function bghTabName(t) { if (t === 'sapin') return 'Ventes'; if (t === 'soiree') return 'Soirée'; return t === '' ? 'Autres' : t.charAt(0).toUpperCase() + t.slice(1).replace(/[_-]+/g, ' '); }
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-g]'); if (!b || b.disabled) return;
  var g = b.getAttribute('data-g'), v = b.getAttribute('data-v');
  if (g === 'open') bghOpen();
  else if (g === 'close') { BGH.open = false; render(); }
  else if (g === 'tab') { BGH.tab = v; render(); }
  else if (g === 'refresh') { var ld = {}; FILES.forEach(function (f) { ld[f.name] = f.sha; }); bghLoad((BGH.files || []).filter(function (f) { var s0 = ld[fileKey(f.path)]; return s0 && f.sha && s0 !== f.sha; }).map(function (f) { return f.path; })); }
  else if (g === 'loadSel') bghLoad(Object.keys(BGH.sel).filter(function (k) { return BGH.sel[k]; }));
  else if (g === 'soiree') bghLoad(bghSoireePaths(v), v, true);
});
document.addEventListener('change', function (e) {
  if (e.target.hasAttribute('data-gsel')) { BGH.sel[e.target.getAttribute('data-gsel')] = e.target.checked; var n = Object.keys(BGH.sel).filter(function (k) { return BGH.sel[k]; }).length, b = document.querySelector('[data-g=loadSel]'); if (b) { b.disabled = !n; b.textContent = 'Charger la sélection' + (n ? ' (' + n + ')' : ''); } }
});

/* ---------- Événements ---------- */
/* Après chaque saisie : recalcul de toutes les lignes du jour (début, consommé, alerte stock bas) */
function stkSoftRow() {
  if (!STK.cur) return;
  var d = STK.cur.doc, calc = stkCalc(d), di = calc.days.indexOf(STK.day); if (di < 0) return;
  var lastFlag = isLastDay(d, STK.day);
  d.articles.forEach(function (a) {
    var tr = document.getElementById('row-' + a.id); if (!tr || !calc.per[a.id]) return;
    var r = calc.per[a.id][di], cell = tr.querySelector('[data-k=conso]'), deb = tr.querySelector('[data-k=debut]');
    if (cell) { cell.innerHTML = vConsoCell(r); cell.classList.toggle('neg', r.conso != null && r.conso < -0.001); }
    if (deb) deb.textContent = fmtQ(r.debut);
    var low = lastFlag ? null : lowAlert(calc.per[a.id], di), lb = tr.querySelector('[data-k=low]'); tr.classList.toggle('low', low != null); if (lb) lb.innerHTML = lowBadge(low);
  });
  var p = dayProgress(d, STK.day), pe = document.getElementById('dayProg'); if (pe) pe.textContent = p.n + ' / ' + p.tot + ' comptés';
}
function stkCsv() {
  var d = STK.cur.doc, calc = stkCalc(d), rows = [['Catégorie', 'Article', 'Unité', 'Départ', 'Livré'].concat(calc.days.map(function (x) { return 'Consommé ' + dmy(x); })).concat(['Total consommé', 'Restant'])];
  d.articles.forEach(function (a) { var r = calc.per[a.id]; rows.push([a.categorie || '', a.nom, a.unite || '', +(d.stockInitial[a.id] || 0), r.reduce(function (s, x) { return s + x.liv; }, 0)].concat(r.map(function (x) { return x.conso == null ? '' : x.conso; })).concat([r.reduce(function (s, x) { return s + (x.conso || 0); }, 0), calc.fin[a.id]])); });
  download('stock_' + d.id + '.csv', rows); toast('Fichier pour Excel téléchargé');
}
function stkClick(el) {
  var s = el.getAttribute('data-s'), v = el.getAttribute('data-v'), c = STK.cur;
  if (s === 'new') { STK.view = 'new'; STK.newForm = null; render(); return; }
  if (s === 'back') { if (c && c.ops.length && !c.demo) saveCur(); STK.view = 'list'; STK.cur = null; STK.msg = null; render(); return; }
  if (s === 'reloadList') { STK.list = null; STK.err = null; stkLoadList(); return; }
  if (s === 'demo') { STK.cur = { id: 'exemple', demo: true, remote: demoEvent(), ops: [], sha: null }; STK.cur.doc = curDoc(); STK.view = 'event'; STK.tab = 'jour'; STK.day = '2026-10-18'; STK.msg = null; STK.confirm = null; render(); window.scrollTo(0, 0); return; }
  if (s === 'open') { STK.msg = null; stkOpen(v); return; }
  if (s === 'export') { if (c) stkExportOne(c.id); return; }
  if (s === 'exportAll') { stkExportAll(); return; }
  if (s === 'impSkip') { STK.imp.shift(); render(); return; }
  if (s === 'impReplace') { var di = STK.imp.shift(); if (di) { stkImportReplace(di); STK.msg = { t: '« ' + esc(di.nom) + ' » remplacé par le fichier' + (getToken() ? ' : ouvrez-le pour l’enregistrer sur le serveur.' : ' (enregistré sur le serveur après déverrouillage).') }; } render(); return; }
  if (s === 'askDel') { STK.confirm = { type: 'del', id: v }; render(); return; }
  if (s === 'del') { stkDelete(v); return; }
  if (s === 'tab') { STK.tab = v; STK.confirm = null; STK.msg = null; render(); return; }
  if (s === 'day') { STK.day = v; render(); return; }
  if (s === 'addDay') { addOp({ t: 'day', d: v }); STK.day = v; render(); return; }
  if (s === 'addOther') { var o = document.getElementById('otherDay').value, ld = lastDayOf(c.doc); if (!o) { toast('Choisissez une date'); return; } if (ld && o > ld) { toast('Impossible : le dernier jour est le ' + dmy(ld)); return; } addOp({ t: 'day', d: o }); STK.day = o; render(); return; }
  if (s === 'delDay') { addOp({ t: 'delday', d: v }); STK.day = null; render(); return; }
  if (s === 'plus') { qtyPlusOpen(v); return; }
  if (s === 'save') { if (c) { c.err = null; saveCur(); } return; }
  if (s === 'addArt') { var t = {}; c.doc.articles.forEach(function (a) { t[a.id] = 1; }); var id = uid('a', t), last = c.doc.articles[c.doc.articles.length - 1];
    addOp({ t: 'art', v: { id: id, nom: '', unite: last ? last.unite : 'bouteilles', categorie: last ? last.categorie : '', actif: true } }); render(); var f = document.getElementById('an-' + id); if (f) f.focus(); return; }
  if (s === 'askClose') { STK.confirm = 'close'; render(); return; }
  if (s === 'cancel') { if (STK.deleting) return; STK.confirm = null; render(); return; }
  if (s === 'close') { addOp({ t: 'meta', k: 'statut', v: 'cloture' }); addOp({ t: 'meta', k: 'clotureLe', v: new Date().toISOString() }); STK.confirm = null; saveCur(); STK.msg = { ok: true, t: 'Événement clôturé. Le bilan ci-dessous est définitif.' }; render(); return; }
  if (s === 'reopen') { addOp({ t: 'meta', k: 'statut', v: 'ouvert' }); addOp({ t: 'meta', k: 'clotureLe', v: null }); saveCur(); STK.msg = { t: 'Événement rouvert.' }; render(); return; }
  if (s === 'csv') { stkCsv(); return; }
}
function stkInput(el) {
  var c = STK.cur; if (!c) return;
  var f = el.getAttribute('data-sf') || el.getAttribute('data-sa'), aid = el.getAttribute('data-v');
  if (el.hasAttribute('data-sf')) {
    var q = parseQ(el.value); el.classList.toggle('bad', q !== null && (isNaN(q) || q < 0)); if (q !== null && (isNaN(q) || q < 0)) return;
    addOp({ t: 'set', p: ['jours', STK.day, f === 'liv' ? 'livraisons' : 'restant', aid], v: f === 'liv' && q === 0 ? null : q });
    var pb = el.parentNode && el.parentNode.querySelector('.qplus'); if (pb) pb.hidden = el.value.trim() === '';
    stkSoftRow(aid); return;
  }
  if (f === 'init') { var qi = parseQ(el.value); el.classList.toggle('bad', qi !== null && (isNaN(qi) || qi < 0)); if (qi !== null && (isNaN(qi) || qi < 0)) return; addOp({ t: 'set', p: ['stockInitial', aid], v: qi || null }); return; }
  var a = clone(c.doc.articles.filter(function (x) { return x.id === aid; })[0]); if (!a) return;
  if (f === 'actif') { a.actif = el.checked; el.closest('tr').classList.toggle('off', !el.checked); } else a[f] = el.value;
  addOp({ t: 'art', v: a });
}
function stkDelete(id) {
  var c = STK.cur, d = (c && c.id === id ? c.doc : STK.docs[id]) || {};
  if (d.statut !== 'cloture') { STK.confirm = null; STK.msg = { err: true, t: 'Seul un événement clôturé peut être supprimé.' }; render(); return; }
  if (c && c.demo) { STK.view = 'list'; STK.cur = null; STK.confirm = null; toast('Exemple supprimé'); return; }
  var token = getToken(); if (!token) return;
  STK.deleting = true; STK.err = null; render();
  ghGetFile(stkPath(id), token).then(function (r) {
    if (!r) return null;
    if (r.json.statut !== 'cloture') throw { custom: 'Cet événement a été rouvert sur une autre tablette : il ne peut plus être supprimé.' };
    return ghFetch('/repos/' + DATA_REPO + '/contents/' + stkPath(id), { method: 'DELETE', body: JSON.stringify({ message: 'Stock ' + (d.nom || id) + ' (suppression)', sha: r.sha }) }, token);
  }).then(function () {
    STK.deleting = false; STK.confirm = null; delete STK.docs[id]; lsSet(opsKey(id), null); clearTimeout(STK.timer);
    STK.view = 'list'; STK.cur = null; STK.msg = null;
    STK.list = (STK.list || []).filter(function (x) { return x.id !== id; });
    toast('« ' + (d.nom || id) + ' » supprimé');
  }, function (e) {
    STK.deleting = false; STK.confirm = null;
    var t = e && e.custom ? e.custom : e && (e.status === 409 || e.status === 422) ? 'L\u2019événement vient d\u2019être modifié sur une autre tablette. Rechargez-le puis recommencez.' : e && e.status === 0 ? ghErrText({ status: 0 }) : stkErr(e);
    if (STK.view === 'event') STK.msg = { err: true, t: t }; else STK.err = t;
    render();
  });
}
function stkSubmitNew() {
  var nom = document.getElementById('evNom').value.trim(), debut = document.getElementById('evDebut').value, fromEl = document.getElementById('evFrom'), from = fromEl ? fromEl.value : '', carry = document.getElementById('evCarry') ? document.getElementById('evCarry').checked : false;
  STK.newForm = { nom: nom, debut: debut, from: from, carry: carry };
  if (!nom || !debut) { toast('Indiquez le nom et le premier jour'); return; }
  var id = slug(nom, 32) + '-' + debut, taken = (STK.list || []).some(function (d) { return d.id === id; });
  if (taken) { toast('Un événement avec ce nom et cette date existe déjà'); return; }
  var doc = { format: 'admin/stock', formatVersion: 1, id: id, nom: nom, debut: debut, statut: 'ouvert', creeLe: new Date().toISOString(), articles: [], stockInitial: {}, jours: {} };
  if (from && STK.docs[from]) { var src = STK.docs[from], fin = stkCalc(src).fin; doc.articles = clone(src.articles); if (carry) src.articles.forEach(function (a) { if (fin[a.id]) doc.stockInitial[a.id] = fin[a.id]; }); }
  STK.cur = { id: id, remote: doc, sha: null, ops: [], isNew: true, saving: false }; STK.cur.doc = curDoc(); persistCur();
  STK.view = 'event'; STK.tab = 'articles'; STK.day = null; STK.msg = { ok: true, t: 'Événement créé. Vérifiez les articles et le stock de départ, puis passez au comptage du jour.' };
  render(); saveCur();
}
document.addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (b && !b.disabled) stkClick(b); });
document.addEventListener('input', function (e) { if (e.target.id === 'stkQ') { STK.q = e.target.value; applyStkFilter(); return; } if ((e.target.hasAttribute('data-sf') || e.target.hasAttribute('data-sa')) && e.target.type !== 'checkbox') stkInput(e.target); });
document.addEventListener('change', function (e) {
  if (e.target.id === 'stkLast' && STK.cur && STK.day) { addOp({ t: 'set', p: ['jours', STK.day, 'dernier'], v: e.target.checked ? true : null }); render(); return; }
  if (e.target.hasAttribute('data-sf')) { stkInput(e.target); return; }
  if (e.target.id === 'stkTodo' || e.target.id === 'stkLow') { STK[e.target.id === 'stkTodo' ? 'onlyTodo' : 'onlyLow'] = e.target.checked; applyStkFilter(); return; } if (e.target.hasAttribute('data-sa') && e.target.type === 'checkbox') stkInput(e.target); });
document.addEventListener('submit', function (e) { if (e.target.closest('[data-s-form]')) { e.preventDefault(); stkSubmitNew(); } });
window.addEventListener('online', function () { if (STK.cur && STK.cur.ops.length) saveCur(); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && STK.cur && STK.cur.ops.length) saveCur(); });
function stkHomeStatus() { var lp = stkLocal().filter(function (x) { return x.isNew; }).length; if (lp) return lp + ' événement' + (lp > 1 ? 's' : '') + ' pas encore sur le serveur'; if (!getToken()) return 'Déverrouillez l’appareil pour l’utiliser'; if (!STK.list) return 'Comptage quotidien par événement'; var o = STK.list.filter(function (d) { return d.statut !== 'cloture'; }).length; return o + ' événement' + (o > 1 ? 's' : '') + ' en cours'; }

/* ---------- Événements ---------- */
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-a]'); if (!el) return;
  var a = el.getAttribute('data-a'), v = el.getAttribute('data-v');
  if (a === 'go') { go(v); return; }
  if (a === 'sub') { var sp = v.split('/'); SUB[sp[0]] = sp[1]; go(sp[0]); return; }
  if (a === 'demo') { FILES = demoFiles().map(function (f) { return { name: f.name, data: f.data, status: 'ok', note: '', caisse: 'bar' }; }); F.caisse = 'bar'; dedupe(); F.soiree = defSoiree(); F.bar = 'all'; toast('Exemples chargés : 2 bars, 1 soirée'); return; }
  if (a === 'cdet') { CAISSE_OPEN[v] = !CAISSE_OPEN[v]; render(); return; }
  if (a === 'caisse') { F.caisse = v; F.bar = 'all'; F.soiree = defSoiree(); render(); return; }
  if (a === 'soiree') F.soiree = v;
  else if (a === 'bar') F.bar = v;
  else if (a === 'artview') ART_VIEW = v;
  else if (a === 'rm') { FILES.splice(+v, 1); dedupe(); if ((soirees().indexOf(F.soiree) < 0 && F.soiree !== 'all') || (F.soiree === 'all' && soirees().length < 2)) F.soiree = defSoiree(); if (F.bar !== 'all' && !bars().some(function (b) { return b.id === F.bar; })) F.bar = 'all'; }
  else if (a === 'clear') { FILES = []; F = { soiree: null, bar: 'all', caisse: null }; DISMISSED = {}; }
  else if (a === 'dismiss') { var sw = shownWarnings()[+v]; if (sw) DISMISSED[sw.t] = 1; }
  else if (a === 'dismissAll') { shownWarnings().forEach(function (x) { DISMISSED[x.t] = 1; }); }
  else if (a === 'print') { window.print(); return; }
  else if (a === 'csv') { exportCsv(); return; }
  else if (a === 'theme') { var t = isDark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem(THEME_KEY, t); } catch (er) {} }
  render();
});
document.addEventListener('change', function (e) { if (e.target.hasAttribute('data-files')) { addFiles(e.target.files); e.target.value = ''; } });
function bindDrop() {
  var z = document.getElementById('drop'); if (!z) return;
  ['dragenter', 'dragover'].forEach(function (t) { z.addEventListener(t, function (e) { e.preventDefault(); z.classList.add('over'); }); });
  ['dragleave', 'drop'].forEach(function (t) { z.addEventListener(t, function (e) { e.preventDefault(); z.classList.remove('over'); }); });
  z.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files.length) addFiles(e.dataTransfer.files); });
}
/* Glisser des fichiers n'importe où sur la page */
window.addEventListener('dragover', function (e) { e.preventDefault(); });
window.addEventListener('drop', function (e) { e.preventDefault(); if (curSub() === 'bilan' && !e.target.closest('#drop') && e.dataTransfer && e.dataTransfer.files.length) addFiles(e.dataTransfer.files); });
render();

;

if ('serviceWorker' in navigator) window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
