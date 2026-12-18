
export const DEMO:any={samples:[{name:"Wafer A",type:"n",doping_cm3:1e16,mobility_cm2_vs:1200},{name:"Wafer B",type:"p",doping_cm3:5e17,mobility_cm2_vs:350},{name:"Wafer C",type:"n",doping_cm3:2e19,mobility_cm2_vs:90},{name:"Wafer D",type:"p",doping_cm3:8e14,mobility_cm2_vs:450}]};
const r=(x:number,d=4)=>Math.round(x*10**d)/10**d;
export function analyze(input:any):any{
 const samples=input?.samples; if(!Array.isArray(samples)||!samples.length) throw new Error("samples[] required");
 const Q=1.602e-19; let n=0,p=0,logSum=0;
 const items=samples.map((s:any)=>{const doping=Number(s.doping_cm3),mob=Number(s.mobility_cm2_vs);
  if(!(doping>0)||!(mob>0)||!["n","p"].includes(s.type)) throw new Error("invalid sample");
  if(s.type==="n")n++;else p++; logSum+=Math.log10(doping);
  const conductivity=Q*doping*mob;
  const cls=doping>=1e19?"degenerate":doping>=1e17?"heavy":doping>=1e15?"moderate":"light";
  return {name:String(s.name??"sample"),type:s.type,doping_cm3:doping,mobility_cm2_vs:mob,conductivity_s_cm:r(conductivity,6),resistivity_ohm_cm:r(1/conductivity,6),doping_class:cls};});
 const avgLog=r(logSum/samples.length,2); const balance=Math.min(n,p)/Math.max(n,p);
 const score=Math.round(60*balance+40*Math.min(1,avgLog/20));
 return {agent:"ara1689",count:samples.length,score,n_type:n,p_type:p,avg_log10_doping:avgLog,items,
  metrics:[{label:"samples",value:samples.length},{label:"n-type",value:n},{label:"p-type",value:p},{label:"avg log10 doping",value:avgLog},{label:"score",value:score}],
  notes:["conductivity = q * doping * mobility (S/cm); resistivity = 1/conductivity"]};
}
