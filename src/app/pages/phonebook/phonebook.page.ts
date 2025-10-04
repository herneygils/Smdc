import { Component, OnInit } from '@angular/core';
import { CallNumberService } from 'src/app/services/call-number.service';

interface Contacto {
  nombre: string;
  cargo: string;
  telefono: string;
  descripcion: string;
  foto: string;
  esEmergencia: boolean;
}

@Component({
  selector: 'app-phonebook',
  templateUrl: './phonebook.page.html',
  styleUrls: ['./phonebook.page.scss'],
  standalone: false,
})
export class PhonebookPage implements OnInit {

  contactos: Contacto[] = [
    {
      nombre: 'Línea Nacional de Emergencias',
      cargo: 'Servicio de Emergencia 24/7',
      telefono: '123',
      descripcion: 'Atención inmediata para situaciones de emergencia y riesgo',
      foto: 'assets/img/emergencias.png',
      esEmergencia: true
    },
    {
      nombre: 'Tito',
      cargo: 'Red de Medios Diversos',
      telefono: '+573012257452',
      descripcion: 'Atiende consultas generales y orientación para la comunidad',
      foto: 'https://randomuser.me/api/portraits/men/46.jpg',
      esEmergencia: false
    },
    {
      nombre: 'Pilar',
      cargo: 'Red de Medios Diversos',
      telefono: '+573155965355',
      descripcion: 'Atiende consultas generales y apoyo comunitario',
      foto: 'https://randomuser.me/api/portraits/women/44.jpg',
      esEmergencia: false
    },
    {
      nombre: 'Línea Diversa',
      cargo: 'Apoyo Emocional Urgente',
      telefono: '+573108644214',
      descripcion: 'Atención psicológica inmediata en situaciones de crisis',
      foto: 'assets/img/crisis.png',
      esEmergencia: true
    },
    {
      nombre: 'Línea Purpura',
      cargo: 'Apoyo Emocional Urgente',
      telefono: '+57018000112137',
      descripcion: 'Atención psicológica inmediata en situaciones de crisis',
      foto: 'assets/img/crisis.png',
      esEmergencia: true
    }
  ];

  contactosFiltrados: Contacto[] = [];

  constructor(private callService: CallNumberService) {}

  ngOnInit() {
    this.contactosFiltrados = [...this.contactos];
  }

  filtrarContactos(event: any) {
    const texto = event.target.value.toLowerCase().trim();
    
    if (!texto) {
      this.contactosFiltrados = [...this.contactos];
      return;
    }

    this.contactosFiltrados = this.contactos.filter(contacto =>
      contacto.nombre.toLowerCase().includes(texto) ||
      contacto.cargo.toLowerCase().includes(texto) ||
      contacto.descripcion.toLowerCase().includes(texto) ||
      contacto.telefono.includes(texto)
    );
  }

  // Métodos para filtrar contactos por tipo
  getContactosEmergencia(): Contacto[] {
    return this.contactosFiltrados.filter(contacto => contacto.esEmergencia);
  }

  getContactosNormales(): Contacto[] {
    return this.contactosFiltrados.filter(contacto => !contacto.esEmergencia);
  }

  tieneContactosEmergencia(): boolean {
    return this.getContactosEmergencia().length > 0;
  }

  tieneContactosNormales(): boolean {
    return this.getContactosNormales().length > 0;
  }

  async onLlamar(telefono: string) {
    try {
      const success = await this.callService.callDirect(telefono);
      if (!success) {
        console.warn('La llamada no pudo ser realizada');
      }
    } catch (error) {
      console.error('Error al realizar la llamada:', error);
    }
  }

  onMensaje(telefono: string) {
    if (telefono === '123' || telefono === '456') {
      console.log('No se puede enviar mensaje a líneas de emergencia');
      return;
    }

    const numeroLimpio = telefono.replace(/\D/g, '');
    const url = `https://wa.me/${numeroLimpio}`;
    window.open(url, '_blank');
  }
}