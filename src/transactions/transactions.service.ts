import { Injectable } from '@nestjs/common';
import { Item, Purchases } from './transactions.DTO/purchases.DTO';

@Injectable()
export class TransactionsService {

async buying (purchases){
    let purchases1:Purchases=purchases
    console.log(purchases1);
   
    }
}



