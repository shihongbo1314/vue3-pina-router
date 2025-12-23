import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/Login.vue'),
        },
        {
            path: '/',
            name: 'home',
            redirect: '/climate',
            component: () => import('@/views/DemoView.vue'),
            children: [
                {
                    path: '/index',
                    name: 'index',
                    component: () => import('@/views/DemoView.vue'),
                },
                {
                    path: '/climate',
                    component: () => import('@/views/DemoView.vue'),
                 
                },
                {
                    path: '/grain',
                    name: 'grain',
                    component: () => import('@/views/DemoView.vue'),
                },
               
                {
                    // 通配符路由 - 处理所有未匹配的路径
                    path: '/:pathMatch(.*)*',
                    name: 'demoView',
                    component: () => import('@/views/DemoView.vue'),
                },
            ],
        },
    ],
})
// router.beforeEach((to, from, next) => {
//     if(to.path == '/emergency'){
//         next()
//     }else{
//         let	token = localStorage.getItem('tzjcUserInfo');
//         if (!token && to.path !== '/login') {
//             next('/login')
//         } else {
//             next()
//         }
//     }
// })
export default router
