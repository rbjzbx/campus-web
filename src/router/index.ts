import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { setupGuards } from './guards'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: { public: true, title: '登录' },
    children: [{ path: '', component: () => import('@/views/auth/Login.vue') }]
  },
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    children: [
      { path: '', redirect: '/assistant' },
      {
        path: 'dashboard',
        component: () => import('@/views/dashboard/Dashboard.vue'),
        meta: { title: '概览' }
      },
      {
        path: 'assistant',
        component: () => import('@/views/chat/Assistant.vue'),
        meta: { title: '智能助手' }
      },
      {
        path: 'notices',
        component: () => import('@/views/notices/NoticeList.vue'),
        meta: { title: '公告通知' }
      },
      {
        path: 'notices/:id',
        component: () => import('@/views/notices/NoticeDetail.vue'),
        meta: { title: '公告详情' }
      },
      {
        path: 'repairs',
        component: () => import('@/views/services/RepairList.vue'),
        meta: { title: '报修服务' }
      },
      {
        path: 'repairs/new',
        component: () => import('@/views/services/RepairCreate.vue'),
        meta: { title: '创建报修' }
      },
      {
        path: 'grades',
        component: () => import('@/views/academic/Grades.vue'),
        meta: { title: '成绩查询' }
      },
      {
        path: 'timetable',
        component: () => import('@/views/academic/Timetable.vue'),
        meta: { title: '课程表' }
      },
      {
        path: 'card',
        component: () => import('@/views/card/CampusCard.vue'),
        meta: { title: '校园卡' }
      },
      {
        path: 'rag',
        component: () => import('@/views/rag/RagQuery.vue'),
        meta: { title: 'RAG 问答' }
      },
      {
        path: 'profile',
        component: () => import('@/views/profile/Profile.vue'),
        meta: { title: '个人中心' }
      },
      {
        path: 'admin',
        redirect: '/admin/notices',
        meta: { requiresAdmin: true, title: '管理后台' },
        children: [
          {
            path: 'notices',
            component: () => import('@/views/admin/NoticeManage.vue'),
            meta: { requiresAdmin: true, title: '公告管理' }
          },
          {
            path: 'users',
            component: () => import('@/views/admin/UserManage.vue'),
            meta: { requiresAdmin: true, title: '用户管理' }
          },
          {
            path: 'system',
            component: () => import('@/views/admin/SystemConfig.vue'),
            meta: { requiresAdmin: true, title: '系统配置' }
          }
        ]
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/layouts/BlankLayout.vue'),
    meta: { public: true, title: '404' },
    children: [
      {
        path: '',
        component: () => import('@/views/misc/NotFound.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

setupGuards(router)

export default router
