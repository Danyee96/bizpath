import{D as i}from"./main-CQSCQNvC.js";import{e as o,j as v,o as c,f as u,F as y,B as f,t as d,c as p,g as _,q as k,k as g}from"./bizpath-logo-light-DvdetU1J.js";/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=i("banknote",[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M6 12h.01M18 12h.01",key:"113zkx"}]]);/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=i("circle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=i("clock",[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=i("graduation-cap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=i("settings-2",[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-vue-next v0.544.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=i("users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]]),B={key:0,class:"rounded-xl border border-surface-200 dark:border-surface-700 bg-surface-50/90 dark:bg-surface-900/55 overflow-hidden"},j={class:"divide-y divide-surface-200 dark:divide-surface-700"},M={class:"text-surface-500 dark:text-surface-400 font-medium"},C={class:"text-surface-900 dark:text-surface-0 break-words"},D={__name:"BscWorkflowReviewSummary",props:{rows:{type:Array,default:()=>[]}},setup(e){return(t,a)=>e.rows.length?(c(),o("div",B,[u("dl",j,[(c(!0),o(y,null,f(e.rows,(r,l)=>(c(),o("div",{key:l,class:"grid grid-cols-1 sm:grid-cols-[minmax(0,38%)_minmax(0,62%)] gap-x-4 gap-y-1 px-4 py-2.5 text-sm items-baseline"},[u("dt",M,d(r.label),1),u("dd",C,d(r.value),1)]))),128))])])):v("",!0)}};function n(e){if(!e)return"—";try{const t=new Date(e);return Number.isNaN(t.getTime())?"—":t.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})}catch{return"—"}}function V(e,{t,levelRole:a}){if(!e)return[];const l=[e.level!=null?a(e.level):"",e.type].filter(Boolean).join(" · ")||"—",s=e.creator_name&&String(e.creator_name).trim()||"—",b=e.submitter_name&&String(e.submitter_name).trim()||e.creator_name&&String(e.creator_name).trim()||"—";return[{label:t("Parent organization"),value:e.parentName??"—"},{label:t("Level"),value:l},{label:t("Owner"),value:s},{label:t("Submitted by"),value:b},{label:t("Created"),value:n(e.created_at)},{label:t("Submission date"),value:n(e.submitted_at)},{label:t("Last updated"),value:n(e.updated_at)}]}function m(e){const t=e.creator_name&&String(e.creator_name).trim()||"—",a=e.submitter_name&&String(e.submitter_name).trim()||e.creator_name&&String(e.creator_name).trim()||"—";return{owner:t,submittedBy:a}}function I(e,t){const{t:a}=t;if(!e)return[];const{owner:r,submittedBy:l}=m(e),s=t.perspectiveLabel??e.perspective??"—";return[...t.unitName?[{label:a("Balanced Scorecard unit"),value:t.unitName}]:[],...t.linkedObjectiveLabel?[{label:a("Linked parent objective"),value:t.linkedObjectiveLabel}]:[],{label:a("Perspective"),value:s},{label:a("Owner"),value:r},{label:a("Submitted by"),value:l},{label:a("Created"),value:n(e.created_at)},{label:a("Submission date"),value:n(e.submitted_at)},{label:a("Last updated"),value:n(e.updated_at)}]}function P(e,t){const{t:a}=t;if(!e)return[];const{owner:r,submittedBy:l}=m(e);return[...t.unitName?[{label:a("Balanced Scorecard unit"),value:t.unitName}]:[],...t.objectiveName?[{label:a("Objective"),value:t.objectiveName}]:[],{label:a("Owner"),value:r},{label:a("Submitted by"),value:l},{label:a("Created"),value:n(e.created_at)},{label:a("Submission date"),value:n(e.submitted_at)},{label:a("Last updated"),value:n(e.updated_at)}]}function R(e,t){const{t:a}=t;if(!e)return[];const r=e.creator_name&&String(e.creator_name).trim()||"—",l=e.measurements_submitter_name&&String(e.measurements_submitter_name).trim()||r,s=t.definitionStatusLabel??e.status??"—";return[...t.unitName?[{label:a("Balanced Scorecard unit"),value:t.unitName}]:[],...t.objectiveName?[{label:a("Objective"),value:t.objectiveName}]:[],{label:a("KPI definition status"),value:s},{label:a("Owner"),value:r},{label:a("Measurements submitted by"),value:l},{label:a("Measurements submission date"),value:n(e.measurements_submitted_at)},{label:a("Last updated"),value:n(e.updated_at)}]}const W={__name:"PerspectiveIcon",props:{perspectiveValue:{type:String,required:!0},size:{type:Number,default:14},strokeWidth:{type:Number,default:2},color:{type:String,default:"currentColor"}},setup(e){const t={Financial:h,Customers:N,"Internal Processes":L,"Learning & Growth":S},a=e,r=p(()=>t[a.perspectiveValue]||w);return(l,s)=>(c(),_(g(r.value),{class:"perspective-icon shrink-0",size:e.size,"stroke-width":e.strokeWidth,style:k({color:e.color}),"aria-hidden":"true"},null,8,["size","stroke-width","style"]))}};export{z as C,W as _,D as a,V as b,P as c,R as d,w as e,I as w};
