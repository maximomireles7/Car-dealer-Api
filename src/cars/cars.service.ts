import { Injectable, NotFoundException} from '@nestjs/common';
import type { Car, CreateCar } from 'src/models/car.model';

@Injectable()
export class CarsService {
    private cars : Car[] = [
            { id: 1, name: 'Toyota', model: 'Camry', year: 2020 },
            { id: 2, name: 'Honda', model: 'Civic', year: 2019 },
            { id: 3, name: 'Ford', model: 'Mustang', year: 2021 },
        ];

        findAllCars() {
            return this.cars;
        }

        getCarById(id: number) : Car {
            const car = this.cars.find(car => car.id === id);
            if (!car) throw new NotFoundException(`Car with id ${id} doesnt exist`);
            return car;
        }
        
        CreateCar(car : CreateCar): Car {
            const ids = this.cars.map(c => c.id);
            const nextId = Math.max(...ids) + 1;
            const newCar : Car = {
                id: nextId,
                ...car
            };
            this.cars.push(newCar);
            return newCar;
        }

        UpdateCarById(id: number, car: CreateCar): Car {
            const index = this.cars.findIndex(c => c.id === id);
            if (index === -1)
                throw new NotFoundException(`Car with id ${id} doesnt exist`);
            const updatedCar: Car = {
                id: id,
                ...car
            };
            this.cars[index] = updatedCar;
            return updatedCar;
        }

        DeleteCarById(id: number) {
            const index = this.cars.findIndex(c => c.id === id);
            if (index === -1) throw new NotFoundException(`Car with id ${id} doesnt exist`);
            this.cars.splice(index, 1);
            return {message: `Coche ${id} eliminado pa`};
        }
}
