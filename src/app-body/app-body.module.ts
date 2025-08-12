import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppBodyComponent } from './app-body/app-body.component';
import { RouterOutlet } from '@angular/router';



@NgModule({
  declarations: [
    AppBodyComponent
  ],
  imports: [
    CommonModule,
    RouterOutlet,
  ],
  exports:[
    AppBodyComponent
  ]
})
export class AppBodyModule { }
