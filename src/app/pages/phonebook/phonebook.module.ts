import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PhonebookPageRoutingModule } from './phonebook-routing.module';

import { PhonebookPage } from './phonebook.page';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PhonebookPageRoutingModule,
    ComponentsModule
  ],
  declarations: [PhonebookPage]
})
export class PhonebookPageModule {}
