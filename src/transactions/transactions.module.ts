import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { Item } from './transactions.entity';
import { SequelizeModule } from '@nestjs/sequelize';
import { DatabaseModule } from 'src/DB/database.providers';

@Module({
  imports: [
    SequelizeModule.forFeature([Item]),
    DatabaseModule],
  providers: [TransactionsService],
  controllers: [TransactionsController]
})
export class TransactionsModule { }
