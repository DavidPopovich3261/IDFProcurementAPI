
import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';



let port: any = process.env.PORT
let newport: number = port
const username = process.env.username
const password = process.env.PASSWORD
const database = process.env.database

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: '127.0.0.1',
      port: 3306,
      username:'myuser',
      password:'mypass',
      database:'mydb',
      autoLoadModels: true,
      synchronize: true,
    }),
  ],
  exports: [SequelizeModule],
})
export class DatabaseModule { }
