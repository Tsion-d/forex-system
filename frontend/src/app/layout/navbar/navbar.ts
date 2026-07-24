import { Component, EventEmitter, Output } from '@angular/core';


@Component({

selector:'app-navbar',

standalone:true,

imports:[],

templateUrl:'./navbar.html',

styleUrl:'./navbar.css'

})

export class NavbarComponent {


@Output() openSidebar = new EventEmitter<void>();


openMenu(){

this.openSidebar.emit();

}


}