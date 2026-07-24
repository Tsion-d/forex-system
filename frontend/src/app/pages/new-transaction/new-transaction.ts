import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({

  selector:'app-new-transaction',

  standalone:true,

  imports:[
    FormsModule
  ],

  templateUrl:'./new-transaction.html',

  styleUrl:'./new-transaction.css'

})


export class NewTransaction {


  amount:number = 0;

  exchangeRate:number = 0;

  total:number = 0;


  currency:string = '';



  exchangeRates:any = {

    USD:155.20,

    EUR:170.50,

    GBP:198.30

  };




  constructor(
    private router:Router
  ){}




  changeCurrency(){


    this.exchangeRate =
    this.exchangeRates[this.currency] || 0;


    this.calculateTotal();


  }





  calculateTotal(){


    this.total =
    this.amount * this.exchangeRate;


  }






  goBack(){


    this.router.navigate(['/dashboard/transactions']);


  }






  saveTransaction(){


    alert('Transaction added successfully!');


    this.router.navigate(['/dashboard/transactions']);


  }




}