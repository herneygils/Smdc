import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { IonicModule,  } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FooterComponent } from './footer/footer.component';
import { TabsComponent } from './tabs/tabs.component';
import { MenuComponent } from './menu/menu.component';



@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    TabsComponent,
    MenuComponent
  ],exports:[
    HeaderComponent,
    FooterComponent,
    TabsComponent,
    MenuComponent
  ],
  imports: [
   CommonModule,
    IonicModule.forRoot(),
    RouterModule,
  ],
})
export class ComponentsModule { }
