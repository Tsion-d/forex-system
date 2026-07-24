import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({

  selector:'app-add-customer',

  standalone:true,

  imports:[],

  templateUrl:'./add-customer.html',

  styleUrl:'./add-customer.css'

})


export class AddCustomer {


  constructor(
    private router: Router
  ){}



  goBack(){

    this.router.navigate(['/dashboard/customers']);

  }



  saveCustomer(){


    alert('Customer added successfully');


    this.router.navigate(['/dashboard/customers']);


  }



}