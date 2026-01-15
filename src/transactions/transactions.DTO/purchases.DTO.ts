import { IsString, IsDate, IsArray, IsNumber, IsNumberString, } from "class-validator";
import { Transform } from "class-transformer";

export class Item {
    @IsString()
    id: string
    name: string
    type: string

    @IsNumber()
    quantity: number 
    pricePerUnit: number
}


export class Purchases {
    @IsArray()
    purchases: Item[]
}