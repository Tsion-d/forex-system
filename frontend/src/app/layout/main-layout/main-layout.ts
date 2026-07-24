import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { NavbarComponent } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';


@Component({

  selector:'app-main-layout',

  standalone:true,

  imports:[

    CommonModule,

    RouterOutlet,

    NavbarComponent,

    Sidebar

  ],

  templateUrl:'./main-layout.html',

  styleUrl:'./main-layout.css'

})


export class MainLayout {


  sidebarOpen=false;



  showSidebar(){

    this.sidebarOpen=true;

  }



  hideSidebar(){

    this.sidebarOpen=false;

  }

}