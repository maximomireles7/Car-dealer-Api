import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CarsService } from './cars.service';
import { UppercasePipe } from 'src/pipes/uppercase/uppercase.pipe';
import type { Car } from 'src/models/car.model';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService: CarsService) {}
    @Get()
    getAllCars() {
        return this.carsService.findAllCars();
    }

    // Pipe
    @Get(':id')
    getCarById(@Param('id', ParseIntPipe)id: number) {
        const car = this.carsService.getCarById(id);
        return car;
    }

    @Post("/post")
    createCar(@Body()body: Car) {
        const result = this.carsService.CreateCar(body);
        return result;          
    }

    @Put(':id')
    updatecarById(@Body()body: Car, 
        @Param('id', ParseIntPipe) id: number) {
        const result = this.carsService.UpdateCarById(id, body);
        return result;
    }

   @Delete('/delete/:id')
    deleteById(@Param('id', ParseIntPipe)id: number) {
        const car = this.carsService.getCarById(id);
        this.carsService.DeleteCarById(id);
        return car;
    }

    @Get(':id/model')
    getModelByCarId(
        @Param('id', ParseIntPipe)id: number,
        @Param('model', UppercasePipe) model: string
    ){
        return {id,model};
    }


}

