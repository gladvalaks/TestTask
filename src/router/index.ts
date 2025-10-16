import { createRouter, createWebHistory } from 'vue-router';

import BasePage from '@/pages/BasePage.vue';
import DocumentsPage from '@/pages/DocumentsPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'basePage',
      path: '/',
      component: () => BasePage,
      redirect: {name: 'documentsPage'},
      children: [
        {
          name: 'documentsPage',
          path: '/docs',
          component: () => DocumentsPage,
        }
      ]
    }
  ],
});

export default router;
