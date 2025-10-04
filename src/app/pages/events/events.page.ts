import { Component, OnInit } from '@angular/core';
interface Event {
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
}

@Component({
  selector: 'app-events',
  templateUrl: './events.page.html',
  styleUrls: ['./events.page.scss'],
  standalone:false
})

export class EventsPage implements OnInit {

  eventsList: Event[] = [];

  ngOnInit() {
    this.eventsList = [
      {
        title: 'Festival Cultural por la Diversidad',
        description: 'Música, arte y gastronomía para celebrar la diversidad en la ciudad.',
        date: '2025-08-20',
        location: 'Parque Central',
        image: 'https://plus.unsplash.com/premium_photo-1712841312681-6c3bc6ce6983?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80'
      },
      {
        title: 'Marcha del Orgullo',
        description: 'Recorrido por las calles principales con actividades y presentaciones.',
        date: '2025-07-05',
        location: 'Avenida Principal',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80'
      },
      {
        title: 'Taller de Emprendimiento Inclusivo',
        description: 'Capacitación para emprendedores de la comunidad LGBTIQ+.',
        date: '2025-06-15',
        location: 'Centro Cultural Inclusivo',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80'
      },
      {
        title: 'Cine Foro: Historias de Orgullo',
        description: 'Proyección de cortometrajes y conversatorio con realizadores.',
        date: '2025-06-25',
        location: 'Teatro Municipal',
        image: 'https://images.unsplash.com/photo-1573339584805-6ed85958b6e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&w=1350&q=80'
      }
    ];
  }
}