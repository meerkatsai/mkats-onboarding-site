import{p as et}from"./chunk-JWPE2WC7-B0k9A6gR.js";import{g as at,s as rt,a as it,b as ot,q as nt,p as st,_ as l,l as z,c as lt,E as ct,H as pt,I as dt,J as U,d as gt,r as mt,K as ht,F as ft}from"./AgentChatPage-abnsBGqW.js";import{p as ut}from"./cynefin-OW5HDTMX-CfHQGWxn.js";import{o as vt}from"./ordinal-_ShbN0yz.js";import"./main-h9bqcDlu.js";import"./index-DY93dyLO.js";import"./AskBox-Bquz4n0q.js";import"./useChats-DqFeW97V.js";import"./Cards-CV3j6kxY.js";import"./mermaid-WFAXDIZX-C6dbaWgp.js";import"./index-RgsQeHIQ.js";import"./createLucideIcon-DKn_y8W4.js";import"./file-text-DkGrZXIc.js";import"./schedules-CCjs3VU4.js";import"./connectors-TzUsf3rv.js";import"./useDataSources-BfKxZIij.js";import"./dataSources-0mujzpHN.js";import"./dataSourcesModel-DmDj2A3R.js";import"./connectors-DhdvVgwt.js";import"./cdpPlatforms-DoFy7Drr.js";import"./connectorLogos-Dg4BgFLm.js";import"./sync-DAOsKeyR.js";import"./ToolLogos-BxQX1P3d.js";import"./DataSourcesCards-BsxIpa49.js";import"./friendlyNames-DEmA4q92.js";import"./index-C_-IXNAy.js";import"./RunParts-B50m1zxk.js";import"./loader-circle-BxiE_tGN.js";import"./create-thread-BIlWZ2Ah.js";import"./refresh-cw-COFH8But.js";import"./FlowCanvas-CaitVQ0G.js";import"./automationBits-CuG96FpK.js";import"./init-DDsq4BXF.js";var St=ft.pie,R={sections:new Map,showData:!1},T=R.sections,F=R.showData,xt=structuredClone(St),wt=l(()=>structuredClone(xt),"getConfig"),$t=l(()=>{T=new Map,F=R.showData,mt()},"clear"),Ct=l(({label:t,value:a})=>{if(a<0)throw new Error(`"${t}" has invalid value: ${a}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);T.has(t)||(T.set(t,a),z.debug(`added new section: ${t}, with value: ${a}`))},"addSection"),Dt=l(()=>T,"getSections"),yt=l(t=>{F=t},"setShowData"),Tt=l(()=>F,"getShowData"),q={getConfig:wt,clear:$t,setDiagramTitle:st,getDiagramTitle:nt,setAccTitle:ot,getAccTitle:it,setAccDescription:rt,getAccDescription:at,addSection:Ct,getSections:Dt,setShowData:yt,getShowData:Tt},bt=l((t,a)=>{et(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),At={parse:l(async t=>{const a=await ut("pie",t);z.debug(a),bt(a,q)},"parse")},_t=l(t=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),kt=_t,Et=l(t=>{const a=[...t.values()].reduce((n,u)=>n+u,0),H=[...t.entries()].map(([n,u])=>({label:n,value:u})).filter(n=>n.value/a*100>=1);return ht().value(n=>n.value).sort(null)(H)},"createPieArcs"),zt=l((t,a,H,L)=>{var N;z.debug(`rendering pie chart
`+t);const n=L.db,u=lt(),m=ct(n.getConfig(),u.pie),W=40,i=18,c=4,$=450,S=$,b=pt(a),C=b.append("g");C.attr("transform","translate("+S/2+","+$/2+")");const{themeVariables:o}=u;let[M]=dt(o.pieOuterStrokeWidth);M??(M=2);const J=m.legendPosition,O=m.textPosition,K=m.donutHole>0&&m.donutHole<=.9?m.donutHole:0,h=Math.min(S,$)/2-W,V=U().innerRadius(K*h).outerRadius(h),X=U().innerRadius(h*O).outerRadius(h*O),x=C.append("g");x.append("circle").attr("cx",0).attr("cy",0).attr("r",h+M/2).attr("class","pieOuterCircle");const D=n.getSections(),Z=Et(D),j=[o.pie1,o.pie2,o.pie3,o.pie4,o.pie5,o.pie6,o.pie7,o.pie8,o.pie9,o.pie10,o.pie11,o.pie12];let A=0;D.forEach(e=>{A+=e});const P=Z.filter(e=>(e.data.value/A*100).toFixed(0)!=="0"),_=vt(j).domain([...D.keys()]);x.selectAll("mySlices").data(P).enter().append("path").attr("d",V).attr("fill",e=>_(e.data.label)).attr("class",e=>{let r="pieCircle";return m.highlightSlice==="hover"?r+=" highlightedOnHover":m.highlightSlice===e.data.label&&(r+=" highlighted"),r}),x.selectAll("mySlices").data(P).enter().append("text").text(e=>(e.data.value/A*100).toFixed(0)+"%").attr("transform",e=>"translate("+X.centroid(e)+")").style("text-anchor","middle").attr("class","slice");const Q=C.append("text").text(n.getDiagramTitle()).attr("x",0).attr("y",-400/2).attr("class","pieTitleText"),w=[...D.entries()].map(([e,r])=>({label:e,value:r})),f=C.selectAll(".legend").data(w).enter().append("g").attr("class","legend");f.append("rect").attr("width",i).attr("height",i).style("fill",e=>_(e.label)).style("stroke",e=>_(e.label)),f.append("text").attr("x",i+c).attr("y",i-c).text(e=>n.getShowData()?`${e.label} [${e.value}]`:e.label);const v=Math.max(...f.selectAll("text").nodes().map(e=>(e==null?void 0:e.getBoundingClientRect().width)??0));let y=$,k=S+W;const s=i+c,E=w.length*s;switch(J){case"center":f.attr("transform",(e,r)=>{const p=s*w.length/2,d=-v/2-(i+c),g=r*s-p;return"translate("+d+","+g+")"});break;case"top":y+=E,f.attr("transform",(e,r)=>{const p=h,d=-v/2-(i+c),g=r*s-p;return`translate(${d}, ${g})`}),x.attr("transform",()=>`translate(0, ${E+s})`);break;case"bottom":y+=E,f.attr("transform",(e,r)=>{const p=-h-s,d=-v/2-(i+c),g=r*s-p;return"translate("+d+","+g+")"});break;case"left":k+=i+c+v,f.attr("transform",(e,r)=>{const p=s*w.length/2,d=-h-(i+c),g=r*s-p;return"translate("+d+","+g+")"}),x.attr("transform",()=>`translate(${v+i+c}, 0)`);break;case"right":default:k+=i+c+v,f.attr("transform",(e,r)=>{const p=s*w.length/2,d=12*i,g=r*s-p;return"translate("+d+","+g+")"});break}const G=((N=Q.node())==null?void 0:N.getBoundingClientRect().width)??0,Y=S/2-G/2,tt=S/2+G/2,B=Math.min(0,Y),I=Math.max(k,tt)-B;b.attr("viewBox",`${B} 0 ${I} ${y}`),gt(b,y,I,m.useMaxWidth)},"draw"),Rt={draw:zt},me={parser:At,db:q,renderer:Rt,styles:kt};export{me as diagram};
