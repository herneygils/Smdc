import { Injectable } from '@angular/core';
import { Flashlight } from '@awesome-cordova-plugins/flashlight/ngx';
import { Platform } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class FlashlightService {
  private isOn: boolean = false;

  constructor(
    private flashlight: Flashlight,
    private platform: Platform
  ) { }

  /**
   * Verifica si el flash está disponible en el dispositivo
   * @returns Promise<boolean> - True si está disponible
   */
  async isAvailable(): Promise<boolean> {
    if (!this.platform.is('cordova')) {
      console.warn('Flashlight solo funciona en dispositivos móviles');
      return false;
    }

    try {
      return await this.flashlight.available();
    } catch (error) {
      console.error('Error verificando disponibilidad del flash:', error);
      return false;
    }
  }

  /**
   * Alterna el estado del flash (encendido/apagado)
   * @returns Promise<boolean> - Nuevo estado del flash (true = encendido)
   */
  async toggle(): Promise<boolean> {
    if (!await this.isAvailable()) {
      throw new Error('Flash no disponible en este dispositivo');
    }

    try {
      await this.flashlight.toggle();
      this.isOn = !this.isOn;
      return this.isOn;
    } catch (error) {
      console.error('Error al alternar flash:', error);
      throw error;
    }
  }

  /**
   * Enciende el flash
   * @returns Promise<void>
   */
  async turnOn(): Promise<void> {
    if (this.isOn) return;

    if (!await this.isAvailable()) {
      throw new Error('Flash no disponible en este dispositivo');
    }

    try {
      await this.flashlight.switchOn();
      this.isOn = true;
    } catch (error) {
      console.error('Error al encender flash:', error);
      throw error;
    }
  }

  /**
   * Apaga el flash
   * @returns Promise<void>
   */
  async turnOff(): Promise<void> {
    if (!this.isOn) return;

    if (!await this.isAvailable()) {
      throw new Error('Flash no disponible en este dispositivo');
    }

    try {
      await this.flashlight.switchOff();
      this.isOn = false;
    } catch (error) {
      console.error('Error al apagar flash:', error);
      throw error;
    }
  }

  /**
   * Obtiene el estado actual del flash
   * @returns boolean - True si está encendido
   */
  getStatus(): boolean {
    return this.isOn;
  }

  /**
   * Verifica si el flash está encendido (solo para dispositivos móviles)
   * @returns Promise<boolean> - True si está encendido
   */
  async isFlashOn(): Promise<boolean> {
    console.log(this.platform)
    if (!this.platform.is('cordova')) {
      return this.isOn;
    }

    try {
      return await this.flashlight.isSwitchedOn();
    } catch (error) {
      console.error('Error verificando estado del flash:', error);
      return this.isOn;
    }
  }
}