import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.component.html',
  styleUrls: ['./tabs.component.scss'],
  standalone: false,
})
export class TabsComponent implements OnInit {

public tabs = [
    {
      tab: 'home',
      icon: 'home-outline',
      label: 'Inicio',
      route: '/tabs/home'
    },
    {
      tab: 'news',
      icon: 'newspaper-outline',
      label: 'Noticias',
      route: '/tabs/news'
    },
    {
      tab: 'events',
      icon: 'calendar-outline',
      label: 'Eventos',
      route: '/tabs/events'
    },
    {
      tab: 'media',
      icon: 'images-outline',
      label: 'Multimedia',
      route: '/tabs/media'
    }
  ];

  activeTab: string = 'home';

  constructor() { }

  ngOnInit() { }

  // Cambiar pestaña activa
  setActiveTab(tabId: string) {
    this.activeTab = tabId;
  }

  // Verificar si una pestaña está activa
  isTabActive(tabId: string): boolean {
    return this.activeTab === tabId;
  }

}
