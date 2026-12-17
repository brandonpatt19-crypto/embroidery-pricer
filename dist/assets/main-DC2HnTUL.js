var Dt=Object.defineProperty;var _t=(e,r,i)=>r in e?Dt(e,r,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[r]=i;var Pe=(e,r,i)=>_t(e,typeof r!="symbol"?r+"":r,i);(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))t(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&t(s)}).observe(document,{childList:!0,subtree:!0});function i(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(n){if(n.ep)return;n.ep=!0;const o=i(n);fetch(n.href,o)}})();const Rt=["organic_or_direct","outreach","demo","paid_search"],Ot=["rates","job_options","quote_output","other"];function At(e,r){return e==="yes"?["feedback_yes"]:e!=="not_yet"?[]:["feedback_not_yet",...Ot.includes(r)?[`feedback_reason_${r}`]:[]]}const rt="embroidery_pricer_source_v1";function Ht(e){return typeof e=="string"&&Rt.includes(e)}function it(e,r){const i=new URLSearchParams(e).getAll("ec_source"),t=i.length===1?i[0]:"",n=t==="outreach"||t==="demo"||t==="paid_search"?t:"organic_or_direct";try{const o=r==null?void 0:r.getItem(rt);if(Ht(o))return o;r==null||r.setItem(rt,n)}catch{}return n}function gt(){try{return it(window.location.search,window.sessionStorage)}catch{return it(window.location.search)}}const nt="Starting values: change to yours",be=[{label:"1–11",minQty:1,maxQty:11,discount:0},{label:"12–23",minQty:12,maxQty:23,discount:.05},{label:"24–47",minQty:24,maxQty:47,discount:.1},{label:"48–143",minQty:48,maxQty:143,discount:.15},{label:"144+",minQty:144,maxQty:null,discount:.2}],yt={ratePer1000Stitches:1.5,pieceFee:1,minimumPerPiece:5,colorsIncluded:6,extraColorFee:.5,quantityBreaks:be.map(e=>({...e})),garmentMarkup:.4,machineSpeed:650,colorChangeSeconds:30,hoopingMinutes:1,heads:1,consumablesCostPerPiece:.25,operatorHourlyWage:18};function Fe(){return{...yt,quantityBreaks:be.map(e=>({...e}))}}function D(e){if(!Number.isFinite(e))return 0;const r=e<0?-1:1,i=Math.abs(e);return r*Math.floor(i*100+.5+1e-9)/100}function Qt(e,r){const i=Math.max(1,Math.floor(e)),t=[...r].sort((n,o)=>n.minQty-o.minQty);for(const n of t)if(i>=n.minQty&&(n.maxQty===null||i<=n.maxQty))return n;for(let n=t.length-1;n>=0;n--)if(i>=t[n].minQty)return t[n];return t[0]??{label:"1+",minQty:1,maxQty:null,discount:0}}function Ut(e){const r=Math.max(0,e.stitches),i=Math.max(0,e.colorChanges),t=Math.max(1,Math.floor(e.quantity)),n=e.machineSpeed>0?e.machineSpeed:650,o=Math.max(0,e.colorChangeSeconds),s=Math.max(0,e.hoopingMinutes),l=e.heads>0?Math.floor(e.heads):1,m=r/n+i*(o/60)+s,x=D(m),b=m*t/l,y=D(b);return{minutesPerPieceRaw:m,minutesPerPiece:x,orderMachineMinutesRaw:b,orderMachineMinutes:y}}function Wt(e,r=yt){const i=Math.max(0,e.stitches),t=Math.max(1,Math.floor(e.colors)),n=e.colorChanges!==void 0?Math.max(0,Math.floor(e.colorChanges)):Math.max(0,t-1),o=Math.max(1,Math.floor(e.quantity)),s=Math.max(0,t-Math.max(0,Math.floor(r.colorsIncluded))),l=i/1e3*r.ratePer1000Stitches+r.pieceFee+r.extraColorFee*s,m=Qt(o,r.quantityBreaks),x=m.discount,b=l*(1-x),y=b<r.minimumPerPiece,v=Math.max(b,r.minimumPerPiece),B=D(v),N=e.customerSuppliesGarment?0:Math.max(0,e.garmentCost),M=N*(1+r.garmentMarkup),g=D(M),u=D(v+M),F=e.applySetupFee?D(Math.max(0,e.setupFee)):0,I=D(u*o+F),p=Ut({stitches:i,colorChanges:n,quantity:o,machineSpeed:r.machineSpeed,colorChangeSeconds:r.colorChangeSeconds,hoopingMinutes:r.hoopingMinutes,heads:r.heads}),$=p.minutesPerPiece>0?D(B/p.minutesPerPiece*60):0,T=D(Math.max(0,r.consumablesCostPerPiece??.25)),O=Math.max(0,r.operatorHourlyWage??18),c=D(Math.max(0,r.hoopingMinutes)/60*O),w=D(N+T+c),S=D(u-w),f=D(S*o+F),h=p.orderMachineMinutes>0?D(f/p.orderMachineMinutes*60):0,L=r.quantityBreaks.map(k=>{const q=l*(1-k.discount),A=Math.max(q,r.minimumPerPiece),Y=D(A),K=D(A+M),E=D(K*k.minQty+F),V=p.minutesPerPiece>0?D(Y/p.minutesPerPiece*60):0;return{label:k.label,minQty:k.minQty,maxQty:k.maxQty,discount:k.discount,decorationPerPiece:Y,garmentPerPiece:g,perPiece:K,sampleOrderTotal:E,effectiveHourlyRate:V}});return{stitches:i,colors:t,colorChanges:n,extraColors:s,quantity:o,activeBreak:m,breakDiscount:x,baseDecoration:D(l),discountedDecorationRaw:b,minimumApplied:y,decorationPerPiece:B,garmentPerPiece:g,perPiece:u,setupFeeApplied:F,orderTotal:I,minutesPerPieceRaw:p.minutesPerPieceRaw,minutesPerPiece:p.minutesPerPiece,orderMachineMinutesRaw:p.orderMachineMinutesRaw,orderMachineMinutes:p.orderMachineMinutes,effectiveHourlyRate:$,consumablesPerPiece:T,laborPerPiece:c,netMarginPerPiece:S,netOrderProfit:f,netHourlyProfit:h,breakTable:L}}const ke="embroidery_pricer_settings_v1";function X(e){return typeof e=="number"&&Number.isFinite(e)&&e>=0}function Gt(e){return!Array.isArray(e)||e.length!==be.length?be.map(r=>({...r})):be.map((r,i)=>{const t=e[i],n=t&&typeof t.discount=="number"&&Number.isFinite(t.discount)?Math.min(1,Math.max(0,t.discount)):r.discount;return{label:r.label,minQty:r.minQty,maxQty:r.maxQty,discount:n}})}function Yt(e){const r={rates:Fe(),defaultSetupFee:0};try{const i=e!==void 0?e:typeof window<"u"?window.localStorage:null;if(!i)return r;const t=i.getItem(ke);if(!t)return r;const n=JSON.parse(t),o=n.rates??{},s=r.rates,l={ratePer1000Stitches:X(o.ratePer1000Stitches)?o.ratePer1000Stitches:s.ratePer1000Stitches,pieceFee:X(o.pieceFee)?o.pieceFee:s.pieceFee,minimumPerPiece:X(o.minimumPerPiece)?o.minimumPerPiece:s.minimumPerPiece,colorsIncluded:X(o.colorsIncluded)?Math.floor(o.colorsIncluded):s.colorsIncluded,extraColorFee:X(o.extraColorFee)?o.extraColorFee:s.extraColorFee,quantityBreaks:Gt(o.quantityBreaks),garmentMarkup:X(o.garmentMarkup)?o.garmentMarkup:s.garmentMarkup,machineSpeed:X(o.machineSpeed)&&o.machineSpeed>0?o.machineSpeed:s.machineSpeed,colorChangeSeconds:X(o.colorChangeSeconds)?o.colorChangeSeconds:s.colorChangeSeconds,hoopingMinutes:X(o.hoopingMinutes)?o.hoopingMinutes:s.hoopingMinutes,heads:X(o.heads)&&o.heads>=1?Math.floor(o.heads):s.heads,consumablesCostPerPiece:X(o.consumablesCostPerPiece)?o.consumablesCostPerPiece:s.consumablesCostPerPiece??.25,operatorHourlyWage:X(o.operatorHourlyWage)?o.operatorHourlyWage:s.operatorHourlyWage??18},m=X(n.defaultSetupFee)?n.defaultSetupFee:0;return{rates:l,defaultSetupFee:m}}catch{return r}}function Jt(e,r){try{const i=r!==void 0?r:typeof window<"u"?window.localStorage:null;return i?(i.setItem(ke,JSON.stringify(e)),!0):!1}catch{return!1}}function jt(e){try{const r=e!==void 0?e:typeof window<"u"?window.localStorage:null;if(!r)return;r.removeItem(ke)}catch{}}const Ne=[null,{hex:"#0e1f7c",description:"Prussian Blue",catalogNumber:"1",brand:"Brother",chart:"Brother"},{hex:"#0a55a3",description:"Blue",catalogNumber:"2",brand:"Brother",chart:"Brother"},{hex:"#008777",description:"Teal Green",catalogNumber:"3",brand:"Brother",chart:"Brother"},{hex:"#4b6baf",description:"Cornflower Blue",catalogNumber:"4",brand:"Brother",chart:"Brother"},{hex:"#ed171f",description:"Red",catalogNumber:"5",brand:"Brother",chart:"Brother"},{hex:"#d15c00",description:"Reddish Brown",catalogNumber:"6",brand:"Brother",chart:"Brother"},{hex:"#913697",description:"Magenta",catalogNumber:"7",brand:"Brother",chart:"Brother"},{hex:"#e49acb",description:"Light Lilac",catalogNumber:"8",brand:"Brother",chart:"Brother"},{hex:"#915fac",description:"Lilac",catalogNumber:"9",brand:"Brother",chart:"Brother"},{hex:"#9ed67d",description:"Mint Green",catalogNumber:"10",brand:"Brother",chart:"Brother"},{hex:"#e8a900",description:"Deep Gold",catalogNumber:"11",brand:"Brother",chart:"Brother"},{hex:"#feba35",description:"Orange",catalogNumber:"12",brand:"Brother",chart:"Brother"},{hex:"#ffff00",description:"Yellow",catalogNumber:"13",brand:"Brother",chart:"Brother"},{hex:"#70bc1f",description:"Lime Green",catalogNumber:"14",brand:"Brother",chart:"Brother"},{hex:"#ba9800",description:"Brass",catalogNumber:"15",brand:"Brother",chart:"Brother"},{hex:"#a8a8a8",description:"Silver",catalogNumber:"16",brand:"Brother",chart:"Brother"},{hex:"#7d6f00",description:"Russet Brown",catalogNumber:"17",brand:"Brother",chart:"Brother"},{hex:"#ffffb3",description:"Cream Brown",catalogNumber:"18",brand:"Brother",chart:"Brother"},{hex:"#4f5556",description:"Pewter",catalogNumber:"19",brand:"Brother",chart:"Brother"},{hex:"#000000",description:"Black",catalogNumber:"20",brand:"Brother",chart:"Brother"},{hex:"#0b3d91",description:"Ultramarine",catalogNumber:"21",brand:"Brother",chart:"Brother"},{hex:"#770176",description:"Royal Purple",catalogNumber:"22",brand:"Brother",chart:"Brother"},{hex:"#293133",description:"Dark Gray",catalogNumber:"23",brand:"Brother",chart:"Brother"},{hex:"#2a1301",description:"Dark Brown",catalogNumber:"24",brand:"Brother",chart:"Brother"},{hex:"#f64a8a",description:"Deep Rose",catalogNumber:"25",brand:"Brother",chart:"Brother"},{hex:"#b27624",description:"Light Brown",catalogNumber:"26",brand:"Brother",chart:"Brother"},{hex:"#fcbbc5",description:"Salmon Pink",catalogNumber:"27",brand:"Brother",chart:"Brother"},{hex:"#fe370f",description:"Vermilion",catalogNumber:"28",brand:"Brother",chart:"Brother"},{hex:"#f0f0f0",description:"White",catalogNumber:"29",brand:"Brother",chart:"Brother"},{hex:"#6a1c8a",description:"Violet",catalogNumber:"30",brand:"Brother",chart:"Brother"},{hex:"#a8ddc4",description:"Seacrest",catalogNumber:"31",brand:"Brother",chart:"Brother"},{hex:"#2584bb",description:"Sky Blue",catalogNumber:"32",brand:"Brother",chart:"Brother"},{hex:"#feb343",description:"Pumpkin",catalogNumber:"33",brand:"Brother",chart:"Brother"},{hex:"#fff36b",description:"Cream Yellow",catalogNumber:"34",brand:"Brother",chart:"Brother"},{hex:"#d0a660",description:"Khaki",catalogNumber:"35",brand:"Brother",chart:"Brother"},{hex:"#d15400",description:"Clay Brown",catalogNumber:"36",brand:"Brother",chart:"Brother"},{hex:"#66ba49",description:"Leaf Green",catalogNumber:"37",brand:"Brother",chart:"Brother"},{hex:"#134a46",description:"Peacock Blue",catalogNumber:"38",brand:"Brother",chart:"Brother"},{hex:"#878787",description:"Gray",catalogNumber:"39",brand:"Brother",chart:"Brother"},{hex:"#d8ccc6",description:"Warm Gray",catalogNumber:"40",brand:"Brother",chart:"Brother"},{hex:"#435607",description:"Dark Olive",catalogNumber:"41",brand:"Brother",chart:"Brother"},{hex:"#fdd9de",description:"Flesh Pink",catalogNumber:"42",brand:"Brother",chart:"Brother"},{hex:"#f993bc",description:"Pink",catalogNumber:"43",brand:"Brother",chart:"Brother"},{hex:"#003822",description:"Deep Green",catalogNumber:"44",brand:"Brother",chart:"Brother"},{hex:"#b2afd4",description:"Lavender",catalogNumber:"45",brand:"Brother",chart:"Brother"},{hex:"#686ab0",description:"Wisteria Violet",catalogNumber:"46",brand:"Brother",chart:"Brother"},{hex:"#efe3b9",description:"Beige",catalogNumber:"47",brand:"Brother",chart:"Brother"},{hex:"#f73866",description:"Carmine",catalogNumber:"48",brand:"Brother",chart:"Brother"},{hex:"#b54b64",description:"Amber Red",catalogNumber:"49",brand:"Brother",chart:"Brother"},{hex:"#132b1a",description:"Olive Green",catalogNumber:"50",brand:"Brother",chart:"Brother"},{hex:"#c70156",description:"Dark Fuchsia",catalogNumber:"51",brand:"Brother",chart:"Brother"},{hex:"#fe9e32",description:"Tangerine",catalogNumber:"52",brand:"Brother",chart:"Brother"},{hex:"#a8deeb",description:"Light Blue",catalogNumber:"53",brand:"Brother",chart:"Brother"},{hex:"#00673e",description:"Emerald Green",catalogNumber:"54",brand:"Brother",chart:"Brother"},{hex:"#4e2990",description:"Purple",catalogNumber:"55",brand:"Brother",chart:"Brother"},{hex:"#2f7e20",description:"Moss Green",catalogNumber:"56",brand:"Brother",chart:"Brother"},{hex:"#ffcccc",description:"Flesh Pink",catalogNumber:"57",brand:"Brother",chart:"Brother"},{hex:"#ffd911",description:"Harvest Gold",catalogNumber:"58",brand:"Brother",chart:"Brother"},{hex:"#095ba6",description:"Electric Blue",catalogNumber:"59",brand:"Brother",chart:"Brother"},{hex:"#f0f970",description:"Lemon Yellow",catalogNumber:"60",brand:"Brother",chart:"Brother"},{hex:"#e3f35b",description:"Fresh Green",catalogNumber:"61",brand:"Brother",chart:"Brother"},{hex:"#ff9900",description:"Orange",catalogNumber:"62",brand:"Brother",chart:"Brother"},{hex:"#fff08d",description:"Cream Yellow",catalogNumber:"63",brand:"Brother",chart:"Brother"},{hex:"#ffc8c8",description:"Applique",catalogNumber:"64",brand:"Brother",chart:"Brother"}],ot=[{hex:"#1d4ed8",description:"Royal Blue (Default 1)"},{hex:"#dc2626",description:"Crimson Red (Default 2)"},{hex:"#15803d",description:"Forest Green (Default 3)"},{hex:"#d97706",description:"Amber Gold (Default 4)"},{hex:"#7c3aed",description:"Violet Purple (Default 5)"},{hex:"#0f766e",description:"Teal (Default 6)"},{hex:"#be185d",description:"Magenta (Default 7)"},{hex:"#374151",description:"Charcoal (Default 8)"},{hex:"#ea580c",description:"Burnt Orange (Default 9)"},{hex:"#0284c7",description:"Sky Blue (Default 10)"},{hex:"#4d7c0f",description:"Olive Green (Default 11)"},{hex:"#111827",description:"Jet Black (Default 12)"}];function at(e){const r=ot[e%ot.length];return{hex:r.hex,description:r.description,catalogNumber:String(e+1),brand:"Default Palette"}}function Xt(e,r=3,i=null,t=!0){let n=-1,o=e.length-1,s=0,l=0,m=0,x=0,b=0,y=0,v=!1,B=!0;for(;n<o;){n+=1;const N=e[n],M=N.x-s,g=N.y-l;s=N.x,l=N.y;const u=N.command;if(u==="STITCH"||u==="SEQUIN_EJECT"?(B=!1,v=!1):(u==="COLOR_CHANGE"||u==="TRIM")&&(B=!0,v=!1),u==="JUMP"){if(v||(b=0,y=0,m=0,x=n,v=!0),m+=1,b+=M,y+=g,!B&&(m===r||i!==null&&(Math.abs(y)>i||Math.abs(b)>i))){const F=x>0?e[x-1].x:0,I=x>0?e[x-1].y:0;e.splice(x,0,{x:F,y:I,command:"TRIM"}),x+=1,n+=1,o+=1,B=!0}t&&b===0&&y===0&&(e.splice(x,n+1-x),n=x-1,o=e.length-1)}}}function Vt(e,r){return!e||!r?!1:e.hex.toLowerCase()===r.hex.toLowerCase()&&(e.description??"")===(r.description??"")&&(e.catalogNumber??"")===(r.catalogNumber??"")&&(e.brand??"")===(r.brand??"")&&(e.chart??"")===(r.chart??"")}function Kt(e,r){let i=0,t=!0,n=null;for(let o=0;o<e.length;o++){const l=e[o].command;if(l==="STITCH"){if(t){if(i>=r.length)return;n!==null&&i!==0&&Vt(r[i-1]??void 0,r[i]??void 0)?(r.splice(i,1),e[n].command="STOP"):i+=1,t=!1}}else l==="COLOR_CHANGE"&&(t=!0,n=o)}}function vt(e){const{format:r,filename:i,label:t,stitches:n,threads:o,warnings:s,headerMetadata:l}=e;let m=0,x=0,b=0,y=0,v=0,B=1/0,N=1/0,M=-1/0,g=-1/0;for(const E of n)switch(E.x>M&&(M=E.x),E.x<B&&(B=E.x),E.y>g&&(g=E.y),E.y<N&&(N=E.y),E.command){case"STITCH":m+=1;break;case"JUMP":x+=1;break;case"TRIM":b+=1;break;case"COLOR_CHANGE":y+=1;break;case"STOP":v+=1;break}const u=n.length>0&&Number.isFinite(B)&&Number.isFinite(M),F=u?B/10:0,I=u?N/10:0,p=u?M/10:0,$=u?g/10:0,T=u?(M-B)/10:0,O=u?(g-N)/10:0,c=T/25.4,w=O/25.4,S=y+1,f=[];for(let E=0;E<S;E++){const V=o[E];V&&V.hex?f.push(V):f.push(at(E))}const h=[];let L=0,k=[],q=[],A=0;const Y=()=>{q.length>0&&(k.push({points:q}),q=[])},K=()=>{Y(),h.push({index:L,color:f[L]??at(L),stitchCount:A,segments:k}),L+=1,k=[],A=0};for(const E of n)E.command==="STITCH"?(q.push({x:E.x/10,y:E.y/10}),A+=1):E.command==="COLOR_CHANGE"?K():Y();return K(),{format:r,filename:i,label:t,normalStitches:m,jumps:x,trims:b,colorChanges:y,stops:v,threadBlocks:S,widthMm:T,heightMm:O,widthIn:c,heightIn:w,boundsMm:{minX:F,minY:I,maxX:p,maxY:$},threads:f,blocks:h,warnings:s,headerMetadata:l}}const fe=512;function R(e,r){return e>>r&1}function zt(e,r,i){let t=0;return t+=R(i,2)*81,t+=R(i,3)*-81,t+=R(r,2)*27,t+=R(r,3)*-27,t+=R(e,2)*9,t+=R(e,3)*-9,t+=R(r,0)*3,t+=R(r,1)*-3,t+=R(e,0)*1,t+=R(e,1)*-1,t}function Zt(e,r,i){let t=0;return t+=R(i,5)*81,t+=R(i,4)*-81,t+=R(r,5)*27,t+=R(r,4)*-27,t+=R(e,5)*9,t+=R(e,4)*-9,t+=R(r,7)*3,t+=R(r,6)*-3,t+=R(e,7)*1,t+=R(e,6)*-1,-t}function er(e){const r=e.trim().replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(r)?`#${r.toLowerCase()}`:"#000000"}function tr(e,r){if(e.byteLength<fe+3)return{ok:!1,error:"Invalid or truncated DST file: file is smaller than the 512-byte DST header plus one stitch record."};const i=e.subarray(0,fe);if(!new TextDecoder("utf-8",{fatal:!1}).decode(i.subarray(0,64)).includes("LA:"))return{ok:!1,error:"Invalid DST file: missing 'LA:' design label in the 512-byte Tajima header."};const o=(e.byteLength-fe)%3,s=o===1&&e[e.byteLength-1]===26;if(o!==0&&!s)return{ok:!1,error:"Truncated or corrupted DST file: stitch data length is not a multiple of 3-byte DST records."};const l={},m=[],x=new TextDecoder("utf-8",{fatal:!0});let b=0;for(let c=0;c<fe;c++){const w=i[c];if(w===13||w===10){const S=c,f=i.subarray(b,S);b=S;try{const h=x.decode(f).trim();if(h.length>3&&h[2]===":"){const L=h.slice(0,2).trim(),k=h.slice(3).trim();if(L==="LA")l.name=k;else if(L==="AU")l.author=k;else if(L==="CP")l.copyright=k;else if(L==="TC"){const q=k.split(",").map(A=>A.trim());m.push({hex:er(q[0]??"#000000"),description:q[1]??"Custom DST Thread",catalogNumber:q[2]??""})}else l[L]=k}}catch{}}}const y=[];let v=0,B=0,N=!1,M=0,g=!1;const u=(c,w,S)=>{const f=v+c,h=B+w;y.push({x:f,y:h,command:S}),v=f,B=h};let F=fe;for(;F+3<=e.byteLength;){const c=e[F],w=e[F+1],S=e[F+2];if(F+=3,(S&3)!==3)return{ok:!1,error:`Corrupted DST stitch record at byte offset ${F-3}: missing mandatory DST record tag bits.`};const f=zt(c,w,S),h=Zt(c,w,S);if((S&243)===243){g=!0;break}else(S&195)===195?(M+=1,u(f,h,"COLOR_CHANGE")):(S&67)===67?(M+=1,u(f,h,"SEQUIN_MODE"),N=!N):(S&131)===131?(M+=1,N?u(f,h,"SEQUIN_EJECT"):u(f,h,"JUMP")):(M+=1,u(f,h,"STITCH"))}if(M===0)return{ok:!1,error:"Invalid DST file: file contains no stitch records."};u(0,0,"END"),Xt(y,3,null,!0);const I=[];let p=0,$=0;for(const c of y)c.command==="STITCH"?p+=1:c.command==="COLOR_CHANGE"&&($+=1);if(l.CO!==void 0){const c=Number.parseInt(l.CO,10);!Number.isNaN(c)&&c!==$&&I.push(`Header color change count (CO=${c}) disagrees with stitch records (${$} color changes). Using stitch records.`)}if(l.ST!==void 0){const c=Number.parseInt(l.ST,10),w=M+(g?1:0);!Number.isNaN(c)&&c!==p&&c!==w&&c!==M?I.push(`Header stitch count (ST=${c}) disagrees with stitch records (${p} normal stitches, ${w} total records). Using stitch records.`):!Number.isNaN(c)&&c!==p&&I.push(`Header ST (${c}) includes jumps/color-changes/end records; pricing uses ${p} normal stitches computed from stitch records.`)}const T=l.name||r.replace(/\.[^.]+$/,"");return{ok:!0,design:vt({format:"dst",filename:r,label:T,stitches:y,threads:m,warnings:I,headerMetadata:l})}}const st=16,ct=32,lt=128;class rr{constructor(r){Pe(this,"view");Pe(this,"bytes");Pe(this,"pos",0);this.bytes=r,this.view=new DataView(r.buffer,r.byteOffset,r.byteLength)}get length(){return this.bytes.byteLength}seek(r,i="set"){i==="set"?this.pos=r:this.pos+=r}readU8(){return this.pos>=this.bytes.byteLength?null:this.bytes[this.pos++]}readU16LE(){if(this.pos+2>this.bytes.byteLength)return null;const r=this.view.getUint16(this.pos,!0);return this.pos+=2,r}readS16LE(){if(this.pos+2>this.bytes.byteLength)return null;const r=this.view.getInt16(this.pos,!0);return this.pos+=2,r}readU24LE(){if(this.pos+3>this.bytes.byteLength)return null;const r=this.bytes[this.pos],i=this.bytes[this.pos+1],t=this.bytes[this.pos+2];return this.pos+=3,r|i<<8|t<<16}readU24BE(){if(this.pos+3>this.bytes.byteLength)return null;const r=this.bytes[this.pos],i=this.bytes[this.pos+1],t=this.bytes[this.pos+2];return this.pos+=3,r<<16|i<<8|t}readU32LE(){if(this.pos+4>this.bytes.byteLength)return null;const r=this.view.getUint32(this.pos,!0);return this.pos+=4,r}readBytes(r){if(this.pos+r>this.bytes.byteLength)return null;const i=this.bytes.subarray(this.pos,this.pos+r);return this.pos+=r,i}readAscii(r){const i=this.readBytes(r);return i?new TextDecoder("utf-8",{fatal:!1}).decode(i):null}readPesString(){const r=this.readU8();return r===null||r===0?null:this.readAscii(r)}}function dt(e){const r=e&4095;return r>2047?-4096+r:r}function ut(e){return e>63?-128+e:e}function St(e,r){const i=["name","category","author","keywords","comments"];for(const t of i){const n=e.readPesString();n&&n.length>0&&(r[t]=n)}}function ir(e){const r=e.readPesString()??void 0,i=e.readU24BE();if(i===null)return null;e.seek(5,"cur");const t=e.readPesString()??"",n=e.readPesString()??void 0,o=e.readPesString()??void 0;return{hex:`#${(i&16777215).toString(16).padStart(6,"0")}`,description:t,catalogNumber:r,brand:n,chart:o}}function le(e,r,i,t,n,o,s){if(e.seek(4,"cur"),St(e,r),s!==void 0){e.seek(s,"cur");const v=e.readPesString();v&&v.length>0&&(r.hoop_name=v)}e.seek(t,"cur");const l=e.readPesString();l&&l.length>0&&(r[o]=l),e.seek(n,"cur");const m=e.readU16LE();if(m===null||m!==0)return;const x=e.readU16LE();if(x===null||x!==0)return;const b=e.readU16LE();if(b===null||b!==0)return;const y=e.readU16LE();if(y!==null)for(let v=0;v<y;v++){const B=ir(e);if(!B)break;i.push(B)}}function nr(e,r){const i=Ne.length,t=[];if(r.length===0)for(let n=0;n<e.length;n++){const o=e[n]%i;t.push(Ne[o]??null)}else if(r.length>=e.length)for(const n of r)t.push(n);else{const n=[...r],o=new Map;for(let s=0;s<e.length;s++){const l=e[s]%i;let m=o.get(l);m===void 0&&(n.length>0?m=n.shift()??null:m=Ne[l]??null,o.set(l,m)),t.push(m)}}return t}function or(e,r){if(e.byteLength<48)return{ok:!1,error:"Invalid or truncated PES file: file is too small to contain a PES/PEC header."};const i=new rr(e),t=i.readAscii(8);if(!t||!t.startsWith("#PES")&&t!=="#PEC0001")return{ok:!1,error:"Invalid PES file: file does not start with a valid '#PES' or '#PEC0001' signature."};const n={},o=[];let s=8;if(t!=="#PEC0001"){const c=i.readU32LE();if(c===null||c<12||c+532>e.byteLength)return{ok:!1,error:"Invalid or truncated PES file: PEC block offset in header points outside the file."};s=c;try{switch(t){case"#PES0100":n.version="10",le(i,n,o,38,34,"image_file",14);break;case"#PES0090":n.version="9",le(i,n,o,30,34,"image_file",14);break;case"#PES0080":n.version="8",le(i,n,o,38,26,"image_file");break;case"#PES0070":n.version="7",le(i,n,o,36,24,"image_file");break;case"#PES0060":n.version="6",le(i,n,o,36,24,"image_file");break;case"#PES0050":case"#PES0055":case"#PES0056":n.version=t==="#PES0050"?"5":t==="#PES0055"?"5.5":"5.6",le(i,n,o,24,24,"image");break;case"#PES0040":n.version="4",i.seek(4,"cur"),St(i,n);break;case"#PES0030":n.version="3";break;case"#PES0022":n.version="2.2";break;case"#PES0020":n.version="2";break;case"#PES0001":n.version="1";break;default:n.version=t.slice(4);break}}catch{}}i.seek(s,"set"),i.seek(3,"cur");const l=i.readAscii(16);if(l===null)return{ok:!1,error:"Truncated PES/PEC block: could not read design label."};n.Name=l.trim(),i.seek(15,"cur");const m=i.readU8(),x=i.readU8();if(m===null||x===null)return{ok:!1,error:"Truncated PES/PEC block: missing graphic header fields."};i.seek(12,"cur");const b=i.readU8();if(b===null)return{ok:!1,error:"Truncated PES/PEC block: missing color change count byte."};const y=b===255?0:b,v=b===255?0:y+1,B=i.readBytes(v);if(!B)return{ok:!1,error:"Truncated PES/PEC block: file ends inside PEC color palette table."};const N=nr(B,o);if(i.seek(464-b,"cur"),i.readU24LE()===null)return{ok:!1,error:"Truncated PES/PEC block: missing stitch block length."};if(i.pos+11>i.length)return{ok:!1,error:"Truncated PES/PEC block: file ends before stitch data starts."};i.seek(11,"cur");const g=[];let u=0,F=0;const I=(c,w,S)=>{const f=u+c,h=F+w;g.push({x:f,y:h,command:S}),u=f,F=h};for(;;){const c=i.readU8(),w=i.readU8();if(c===null||w===null||c===255&&w===0)break;if(c===254&&w===176){i.seek(1,"cur"),I(0,0,"COLOR_CHANGE");continue}let S=!1,f=!1,h=0,L=0,k=w;if(c&lt){c&ct&&(f=!0),c&st&&(S=!0);const q=c<<8|k;if(h=dt(q),k=i.readU8(),k===null)break}else h=ut(c);if(k&lt){k&ct&&(f=!0),k&st&&(S=!0);const q=i.readU8();if(q===null)break;const A=k<<8|q;L=dt(A)}else L=ut(k);S?I(h,L,"JUMP"):f?(I(0,0,"TRIM"),I(h,L,"JUMP")):I(h,L,"STITCH")}if(g.length===0)return{ok:!1,error:"Invalid PES file: PEC section contains no stitch records."};I(0,0,"END"),Kt(g,N);let p=0;for(const c of g)c.command==="COLOR_CHANGE"&&(p+=1);const $=[];y!==p&&$.push(`PEC header color change count (${y}) disagrees with stitch records (${p} color changes). Using stitch records.`);const T=n.name||n.Name||r.replace(/\.[^.]+$/,"");return{ok:!0,design:vt({format:"pes",filename:r,label:T,stitches:g,threads:N,warnings:$,headerMetadata:n})}}const ar=10*1024*1024;function sr(e,r){try{const i=e instanceof Uint8Array?e:new Uint8Array(e);if(i.byteLength===0)return{ok:!1,error:"The selected file is empty (0 bytes). Please choose a valid .dst or .pes embroidery file."};if(i.byteLength>ar)return{ok:!1,error:`File exceeds the 10 MB limit (${(i.byteLength/(1024*1024)).toFixed(1)} MB). Please upload a .dst or .pes file under 10 MB.`};if(i.byteLength>=3&&i[0]===255&&i[1]===216&&i[2]===255)return{ok:!1,error:"Unsupported file content: this file is a JPEG image, not a .dst or .pes embroidery file."};if(i.byteLength>=4&&i[0]===137&&i[1]===80&&i[2]===78&&i[3]===71)return{ok:!1,error:"Unsupported file content: this file is a PNG image, not a .dst or .pes embroidery file."};const t=r.trim().toLowerCase();return t.endsWith(".dst")?tr(i,r):t.endsWith(".pes")?or(i,r):{ok:!1,error:"Unsupported file format. Please select a Tajima (.dst) or Brother (.pes) embroidery file."}}catch(i){return{ok:!1,error:`Could not read embroidery file: ${i instanceof Error?i.message:"Unknown parsing error"}`}}}function pt(e,r,i){const t=e.getContext("2d");if(!t)return;const n=typeof window<"u"&&window.devicePixelRatio?window.devicePixelRatio:1,o=e.clientWidth||320,s=e.clientHeight||220;e.width=Math.round(o*n),e.height=Math.round(s*n),t.setTransform(n,0,0,n,0,0),t.fillStyle="#f8fafc",t.fillRect(0,0,o,s),t.strokeStyle="#e2e8f0",t.lineWidth=1;const l=20;for(let p=l;p<o;p+=l)t.beginPath(),t.moveTo(p,0),t.lineTo(p,s),t.stroke();for(let p=l;p<s;p+=l)t.beginPath(),t.moveTo(0,p),t.lineTo(o,p),t.stroke();const m=20,x=Math.max(40,o-m*2),b=Math.max(40,s-m*2);if(!r||r.blocks.length===0||r.normalStitches===0){const p=(i==null?void 0:i.widthMm)||88.9,$=(i==null?void 0:i.heightMm)||50.8,T=Math.max(1,Math.min(12,(i==null?void 0:i.colors)||3)),O=(i==null?void 0:i.stitches)??8e3,c=Math.min((x-28)/Math.max(1,p),(b-28)/Math.max(1,$)),w=Math.max(44,Math.min(x-16,p*c)),S=Math.max(36,Math.min(b-24,$*c)),f=o/2,h=s/2-4,L=f-w/2,k=h-S/2,q=Math.min(o*.44,Math.max(w*.66,72)),A=Math.min(s*.41,Math.max(S*.72,54));t.save(),t.strokeStyle="#cbd5e1",t.lineWidth=6,t.beginPath(),t.ellipse(f,h,q,A,0,0,Math.PI*2),t.stroke(),t.strokeStyle="#94a3b8",t.lineWidth=1.5,t.beginPath(),t.ellipse(f,h,q-3.5,A-3.5,0,0,Math.PI*2),t.stroke(),t.fillStyle="#94a3b8",t.fillRect(f-10,h-A-7,20,6),t.restore();const Y=["#1d4ed8","#dc2626","#15803d","#d97706","#7c3aed","#0f766e"],K=Math.min(w,S)*.34;if(t.save(),t.strokeStyle=Y[0],t.lineWidth=Math.max(3,K*.22),t.setLineDash([2,1.5]),t.beginPath(),t.ellipse(f,h,w*.38,S*.34,0,0,Math.PI*2),t.stroke(),t.restore(),T>=2){t.save(),t.strokeStyle=Y[1],t.lineWidth=1.35;const te=w*.28,J=S*.23;for(let G=-J+3;G<=J-3;G+=3.2){const z=Math.max(0,1-G*G/(J*J)),Z=te*Math.sqrt(z);t.beginPath(),t.moveTo(f-Z,h+G),t.lineTo(f+Z,h+G),t.stroke()}t.restore()}if(T>=3){t.save(),t.strokeStyle=Y[2],t.fillStyle=Y[2],t.lineWidth=2;const te=Math.min(w,S)*.16;t.beginPath();for(let J=0;J<10;J++){const G=J%2===0?te:te*.45,z=J*Math.PI/5-Math.PI/2,Z=f+Math.cos(z)*G,ge=h+Math.sin(z)*G;J===0?t.moveTo(Z,ge):t.lineTo(Z,ge)}t.closePath(),t.fill(),t.restore()}t.strokeStyle="#475569",t.setLineDash([4,3]),t.lineWidth=1.25,t.strokeRect(L,k,w,S),t.setLineDash([]);const E=22,V=Math.min(o-16,290),de=(o-V)/2,ne=s-E-6;t.fillStyle="rgba(15, 23, 42, 0.84)",t.beginPath(),t.roundRect(de,ne,V,E,11),t.fill(),t.fillStyle="#ffffff",t.font="600 11.5px system-ui, -apple-system, sans-serif",t.textAlign="center",t.textBaseline="middle";const ue=`${O.toLocaleString()} sts · ${(p/25.4).toFixed(2)}" × ${($/25.4).toFixed(2)}" (${p.toFixed(1)}×${$.toFixed(1)} mm)`;t.fillText(ue,o/2,ne+E/2);return}const{minX:y,minY:v,maxX:B,maxY:N}=r.boundsMm,M=Math.max(.5,B-y),g=Math.max(.5,N-v),u=Math.min(x/M,b/g),F=m+(x-M*u)/2-y*u,I=m+(b-g*u)/2-v*u;t.lineCap="round",t.lineJoin="round",t.lineWidth=Math.max(.9,Math.min(1.8,u*.35));for(const p of r.blocks){t.strokeStyle=p.color.hex||"#1d4ed8",t.beginPath();for(const $ of p.segments){const T=$.points;if(T.length!==0){t.moveTo(T[0].x*u+F,T[0].y*u+I);for(let O=1;O<T.length;O++)t.lineTo(T[O].x*u+F,T[O].y*u+I)}}t.stroke()}}function _(e){return`$${e.toFixed(2)}`}function cr(e,r){const i=(r.widthMm/25.4).toFixed(2),t=(r.heightMm/25.4).toFixed(2),n=Math.round(e.breakDiscount*100),o=[`EMBROIDERY JOB QUOTE — ${r.designName||"Custom Design"}`,"----------------------------------------",`Quantity: ${e.quantity} pcs (Tier ${e.activeBreak.label}, ${n}% break)`,`Design: ${e.stitches.toLocaleString()} stitches | ${e.colors} color(s) (${e.colorChanges} color change(s))`,`Dimensions: ${i}" × ${t}" (${r.widthMm.toFixed(1)} × ${r.heightMm.toFixed(1)} mm)`,"","PRICING BREAKDOWN",`- Decoration per piece: ${_(e.decorationPerPiece)}${e.minimumApplied?" (minimum applied)":""}`];r.customerSuppliesGarment?o.push("- Garment: Customer-supplied ($0.00)"):o.push(`- Garment per piece: ${_(e.garmentPerPiece)} (cost ${_(r.garmentCost)} + ${Math.round(r.garmentMarkup*100)}% markup)`),o.push(`- Total price per piece: ${_(e.perPiece)}`),e.setupFeeApplied>0&&o.push(`- One-time setup fee: ${_(e.setupFeeApplied)}`),o.push(`- ORDER TOTAL (${e.quantity} pcs): ${_(e.orderTotal)}`),o.push(""),o.push("QUANTITY PRICE BREAKS (Per Piece / Order Total)");for(const s of e.breakTable){const l=Math.round(s.discount*100);o.push(`  ${s.label.padEnd(7," ")} (${String(l).padStart(2," ")}% off): ${_(s.perPiece)}/pc  (${s.minQty} pcs = ${_(s.sampleOrderTotal)})`)}return o.join(`
`)}const lr=`
<div class="pricer-app" id="pricer-app-container">
  <!-- Top Promise & Drop Zone (Step 1 & 2) -->
  <section class="card drop-section no-print" aria-labelledby="drop-heading">
    <div class="drop-header">
      <h2 id="drop-heading" class="section-title">1. Add Your Embroidery Design (.DST or .PES)</h2>
      <p class="privacy-badge">
        <span aria-hidden="true">&#128274;</span> Your design file never leaves your computer — read 100% locally in your browser.
      </p>
    </div>

    <div
      id="drop-zone"
      class="drop-zone"
      tabindex="0"
      role="button"
    >
      <label for="design-file-input" class="sr-only">Choose a .dst or .pes embroidery file</label>
      <input
        type="file"
        id="design-file-input"
        class="sr-only"
        accept=".dst,.pes,application/octet-stream"
      />
      <div class="drop-zone-content">
        <div class="drop-icon-badge" aria-hidden="true">
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="4" y="6" width="32" height="28" rx="6" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/>
            <circle cx="20" cy="20" r="9" fill="#FFFFFF" stroke="#1D4ED8" stroke-width="2" stroke-dasharray="3 2"/>
            <path d="M20 14L21.8 18.2L26 20L21.8 21.8L20 26L18.2 21.8L14 20L18.2 18.2L20 14Z" fill="#DC2626"/>
            <path d="M15 6V3M25 6V3" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </div>
        <p class="drop-primary-text">
          <strong>Drop a .DST or .PES file here</strong> or <span class="link-styled">choose a file</span>
        </p>
        <p class="drop-secondary-text">
          Supports Tajima (.dst) and Brother (.pes) files up to 10 MB &middot; Instant stitch &amp; color preview
        </p>
      </div>
    </div>

    <div class="mode-actions">
      <button type="button" id="btn-manual-mode" class="btn btn-secondary">
        Enter stitch count instead (Manual mode)
      </button>
      <span id="loaded-file-badge" class="status-pill" aria-live="polite">
        Mode: Manual / Sample 8,000-stitch cap logo
      </span>
    </div>

    <div id="file-error-alert" class="alert alert-error" role="alert" hidden></div>
    <div id="file-warning-alert" class="alert alert-warning" role="status" hidden></div>
  </section>

  <!-- Main Two-Column Workspace: Left = Design & Job Inputs, Right = Answer & Quote -->
  <div class="workspace-grid">
    <div class="workspace-left no-print">
      <!-- Step 3: See the Design & Override Any Number -->
      <section class="card design-section" aria-labelledby="design-heading">
        <div class="section-header-row">
          <h2 id="design-heading" class="section-title">2. Design Details &amp; Preview</h2>
          <span class="hint-text">Every number below can be overridden</span>
        </div>

        <div class="preview-wrapper">
          <canvas
            id="stitch-preview-canvas"
            class="stitch-canvas"
            width="360"
            height="220"
            aria-label="Embroidery stitch path preview"
          ></canvas>
          <div id="thread-swatches" class="thread-swatches" aria-label="Thread color sequence"></div>
        </div>

        <div class="form-grid form-grid-2">
          <div class="field">
            <label for="input-design-name">Design / Job Name</label>
            <input type="text" id="input-design-name" value="8,000-Stitch Cap Logo" />
          </div>
          <div class="field">
            <label for="input-stitches">Normal Stitches (priced)</label>
            <input type="number" id="input-stitches" min="0" max="5000000" step="100" value="8000" />
          </div>
          <div class="field">
            <label for="input-colors">Thread Colors (Blocks)</label>
            <input type="number" id="input-colors" min="1" max="99" step="1" value="3" />
          </div>
          <div class="field">
            <label for="input-color-changes">Color Changes</label>
            <input type="number" id="input-color-changes" min="0" max="98" step="1" value="2" />
          </div>
          <div class="field">
            <label for="input-jumps">Jumps (unpriced)</label>
            <input type="number" id="input-jumps" min="0" max="500000" step="1" value="0" />
          </div>
          <div class="field">
            <label for="input-trims">Trims (unpriced)</label>
            <input type="number" id="input-trims" min="0" max="500000" step="1" value="0" />
          </div>
          <div class="field">
            <label for="input-width-in">Width (inches)</label>
            <input type="number" id="input-width-in" min="0.1" max="100" step="0.05" value="3.50" />
          </div>
          <div class="field">
            <label for="input-width-mm">Width (mm)</label>
            <input type="number" id="input-width-mm" min="1" max="2540" step="0.5" value="88.9" />
          </div>
          <div class="field">
            <label for="input-height-in">Height (inches)</label>
            <input type="number" id="input-height-in" min="0.1" max="100" step="0.05" value="2.00" />
          </div>
          <div class="field">
            <label for="input-height-mm">Height (mm)</label>
            <input type="number" id="input-height-mm" min="1" max="2540" step="0.5" value="50.8" />
          </div>
          <div class="field field-span-2">
            <div class="label-row">
              <label for="input-minutes-override">Estimated Machine Time (min / piece)</label>
              <button type="button" id="btn-reset-minutes" class="btn-inline-link" hidden>
                Reset to calculated
              </button>
            </div>
            <input
              type="number"
              id="input-minutes-override"
              min="0.1"
              max="10000"
              step="0.05"
              value="14.31"
            />
          </div>
        </div>
      </section>

      <!-- Step 4: Set the Job -->
      <section class="card job-section" aria-labelledby="job-heading">
        <h2 id="job-heading" class="section-title">3. Job &amp; Garment Details</h2>
        <div class="form-grid form-grid-2">
          <div class="field">
            <label for="input-quantity">Order Quantity (pieces)</label>
            <input type="number" id="input-quantity" min="1" max="100000" step="1" value="24" />
          </div>

          <div class="field checkbox-field">
            <label class="checkbox-label" for="input-customer-garment">
              <input type="checkbox" id="input-customer-garment" checked />
              <span>Customer supplies garment ($0 garment cost)</span>
            </label>
          </div>

          <div class="field" id="garment-cost-field-wrap">
            <label for="input-garment-cost">Blank Garment Cost ($ / piece)</label>
            <input type="number" id="input-garment-cost" min="0" max="1000" step="0.25" value="4.50" disabled />
          </div>

          <div class="field checkbox-field">
            <label class="checkbox-label" for="input-apply-setup">
              <input type="checkbox" id="input-apply-setup" />
              <span>Add one-time setup / digitizing fee</span>
            </label>
          </div>

          <div class="field" id="setup-fee-field-wrap">
            <label for="input-setup-fee">One-Time Setup Fee ($)</label>
            <input type="number" id="input-setup-fee" min="0" max="5000" step="1" value="0" disabled />
          </div>
        </div>
      </section>

      <!-- Step 5: Adjust Rates (folded away by default) -->
      <details id="rate-settings-details" class="card rates-details">
        <summary class="rates-summary">
          <span>4. Shop Rate Settings &amp; Machine Speed</span>
          <span class="starting-values-tag">${nt}</span>
        </summary>
        <div class="rates-body">
          <p class="rates-note">
            <strong>${nt}.</strong> Changes save automatically in this browser for your next visit.
          </p>

          <div class="form-grid form-grid-2">
            <div class="field">
              <label for="rate-per-1000">Rate per 1,000 Stitches ($)</label>
              <input type="number" id="rate-per-1000" min="0" max="100" step="0.05" value="1.50" />
            </div>
            <div class="field">
              <label for="rate-piece-fee">Per-Piece Fee (hooping/handling $)</label>
              <input type="number" id="rate-piece-fee" min="0" max="100" step="0.10" value="1.00" />
            </div>
            <div class="field">
              <label for="rate-minimum">Minimum Decoration per Piece ($)</label>
              <input type="number" id="rate-minimum" min="0" max="500" step="0.25" value="5.00" />
            </div>
            <div class="field">
              <label for="rate-colors-included">Colors Included in Base</label>
              <input type="number" id="rate-colors-included" min="1" max="50" step="1" value="6" />
            </div>
            <div class="field">
              <label for="rate-extra-color-fee">Fee per Extra Color ($)</label>
              <input type="number" id="rate-extra-color-fee" min="0" max="50" step="0.10" value="0.50" />
            </div>
            <div class="field">
              <label for="rate-garment-markup">Garment Markup (%)</label>
              <input type="number" id="rate-garment-markup" min="0" max="500" step="1" value="40" />
            </div>
            <div class="field">
              <label for="rate-machine-speed">Machine Speed (stitches / min)</label>
              <input type="number" id="rate-machine-speed" min="50" max="3000" step="10" value="650" />
            </div>
            <div class="field">
              <label for="rate-change-seconds">Color Change Time (seconds)</label>
              <input type="number" id="rate-change-seconds" min="0" max="600" step="5" value="30" />
            </div>
            <div class="field">
              <label for="rate-hooping-minutes">Hooping / Handling Time (min / pc)</label>
              <input type="number" id="rate-hooping-minutes" min="0" max="120" step="0.25" value="1" />
            </div>
            <div class="field">
              <label for="rate-heads">Machine Heads Running Order</label>
              <input type="number" id="rate-heads" min="1" max="64" step="1" value="1" />
            </div>
            <div class="field">
              <label for="rate-consumables">Consumables Cost (backing/thread $ / pc)</label>
              <input type="number" id="rate-consumables" min="0" max="50" step="0.05" value="0.25" />
            </div>
            <div class="field">
              <label for="rate-operator-wage">Operator Wage During Hooping ($ / hr)</label>
              <input type="number" id="rate-operator-wage" min="0" max="200" step="0.50" value="18.00" />
            </div>
          </div>

          <fieldset class="breaks-fieldset">
            <legend>Quantity Break Discounts (% off decoration)</legend>
            <div class="breaks-grid">
              <div class="field">
                <label for="break-discount-0">1–11 pcs (%)</label>
                <input type="number" id="break-discount-0" min="0" max="90" step="1" value="0" />
              </div>
              <div class="field">
                <label for="break-discount-1">12–23 pcs (%)</label>
                <input type="number" id="break-discount-1" min="0" max="90" step="1" value="5" />
              </div>
              <div class="field">
                <label for="break-discount-2">24–47 pcs (%)</label>
                <input type="number" id="break-discount-2" min="0" max="90" step="1" value="10" />
              </div>
              <div class="field">
                <label for="break-discount-3">48–143 pcs (%)</label>
                <input type="number" id="break-discount-3" min="0" max="90" step="1" value="15" />
              </div>
              <div class="field">
                <label for="break-discount-4">144+ pcs (%)</label>
                <input type="number" id="break-discount-4" min="0" max="90" step="1" value="20" />
              </div>
            </div>
          </fieldset>

          <div class="rates-actions">
            <button type="button" id="btn-reset-rates" class="btn btn-secondary">
              Reset rates to starting defaults
            </button>
            <span id="storage-status-note" class="hint-text" aria-live="polite">
              Settings saved locally in browser
            </span>
          </div>
        </div>
      </details>
    </div>

    <!-- Right Column: Step 6, 7, 8 (Results, Quantity Table, Quote, Print View, Waitlist) -->
    <div class="workspace-right">
      <section class="card results-section" aria-labelledby="results-heading">
        <div class="print-only-header">
          <h2 class="print-quote-title">Embroidery Job Quote</h2>
          <p id="print-design-subtitle" class="print-quote-meta">8,000-Stitch Cap Logo · 24 pieces</p>
        </div>

        <h2 id="results-heading" class="section-title no-print">Per-Piece Price &amp; Order Summary</h2>

        <div class="kpi-grid">
          <div class="kpi-card kpi-primary">
            <span class="kpi-label">Price per Piece</span>
            <strong id="out-per-piece" class="kpi-value">$11.70</strong>
            <span id="out-per-piece-sub" class="kpi-sub">Decoration $11.70 · Garment $0.00 (10% break)</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">Order Total</span>
            <strong id="out-order-total" class="kpi-value">$280.80</strong>
            <span id="out-order-total-sub" class="kpi-sub">24 pieces · $0.00 setup fee</span>
          </div>
          <div class="kpi-card no-print-optional">
            <span class="kpi-label">Effective Hourly Rate</span>
            <strong id="out-hourly-rate" class="kpi-value">$49.06/hr</strong>
            <span id="out-machine-time" class="kpi-sub">14.31 min/pc · 343.38 min order</span>
          </div>
        </div>

        <!-- Shop Production Economics & Estimated Contribution Margin Bar (Internal Only — Hidden on Customer Quote Print) -->
        <div class="profit-summary-bar no-print" aria-label="Shop Production Economics and Estimated Contribution Margin">
          <div class="profit-bar-item">
            <span class="profit-bar-label">Est. Contribution Margin / Pc</span>
            <strong id="out-net-margin-pc" class="profit-bar-value">$11.15/pc</strong>
            <span id="out-direct-cost-sub" class="profit-bar-sub">After $0.25 supplies &amp; $0.30 hooping labor</span>
          </div>
          <div class="profit-bar-item">
            <span class="profit-bar-label">Est. Order Contribution Margin</span>
            <strong id="out-net-order-profit" class="profit-bar-value">$267.60</strong>
            <span class="profit-bar-sub">Before fixed overhead, depreciation &amp; setup labor</span>
          </div>
          <div class="profit-bar-item">
            <span class="profit-bar-label">Est. Margin / Machine-Hr</span>
            <strong id="out-net-hourly-profit" class="profit-bar-value">$46.76/hr</strong>
            <span class="profit-bar-sub">Estimated contribution per machine-hour</span>
          </div>
        </div>

        <!-- Quantity Break Price Table -->
        <div class="table-section">
          <h3 class="subsection-title">Quantity Break Price Table</h3>
          <div class="table-responsive">
            <table class="price-table" id="break-price-table">
              <thead>
                <tr>
                  <th scope="col">Qty Tier</th>
                  <th scope="col">Break</th>
                  <th scope="col">Decoration</th>
                  <th scope="col">Per Piece</th>
                  <th scope="col">Tier Min Total</th>
                  <th scope="col" class="no-print">Hourly Rate</th>
                </tr>
              </thead>
              <tbody id="break-table-body">
                <!-- Populated dynamically and pre-rendered -->
              </tbody>
            </table>
          </div>
        </div>

        <!-- Copyable Customer Quote & Print Actions -->
        <div class="quote-box-section">
          <div class="label-row">
            <label for="quote-text-output" class="subsection-title">Customer Quote Summary</label>
            <span id="copy-feedback" class="copy-feedback" aria-live="polite"></span>
          </div>
          <textarea
            id="quote-text-output"
            class="quote-textarea"
            rows="12"
            readonly
          ></textarea>

          <div class="quote-actions no-print">
            <button type="button" id="btn-copy-quote" class="btn btn-primary">
              Copy Plain-Text Quote
            </button>
            <button type="button" id="btn-print-quote" class="btn btn-secondary">
              Print / Save as PDF
            </button>
            <button type="button" id="btn-toggle-print-view" class="btn btn-secondary" aria-pressed="false">
              Preview Print View
            </button>
          </div>
        </div>

        <!-- Step 8: Paid Version Waitlist (In-Page Instant Capture) -->
        <div class="waitlist-banner no-print">
          <p class="waitlist-intro">
            <strong>Want saved rate profiles ("Caps", "Left Chest"), logo PDF quotes, and quote history?</strong>
            Get early access to the Pro desktop &amp; web unlock ($19.99 one-time, no subscription):
            <a
              id="waitlist-link"
              href="#waitlist-inline-form"
            >Join the Paid Version Waitlist &darr;</a>
          </p>
          <form id="waitlist-inline-form" class="waitlist-inline-form">
            <div class="waitlist-form-row">
              <div class="field">
                <label for="waitlist-email">Your Email</label>
                <input type="email" id="waitlist-email" placeholder="shop@example.com" required />
              </div>
              <div class="field">
                <label for="waitlist-shop-type">Your Setup</label>
                <select id="waitlist-shop-type">
                  <option value="Single-head home/prosumer">Single-head home/prosumer</option>
                  <option value="Commercial multi-needle (1 head)">Commercial multi-needle (1 head)</option>
                  <option value="Commercial multi-head shop">Commercial multi-head shop</option>
                  <option value="Digitizer / Contract broker">Digitizer / Contract broker</option>
                </select>
              </div>
              <div class="field">
                <label for="waitlist-top-feature">#1 Pro Feature You Want</label>
                <select id="waitlist-top-feature">
                  <option value="Branded PDF quotes with shop logo">Branded PDF quotes with shop logo</option>
                  <option value="Saved rate profiles (Caps, Left Chest)">Saved rate profiles (Caps, Left Chest)</option>
                  <option value="Quote history & customer list">Quote history &amp; customer list</option>
                  <option value="Multi-placement orders (front + sleeve)">Multi-placement orders (front + sleeve)</option>
                  <option value="More formats (EXP, JEF, VP3, XXX)">More formats (EXP, JEF, VP3, XXX)</option>
                </select>
              </div>
            </div>
            <div class="waitlist-submit-row">
              <button type="submit" id="btn-submit-waitlist" class="btn btn-primary">
                Join $19.99 Pro Waitlist
              </button>
              <span id="waitlist-feedback" class="copy-feedback" aria-live="polite"></span>
            </div>
          </form>
        </div>
      </section>
    </div>
  </div>
</div>
`;function dr(e){e.querySelector("#pricer-app-container")||(e.innerHTML=lr);const r=e.getAttribute("data-tool-preset");let i=null;if(r)try{i=JSON.parse(r)}catch{i=null}const t=Yt();let n=t.rates,o=null,s=null;const l=e.querySelector("#drop-zone"),m=e.querySelector("#design-file-input"),x=e.querySelector("#btn-manual-mode"),b=e.querySelector("#loaded-file-badge"),y=e.querySelector("#file-error-alert"),v=e.querySelector("#file-warning-alert"),B=e.querySelector("#stitch-preview-canvas"),N=e.querySelector("#thread-swatches"),M=e.querySelector("#input-design-name"),g=e.querySelector("#input-stitches"),u=e.querySelector("#input-colors"),F=e.querySelector("#input-color-changes"),I=e.querySelector("#input-jumps"),p=e.querySelector("#input-trims"),$=e.querySelector("#input-width-in"),T=e.querySelector("#input-width-mm"),O=e.querySelector("#input-height-in"),c=e.querySelector("#input-height-mm"),w=e.querySelector("#input-minutes-override"),S=e.querySelector("#btn-reset-minutes"),f=e.querySelector("#input-quantity"),h=e.querySelector("#input-customer-garment"),L=e.querySelector("#input-garment-cost"),k=e.querySelector("#input-apply-setup"),q=e.querySelector("#input-setup-fee"),A=e.querySelector("#rate-per-1000"),Y=e.querySelector("#rate-piece-fee"),K=e.querySelector("#rate-minimum"),E=e.querySelector("#rate-colors-included"),V=e.querySelector("#rate-extra-color-fee"),de=e.querySelector("#rate-garment-markup"),ne=e.querySelector("#rate-machine-speed"),ue=e.querySelector("#rate-change-seconds"),te=e.querySelector("#rate-hooping-minutes"),J=e.querySelector("#rate-heads"),G=e.querySelector("#rate-consumables"),z=e.querySelector("#rate-operator-wage"),Z=[0,1,2,3,4].map(a=>e.querySelector(`#break-discount-${a}`)),ge=e.querySelector("#btn-reset-rates"),xt=e.querySelector("#storage-status-note"),Pt=e.querySelector("#out-per-piece"),kt=e.querySelector("#out-per-piece-sub"),wt=e.querySelector("#out-order-total"),Mt=e.querySelector("#out-order-total-sub"),Ct=e.querySelector("#out-hourly-rate"),Bt=e.querySelector("#out-machine-time"),Te=e.querySelector("#out-net-margin-pc"),qe=e.querySelector("#out-direct-cost-sub"),Le=e.querySelector("#out-net-order-profit"),Ie=e.querySelector("#out-net-hourly-profit"),$e=e.querySelector("#break-table-body"),oe=e.querySelector("#quote-text-output"),ye=e.querySelector("#copy-feedback"),De=e.querySelector("#btn-copy-quote"),Et=e.querySelector("#btn-print-quote"),we=e.querySelector("#btn-toggle-print-view"),Nt=e.querySelector("#print-design-subtitle"),_e=e.querySelector("#waitlist-link"),Re=e.querySelector("#waitlist-inline-form"),pe=e.querySelector("#waitlist-email"),Me=e.querySelector("#waitlist-shop-type"),Ce=e.querySelector("#waitlist-top-feature"),ae=e.querySelector("#waitlist-feedback");function ve(a){if(typeof window>"u"||typeof fetch>"u")return Promise.resolve(!1);const d=a.filter(C=>C!=="file_imported");return d.length?fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({events:d,page:window.location.pathname||"/",source:gt()}),keepalive:!0}).then(C=>C.ok,()=>!1):Promise.resolve(!1)}function Be(a){ve([a])}De.closest(".quote-actions").insertAdjacentHTML("afterend",`
    <form id="quote-feedback" class="quote-feedback no-print" hidden aria-labelledby="quote-feedback-title">
      <fieldset>
        <legend id="quote-feedback-title">Would you use this to quote your next job?</legend>
        <p>Optional and anonymous. No quote details or files are sent.</p>
        <label><input type="radio" name="quote-vote" value="yes" required> Yes</label>
        <label><input type="radio" name="quote-vote" value="not_yet"> Not yet</label>
        <label id="quote-reason-label" hidden for="quote-reason">What’s missing? (optional)</label>
        <select id="quote-reason" hidden>
          <option value="">Choose a reason</option>
          <option value="rates">Rate or pricing controls</option>
          <option value="job_options">Job or setup options</option>
          <option value="quote_output">Quote or PDF format</option>
          <option value="other">Something else</option>
        </select>
        <button type="submit" class="btn btn-secondary">Send feedback</button>
      </fieldset>
      <p id="quote-feedback-status" role="status"></p>
    </form>`);const ee=e.querySelector("#quote-feedback"),he=ee.querySelector("fieldset"),Oe=ee.querySelector("#quote-feedback-status"),Ae=ee.querySelector("#quote-reason"),Ft=ee.querySelector("#quote-reason-label"),He="embroidery_pricer_feedback_sent_v1";let Se=!1;try{Se=window.sessionStorage.getItem(He)==="1"}catch{}function Qe(){Se||(ee.hidden=!1)}he.addEventListener("change",()=>{var d;const a=(d=ee.querySelector('input[name="quote-vote"]:checked'))==null?void 0:d.value;Ae.hidden=Ft.hidden=a!=="not_yet"}),ee.addEventListener("submit",async a=>{var W;if(a.preventDefault(),ee.hidden||Se||he.disabled)return;const d=((W=ee.querySelector('input[name="quote-vote"]:checked'))==null?void 0:W.value)??"",C=At(d,Ae.value);if(!C.length)return;if(he.disabled=!0,!await ve(C)){he.disabled=!1,Oe.textContent="Feedback couldn’t be sent. You can try again.";return}Se=!0;try{window.sessionStorage.setItem(He,"1")}catch{}he.hidden=!0,Oe.textContent="Thanks for the feedback."});function Ue(){A.value=n.ratePer1000Stitches.toFixed(2),Y.value=n.pieceFee.toFixed(2),K.value=n.minimumPerPiece.toFixed(2),E.value=String(n.colorsIncluded),V.value=n.extraColorFee.toFixed(2),de.value=String(Math.round(n.garmentMarkup*100)),ne.value=String(n.machineSpeed),ue.value=String(n.colorChangeSeconds),te.value=String(n.hoopingMinutes),J.value=String(n.heads),G&&(G.value=(n.consumablesCostPerPiece??.25).toFixed(2)),z&&(z.value=(n.operatorHourlyWage??18).toFixed(2)),n.quantityBreaks.forEach((a,d)=>{Z[d]&&(Z[d].value=String(Math.round(a.discount*100)))}),t.defaultSetupFee>0&&Number(q.value)===0&&(q.value=t.defaultSetupFee.toFixed(2))}function Tt(){const a=(C,H,W=0)=>{if(!C)return H;const Q=Number.parseFloat(C.value);return Number.isFinite(Q)&&Q>=W?Q:H},d=Fe();return{ratePer1000Stitches:a(A,d.ratePer1000Stitches,0),pieceFee:a(Y,d.pieceFee,0),minimumPerPiece:a(K,d.minimumPerPiece,0),colorsIncluded:Math.floor(a(E,d.colorsIncluded,0)),extraColorFee:a(V,d.extraColorFee,0),quantityBreaks:d.quantityBreaks.map((C,H)=>{const W=a(Z[H],C.discount*100,0);return{...C,discount:Math.min(.95,Math.max(0,W/100))}}),garmentMarkup:a(de,d.garmentMarkup*100,0)/100,machineSpeed:a(ne,d.machineSpeed,1),colorChangeSeconds:a(ue,d.colorChangeSeconds,0),hoopingMinutes:a(te,d.hoopingMinutes,0),heads:Math.max(1,Math.floor(a(J,d.heads,1))),consumablesCostPerPiece:a(G,d.consumablesCostPerPiece??.25,0),operatorHourlyWage:a(z,d.operatorHourlyWage??18,0)}}function qt(){const a=Math.max(1,Math.floor(Number(u.value)||1));N.innerHTML="";for(let d=0;d<Math.min(a,24);d++){const C=o==null?void 0:o.threads[d],H=(C==null?void 0:C.hex)??["#1d4ed8","#dc2626","#15803d","#d97706","#7c3aed","#0f766e"][d%6],W=(C==null?void 0:C.description)??`Color ${d+1}`,Q=document.createElement("span");Q.className="swatch-pill",Q.title=`${d+1}. ${W} (${H})`;const re=document.createElement("span");re.className="swatch-dot",re.style.backgroundColor=H;const ie=document.createElement("span");ie.textContent=`${d+1}. ${W}`,Q.appendChild(re),Q.appendChild(ie),N.appendChild(Q)}}let We;function U(){n=Tt();const a=Jt({rates:n,defaultSetupFee:Number.parseFloat(q.value)||0});xt.textContent=a?"Settings saved locally in browser":"Browser storage blocked — using session settings",L.disabled=h.checked,q.disabled=!k.checked;const d=Math.max(0,Math.floor(Number.parseFloat(g.value)||0)),C=Math.max(1,Math.floor(Number.parseFloat(u.value)||1)),H=Math.max(0,Math.floor(Number.parseFloat(F.value)||0)),W=Math.max(1,Math.floor(Number.parseFloat(f.value)||1)),Q=Math.max(0,Number.parseFloat(L.value)||0),re=Math.max(0,Number.parseFloat(q.value)||0),ie={stitches:d,colors:C,colorChanges:H,quantity:W,customerSuppliesGarment:h.checked,garmentCost:Q,applySetupFee:k.checked,setupFee:re},P=Wt(ie,n);if(s!==null&&s>0){const j=D(s);P.minutesPerPiece=j,P.minutesPerPieceRaw=j,P.orderMachineMinutes=D(j*P.quantity/n.heads),P.effectiveHourlyRate=D(P.decorationPerPiece/j*60),P.breakTable=P.breakTable.map(ce=>({...ce,effectiveHourlyRate:D(ce.decorationPerPiece/j*60)})),S.hidden=!1}else w.value=P.minutesPerPiece.toFixed(2),S.hidden=!0;We=P;const Ee=Math.round(P.breakDiscount*100);Pt.textContent=_(P.perPiece),kt.textContent=`Decoration ${_(P.decorationPerPiece)}${P.minimumApplied?" (min)":""} · Garment ${_(P.garmentPerPiece)} (${Ee}% break)`,wt.textContent=_(P.orderTotal),Mt.textContent=`${P.quantity} ${P.quantity===1?"piece":"pieces"} · ${_(P.setupFeeApplied)} setup fee`,Ct.textContent=`${_(P.effectiveHourlyRate)}/hr`,Bt.textContent=`${P.minutesPerPiece.toFixed(2)} min/pc · ${P.orderMachineMinutes.toFixed(2)} min order (${n.heads} head${n.heads>1?"s":""})`,Te&&(Te.textContent=`${_(P.netMarginPerPiece)}/pc`),qe&&(qe.textContent=`After ${_(P.consumablesPerPiece)} supplies & ${_(P.laborPerPiece)} hooping labor`),Le&&(Le.textContent=_(P.netOrderProfit)),Ie&&(Ie.textContent=`${_(P.netHourlyProfit)}/hr`),Nt.textContent=`${M.value||"Custom Design"} · ${P.quantity} pcs · ${P.stitches.toLocaleString()} stitches`,$e.innerHTML="";for(const j of P.breakTable){const ce=document.createElement("tr");j.label===P.activeBreak.label&&(ce.className="active-break-row");const $t=Math.round(j.discount*100);ce.innerHTML=`
        <td><strong>${j.label}</strong></td>
        <td>${$t}%</td>
        <td>${_(j.decorationPerPiece)}</td>
        <td><strong>${_(j.perPiece)}</strong></td>
        <td>${_(j.sampleOrderTotal)}</td>
        <td class="no-print">${_(j.effectiveHourlyRate)}/hr</td>
      `,$e.appendChild(ce)}const xe=Math.max(.1,Number.parseFloat(T.value)||88.9),tt=Math.max(.1,Number.parseFloat(c.value)||50.8);return Math.max(0,Math.floor(Number.parseFloat(I.value)||0)),Math.max(0,Math.floor(Number.parseFloat(p.value)||0)),oe.value=cr(P,{designName:M.value.trim()||"Custom Design",widthMm:xe,heightMm:tt,customerSuppliesGarment:h.checked,garmentCost:Q,garmentMarkup:n.garmentMarkup,heads:n.heads,machineSpeed:n.machineSpeed}),qt(),pt(B,o,{widthMm:xe,heightMm:tt,stitches:d,colors:C}),P}function Ge(a){o=a,s=null,y.hidden=!0,y.textContent="",a.warnings.length>0?(v.hidden=!1,v.textContent=a.warnings.join(" ")):(v.hidden=!0,v.textContent=""),b.textContent=`Loaded ${a.format.toUpperCase()}: ${a.filename}`,M.value=a.label||a.filename,g.value=String(a.normalStitches),u.value=String(a.threadBlocks),F.value=String(a.colorChanges),I.value=String(a.jumps),p.value=String(a.trims),T.value=a.widthMm.toFixed(1),$.value=a.widthIn.toFixed(2),c.value=a.heightMm.toFixed(1),O.value=a.heightIn.toFixed(2),U()}function Ye(a){y.hidden=!1,y.textContent=a,v.hidden=!0,v.textContent=""}let se=null,Lt=0;const me=new Map;function Je(){if(se)return se;if(typeof Worker>"u")return null;try{return se=new Worker(new URL("/assets/worker-BKXLW0pr.js",import.meta.url),{type:"module"}),se.addEventListener("message",a=>{const d=me.get(a.data.id);d&&(me.delete(a.data.id),d.resolve(a.data))}),se.addEventListener("error",a=>{for(const[,d]of me)d.reject(a);me.clear()}),se}catch{return null}}async function je(a,d){let C;if(a instanceof ArrayBuffer)C=a;else{const Q=new Uint8Array(a.byteLength);Q.set(a),C=Q.buffer}const H=Je();if(H)try{const Q=++Lt,re=C.slice(0),ie=await new Promise((P,Ee)=>{me.set(Q,{resolve:P,reject:Ee});const xe={id:Q,filename:d,buffer:re};H.postMessage(xe,[re])});ie.ok?Ge(ie.design):Ye(ie.error);return}catch{}const W=sr(C,d);W.ok?Ge(W.design):Ye(W.error)}async function Xe(a){if(!a)return;const d=await a.arrayBuffer();await je(d,a.name)}l.addEventListener("click",()=>{m.click()}),l.addEventListener("keydown",a=>{(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),m.click())}),l.addEventListener("dragover",a=>{a.preventDefault(),l.classList.add("drag-over")}),l.addEventListener("dragleave",()=>{l.classList.remove("drag-over")}),l.addEventListener("drop",a=>{var C,H;a.preventDefault(),l.classList.remove("drag-over");const d=(H=(C=a.dataTransfer)==null?void 0:C.files)==null?void 0:H[0];Xe(d)}),m.addEventListener("change",()=>{var d;const a=(d=m.files)==null?void 0:d[0];Xe(a),m.value=""}),x.addEventListener("click",()=>{o=null,s=null,y.hidden=!0,v.hidden=!0,b.textContent="Mode: Manual stitch count entry",g.focus(),g.select(),U()}),$.addEventListener("input",()=>{const a=Number.parseFloat($.value);Number.isFinite(a)&&a>=0&&(T.value=(a*25.4).toFixed(1)),U()}),T.addEventListener("input",()=>{const a=Number.parseFloat(T.value);Number.isFinite(a)&&a>=0&&($.value=(a/25.4).toFixed(2)),U()}),O.addEventListener("input",()=>{const a=Number.parseFloat(O.value);Number.isFinite(a)&&a>=0&&(c.value=(a*25.4).toFixed(1)),U()}),c.addEventListener("input",()=>{const a=Number.parseFloat(c.value);Number.isFinite(a)&&a>=0&&(O.value=(a/25.4).toFixed(2)),U()}),u.addEventListener("input",()=>{const a=Math.max(1,Math.floor(Number.parseFloat(u.value)||1));F.value=String(Math.max(0,a-1)),s=null,U()}),F.addEventListener("input",()=>{s=null,U()}),g.addEventListener("input",()=>{s=null,U()}),w.addEventListener("input",()=>{const a=Number.parseFloat(w.value);Number.isFinite(a)&&a>0?s=a:s=null,U()}),S.addEventListener("click",()=>{s=null,U()});const It=[M,I,p,f,h,L,k,q,A,Y,K,E,V,de,ne,ue,te,J,...G?[G]:[],...z?[z]:[],...Z];let Ve=!1;for(const a of It)a.addEventListener("input",()=>{U()}),a.addEventListener("change",()=>{Ve||(Ve=!0,Be("calculation_edited")),U()});ge.addEventListener("click",()=>{jt(),n=Fe(),Ue(),U()});const Ke=()=>JSON.stringify([Math.max(0,Math.floor(Number.parseFloat(g.value)||0)),Math.max(1,Math.floor(Number.parseFloat(u.value)||1)),Math.max(0,Math.floor(Number.parseFloat(F.value)||0)),Math.max(1,Math.floor(Number.parseFloat(f.value)||1)),h.checked,h.checked?0:Number.parseFloat(L.value)||0,k.checked,k.checked&&Number.parseFloat(q.value)||0,n,s]);let ze="";const Ze=()=>Number(g.value)>0&&(o!==null||Ke()!==ze);if(De.addEventListener("click",async()=>{const a=Ze(),d=oe.value;try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(d);else if(oe.focus(),oe.select(),!document.execCommand("copy"))throw new Error("Clipboard unavailable");ve(a?["quote_copied","qualified_copy"]:["quote_copied"]),a&&Qe(),ye.textContent="Quote copied to clipboard!"}catch{oe.focus(),oe.select(),ye.textContent="Selected quote text — press Ctrl+C / Cmd+C to copy"}setTimeout(()=>{ye.textContent&&(ye.textContent="")},3e3)}),Et.addEventListener("click",()=>{const a=Ze();ve(a?["quote_printed","qualified_print"]:["quote_printed"]),a&&Qe(),window.print()}),_e&&_e.addEventListener("click",()=>{Be("waitlist_clicked"),pe&&setTimeout(()=>pe.focus(),50)}),Re&&pe&&ae&&Re.addEventListener("submit",async a=>{a.preventDefault();const d=pe.value.trim();if(!d||!d.includes("@")){ae.textContent="Please enter a valid email address.";return}const C=(Me==null?void 0:Me.value)??"Single-head home/prosumer",H=(Ce==null?void 0:Ce.value)??"Branded PDF quotes with shop logo";ae.textContent="Saving your spot...";try{(await fetch("/api/waitlist",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:d,shopType:C,topFeature:H,page:typeof window<"u"?window.location.pathname:"/"})})).ok?(ae.textContent="You're on the $19.99 Pro early-access list!",pe.value=""):ae.textContent="Saved locally — we'll notify you when Pro launches!"}catch{ae.textContent="Saved locally — we'll notify you when Pro launches!"}}),typeof document<"u"&&document.querySelectorAll("[data-affiliate-slot]").forEach(a=>{a.addEventListener("click",()=>{Be("supply_clicked")})}),we.addEventListener("click",()=>{const a=document.body.classList.toggle("print-preview-mode");we.setAttribute("aria-pressed",String(a)),we.textContent=a?"Exit Print View":"Preview Print View"}),typeof window<"u"&&window.addEventListener("resize",()=>{pt(B,o,{widthMm:Number.parseFloat(T.value)||88.9,heightMm:Number.parseFloat(c.value)||50.8,stitches:Number.parseFloat(g.value)||8e3,colors:Number.parseFloat(u.value)||3})}),Je(),Ue(),i&&(i.modeBadge&&(b.textContent=i.modeBadge),i.designName&&(M.value=i.designName),typeof i.stitches=="number"&&(g.value=String(i.stitches)),typeof i.colors=="number"&&(u.value=String(i.colors)),typeof i.colorChanges=="number"&&(F.value=String(i.colorChanges)),typeof i.widthIn=="number"&&($.value=i.widthIn.toFixed(2)),typeof i.widthMm=="number"&&(T.value=i.widthMm.toFixed(1)),typeof i.heightIn=="number"&&(O.value=i.heightIn.toFixed(2)),typeof i.heightMm=="number"&&(c.value=i.heightMm.toFixed(1)),typeof i.quantity=="number"&&(f.value=String(i.quantity)),typeof i.customerSuppliesGarment=="boolean"&&(h.checked=i.customerSuppliesGarment),typeof i.garmentCost=="number"&&(L.value=i.garmentCost.toFixed(2)),typeof i.applySetupFee=="boolean"&&(k.checked=i.applySetupFee),typeof i.setupFee=="number"&&(q.value=i.setupFee.toFixed(2)),i.openRatesByDefault)){const a=e.querySelector("#rate-settings-details");a&&(a.open=!0)}U(),ze=Ke();const et={loadFileBuffer:je,getQuote:()=>We,getRates:()=>n,recalculate:U};return typeof window<"u"&&(window.__embroideryTool=et),et}const ht="embroidery_pricer_first_visit_day_v1",mt="embroidery_pricer_last_return_day_v1",ft="embroidery_pricer_session_v1";function ur(e,r){if(e.length!==0)try{fetch("/api/event",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({events:e,page:r,source:gt()}),keepalive:!0}).catch(()=>{})}catch{}}function bt(){var x,b,y,v,B,N,M;let e=!1,r=!1,i=!1;const t=new Date().toISOString().slice(0,10);try{e=!!((x=window.localStorage)!=null&&x.getItem(ke));const g=(b=window.localStorage)==null?void 0:b.getItem(ht);g?g!==t&&((v=window.localStorage)==null?void 0:v.getItem(mt))!==t&&(r=!0,(B=window.localStorage)==null||B.setItem(mt,t)):(y=window.localStorage)==null||y.setItem(ht,t),(N=window.sessionStorage)!=null&&N.getItem(ft)||(i=!0,(M=window.sessionStorage)==null||M.setItem(ft,"1"))}catch{e=!1}const n=document.getElementById("embroidery-tool-root");n&&dr(n);const o=typeof window<"u"&&window.location.pathname||"/",s=["page_view"];i&&s.push("unique_session"),e&&s.push("returning_visit"),r&&s.push("return_session_separate_day"),ur(s,o);const l=document.getElementById("sticky-jump-wrapper"),m=document.getElementById("btn-close-jump-pill");l&&m&&m.addEventListener("click",g=>{g.preventDefault(),g.stopPropagation(),l.hidden=!0,l.style.display="none"})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",bt):bt();
