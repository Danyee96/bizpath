import{B as te,M as ne,q as ie,a as F,m as oe,aS as C,x as $,O as re,r as se,C as ae,t as le,X as B,aG as ce,_ as ue,Z as q,d as pe,aA as de,ar as me,g as fe,aT as ve}from"./main-CQSCQNvC.js";import{n as U,J as be,g as A,o as f,h as c,A as i,T as ge,m as d,C as E,j as T,e as j,i as S,F as he,f as o,k as H,E as ye,t as K,ac as I,r as p,I as Le,D as we}from"./bizpath-logo-light-DvdetU1J.js";import{s as ke}from"./index-DRkWFNNq.js";import{s as Ce}from"./index-YSLgAF4O.js";import{s as je}from"./index-B8IWNl1F.js";import{s as xe}from"./index-DOMHOgYV.js";import{P as $e}from"./ProductService-B4wcI9tX.js";import"./index-BaOjBRH-.js";import"./index-C7P9xiHv.js";import"./index-CxRjYS7Y.js";import"./index-DEDVQdwK.js";import"./index-Bof3nzOC.js";import"./index-CBjbBGIx.js";import"./index-CXVlYoHI.js";var Se=({dt:e})=>`
.p-confirmpopup {
    position: absolute;
    margin-top: ${e("confirmpopup.gutter")};
    top: 0;
    left: 0;
    background: ${e("confirmpopup.background")};
    color: ${e("confirmpopup.color")};
    border: 1px solid ${e("confirmpopup.border.color")};
    border-radius: ${e("confirmpopup.border.radius")};
    box-shadow: ${e("confirmpopup.shadow")};
}

.p-confirmpopup-content {
    display: flex;
    align-items: center;
    padding: ${e("confirmpopup.content.padding")};
    gap: ${e("confirmpopup.content.gap")};
}

.p-confirmpopup-icon {
    font-size: ${e("confirmpopup.icon.size")};
    width: ${e("confirmpopup.icon.size")};
    height: ${e("confirmpopup.icon.size")};
    color: ${e("confirmpopup.icon.color")};
}

.p-confirmpopup-footer {
    display: flex;
    justify-content: flex-end;
    gap: ${e("confirmpopup.footer.gap")};
    padding: ${e("confirmpopup.footer.padding")};
}

.p-confirmpopup-footer button {
    width: auto;
}

.p-confirmpopup-footer button:last-child {
    margin: 0;
}

.p-confirmpopup-flipped {
    margin-block-start: calc(${e("confirmpopup.gutter")} * -1);
    margin-block-end: ${e("confirmpopup.gutter")};
}

.p-confirmpopup-enter-from {
    opacity: 0;
    transform: scaleY(0.8);
}

.p-confirmpopup-leave-to {
    opacity: 0;
}

.p-confirmpopup-enter-active {
    transition: transform 0.12s cubic-bezier(0, 0, 0.2, 1), opacity 0.12s cubic-bezier(0, 0, 0.2, 1);
}

.p-confirmpopup-leave-active {
    transition: opacity 0.1s linear;
}

.p-confirmpopup:after,
.p-confirmpopup:before {
    bottom: 100%;
    left: calc(${e("confirmpopup.arrow.offset")} + ${e("confirmpopup.arrow.left")});
    content: " ";
    height: 0;
    width: 0;
    position: absolute;
    pointer-events: none;
}

.p-confirmpopup:after {
    border-width: calc(${e("confirmpopup.gutter")} - 2px);
    margin-left: calc(-1 * (${e("confirmpopup.gutter")} - 2px));
    border-style: solid;
    border-color: transparent;
    border-bottom-color: ${e("confirmpopup.background")};
}

.p-confirmpopup:before {
    border-width: ${e("confirmpopup.gutter")};
    margin-left: calc(-1 * ${e("confirmpopup.gutter")});
    border-style: solid;
    border-color: transparent;
    border-bottom-color: ${e("confirmpopup.border.color")};
}

.p-confirmpopup-flipped:after,
.p-confirmpopup-flipped:before {
    bottom: auto;
    top: 100%;
}

.p-confirmpopup-flipped:after {
    border-bottom-color: transparent;
    border-top-color: ${e("confirmpopup.background")};
}

.p-confirmpopup-flipped:before {
    border-bottom-color: transparent;
    border-top-color: ${e("confirmpopup.border.color")};
}
`,ze={root:"p-confirmpopup p-component",content:"p-confirmpopup-content",icon:"p-confirmpopup-icon",message:"p-confirmpopup-message",footer:"p-confirmpopup-footer",pcRejectButton:"p-confirmpopup-reject-button",pcAcceptButton:"p-confirmpopup-accept-button"},Pe=te.extend({name:"confirmpopup",style:Se,classes:ze}),qe={name:"BaseConfirmPopup",extends:oe,props:{group:String},style:Pe,provide:function(){return{$pcConfirmPopup:this,$parentInstance:this}}},N={name:"ConfirmPopup",extends:qe,inheritAttrs:!1,data:function(){return{visible:!1,confirmation:null,autoFocusAccept:null,autoFocusReject:null,target:null}},target:null,outsideClickListener:null,scrollHandler:null,resizeListener:null,container:null,confirmListener:null,closeListener:null,mounted:function(){var t=this;this.confirmListener=function(a){a&&a.group===t.group&&(t.confirmation=a,t.target=a.target,t.confirmation.onShow&&t.confirmation.onShow(),t.visible=!0)},this.closeListener=function(){t.visible=!1,t.confirmation=null},C.on("confirm",this.confirmListener),C.on("close",this.closeListener)},beforeUnmount:function(){C.off("confirm",this.confirmListener),C.off("close",this.closeListener),this.unbindOutsideClickListener(),this.scrollHandler&&(this.scrollHandler.destroy(),this.scrollHandler=null),this.unbindResizeListener(),this.container&&(q.clear(this.container),this.container=null),this.target=null,this.confirmation=null},methods:{accept:function(){this.confirmation.accept&&this.confirmation.accept(),this.visible=!1},reject:function(){this.confirmation.reject&&this.confirmation.reject(),this.visible=!1},onHide:function(){this.confirmation.onHide&&this.confirmation.onHide(),this.visible=!1},onAcceptKeydown:function(t){(t.code==="Space"||t.code==="Enter"||t.code==="NumpadEnter")&&(this.accept(),$(this.target),t.preventDefault())},onRejectKeydown:function(t){(t.code==="Space"||t.code==="Enter"||t.code==="NumpadEnter")&&(this.reject(),$(this.target),t.preventDefault())},onEnter:function(t){this.autoFocusAccept=this.confirmation.defaultFocus===void 0||this.confirmation.defaultFocus==="accept",this.autoFocusReject=this.confirmation.defaultFocus==="reject",this.target=this.target||document.activeElement,this.bindOutsideClickListener(),this.bindScrollListener(),this.bindResizeListener(),q.set("overlay",t,this.$primevue.config.zIndex.overlay)},onAfterEnter:function(){this.focus()},onLeave:function(){this.autoFocusAccept=null,this.autoFocusReject=null,$(this.target),this.target=null,this.unbindOutsideClickListener(),this.unbindScrollListener(),this.unbindResizeListener()},onAfterLeave:function(t){q.clear(t)},alignOverlay:function(){le(this.container,this.target,!1);var t=B(this.container),a=B(this.target),v=0;t.left<a.left&&(v=a.left-t.left),this.container.style.setProperty(ce("confirmpopup.arrow.left").name,"".concat(v,"px")),t.top<a.top&&(this.container.setAttribute("data-p-confirmpopup-flipped","true"),!this.isUnstyled&&ue(this.container,"p-confirmpopup-flipped"))},bindOutsideClickListener:function(){var t=this;this.outsideClickListener||(this.outsideClickListener=function(a){t.visible&&t.container&&!t.container.contains(a.target)&&!t.isTargetClicked(a)?(t.confirmation.onHide&&t.confirmation.onHide(),t.visible=!1):t.alignOverlay()},document.addEventListener("click",this.outsideClickListener))},unbindOutsideClickListener:function(){this.outsideClickListener&&(document.removeEventListener("click",this.outsideClickListener),this.outsideClickListener=null)},bindScrollListener:function(){var t=this;this.scrollHandler||(this.scrollHandler=new ae(this.target,function(){t.visible&&(t.visible=!1)})),this.scrollHandler.bindScrollListener()},unbindScrollListener:function(){this.scrollHandler&&this.scrollHandler.unbindScrollListener()},bindResizeListener:function(){var t=this;this.resizeListener||(this.resizeListener=function(){t.visible&&!se()&&(t.visible=!1)},window.addEventListener("resize",this.resizeListener))},unbindResizeListener:function(){this.resizeListener&&(window.removeEventListener("resize",this.resizeListener),this.resizeListener=null)},focus:function(){var t=this.container.querySelector("[autofocus]");t&&t.focus({preventScroll:!0})},isTargetClicked:function(t){return this.target&&(this.target===t.target||this.target.contains(t.target))},containerRef:function(t){this.container=t},onOverlayClick:function(t){re.emit("overlay-click",{originalEvent:t,target:this.target})},onOverlayKeydown:function(t){t.code==="Escape"&&(C.emit("close",this.closeListener),$(this.target))}},computed:{message:function(){return this.confirmation?this.confirmation.message:null},acceptLabel:function(){if(this.confirmation){var t,a=this.confirmation;return a.acceptLabel||((t=a.acceptProps)===null||t===void 0?void 0:t.label)||this.$primevue.config.locale.accept}return this.$primevue.config.locale.accept},rejectLabel:function(){if(this.confirmation){var t,a=this.confirmation;return a.rejectLabel||((t=a.rejectProps)===null||t===void 0?void 0:t.label)||this.$primevue.config.locale.reject}return this.$primevue.config.locale.reject},acceptIcon:function(){var t;return this.confirmation?this.confirmation.acceptIcon:(t=this.confirmation)!==null&&t!==void 0&&t.acceptProps?this.confirmation.acceptProps.icon:null},rejectIcon:function(){var t;return this.confirmation?this.confirmation.rejectIcon:(t=this.confirmation)!==null&&t!==void 0&&t.rejectProps?this.confirmation.rejectProps.icon:null}},components:{Button:F,Portal:ie},directives:{focustrap:ne}},Ae=["aria-modal"];function Ee(e,t,a,v,l,r){var g=U("Button"),L=U("Portal"),x=be("focustrap");return f(),A(L,null,{default:c(function(){return[i(ge,d({name:"p-confirmpopup",onEnter:r.onEnter,onAfterEnter:r.onAfterEnter,onLeave:r.onLeave,onAfterLeave:r.onAfterLeave},e.ptm("transition")),{default:c(function(){var h,w,y;return[l.visible?E((f(),j("div",d({key:0,ref:r.containerRef,role:"alertdialog",class:e.cx("root"),"aria-modal":l.visible,onClick:t[2]||(t[2]=function(){return r.onOverlayClick&&r.onOverlayClick.apply(r,arguments)}),onKeydown:t[3]||(t[3]=function(){return r.onOverlayKeydown&&r.onOverlayKeydown.apply(r,arguments)})},e.ptmi("root")),[e.$slots.container?S(e.$slots,"container",{key:0,message:l.confirmation,acceptCallback:r.accept,rejectCallback:r.reject}):(f(),j(he,{key:1},[e.$slots.message?(f(),A(H(e.$slots.message),{key:1,message:l.confirmation},null,8,["message"])):(f(),j("div",d({key:0,class:e.cx("content")},e.ptm("content")),[S(e.$slots,"icon",{},function(){return[e.$slots.icon?(f(),A(H(e.$slots.icon),{key:0,class:ye(e.cx("icon"))},null,8,["class"])):l.confirmation.icon?(f(),j("span",d({key:1,class:[l.confirmation.icon,e.cx("icon")]},e.ptm("icon")),null,16)):T("",!0)]}),o("span",d({class:e.cx("message")},e.ptm("message")),K(l.confirmation.message),17)],16)),o("div",d({class:e.cx("footer")},e.ptm("footer")),[i(g,d({class:[e.cx("pcRejectButton"),l.confirmation.rejectClass],autofocus:l.autoFocusReject,unstyled:e.unstyled,size:((h=l.confirmation.rejectProps)===null||h===void 0?void 0:h.size)||"small",text:((w=l.confirmation.rejectProps)===null||w===void 0?void 0:w.text)||!1,onClick:t[0]||(t[0]=function(b){return r.reject()}),onKeydown:r.onRejectKeydown},l.confirmation.rejectProps,{label:r.rejectLabel,pt:e.ptm("pcRejectButton")}),I({_:2},[r.rejectIcon||e.$slots.rejecticon?{name:"icon",fn:c(function(b){return[S(e.$slots,"rejecticon",{},function(){return[o("span",d({class:[r.rejectIcon,b.class]},e.ptm("pcRejectButton").icon,{"data-pc-section":"rejectbuttonicon"}),null,16)]})]}),key:"0"}:void 0]),1040,["class","autofocus","unstyled","size","text","onKeydown","label","pt"]),i(g,d({class:[e.cx("pcAcceptButton"),l.confirmation.acceptClass],autofocus:l.autoFocusAccept,unstyled:e.unstyled,size:((y=l.confirmation.acceptProps)===null||y===void 0?void 0:y.size)||"small",onClick:t[1]||(t[1]=function(b){return r.accept()}),onKeydown:r.onAcceptKeydown},l.confirmation.acceptProps,{label:r.acceptLabel,pt:e.ptm("pcAcceptButton")}),I({_:2},[r.acceptIcon||e.$slots.accepticon?{name:"icon",fn:c(function(b){return[S(e.$slots,"accepticon",{},function(){return[o("span",d({class:[r.acceptIcon,b.class]},e.ptm("pcAcceptButton").icon,{"data-pc-section":"acceptbuttonicon"}),null,16)]})]}),key:"0"}:void 0]),1040,["class","autofocus","unstyled","size","onKeydown","label","pt"])],16)],64))],16,Ae)),[[x]]):T("",!0)]}),_:3},16,["onEnter","onAfterEnter","onLeave","onAfterLeave"])]}),_:3})}N.render=Ee;const Oe={class:"flex flex-col md:flex-row gap-8"},De={class:"md:w-1/2 space-y-4"},Re={class:"card"},Be={class:"card"},Ue={class:"flex flex-wrap gap-2"},Te=["src","alt"],He={class:"card"},Ie={class:"inline-flex gap-4"},Fe={class:"md:w-1/2 space-y-4"},Ke={class:"card"},Ne={class:"card"},Ye={class:"card"},rt={__name:"OverlayDoc",setup(e){const t=p(!1),a=p(!1),v=p(!1),l=p(!1),r=p(!1),g=p(!1),L=p(!1),x=p(null),h=p(null),w=p(null),y=p(null),b=p(null),z=pe(),Y=de();Le(()=>{$e.getProductsSmall().then(m=>x.value=m)});function V(){t.value=!0}function M(){t.value=!1}function Z(){a.value=!0}function O(){a.value=!1}function G(m){y.value.toggle(m)}function J(m){w.value.hide(),z.add({severity:"info",summary:"Product Selected",detail:m.data.name,life:3e3})}function X(m){Y.require({target:m.target,message:"Are you sure you want to proceed?",icon:"pi pi-exclamation-triangle",rejectProps:{label:"Cancel",severity:"secondary",outlined:!0},acceptProps:{label:"Save"},accept:()=>{z.add({severity:"info",summary:"Confirmed",detail:"You have accepted",life:3e3})},reject:()=>{z.add({severity:"info",summary:"Rejected",detail:"You have rejected",life:3e3})}})}return(m,n)=>{const u=F,D=xe,P=je,Q=Ce,W=ke,_=fe,k=ve,ee=N,R=me;return f(),j("div",Oe,[o("div",De,[o("div",Re,[n[15]||(n[15]=o("div",{class:"font-semibold text-xl mb-4"},"Dialog",-1)),i(D,{header:"Dialog",visible:t.value,"onUpdate:visible":n[0]||(n[0]=s=>t.value=s),breakpoints:{"960px":"75vw"},style:{width:"30vw"},modal:!0},{footer:c(()=>[i(u,{label:"Save",onClick:M})]),default:c(()=>[n[14]||(n[14]=o("p",{class:"leading-normal m-0"}," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. ",-1))]),_:1},8,["visible"]),i(u,{label:"Show",style:{width:"auto"},onClick:V})]),o("div",Be,[n[16]||(n[16]=o("div",{class:"font-semibold text-xl mb-4"},"Popover",-1)),o("div",Ue,[i(u,{type:"button",label:"Show",onClick:G}),i(W,{ref_key:"op2",ref:y,id:"overlay_panel",style:{width:"450px"}},{default:c(()=>[i(Q,{selection:h.value,"onUpdate:selection":n[1]||(n[1]=s=>h.value=s),value:x.value,selectionMode:"single",paginator:!0,rows:5,onRowSelect:J},{default:c(()=>[i(P,{field:"name",header:"Name",sortable:"",style:{"min-width":"12rem"}}),i(P,{header:"Image"},{body:c(s=>[o("img",{src:`https://primefaces.org/cdn/primevue/images/product/${s.data.image}`,alt:s.data.image,class:"w-16 shadow-sm"},null,8,Te)]),_:1}),i(P,{field:"price",header:"Price",sortable:"",style:{"min-width":"8rem"}},{body:c(s=>[we(" $ "+K(s.data.price),1)]),_:1})]),_:1},8,["selection","value"])]),_:1},512)])]),o("div",He,[n[17]||(n[17]=o("div",{class:"font-semibold text-xl mb-4"},"Tooltip",-1)),o("div",Ie,[E(i(_,{type:"text",placeholder:"Username"},null,512),[[R,"Your username"]]),E(i(u,{type:"button",label:"Save"},null,512),[[R,"Click to proceed"]])])])]),o("div",Fe,[o("div",Ke,[n[23]||(n[23]=o("div",{class:"font-semibold text-xl mb-4"},"Drawer",-1)),i(k,{visible:v.value,"onUpdate:visible":n[2]||(n[2]=s=>v.value=s),header:"Drawer"},{default:c(()=>n[18]||(n[18]=[o("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:l.value,"onUpdate:visible":n[3]||(n[3]=s=>l.value=s),header:"Drawer",position:"right"},{default:c(()=>n[19]||(n[19]=[o("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:r.value,"onUpdate:visible":n[4]||(n[4]=s=>r.value=s),header:"Drawer",position:"top"},{default:c(()=>n[20]||(n[20]=[o("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:g.value,"onUpdate:visible":n[5]||(n[5]=s=>g.value=s),header:"Drawer",position:"bottom"},{default:c(()=>n[21]||(n[21]=[o("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(k,{visible:L.value,"onUpdate:visible":n[6]||(n[6]=s=>L.value=s),header:"Drawer",position:"full"},{default:c(()=>n[22]||(n[22]=[o("p",null," Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ",-1)])),_:1},8,["visible"]),i(u,{icon:"pi pi-arrow-right",onClick:n[7]||(n[7]=s=>v.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-left",onClick:n[8]||(n[8]=s=>l.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-down",onClick:n[9]||(n[9]=s=>r.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-arrow-up",onClick:n[10]||(n[10]=s=>g.value=!0),style:{"margin-right":"0.25em"}}),i(u,{icon:"pi pi-external-link",onClick:n[11]||(n[11]=s=>L.value=!0)})]),o("div",Ne,[n[24]||(n[24]=o("div",{class:"font-semibold text-xl mb-4"},"ConfirmPopup",-1)),i(ee),i(u,{ref_key:"popup",ref:b,onClick:n[12]||(n[12]=s=>X(s)),icon:"pi pi-check",label:"Confirm",class:"mr-2"},null,512)]),o("div",Ye,[n[26]||(n[26]=o("div",{class:"font-semibold text-xl mb-4"},"ConfirmDialog",-1)),i(u,{label:"Delete",icon:"pi pi-trash",severity:"danger",style:{width:"auto"},onClick:Z}),i(D,{header:"Confirmation",visible:a.value,"onUpdate:visible":n[13]||(n[13]=s=>a.value=s),style:{width:"350px"},modal:!0},{footer:c(()=>[i(u,{label:"No",icon:"pi pi-times",onClick:O,text:"",severity:"secondary"}),i(u,{label:"Yes",icon:"pi pi-check",onClick:O,severity:"danger",outlined:"",autofocus:""})]),default:c(()=>[n[25]||(n[25]=o("div",{class:"flex items-center justify-center"},[o("i",{class:"pi pi-exclamation-triangle mr-4",style:{"font-size":"2rem"}}),o("span",null,"Are you sure you want to proceed?")],-1))]),_:1},8,["visible"])])])])}}};export{rt as default};
