import { Injectable } from '@angular/core';
import { CallNumber } from '@awesome-cordova-plugins/call-number/ngx';
import { Platform } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class CallNumberService {

  constructor(
    private callNumber: CallNumber,
    private platform: Platform
  ) {}

  async callDirect(phoneNumber: string): Promise<boolean> {
    if (!this.platform.is('cordova')) {
      console.warn('CallNumber solo funciona en dispositivos móviles');
      return false;
    }

    try {
      const res = await this.callNumber.callNumber(phoneNumber, true);
      console.log('Llamada iniciada', res);
      return true;
    } catch (error) {
      console.error('Error al iniciar la llamada', error);
      return false;
    }
  }
}
