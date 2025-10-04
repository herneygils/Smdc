import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { TabsComponent } from './components/tabs/tabs.component';

const routes: Routes = [
  /*
    {
      path: '',
      redirectTo: 'home',
      pathMatch: 'full'
    },
    {
      path: 'home',
      loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
    },
   
    {
      path: 'events',
      loadChildren: () => import('./pages/events/events.module').then(m => m.EventsPageModule)
    },
    {
      path: 'media',
      loadChildren: () => import('./pages/media/media.module').then(m => m.MediaPageModule)
    },
    {
      path: 'news',
      loadChildren: () => import('./pages/news/news.module').then(m => m.NewsPageModule)
    },*/
  {
    path: '',
    redirectTo: 'tabs/home',
    pathMatch: 'full'
  },
  {
    path: 'tabs',
    component: TabsComponent,
    children: [
      {
        path: 'home',
        loadChildren: () => import('./pages/home/home.module').then(m => m.HomePageModule)
      },
      {
        path: 'phonebook',
        loadChildren: () => import('./pages/phonebook/phonebook.module').then(m => m.PhonebookPageModule)
      },
      {
        path: 'events',
        loadChildren: () => import('./pages/events/events.module').then(m => m.EventsPageModule)
      },
      {
        path: 'media',
        loadChildren: () => import('./pages/media/media.module').then(m => m.MediaPageModule)
      },
      {
        path: 'news',
        loadChildren: () => import('./pages/news/news.module').then(m => m.NewsPageModule)
      },

      {
        path: 'phonebook',
        loadChildren: () => import('./pages/phonebook/phonebook.module').then(m => m.PhonebookPageModule)
      },

      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
