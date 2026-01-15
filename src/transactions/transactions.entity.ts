import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table
export class Item extends Model {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        primaryKey: true
    })
    declare id:string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare name: string

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    declare type: string

    @Column({
        type: DataType.INTEGER,
        validate: { min: 0 }
    })
    declare quantity: number

    @Column({
        type: DataType.INTEGER,
        validate: { min: 1 }
    })
    declare pricePerUnit: number


    @Column({
        type: DataType.BOOLEAN,
        defaultValue: false
    })
    declare hasImage: boolean
} 
