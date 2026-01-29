import { createRouter, createWebHistory,createWebHashHistory } from 'vue-router'


// const routes = [

//   {
//     path: '/',
//     name: 'index',
//     // route level code-splitting
//     // this generates a separate chunk (about.[hash].js) for this route
//     // which is lazy-loaded when the route is visited.
//     component: () => import(/* webpackChunkName: "index" */ '../views/index.vue')
//   }
// ]


import Home from '../views/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/About.vue')
  },
  {
    path: '/vuex',
    name: 'vuex',
    component: () => import(/* webpackChunkName: "vuex" */ '../views/vuex.vue')
  },
  {
    path: '/test1',
    name: 'test1',
    component: () => import(/* webpackChunkName: "test1" */ '../views/Test1.vue')
  },
  {
    path: '/test2',
    name: 'test2',
    component: () => import(/* webpackChunkName: "test2" */ '../views/Test2.vue')
  },
  {
    path: '/test3',
    name: 'test3',
    component: () => import(/* webpackChunkName: "test3" */ '../views/Test3.vue')
  },
  {
    path: '/test4',
    name: 'test4',
    component: () => import(/* webpackChunkName: "test4" */ '../views/Test4.vue')
  },
  {
    path: '/test5',
    name: 'test5',
    component: () => import(/* webpackChunkName: "test5" */ '../views/Test5.vue')
  },
  {
    path: '/test6',
    name: 'test6',
    component: () => import(/* webpackChunkName: "test6" */ '../views/Test6.vue')
  },
  {
    path: '/test8',
    name: 'test8',
    component: () => import(/* webpackChunkName: "test6" */ '../views/Test8.vue')
  },
  {
    path: '/test9',
    name: 'test9',
    component: () => import(/* webpackChunkName: "test6" */ '../views/Test9.vue')
  },
  {
    path: '/demo1',
    name: 'demo1',
    component: () => import(/* webpackChunkName: "demo1" */ '../views/demo1.vue')
  },
  {
    path: '/setup',
    name: 'setup',
    component: () => import(/* webpackChunkName: "setup" */ '../views/setup.vue')
  }
]

console.log(process.env,"----------")
console.log(createWebHashHistory())
console.log(createWebHistory(process.env.BASE_URL))
const router = createRouter({
  history: createWebHashHistory(),//history模式 createWebHashHistory()  createWebHistory()
  routes
})

export default router
