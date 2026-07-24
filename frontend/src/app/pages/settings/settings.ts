import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';


@Component({

  selector:'app-settings',

  standalone:true,

  imports:[
    CommonModule
  ],

  templateUrl:'./settings.html',

  styleUrl:'./settings.css'

})


export class Settings {


  savedMessage = '';



  constructor(
    private location: Location
  ){}




  goBack(){

    this.location.back();

  }






  saveSettings(){


    this.savedMessage = 'Settings saved successfully!';



    setTimeout(()=>{


      this.savedMessage = '';


    },3000);


  }


}