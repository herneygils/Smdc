import { Component } from '@angular/core';
import { CallNumberService } from 'src/app/services/call-number.service';


interface UpcomingEvent {
  title: string;
  date: string;
  time: string;
  location: string;
  image: string;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  
  upcomingEvents: UpcomingEvent[] = [
    {
      title: 'Desfile del Orgullo LGBTI',
      date: '2025-05-05',
      time: '12:00 PM',
      location: 'Parque Simón Bolívar, Bogotá',
      image: 'https://images.unsplash.com/photo-1624789391504-2aa44eb66a6d?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJpZGUlMjBwYXJhZGV8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000'
    },
    {
      title: 'Foro: Derechos de la Comunidad LGBTIQ+',
      date: '2025-04-23',
      time: '2:00 PM',
      location: 'Centro Cultural García Márquez, Bogotá',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=60'
    },
    {
      title: 'Proyección de Cine Diverso',
      date: '2025-05-12',
      time: '6:30 PM',
      location: 'Cinemateca Distrital, Bogotá',
      image: 'https://blogs.library.american.edu/mediaservices/wp-content/uploads/sites/6/2024/04/1_mIefSKXmam0QGMpfzICEIA-720x380.jpg'
    }
  ];
  mainEventImage = 'https://upload.wikimedia.org/wikipedia/commons/6/6d/Marcha_LGBT_2013_Bogot%C3%A1_%289191775315%29.jpg';

  phoneNumber: string = '3155965355';
  constructor(private callService: CallNumberService) { }
  async callDirect() {
    try {
      await this.callService.callDirect(this.phoneNumber);
    } catch (error) {
      console.error(error);
      // Mostrar mensaje de error al usuario
    }
  }
// Métodos para formatear fechas en los badges
  getDay(dateString: string): string {
    const date = new Date(dateString);
     console.log('fechas:'+ dateString);
    return date.getDate().toString();
  }

  getMonth(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', { month: 'short' });
  }

  // Método para manejar clic en evento destacado
  onFeaturedEventClick() {
    console.log('Evento destacado clickeado');
    // Navegar a detalles del evento destacado
  }

  // Método para manejar clic en evento próximo
  onUpcomingEventClick(event: UpcomingEvent) {
    console.log('Evento próximo clickeado:', event.title);
    // Navegar a detalles del evento
  }

  // Método para marcar interés en evento
  onEventInterest(event: UpcomingEvent) {
    console.log('Interés en evento:', event.title);
    // Lógica para guardar interés
  }






}
