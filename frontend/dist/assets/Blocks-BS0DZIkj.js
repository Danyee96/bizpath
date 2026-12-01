import{s as P}from"./index-BWgzm0Jf.js";import{s as q}from"./index-CBjbBGIx.js";import{ar as A,a as S,g as I}from"./main-CQSCQNvC.js";import{_ as M,Y as V,r as l,e as m,o as x,f as e,j as b,t as C,C as $,E as y,q as N,i as O,A as t,h as i,D as R}from"./bizpath-logo-light-DvdetU1J.js";import"./index-CXVlYoHI.js";import"./index-BaOjBRH-.js";const L="/demo/images/blocks/hero/hero-1.png",T="/demo/images/blocks/logos/hyper.svg",F={class:"block-section"},W={class:"block-header"},U={class:"block-title"},H={key:0,class:"badge-new"},G={key:1,class:"badge-free"},J={class:"block-actions"},Y={class:"block-content"},z={key:1},K={class:"app-code"},Q={__name:"BlockViewer",props:{header:{type:String,default:null},code:null,recent:{type:Boolean,default:!1},free:{type:Boolean,default:!1},containerClass:null,previewStyle:null},setup(d){const v=d,n=V({PREVIEW:0,CODE:1}),o=l(0);function p(u,a){o.value=a,u.preventDefault()}async function g(u){await navigator.clipboard.writeText(v.code),u.preventDefault()}return(u,a)=>{const k=A;return x(),m("div",F,[e("div",W,[e("span",U,[e("span",null,C(d.header),1),d.recent?(x(),m("span",H,"New")):b("",!0),d.free?(x(),m("span",G,"Free")):b("",!0)]),e("div",J,[e("a",{tabindex:"0",class:y({"block-action-active":o.value===n.PREVIEW}),onClick:a[0]||(a[0]=f=>p(f,n.PREVIEW))},a[3]||(a[3]=[e("span",null,"Preview",-1)]),2),e("a",{tabindex:"0",class:y({"block-action-active":o.value===n.CODE}),onClick:a[1]||(a[1]=f=>p(f,n.CODE))},a[4]||(a[4]=[e("span",null,"Code",-1)]),2),$((x(),m("a",{tabindex:0,class:"block-action-copy",onClick:a[2]||(a[2]=f=>g(f))},a[5]||(a[5]=[e("i",{class:"pi pi-copy"},null,-1)]))),[[k,{value:"Copied to clipboard"},void 0,{focus:!0,bottom:!0}]])])]),e("div",Y,[o.value==n.PREVIEW?(x(),m("div",{key:0,class:y(d.containerClass),style:N(d.previewStyle)},[O(u.$slots,"default",{},void 0,!0)],6)):b("",!0),o.value===n.CODE?(x(),m("div",z,[e("pre",K,[e("code",null,C(d.code),1)])])):b("",!0)])])}}},c=M(Q,[["__scopeId","data-v-e0715fcb"]]),X={class:"grid grid-cols-12 gap-4 grid-nogutter bg-surface-0 dark:bg-surface-950 text-surface-800 dark:text-surface-50"},Z={class:"col-span-12 md:col-span-6 p-12 text-center md:text-left flex items-center"},_={class:"bg-surface-50 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20"},ee={class:"grid grid-cols-12 gap-4"},se={class:"col-span-12 lg:col-span-4"},te={class:"p-4 h-full"},ae={class:"shadow p-4 h-full flex flex-col bg-surface-0 dark:bg-surface-900",style:{"border-radius":"6px"}},re={class:"col-span-12 lg:col-span-4"},le={class:"p-4 h-full"},ie={class:"shadow p-4 h-full flex flex-col bg-surface-0 dark:bg-surface-900",style:{"border-radius":"6px"}},ce={class:"col-span-12 lg:col-span-4"},de={class:"p-4 h-full"},ne={class:"shadow p-4 flex flex-col bg-surface-0 dark:bg-surface-900",style:{"border-radius":"6px"}},oe={class:"bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20"},ue={class:"text-surface-700 dark:text-surface-100 text-center"},fe={class:"bg-surface-0 dark:bg-surface-950 px-6 py-8 md:px-12 lg:px-20"},me={class:"flex items-start flex-col lg:justify-between lg:flex-row"},xe={class:"mt-4 lg:mt-0"},pe={class:"bg-surface-0 dark:bg-surface-900 p-6 shadow rounded w-full lg:w-6/12"},be={class:"flex items-center justify-between mb-12"},ve={class:"flex items-center"},ge={class:"bg-surface-0 dark:bg-surface-950"},ke={class:"list-none p-0 m-0"},we={class:"flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap"},ye={class:"w-6/12 md:w-2/12 flex justify-end"},he={class:"flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap"},Be={class:"text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1"},Ce={class:"w-6/12 md:w-2/12 flex justify-end"},De={class:"flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap"},Ee={class:"w-6/12 md:w-2/12 flex justify-end"},je={class:"flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap"},Pe={class:"w-6/12 md:w-2/12 flex justify-end"},qe={class:"flex items-center py-4 px-2 border-t border-b border-surface-200 dark:border-surface-700 flex-wrap"},Ae={class:"w-6/12 md:w-2/12 flex justify-end"},Re={__name:"Blocks",setup(d){const v=l(`
<div class="grid grid-cols-12 gap-4 grid-nogutter bg-surface-0 dark:bg-surface-950 text-surface-800 dark:text-surface-50">
    <div class="col-span-12 md:col-span-6 p-12 text-center md:text-left flex items-center ">
        <section>
            <span class="block text-6xl font-bold mb-1">Create the screens </span>
            <div class="text-6xl text-primary font-bold mb-4">your visitors deserve to see</div>
            <p class="mt-0 mb-6 text-surface-700 dark:text-surface-100 leading-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

            <Button label="Learn More" type="button" class="mr-4" raised></Button>
            <Button label="Live Demo" type="button" outlined></Button>
        </section>
    </div>
    <div class="col-span-12 md:col-span-6 overflow-hidden">
        <img src="/demo/images/blocks/hero/hero-1.png" alt="Image" class="md:ml-auto block md:h-full" style="clip-path: polygon(8% 0, 100% 0%, 100% 100%, 0 100%)">
    </div>
</div>`),n=l(`
<div class="bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20 text-center">
    <div class="mb-4 font-bold text-3xl">
        <span class="text-surface-900 dark:text-surface-0">One Product, </span>
        <span class="text-primary-600">Many Solutions</span>
    </div>
    <div class="text-surface-700 dark:text-surface-100 mb-12">Ac turpis egestas maecenas pharetra convallis posuere morbi leo urna.</div>
    <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 md:col-span-4 mb-6 px-8">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-desktop !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">Built for Developers</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</span>
        </div>
        <div class="col-span-12 md:col-span-4 mb-6 px-8">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-lock !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">End-to-End Encryption</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Risus nec feugiat in fermentum posuere urna nec. Posuere sollicitudin aliquam ultrices sagittis.</span>
        </div>
        <div class="col-span-12 md:col-span-4 mb-6 px-8">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-check-circle !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">Easy to Use</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Ornare suspendisse sed nisi lacus sed viverra tellus. Neque volutpat ac tincidunt vitae semper.</span>
        </div>
        <div class="col-span-12 md:col-span-4 mb-6 px-8">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-globe !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">Fast & Global Support</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Fermentum et sollicitudin ac orci phasellus egestas tellus rutrum tellus.</span>
        </div>
        <div class="col-span-12 md:col-span-4 mb-6 px-8">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-github !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">Open Source</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Nec tincidunt praesent semper feugiat. Sed adipiscing diam donec adipiscing tristique risus nec feugiat. </span>
        </div>
        <div class="col-span-12 md:col-span-4 md:mb-6 mb-0 px-4">
            <span class="p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900" style="border-radius: 10px">
                <i class="pi pi-shield !text-4xl text-primary-500"></i>
            </span>
            <div class="text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium">Trusted Securitty</div>
            <span class="text-surface-700 dark:text-surface-100 leading-normal">Mattis rhoncus urna neque viverra justo nec ultrices. Id cursus metus aliquam eleifend.</span>
        </div>
    </div>
</div>`),o=l(`
<div class="bg-surface-50 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20">
    <div class="text-surface-900 dark:text-surface-0 font-bold text-6xl mb-6 text-center">Pricing Plans</div>
    <div class="text-surface-700 dark:text-surface-100 text-xl mb-12 text-center leading-normal">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit numquam eligendi quos.</div>

    <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 lg:col-span-4">
            <div class="p-4 h-full">
                <div class="shadow p-4 h-full flex flex-col bg-surface-0 dark:bg-surface-900" style="border-radius: 6px">
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Basic</div>
                    <div class="text-surface-600 dark:text-surface-200">Plan description</div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <div class="flex items-center">
                        <span class="font-bold text-2xl text-surface-900 dark:text-surface-0">$9</span>
                        <span class="ml-2 font-medium text-surface-600 dark:text-surface-200">per month</span>
                    </div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <ul class="list-none p-0 m-0 flex-grow-1">
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Arcu vitae elementum</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Dui faucibus in ornare</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Morbi tincidunt augue</span>
                        </li>
                    </ul>
                    <hr class="mb-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700 mt-auto" />
                    <Button label="Buy Now" class="p-4 w-full mt-auto"></Button>
                </div>
            </div>
        </div>

        <div class="col-span-12 lg:col-span-4">
            <div class="p-4 h-full">
                <div class="shadow p-4 h-full flex flex-col bg-surface-0 dark:bg-surface-900" style="border-radius: 6px">
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Premium</div>
                    <div class="text-surface-600 dark:text-surface-200">Plan description</div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <div class="flex items-center">
                        <span class="font-bold text-2xl text-surface-900 dark:text-surface-0">$29</span>
                        <span class="ml-2 font-medium text-surface-600 dark:text-surface-200">per month</span>
                    </div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <ul class="list-none p-0 m-0 flex-grow-1">
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Arcu vitae elementum</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Dui faucibus in ornare</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Morbi tincidunt augue</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Duis ultricies lacus sed</span>
                        </li>
                    </ul>
                    <hr class="mb-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <Button label="Buy Now" class="p-4 w-full"></Button>
                </div>
            </div>
        </div>

        <div class="col-span-12 lg:col-span-4">
            <div class="p-4 h-full">
                <div class="shadow p-4 flex flex-col bg-surface-0 dark:bg-surface-900" style="border-radius: 6px">
                    <div class="text-surface-900 dark:text-surface-0 font-medium text-xl mb-2">Enterprise</div>
                    <div class="text-surface-600 dark:text-surface-200">Plan description</div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <div class="flex items-center">
                        <span class="font-bold text-2xl text-surface-900 dark:text-surface-0">$49</span>
                        <span class="ml-2 font-medium text-surface-600 dark:text-surface-200">per month</span>
                    </div>
                    <hr class="my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <ul class="list-none p-0 m-0 flex-grow-1">
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Arcu vitae elementum</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Dui faucibus in ornare</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Morbi tincidunt augue</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Duis ultricies lacus sed</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Imperdiet proin</span>
                        </li>
                        <li class="flex items-center mb-4">
                            <i class="pi pi-check-circle text-green-500 mr-2"></i>
                            <span class="text-surface-900 dark:text-surface-0">Nisi scelerisque</span>
                        </li>
                    </ul>
                    <hr class="mb-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700" />
                    <Button label="Buy Now" class="p-4 w-full " outlined></Button>
                </div>
            </div>
        </div>
    </div>
</div>`),p=l(`
<div class="bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20">
    <div class="text-surface-700 dark:text-surface-100 text-center">
        <div class="text-primary-600 font-bold mb-4"><i class="pi pi-discord"></i>&nbsp;POWERED BY DISCORD</div>
        <div class="text-surface-900 dark:text-surface-0 font-bold text-5xl mb-4">Join Our Design Community</div>
        <div class="text-surface-700 dark:text-surface-100 text-2xl mb-8">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit numquam eligendi quos.</div>
        <Button label="Join Now" icon="pi pi-discord" class="font-bold px-8 py-4 whitespace-nowrap" raised rounded></Button>
    </div>
</div>`),g=l(`
<div class="bg-slate-900 text-gray-100 p-4 flex justify-between lg:justify-center items-center flex-wrap">
    <div class="font-bold mr-20">🔥 Hot Deals!</div>
    <div class="items-center hidden lg:flex">
        <span class="leading-normal">Libero voluptatum atque exercitationem praesentium provident odit.</span>
    </div>
    <span class="flex items-center ml-2 mr-20">
        <a class="text-white" href="#"><span class="underline font-bold">Learn More</span></a>
    </span>
    <a  class=" flex items-center no-underline justify-center rounded-full text-gray-50 hover:bg-slate-700 cursor-pointer transition-colors duration-150" style="width:2rem; height: 2rem">
        <i class="pi pi-times"></i>
    </a>
</div>`),u=l(`
<div class="bg-surface-0 dark:bg-surface-950 px-6 py-8 md:px-12 lg:px-20">
    <ul class="list-none p-0 m-0 flex items-center font-medium mb-4">
        <li>
            <a class="text-surface-500 dark:text-surface-300 no-underline leading-normal cursor-pointer">Application</a>
        </li>
        <li class="px-2">
            <i class="pi pi-angle-right text-surface-500 dark:text-surface-300 leading-normal"></i>
        </li>
        <li>
            <span class="text-surface-900 dark:text-surface-0 leading-normal">Analytics</span>
        </li>
    </ul>
    <div class="flex items-start flex-col lg:justify-between lg:flex-row">
        <div>
            <div class="font-medium text-3xl text-surface-900 dark:text-surface-0">Customers</div>
            <div class="flex items-center text-surface-700 dark:text-surface-100 flex-wrap">
                <div class="mr-8 flex items-center mt-4">
                    <i class="pi pi-users mr-2"></i>
                    <span>332 Active Users</span>
                </div>
                <div class="mr-8 flex items-center mt-4">
                    <i class="pi pi-globe mr-2"></i>
                    <span>9402 Sessions</span>
                </div>
                <div class="flex items-center mt-4">
                    <i class="pi pi-clock mr-2"></i>
                    <span>2.32m Avg. Duration</span>
                </div>
            </div>
        </div>
        <div class="mt-4 lg:mt-0">
            <Button label="Add" class="mr-2" outlined icon="pi pi-user-plus"></Button>
            <Button label="Save" icon="pi pi-check"></Button>
        </div>
    </div>
</div>`),a=l(`
<div class="bg-surface-50 dark:bg-surface-950 px-6 py-8 md:px-12 lg:px-20">
    <div class="grid grid-cols-12 gap-4">
        <div class="col-span-12 md:col-span-6 lg:col-span-3">
            <div class="bg-surface-0 dark:bg-surface-900 shadow p-4 rounded">
                <div class="flex justify-between mb-4">
                    <div>
                        <span class="block text-surface-500 dark:text-surface-300 font-medium mb-4">Orders</span>
                        <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">152</div>
                    </div>
                    <div class="flex items-center justify-center bg-blue-100 rounded" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-shopping-cart text-blue-500 !text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">24 new </span>
                <span class="text-surface-500 dark:text-surface-300">since last visit</span>
            </div>
        </div>
        <div class="col-span-12 md:col-span-6 lg:col-span-3">
            <div class="bg-surface-0 dark:bg-surface-900 shadow p-4 rounded">
                <div class="flex justify-between mb-4">
                    <div>
                        <span class="block text-surface-500 dark:text-surface-300 font-medium mb-4">Revenue</span>
                        <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">$2.100</div>
                    </div>
                    <div class="flex items-center justify-center bg-orange-100 rounded" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-map-marker text-orange-500 !text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">%52+ </span>
                <span class="text-surface-500 dark:text-surface-300">since last week</span>
            </div>
        </div>
        <div class="col-span-12 md:col-span-6 lg:col-span-3">
            <div class="bg-surface-0 dark:bg-surface-900 shadow p-4 rounded">
                <div class="flex justify-between mb-4">
                    <div>
                        <span class="block text-surface-500 dark:text-surface-300 font-medium mb-4">Customers</span>
                        <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">28441</div>
                    </div>
                    <div class="flex items-center justify-center bg-cyan-100 rounded" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-inbox text-cyan-500 !text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">520  </span>
                <span class="text-surface-500 dark:text-surface-300">newly registered</span>
            </div>
        </div>
        <div class="col-span-12 md:col-span-6 lg:col-span-3">
            <div class="bg-surface-0 dark:bg-surface-900 shadow p-4 rounded">
                <div class="flex justify-between mb-4">
                    <div>
                        <span class="block text-surface-500 dark:text-surface-300 font-medium mb-4">Comments</span>
                        <div class="text-surface-900 dark:text-surface-0 font-medium text-xl">152 Unread</div>
                    </div>
                    <div class="flex items-center justify-center bg-purple-100 rounded" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-comment text-purple-500 !text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">85 </span>
                <span class="text-surface-500 dark:text-surface-300">responded</span>
            </div>
        </div>
    </div>
</div>`),k=l(`
<div class="bg-surface-0 dark:bg-surface-900 p-6 shadow rounded w-full lg:w-6/12">
    <div class="text-center mb-8">
        <img src="/demo/images/blocks/logos/hyper.svg" alt="Image" height="50" class="mb-4">
        <div class="text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4">Welcome Back</div>
        <span class="text-surface-600 dark:text-surface-200 font-medium leading-normal">Don't have an account?</span>
        <a class="font-medium no-underline ml-2 text-primary-500 cursor-pointer">Create today!</a>
    </div>

    <div>
        <label for="email1" class="block text-surface-900 dark:text-surface-0 font-medium mb-2">Email</label>
        <InputText id="email1" type="text" placeholder="Email address" class="w-full mb-4" />

        <label for="password1" class="block text-surface-900 dark:text-surface-0 font-medium mb-2">Password</label>
        <InputText id="password1" type="password" placeholder="Password" class="w-full mb-4" />

        <div class="flex items-center justify-between mb-12">
            <div class="flex items-center">
                <Checkbox id="rememberme1" :binary="true" v-model="checked" class="mr-2"></Checkbox>
                <label for="rememberme1" class="text-surface-900 dark:text-surface-0">Remember me</label>
            </div>
            <a class="font-medium no-underline ml-2 text-primary-500 text-right cursor-pointer">Forgot password?</a>
        </div>

        <Button label="Sign In" icon="pi pi-user" class="w-full"></Button>
    </div>
</div>`),f=l(`
<div class="bg-surface-0 dark:bg-surface-950">
    <div class="font-medium text-3xl text-surface-900 dark:text-surface-0 mb-4">Movie Information</div>
    <div class="text-surface-500 dark:text-surface-300 mb-8">Morbi tristique blandit turpis. In viverra ligula id nulla hendrerit rutrum.</div>
    <ul class="list-none p-0 m-0">
        <li class="flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap">
            <div class="text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium">Title</div>
            <div class="text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1">Heat</div>
            <div class="w-6/12 md:w-2/12 flex justify-end">
                <Button label="Edit" icon="pi pi-pencil" text></Button>
            </div>
        </li>
        <li class="flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap">
            <div class="text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium">Genre</div>
            <div class="text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1">
                <Chip label="Crime" class="mr-2"></Chip>
                <Chip label="Drama" class="mr-2"></Chip>
                <Chip label="Thriller"></Chip>
            </div>
            <div class="w-6/12 md:w-2/12 flex justify-end">
                <Button label="Edit" icon="pi pi-pencil" text></Button>
            </div>
        </li>
        <li class="flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap">
            <div class="text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium">Director</div>
            <div class="text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1">Michael Mann</div>
            <div class="w-6/12 md:w-2/12 flex justify-end">
                <Button label="Edit" icon="pi pi-pencil" text></Button>
            </div>
        </li>
        <li class="flex items-center py-4 px-2 border-t border-surface-200 dark:border-surface-700 flex-wrap">
            <div class="text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium">Actors</div>
            <div class="text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1">Robert De Niro, Al Pacino</div>
            <div class="w-6/12 md:w-2/12 flex justify-end">
                <Button label="Edit" icon="pi pi-pencil" text></Button>
            </div>
        </li>
        <li class="flex items-center py-4 px-2 border-t border-b border-surface-200 dark:border-surface-700 flex-wrap">
            <div class="text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium">Plot</div>
            <div class="text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1 leading-normal">
                A group of professional bank robbers start to feel the heat from police
                when they unknowingly leave a clue at their latest heist.</div>
            <div class="w-6/12 md:w-2/12 flex justify-end">
                <Button label="Edit" icon="pi pi-pencil" text></Button>
            </div>
        </li>
    </ul>
</div>`),D=l(`
<div class="bg-surface-0 dark:bg-surface-900 p-6 shadow rounded">
    <div class="text-3xl font-medium text-surface-900 dark:text-surface-0 mb-4">Card Title</div>
    <div class="font-medium text-surface-500 dark:text-surface-300 mb-4">Vivamus id nisl interdum, blandit augue sit amet, eleifend mi.</div>
    <div style="height: 150px" class="border-2 border-dashed border-surface-200 dark:border-surface-700"></div>
</div>`),h=l(!1);return(Se,s)=>{const r=S,B=I,E=q,w=P;return x(),m("div",null,[t(c,{header:"Hero",code:v.value,free:""},{default:i(()=>[e("div",X,[e("div",Z,[e("section",null,[s[1]||(s[1]=e("span",{class:"block text-6xl font-bold mb-1"},"Create the screens ",-1)),s[2]||(s[2]=e("div",{class:"text-6xl text-primary font-bold mb-4"},"your visitors deserve to see",-1)),s[3]||(s[3]=e("p",{class:"mt-0 mb-6 text-surface-700 dark:text-surface-100 leading-normal"},"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",-1)),t(r,{label:"Learn More",type:"button",class:"mr-4",raised:""}),t(r,{label:"Live Demo",type:"button",outlined:""})])]),s[4]||(s[4]=e("div",{class:"col-span-12 md:col-span-6 overflow-hidden"},[e("img",{src:L,alt:"Image",class:"md:ml-auto block md:h-full",style:{"clip-path":"polygon(8% 0, 100% 0%, 100% 100%, 0 100%)"}})],-1))])]),_:1},8,["code"]),t(c,{header:"Feature",code:n.value,free:""},{default:i(()=>s[5]||(s[5]=[e("div",{class:"bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20 text-center"},[e("div",{class:"mb-4 font-bold text-3xl"},[e("span",{class:"text-surface-900 dark:text-surface-0"},"One Product, "),e("span",{class:"text-primary-600"},"Many Solutions")]),e("div",{class:"text-surface-700 dark:text-surface-100 mb-12"},"Ac turpis egestas maecenas pharetra convallis posuere morbi leo urna."),e("div",{class:"grid grid-cols-12 gap-4"},[e("div",{class:"col-span-12 md:col-span-4 mb-6 px-8"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-desktop !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"Built for Developers"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.")]),e("div",{class:"col-span-12 md:col-span-4 mb-6 px-8"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-lock !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"End-to-End Encryption"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Risus nec feugiat in fermentum posuere urna nec. Posuere sollicitudin aliquam ultrices sagittis.")]),e("div",{class:"col-span-12 md:col-span-4 mb-6 px-8"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-check-circle !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"Easy to Use"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Ornare suspendisse sed nisi lacus sed viverra tellus. Neque volutpat ac tincidunt vitae semper.")]),e("div",{class:"col-span-12 md:col-span-4 mb-6 px-8"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-globe !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"Fast & Global Support"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Fermentum et sollicitudin ac orci phasellus egestas tellus rutrum tellus.")]),e("div",{class:"col-span-12 md:col-span-4 mb-6 px-8"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-github !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"Open Source"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Nec tincidunt praesent semper feugiat. Sed adipiscing diam donec adipiscing tristique risus nec feugiat. ")]),e("div",{class:"col-span-12 md:col-span-4 md:mb-6 mb-0 px-4"},[e("span",{class:"p-4 shadow mb-4 inline-block bg-surface-0 dark:bg-surface-900",style:{"border-radius":"10px"}},[e("i",{class:"pi pi-shield !text-4xl text-primary-500"})]),e("div",{class:"text-surface-900 dark:text-surface-0 text-xl mb-4 font-medium"},"Trusted Securitty"),e("span",{class:"text-surface-700 dark:text-surface-100 leading-normal"},"Mattis rhoncus urna neque viverra justo nec ultrices. Id cursus metus aliquam eleifend.")])])],-1)])),_:1},8,["code"]),t(c,{header:"Pricing",code:o.value,free:""},{default:i(()=>[e("div",_,[s[27]||(s[27]=e("div",{class:"text-surface-900 dark:text-surface-0 font-bold text-6xl mb-6 text-center"},"Pricing Plans",-1)),s[28]||(s[28]=e("div",{class:"text-surface-700 dark:text-surface-100 text-xl mb-12 text-center leading-normal"},"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit numquam eligendi quos.",-1)),e("div",ee,[e("div",se,[e("div",te,[e("div",ae,[s[6]||(s[6]=e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl mb-2"},"Basic",-1)),s[7]||(s[7]=e("div",{class:"text-surface-600 dark:text-surface-200"},"Plan description",-1)),s[8]||(s[8]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[9]||(s[9]=e("div",{class:"flex items-center"},[e("span",{class:"font-bold text-2xl text-surface-900 dark:text-surface-0"},"$9"),e("span",{class:"ml-2 font-medium text-surface-600 dark:text-surface-200"},"per month")],-1)),s[10]||(s[10]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[11]||(s[11]=e("ul",{class:"list-none p-0 m-0 grow"},[e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Arcu vitae elementum")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Dui faucibus in ornare")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Morbi tincidunt augue")])],-1)),s[12]||(s[12]=e("hr",{class:"mb-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700 mt-auto"},null,-1)),t(r,{label:"Buy Now",class:"p-4 w-full mt-auto"})])])]),e("div",re,[e("div",le,[e("div",ie,[s[13]||(s[13]=e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl mb-2"},"Premium",-1)),s[14]||(s[14]=e("div",{class:"text-surface-600 dark:text-surface-200"},"Plan description",-1)),s[15]||(s[15]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[16]||(s[16]=e("div",{class:"flex items-center"},[e("span",{class:"font-bold text-2xl text-surface-900 dark:text-surface-0"},"$29"),e("span",{class:"ml-2 font-medium text-surface-600 dark:text-surface-200"},"per month")],-1)),s[17]||(s[17]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[18]||(s[18]=e("ul",{class:"list-none p-0 m-0 flex-grow-1"},[e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Arcu vitae elementum")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Dui faucibus in ornare")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Morbi tincidunt augue")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Duis ultricies lacus sed")])],-1)),s[19]||(s[19]=e("hr",{class:"mb-4 mx-0 mt-auto border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),t(r,{label:"Buy Now",class:"p-4 w-full"})])])]),e("div",ce,[e("div",de,[e("div",ne,[s[20]||(s[20]=e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl mb-2"},"Enterprise",-1)),s[21]||(s[21]=e("div",{class:"text-surface-600 dark:text-surface-200"},"Plan description",-1)),s[22]||(s[22]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[23]||(s[23]=e("div",{class:"flex items-center"},[e("span",{class:"font-bold text-2xl text-surface-900 dark:text-surface-0"},"$49"),e("span",{class:"ml-2 font-medium text-surface-600 dark:text-surface-200"},"per month")],-1)),s[24]||(s[24]=e("hr",{class:"my-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),s[25]||(s[25]=e("ul",{class:"list-none p-0 m-0 flex-grow-1"},[e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Arcu vitae elementum")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Dui faucibus in ornare")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Morbi tincidunt augue")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Duis ultricies lacus sed")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Imperdiet proin")]),e("li",{class:"flex items-center mb-4"},[e("i",{class:"pi pi-check-circle text-green-500 mr-2"}),e("span",{class:"text-surface-900 dark:text-surface-0"},"Nisi scelerisque")])],-1)),s[26]||(s[26]=e("hr",{class:"mb-4 mx-0 border-t border-0 border-surface-200 dark:border-surface-700"},null,-1)),t(r,{label:"Buy Now",class:"p-4 w-full",outlined:""})])])])])])]),_:1},8,["code"]),t(c,{header:"Call to Action",code:p.value,free:""},{default:i(()=>[e("div",oe,[e("div",ue,[s[29]||(s[29]=e("div",{class:"text-primary-600 font-bold mb-4"},[e("i",{class:"pi pi-discord"}),R(" POWERED BY DISCORD")],-1)),s[30]||(s[30]=e("div",{class:"text-surface-900 dark:text-surface-0 font-bold text-5xl mb-4"},"Join Our Design Community",-1)),s[31]||(s[31]=e("div",{class:"text-surface-700 dark:text-surface-100 text-2xl mb-8"},"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit numquam eligendi quos.",-1)),t(r,{label:"Join Now",icon:"pi pi-discord",class:"font-bold px-8 py-4 whitespace-nowrap",raised:"",rounded:""})])])]),_:1},8,["code"]),t(c,{header:"Banner",code:g.value,containerClass:"bg-surface-0 dark:bg-surface-950 py-20",free:""},{default:i(()=>s[32]||(s[32]=[e("div",{class:"bg-slate-900 text-gray-100 p-4 flex justify-between lg:justify-center items-center flex-wrap"},[e("div",{class:"font-bold mr-20"},"🔥 Hot Deals!"),e("div",{class:"items-center hidden lg:flex"},[e("span",{class:"leading-normal"},"Libero voluptatum atque exercitationem praesentium provident odit.")]),e("span",{class:"flex items-center ml-2 mr-20"},[e("a",{class:"text-white",href:"#"},[e("span",{class:"underline font-bold"},"Learn More")])]),e("a",{class:"flex items-center no-underline justify-center rounded-full text-gray-50 hover:bg-slate-700 cursor-pointer transition-colors duration-150",style:{width:"2rem",height:"2rem"}},[e("i",{class:"pi pi-times"})])],-1)])),_:1},8,["code"]),t(c,{header:"Page Heading",code:u.value,free:""},{default:i(()=>[e("div",fe,[s[34]||(s[34]=e("ul",{class:"list-none p-0 m-0 flex items-center font-medium mb-4"},[e("li",null,[e("a",{class:"text-surface-500 dark:text-surface-300 no-underline leading-normal cursor-pointer"},"Application")]),e("li",{class:"px-2"},[e("i",{class:"pi pi-angle-right text-surface-500 dark:text-surface-300 leading-normal"})]),e("li",null,[e("span",{class:"text-surface-900 dark:text-surface-0 leading-normal"},"Analytics")])],-1)),e("div",me,[s[33]||(s[33]=e("div",null,[e("div",{class:"font-medium text-3xl text-surface-900 dark:text-surface-0"},"Customers"),e("div",{class:"flex items-center text-surface-700 dark:text-surface-100 flex-wrap"},[e("div",{class:"mr-8 flex items-center mt-4"},[e("i",{class:"pi pi-users mr-2"}),e("span",null,"332 Active Users")]),e("div",{class:"mr-8 flex items-center mt-4"},[e("i",{class:"pi pi-globe mr-2"}),e("span",null,"9402 Sessions")]),e("div",{class:"flex items-center mt-4"},[e("i",{class:"pi pi-clock mr-2"}),e("span",null,"2.32m Avg. Duration")])])],-1)),e("div",xe,[t(r,{label:"Add",class:"mr-2",outlined:"",icon:"pi pi-user-plus"}),t(r,{label:"Save",icon:"pi pi-check"})])])])]),_:1},8,["code"]),t(c,{header:"Stats",code:a.value,free:""},{default:i(()=>s[35]||(s[35]=[e("div",{class:"bg-surface-50 dark:bg-surface-950 px-6 py-8 md:px-12 lg:px-20"},[e("div",{class:"grid grid-cols-12 gap-4"},[e("div",{class:"col-span-12 md:col-span-6 lg:col-span-3"},[e("div",{class:"bg-surface-0 dark:bg-surface-900 shadow p-4 rounded"},[e("div",{class:"flex justify-between mb-4"},[e("div",null,[e("span",{class:"block text-surface-500 dark:text-surface-300 font-medium mb-4"},"Orders"),e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl"},"152")]),e("div",{class:"flex items-center justify-center bg-blue-100 rounded",style:{width:"2.5rem",height:"2.5rem"}},[e("i",{class:"pi pi-shopping-cart text-blue-500 !text-xl"})])]),e("span",{class:"text-green-500 font-medium"},"24 new "),e("span",{class:"text-surface-500 dark:text-surface-300"},"since last visit")])]),e("div",{class:"col-span-12 md:col-span-6 lg:col-span-3"},[e("div",{class:"bg-surface-0 dark:bg-surface-900 shadow p-4 rounded"},[e("div",{class:"flex justify-between mb-4"},[e("div",null,[e("span",{class:"block text-surface-500 dark:text-surface-300 font-medium mb-4"},"Revenue"),e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl"},"$2.100")]),e("div",{class:"flex items-center justify-center bg-orange-100 rounded",style:{width:"2.5rem",height:"2.5rem"}},[e("i",{class:"pi pi-map-marker text-orange-500 !text-xl"})])]),e("span",{class:"text-green-500 font-medium"},"%52+ "),e("span",{class:"text-surface-500 dark:text-surface-300"},"since last week")])]),e("div",{class:"col-span-12 md:col-span-6 lg:col-span-3"},[e("div",{class:"bg-surface-0 dark:bg-surface-900 shadow p-4 rounded"},[e("div",{class:"flex justify-between mb-4"},[e("div",null,[e("span",{class:"block text-surface-500 dark:text-surface-300 font-medium mb-4"},"Customers"),e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl"},"28441")]),e("div",{class:"flex items-center justify-center bg-cyan-100 rounded",style:{width:"2.5rem",height:"2.5rem"}},[e("i",{class:"pi pi-inbox text-cyan-500 !text-xl"})])]),e("span",{class:"text-green-500 font-medium"},"520 "),e("span",{class:"text-surface-500 dark:text-surface-300"},"newly registered")])]),e("div",{class:"col-span-12 md:col-span-6 lg:col-span-3"},[e("div",{class:"bg-surface-0 dark:bg-surface-900 shadow p-4 rounded"},[e("div",{class:"flex justify-between mb-4"},[e("div",null,[e("span",{class:"block text-surface-500 dark:text-surface-300 font-medium mb-4"},"Comments"),e("div",{class:"text-surface-900 dark:text-surface-0 font-medium text-xl"},"152 Unread")]),e("div",{class:"flex items-center justify-center bg-purple-100 rounded",style:{width:"2.5rem",height:"2.5rem"}},[e("i",{class:"pi pi-comment text-purple-500 !text-xl"})])]),e("span",{class:"text-green-500 font-medium"},"85 "),e("span",{class:"text-surface-500 dark:text-surface-300"},"responded")])])])],-1)])),_:1},8,["code"]),t(c,{header:"Sign-In",code:k.value,containerClass:"bg-surface-50 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20 flex items-center justify-center",free:""},{default:i(()=>[e("div",pe,[s[40]||(s[40]=e("div",{class:"text-center mb-8"},[e("img",{src:T,alt:"Image",height:"50",class:"mb-4"}),e("div",{class:"text-surface-900 dark:text-surface-0 text-3xl font-medium mb-4"},"Welcome Back"),e("span",{class:"text-surface-600 dark:text-surface-200 font-medium leading-normal"},"Don't have an account?"),e("a",{class:"font-medium no-underline ml-2 text-primary-500 cursor-pointer"},"Create today!")],-1)),e("div",null,[s[38]||(s[38]=e("label",{for:"email1",class:"block text-surface-900 dark:text-surface-0 font-medium mb-2"},"Email",-1)),t(B,{id:"email1",type:"text",placeholder:"Email address",class:"w-full mb-4"}),s[39]||(s[39]=e("label",{for:"password1",class:"block text-surface-900 dark:text-surface-0 font-medium mb-2"},"Password",-1)),t(B,{id:"password1",type:"password",placeholder:"Password",class:"w-full mb-4"}),e("div",be,[e("div",ve,[t(E,{id:"rememberme1",binary:!0,modelValue:h.value,"onUpdate:modelValue":s[0]||(s[0]=j=>h.value=j),class:"mr-2"},null,8,["modelValue"]),s[36]||(s[36]=e("label",{for:"rememberme1",class:"text-surface-900 dark:text-surface-0"},"Remember me",-1))]),s[37]||(s[37]=e("a",{class:"font-medium no-underline ml-2 text-primary-500 text-right cursor-pointer"},"Forgot password?",-1))]),t(r,{label:"Sign In",icon:"pi pi-user",class:"w-full"})])])]),_:1},8,["code"]),t(c,{header:"Description List",code:f.value,containerClass:"bg-surface-0 dark:bg-surface-950 px-6 py-20 md:px-12 lg:px-20",free:""},{default:i(()=>[e("div",ge,[s[50]||(s[50]=e("div",{class:"font-medium text-3xl text-surface-900 dark:text-surface-0 mb-4"},"Movie Information",-1)),s[51]||(s[51]=e("div",{class:"text-surface-500 dark:text-surface-300 mb-8"},"Morbi tristique blandit turpis. In viverra ligula id nulla hendrerit rutrum.",-1)),e("ul",ke,[e("li",we,[s[41]||(s[41]=e("div",{class:"text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium"},"Title",-1)),s[42]||(s[42]=e("div",{class:"text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1"},"Heat",-1)),e("div",ye,[t(r,{label:"Edit",icon:"pi pi-pencil",text:""})])]),e("li",he,[s[43]||(s[43]=e("div",{class:"text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium"},"Genre",-1)),e("div",Be,[t(w,{label:"Crime",class:"mr-2"}),t(w,{label:"Drama",class:"mr-2"}),t(w,{label:"Thriller"})]),e("div",Ce,[t(r,{label:"Edit",icon:"pi pi-pencil",text:""})])]),e("li",De,[s[44]||(s[44]=e("div",{class:"text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium"},"Director",-1)),s[45]||(s[45]=e("div",{class:"text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1"},"Michael Mann",-1)),e("div",Ee,[t(r,{label:"Edit",icon:"pi pi-pencil",text:""})])]),e("li",je,[s[46]||(s[46]=e("div",{class:"text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium"},"Actors",-1)),s[47]||(s[47]=e("div",{class:"text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1"},"Robert De Niro, Al Pacino",-1)),e("div",Pe,[t(r,{label:"Edit",icon:"pi pi-pencil",text:""})])]),e("li",qe,[s[48]||(s[48]=e("div",{class:"text-surface-500 dark:text-surface-300 w-6/12 md:w-2/12 font-medium"},"Plot",-1)),s[49]||(s[49]=e("div",{class:"text-surface-900 dark:text-surface-0 w-full md:w-8/12 md:order-none order-1 leading-normal"}," A group of professional bank robbers start to feel the heat from police when they unknowingly leave a clue at their latest heist. ",-1)),e("div",Ae,[t(r,{label:"Edit",icon:"pi pi-pencil",text:""})])])])])]),_:1},8,["code"]),t(c,{header:"Card",code:D.value,containerClass:"px-6 py-20 md:px-12 lg:px-20",free:""},{default:i(()=>s[52]||(s[52]=[e("div",{class:"bg-surface-0 dark:bg-surface-900 p-6 shadow rounded"},[e("div",{class:"text-3xl font-medium text-surface-900 dark:text-surface-0 mb-4"},"Card Title"),e("div",{class:"font-medium text-surface-500 dark:text-surface-300 mb-4"},"Vivamus id nisl interdum, blandit augue sit amet, eleifend mi."),e("div",{style:{height:"150px"},class:"border-2 border-dashed border-surface-200 dark:border-surface-700"})],-1)])),_:1},8,["code"])])}}};export{Re as default};
