import { Routes } from '@angular/router';


import { Login } from './pages/login/login';

import { MainLayout } from './layout/main-layout/main-layout';

import { Dashboard } from './pages/dashboard/dashboard';

import { Customers } from './pages/customers/customers';

import { AddCustomer } from './pages/add-customer/add-customer';

import { Transactions } from './pages/transactions/transactions';

import { NewTransaction } from './pages/new-transaction/new-transaction';

import { Reports } from './pages/reports/reports';

import { Stocks } from './pages/stocks/stocks';

import { Settings } from './pages/settings/settings';



export const routes: Routes = [


  {
    path:'',
    component:Login
  },



  {
    path:'dashboard',

    component:MainLayout,


    children:[


      {
        path:'',
        component:Dashboard
      },


      {
        path:'customers',
        component:Customers
      },


      {
        path:'add-customer',
        component:AddCustomer
      },


      {
        path:'transactions',
        component:Transactions
      },


      {
        path:'new-transaction',
        component:NewTransaction
      },


      {
        path:'reports',
        component:Reports
      },


      {
        path:'stocks',
        component:Stocks
      },


      {
        path:'settings',
        component:Settings
      }


    ]

  }


];