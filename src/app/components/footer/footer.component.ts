import { Component, OnInit } from '@angular/core';
import { Flashlight } from '@awesome-cordova-plugins/flashlight/ngx';
import { NavController } from '@ionic/angular';
import { CallNumberService } from 'src/app/services/call-number.service';
import { IonFooter } from "@ionic/angular/standalone";

/*import { UiServiceService } from 'src/app/services/ui-service.service';*/
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  standalone: false
})
export class FooterComponent implements OnInit {
  isOn: boolean = false;
  isCall: boolean = false;
  public selectedTab: string = 'home';

  public tabs = [
    {
      tab: 'home',
      icon: 'home-outline',
      label: 'Inicio',
      route: '/home'
    },
    {
      tab: 'news',
      icon: 'newspaper-outline',
      label: 'Noticias',
      route: '/news'
    },
    {
      tab: 'events',
      icon: 'calendar-outline',
      label: 'Eventos',
      route: '/events'
    },
    {
      tab: 'media',
      icon: 'images-outline',
      label: 'Multimedia',
      route: '/media'
    },
  ];
  constructor(private flashlight: Flashlight, public navCtrl: NavController, private callnumberService: CallNumberService,) { }

  ngOnInit() { }

  async isAvailable(): Promise<boolean> {
    return await this.flashlight.available();

  }
  setSelectedTab(tabName: string) {
    this.selectedTab = tabName;
  }


  async toggleFlash(): Promise<void> {
    try {
      let available = await this.flashlight.available();
      if (available) {

        await this.flashlight.toggle();
        this.isOn = !this.isOn;
      }
    } catch (error) {
      console.log(error);
    }
  }

  async turnOnFlash(): Promise<void> {
    await this.flashlight.switchOn();
  }
  async turnOffFlash(): Promise<void> {
    await this.flashlight.switchOff();
  }
  async isFlashOn(): Promise<boolean> {
    return await this.flashlight.isSwitchedOn();
  }


  async onLlamar() {
    //this.uiService.alertainformativa("res","titulo","subtitulo")

    try {
      let available = await this.callnumberService.callDirect('+573138286716');
      console.log("sapo hP " + available)
      if (available) {

        this.isCall = !this.isCall;
      }
    } catch (error) {
      console.log(error);
    }

  }

  onPanico() {
    // this.SetPanico();
  }

}
