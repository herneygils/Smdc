import { Component, OnInit } from '@angular/core';

interface News {
  title: string;
  description: string;
  image: string;
  date: string;
  category: string;
  location: string;
}
@Component({
  selector: 'app-news',
  templateUrl: './news.page.html',
  styleUrls: ['./news.page.scss'],
  standalone: false
})
export class NewsPage implements OnInit {

  newsList: News[] = [];

  constructor() { }

  ngOnInit() {
    // Datos de ejemplo
    this.newsList = [
      {
        title: 'Festival Cultural por la Diversidad',
        description: 'Un evento lleno de música, arte y cultura para celebrar la diversidad en nuestra comunidad.',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80',
        date: '2025-08-10',
        category: 'Cultura',
        location: 'Teatro Municipal'
      },
      {
        title: 'Nueva Ley de Protección de Derechos',
        description: 'El congreso aprobó una ley que amplía las protecciones contra la discriminación.',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80',
        date: '2025-08-02',
        category: 'Derechos',
        location: 'Teatro Municipal',
      },
      {
        title: 'Taller de Emprendimiento Inclusivo',
        description: 'Capacitación gratuita para emprendedores de la comunidad LGBTIQ+.',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80',
        date: '2025-07-25',
        category: 'Economía',
        location: 'Teatro Municipal',
      }
    ];
  }
}