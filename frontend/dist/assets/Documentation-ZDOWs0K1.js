import{_ as e,e as t,o as s,ag as i}from"./bizpath-logo-light-DvdetU1J.js";const o={},n={class:"card"};function l(d,a){return s(),t("div",n,a[0]||(a[0]=[i(`<div class="font-semibold text-2xl mb-4" data-v-521bea71>Documentation</div><div class="font-semibold text-xl mb-4" data-v-521bea71>Get Started</div><p class="text-lg mb-4" data-v-521bea71>BizPath is an application template based on <a href="https://github.com/vuejs/create-vue" class="font-medium text-primary hover:underline" data-v-521bea71>create-vue</a>, the recommended way to start a Vite-powered Vue projects.</p><p class="text-lg mb-4" data-v-521bea71>To get started, extract the contents of the zip file, cd to the directory and install the dependencies with npm, yarn or pnpm.</p><pre class="app-code" data-v-521bea71><code data-v-521bea71>npm install
npm run dev</code></pre><p class="text-lg mb-4" data-v-521bea71>Navigate to <i class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-521bea71>http://localhost:5173/</i> to view the application in your local environment.</p><div class="font-semibold text-xl mb-4" data-v-521bea71>Structure</div><p class="text-lg mb-4" data-v-521bea71>BizPath consists of a couple folders, demos and layout content have been separated so that you can easily pull-in what is necessary for your application.</p><ul class="leading-normal list-disc pl-8 text-lg mb-4" data-v-521bea71><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>src/layout</span>: Main layout files, needs to be present.</li><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>src/views</span>: Demo pages like Dashboard, Apps.</li><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>public/demo</span>: Publicly accessible assets used in demos.</li><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>public/layout</span>: Publicly accessible assets used in layout, needs to be present.</li><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>src/assets/demo</span>: Assets used in demos that are processed at build time.</li><li data-v-521bea71><span class="text-primary font-medium" data-v-521bea71>src/assets/layout</span>: Assets used in layout that are processed at build time, needs to be present.</li></ul><div class="font-semibold text-xl my-4" data-v-521bea71>Layout Composable</div><p class="text-lg mb-4" data-v-521bea71> The <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-521bea71>src/layout/common/composables/layout.js</span> is a composable that manages the layout state changes including dark mode, PrimeVue theme, menu modes and states. Use this composable to change the initial configuration and handle changes reactively. </p><pre class="app-code" data-v-521bea71><code data-v-521bea71>&lt;script setup&gt;
import { useLayout } from &#39;@/layout/composables/layout&#39;;

const { layoutConfig } = useLayout();
layoutConfig.menuMode = &#39;slim&#39;                             // change to slim mode
layoutConfig.darkTheme = !layoutConfig.darkTheme;          // change color scheme
&lt;/script&gt;
</code></pre><div class="font-semibold text-xl mb-4" data-v-521bea71>Menu</div><p class="text-lg mb-4" data-v-521bea71> Main menu is defined at <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-521bea71>src/layout/main/menu.js</span> file. Update the <i class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-521bea71>menu</i> variable to define your own menu items. </p><pre class="app-code" data-v-521bea71><code data-v-521bea71>const menu = [
{
    label: &#39;Dashboards&#39;,
    icon: &#39;pi pi-home&#39;,
    items: [
        {
            label: &#39;Analytics&#39;,
            icon: &#39;pi pi-fw pi-warehouse&#39;,
            to: &#39;/&#39;
        },
        {
            label: &#39;E-Banking&#39;,
            icon: &#39;pi pi-fw pi-building-columns&#39;,
            to: &#39;/banking&#39;
        }
        {
            label: &#39;Marketing&#39;,
            icon: &#39;pi pi-fw pi-gauge&#39;,
            to: &#39;/marketing&#39;
        }
    ]
},
//...
</code></pre><div class="font-semibold text-xl mb-4" data-v-521bea71>Breadcrumb</div><p class="text-lg mb-4" data-v-521bea71> Breadcrumb component at the topbar section is dynamic and retrieves the path information from the router using the <span class="text-primary font-medium" data-v-521bea71>meta.breadcrumb</span> property. </p><pre class="app-code" data-v-521bea71><code data-v-521bea71>{
    path: &#39;/uikit/formlayout&#39;,
    name: &#39;formlayout&#39;,
    meta: {
        breadcrumb: [&#39;UI Kit&#39;, &#39;Form Layout&#39;]
    },
    component: () =&gt; import(&#39;@/views/uikit/FormLayout.vue&#39;)
},</code></pre><div class="font-semibold text-xl mb-4" data-v-521bea71>Learn More</div><p class="text-lg mb-4" data-v-521bea71>To learn more about how PrimeVue templates are implemented, visit the Sakai open source repository, BizPath utilizes a similar structure as Sakai.</p><div class="font-semibold text-xl mb-4" data-v-521bea71>Tailwind CSS</div><p class="text-lg mb-4" data-v-521bea71>The demo pages are developed using Tailwind CSS along with tailwind-primeui plugin, whereas the core application shell mainly uses custom CSS.</p><div class="font-semibold text-xl mb-4" data-v-521bea71>Variables</div><p class="text-lg mb-4" data-v-521bea71> CSS variables used in the template derive their values from the PrimeVue styled mode presets, use the files under <span class="bg-highlight px-2 py-1 rounded-border not-italic text-base" data-v-521bea71>src/assets/layout/app.css</span> to customize according to your requirements. </p>`,24)]))}const p=e(o,[["render",l],["__scopeId","data-v-521bea71"]]);export{p as default};
