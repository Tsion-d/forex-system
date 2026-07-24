import { Component, EventEmitter, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';


@Component({

  selector:'app-sidebar',

  standalone:true,

  imports:[

    RouterLink

  ],

  templateUrl:'./sidebar.html',

  styleUrl:'./sidebar.css'

})


export class Sidebar {


  @Output() closeSidebar = new EventEmitter<void>();



  constructor(
    private router:Router
  ){}





  navigate(path:string){


    this.router.navigate([path]);


    this.closeSidebar.emit();


  }






  close(){


    this.closeSidebar.emit();


  }






  logout(){


    this.router.navigate(['/']);


    this.closeSidebar.emit();


  }



}