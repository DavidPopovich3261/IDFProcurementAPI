import { Body, Controller, ParseArrayPipe, Post, ValidationPipe } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { Item, Purchases } from './transactions.DTO/purchases.DTO';

@Controller('transactions')
export class TransactionsController {
    constructor(
        private transactionsService: TransactionsService) { }


    @Post('purchase')
    purchase(@Body(new ParseArrayPipe({items: Item }))purchases:Item[]) {
        return this.transactionsService.buying(purchases)
    }

}


