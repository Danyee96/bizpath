import AuthLayout from '@/layout/auth/AuthLayout.vue';
import MainLayout from '@/layout/main/MainLayout.vue';
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore, DASHBOARD_VIEW_PERMISSIONS } from '@/stores/auth';
import { goToSite, siteHomePath } from '@/site/siteUrl';

const routes = [
    {
        path: '/',
        component: MainLayout,
        children: [
            {
                path: '/',
                name: 'home-default',
                    meta: {
                    breadcrumb: ['Home', 'Overview'],
                    title: 'Home',
                    permissionsAny: DASHBOARD_VIEW_PERMISSIONS,
                },
                component: () => import('@/views/dashboard/HomeView.vue')
            },
            {
                path: '/analytics',
                name: 'analytics',
                meta: {
                    breadcrumb: ['Analytics', 'Overview'],
                    title: 'Analytics',
                    permission: 'view analytics',
                },
                component: () => import('@/views/dashboard/Analytics.vue')
            },
            {
                path: '/dashboard',
                name: 'dashboard',
                    meta: {
                    breadcrumb: ['Dashboard', 'Overview'],
                    title: 'Dashboard',
                    permissionsAny: DASHBOARD_VIEW_PERMISSIONS,
                },
                component: () => import('@/views/dashboard/DashboardView.vue')
            },
            {
                path: '/organization',
                name: 'organization',
                meta: {
                    breadcrumb: ['Organization', 'Structure'],
                    title: 'Organizational Structure',
                    permission: 'org hierarchy setup',
                },
                component: () => import('@/views/organization/OrganizationalStructureView.vue')
            },
            {
                path: '/kpi',
                name: 'kpi',
                meta: {
                    breadcrumb: ['KPI', 'Strategic KPIs'],
                    title: 'Strategic KPIs',
                    permission: 'view kpis',
                },
                component: () => import('@/views/kpi/StrategicKpisView.vue')
            },
            {
                path: '/kpi/create',
                name: 'kpi-create',
                meta: {
                    breadcrumb: ['KPI', 'Create'],
                    title: 'Create KPI',
                    permission: 'create kpis',
                },
                component: () => import('@/views/kpi/KpiFormView.vue')
            },
            {
                path: '/kpi/:id/edit',
                name: 'kpi-edit',
                meta: {
                    breadcrumb: ['KPI', 'Edit'],
                    title: 'Edit KPI',
                    permission: 'edit kpis',
                },
                component: () => import('@/views/kpi/KpiFormView.vue')
            },
            {
                path: '/kpi/:kpiId/update-measurements',
                name: 'kpi-measurements-update',
                meta: {
                    breadcrumb: ['KPI', 'Update Measurements'],
                    title: 'Update KPI Measurements',
                    permission: 'enter kpi actuals',
                },
                component: () => import('@/views/kpi/KpiMeasurementUpdateView.vue')
            },
            {
                path: '/bsc',
                name: 'bsc',
                meta: {
                    breadcrumb: ['BSC', 'List'],
                    title: 'Balanced Scorecards',
                    permission: 'view scorecards',
                },
                component: () => import('@/views/bsc/BscListView.vue')
            },
            {
                path: '/bsc/:unitId',
                name: 'bsc-detail',
                meta: {
                    breadcrumb: ['BSC', 'Detail'],
                    title: 'Balanced Scorecard',
                    permission: 'view scorecards',
                },
                component: () => import('@/views/bsc/BscDetailView.vue')
            },
            {
                path: '/banking',
                name: 'banking',
                    meta: {
                    breadcrumb: ['Banking', 'Overview'],
                    title: 'Banking',
                    permissionsAny: DASHBOARD_VIEW_PERMISSIONS,
                },
                component: () => import('@/views/dashboard/BankingView.vue')
            },
            {
                path: '/marketing',
                name: 'marketing',
                    meta: {
                    breadcrumb: ['Marketing', 'Overview'],
                    title: 'Marketing',
                    permissionsAny: DASHBOARD_VIEW_PERMISSIONS,
                },
                component: () => import('@/views/dashboard/MarketingView.vue')
            },
            {
                path: '/apps/blog/list',
                component: () => import('@/views/apps/blog/List.vue')
            },
            {
                path: '/apps/blog/detail',
                component: () => import('@/views/apps/blog/Detail.vue')
            },
            {
                path: '/apps/blog/edit',
                name: 'blog-edit',
                component: () => import('@/views/apps/blog/Edit.vue')
            },
            {
                path: '/apps/files',
                name: 'files',
                component: () => import('@/views/apps/Files.vue')
            },
            {
                path: '/apps/chat',
                name: 'chat',
                component: () => import('@/views/apps/chat/Index.vue')
            },
            {
                path: '/apps/tasklist',
                name: 'tasklist',
                component: () => import('@/views/apps/tasklist/Index.vue')
            },
            {
                path: '/apps/mail',

                component: () => import('@/views/apps/mail/Index.vue'),
                children: [
                    {
                        path: '/apps/mail/inbox',
                        name: 'mail-inbox',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/compose',
                        name: 'mail-compose',
                        component: () => import('@/views/apps/mail/ComposeNew.vue')
                    },
                    {
                        path: '/apps/mail/detail/:id',
                        name: 'mail-detail',
                        component: () => import('@/views/apps/mail/Detail.vue')
                    },
                    {
                        path: '/apps/mail/starred',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/spam',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/important',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/sent',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/archived',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    },
                    {
                        path: '/apps/mail/trash',
                        component: () => import('@/views/apps/mail/MailTypes.vue')
                    }
                ]
            },
            {
                path: '/uikit/formlayout',
                name: 'formlayout',
                meta: {
                    breadcrumb: ['UI Kit', 'Form Layout']
                },
                component: () => import('@/views/uikit/FormLayoutDoc.vue')
            },
            {
                path: '/uikit/input',
                name: 'input',
                meta: {
                    breadcrumb: ['UI Kit', 'Input']
                },
                component: () => import('@/views/uikit/InputDoc.vue')
            },
            {
                path: '/uikit/button',
                name: 'button',
                meta: {
                    breadcrumb: ['UI Kit', 'Button']
                },
                component: () => import('@/views/uikit/ButtonDoc.vue')
            },
            {
                path: '/uikit/table',
                name: 'table',
                meta: {
                    breadcrumb: ['UI Kit', 'Table']
                },
                component: () => import('@/views/uikit/TableDoc.vue')
            },
            {
                path: '/uikit/list',
                name: 'list',
                meta: {
                    breadcrumb: ['UI Kit', 'List']
                },
                component: () => import('@/views/uikit/ListDoc.vue')
            },
            {
                path: '/uikit/tree',
                name: 'tree',
                meta: {
                    breadcrumb: ['UI Kit', 'Tree']
                },
                component: () => import('@/views/uikit/TreeDoc.vue')
            },
            {
                path: '/uikit/panel',
                name: 'panel',
                meta: {
                    breadcrumb: ['UI Kit', 'Panel']
                },
                component: () => import('@/views/uikit/PanelsDoc.vue')
            },

            {
                path: '/uikit/overlay',
                name: 'overlay',
                meta: {
                    breadcrumb: ['UI Kit', 'Overlay']
                },
                component: () => import('@/views/uikit/OverlayDoc.vue')
            },
            {
                path: '/uikit/media',
                name: 'media',
                meta: {
                    breadcrumb: ['UI Kit', 'Media']
                },
                component: () => import('@/views/uikit/MediaDoc.vue')
            },
            {
                path: '/uikit/menu',
                meta: {
                    breadcrumb: ['UI Kit', 'Menu']
                },
                component: () => import('@/views/uikit/MenuDoc.vue')
            },
            {
                path: '/uikit/message',
                name: 'message',
                meta: {
                    breadcrumb: ['UI Kit', 'Message']
                },
                component: () => import('@/views/uikit/MessagesDoc.vue')
            },
            {
                path: '/uikit/file',
                name: 'file',
                meta: {
                    breadcrumb: ['UI Kit', 'File']
                },
                component: () => import('@/views/uikit/FileDoc.vue')
            },
            {
                path: '/uikit/charts',
                name: 'charts',
                meta: {
                    breadcrumb: ['UI Kit', 'Charts']
                },
                component: () => import('@/views/uikit/ChartDoc.vue')
            },
            {
                path: '/uikit/timeline',
                name: 'timeline',
                meta: {
                    breadcrumb: ['UI Kit', 'Timeline']
                },
                component: () => import('@/views/uikit/TimelineDoc.vue')
            },
            {
                path: '/uikit/misc',
                name: 'misc',
                meta: {
                    breadcrumb: ['UI Kit', 'Misc']
                },
                component: () => import('@/views/uikit/MiscDoc.vue')
            },
            {
                path: '/blocks',
                name: 'blocks',
                meta: {
                    breadcrumb: ['Prime Blocks', 'Free Blocks']
                },
                component: () => import('@/views/utilities/Blocks.vue')
            },
            {
                path: '/pages/empty',
                name: 'empty',
                component: () => import('@/views/pages/Empty.vue')
            },
            {
                path: '/pages/crud',
                name: 'crud',
                component: () => import('@/views/pages/Crud.vue')
            },
            {
                path: '/ecommerce/product-overview',
                name: 'product-overview',
                meta: {
                    breadcrumb: ['Analytics', 'Product Overview']
                },
                component: () => import('@/views/analytics/ProductOverview.vue')
            },
            {
                path: '/ecommerce/product-list',
                name: 'product-list',
                meta: {
                    breadcrumb: ['Analytics', 'Product List']
                },
                component: () => import('@/views/analytics/ProductList.vue')
            },
            {
                path: '/ecommerce/new-product',
                name: 'new-product',
                meta: {
                    breadcrumb: ['Analytics', 'New Product']
                },
                component: () => import('@/views/analytics/NewProduct.vue')
            },
            {
                path: '/ecommerce/shopping-cart',
                name: 'shopping-cart',
                meta: {
                    breadcrumb: ['Analytics', 'Shopping Cart']
                },
                component: () => import('@/views/analytics/ShoppingCart.vue')
            },
            {
                path: '/ecommerce/checkout-form',
                name: 'checkout-form',
                meta: {
                    breadcrumb: ['Analytics', 'Checkout Form']
                },
                component: () => import('@/views/analytics/CheckoutForm.vue')
            },
            {
                path: '/ecommerce/order-history',
                name: 'order-history',
                meta: {
                    breadcrumb: ['Analytics', 'Order History']
                },
                component: () => import('@/views/analytics/OrderHistory.vue')
            },
            {
                path: '/ecommerce/order-summary',
                name: 'order-summary',
                meta: {
                    breadcrumb: ['Analytics', 'Order Summary']
                },
                component: () => import('@/views/analytics/OrderSummary.vue')
            },

            {
                path: '/profile/create',
                name: 'user-create',
                meta: {
                    breadcrumb: ['User Management', 'Create'],
                    permission: 'create users',
                    anyRole: ['Super Admin', 'System Administrator'],
                },
                component: () => import('@/views/user-management/UserCreate.vue')
            },
            {
                path: '/profile/list',
                name: 'user-list',
                meta: {
                    breadcrumb: ['Settings', 'Users'],
                    title: 'Users',
                    permission: 'view users',
                    anyRole: ['Super Admin', 'System Administrator'],
                },
                component: () => import('@/views/user-management/UsersView.vue')
            },
            {
                path: '/roles',
                name: 'roles',
                meta: {
                    breadcrumb: ['Settings', 'Roles'],
                    title: 'Roles',
                    permission: 'view roles',
                    anyRole: ['Super Admin', 'OSM Manager', 'System Administrator'],
                },
                component: () => import('@/views/user-management/RolesView.vue')
            },
            {
                path: '/permissions',
                name: 'permissions',
                meta: {
                    breadcrumb: ['Settings', 'Permissions'],
                    title: 'Permissions',
                    permission: 'view roles',
                    anyRole: ['Super Admin', 'System Administrator'],
                },
                component: () => import('@/views/user-management/PermissionsView.vue')
            },
            {
                path: '/documentation',
                name: 'documentation',
                component: () => import('@/views/utilities/Documentation.vue')
            },
            {
                path: '/pages/aboutus',
                name: 'aboutus',
                meta: {
                    breadcrumb: ['Pages', 'About']
                },
                component: () => import('@/views/pages/AboutUs.vue')
            },
            {
                path: '/pages/faq',
                name: 'faq',
                meta: {
                    breadcrumb: ['Pages', 'FAQ']
                },
                component: () => import('@/views/pages/Faq.vue')
            },
            {
                path: '/pages/help',
                name: 'help',
                component: () => import('@/views/pages/Help.vue')
            },
            {
                path: '/pages/invoice',
                name: 'invoice',
                component: () => import('@/views/pages/Invoice.vue')
            }
        ]
    },
    {
        // The public website (/en, /ar) is a separate bundle (src/site). If portal code links to it,
        // or an old /landing URL is opened in-app, hand over with a full page load.
        path: '/:site(en|ar|tr|landing)/:rest(.*)*',
        name: 'site',
        component: AuthLayout,
        beforeEnter: (to) => {
            goToSite(to.params.site === 'landing' ? siteHomePath() : to.fullPath);
            return false;
        }
    },
    {
        path: '/auth',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                name: 'login',
                component: () => import('@/views/system/LoginView.vue')
            },
            {
                path: 'register',
                name: 'register',
                component: () => import('@/views/system/RegisterView.vue')
            },
            {
                path: 'forgot-password',
                name: 'forgot-password',
                component: () => import('@/views/system/ForgotPasswordView.vue')
            },
            {
                path: 'lock-screen',
                name: 'lock-screen',
                component: () => import('@/views/system/ScreenLockedView.vue')
            },
            {
                path: 'new-password',
                name: 'new-password',
                component: () => import('@/views/system/CreateNewPasswordView.vue')
            },
            {
                path: 'verification',
                name: 'verification',
                component: () => import('@/views/system/VerificationView.vue')
            },
            {
                path: 'oops',
                name: 'oops',
                component: () => import('@/views/system/OopsView.vue')
            },
            {
                path: 'access-denied',
                name: 'access-denied',
                component: () => import('@/views/system/AccessDeniedView.vue')
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'notfound-layout',
        component: AuthLayout,
        children: [
            {
                path: '',
                name: 'notfound',
                component: () => import('@/views/system/404View.vue')
            }
        ]
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior() {
        return { left: 0, top: 0 };
    }
});

router.beforeEach((to) => {
    const auth = useAuthStore();
    const path = to.path || '';

    if (path.startsWith('/auth/') || to.name === 'site') {
        return true;
    }

    if (!auth.isAuthenticated) {
        // Logged-out visitors always land on the public website, not the login form.
        goToSite();
        return false;
    }

    for (const record of to.matched) {
        const roles = record.meta?.anyRole;
        if (Array.isArray(roles) && roles.length > 0 && !auth.hasAnyRole(roles)) {
            return { name: 'access-denied' };
        }
    }

    for (const record of to.matched) {
        const anyPerms = record.meta?.permissionsAny;
        if (Array.isArray(anyPerms) && anyPerms.length > 0 && !auth.hasAnyPermission(anyPerms)) {
            return { name: 'access-denied' };
        }
        const perm = record.meta?.permission;
        if (perm && !auth.hasPermission(perm)) {
            return { name: 'access-denied' };
        }
    }

    return true;
});

export default router;
