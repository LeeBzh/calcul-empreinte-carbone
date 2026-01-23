import {Injectable, signal} from '@angular/core';
import {ApiService} from './api-service';
import {catchError, firstValueFrom, map, Observable, throwError} from 'rxjs';
import {TravelType} from '../models/trip';

@Injectable({
  providedIn: 'root',
})
export class CarbonFootprintCompute {
  public trips;
  public resume = signal<{ totalDistance : number, averageConsumption : number, totalQuantityCo2 : number}>({
    totalDistance:0, averageConsumption:0, totalQuantityCo2:0});

  constructor(private apiService : ApiService) {
    this.trips = this.apiService.trips
  }

  async addRandomTrip () {
    const distance: number = Math.floor(Math.random() * 1000);
    const date: Date = new Date();
    const types = Object.values(TravelType);
    const randomIndex = Math.floor(Math.random() * types.length);
    const type: TravelType = types[randomIndex];
    let consumptionFor100Km: number | undefined = undefined;
    if (type == 'car') {
      consumptionFor100Km = Math.floor(Math.random() * 20);
    }
    const co2 : number = await this.apiService.getCo2byTravelType(type, distance, consumptionFor100Km);
    const consumptionToSave = consumptionFor100Km !== undefined ? consumptionFor100Km : 0;
    this.apiService.addTrips(distance, consumptionToSave, co2, date, type).subscribe({
      next: () => {
        console.log('Voyage généré aléatoirement');
        this.apiService.getTrips().subscribe(() => {
          this.getTripResume();
        });
      },
      error: (err) => console.error('Erreur lors de l\'ajout:', err)
    });
  }

  getTripResume (){
    const totalDistance = this.trips().reduce((sum, trip) => sum + trip.distanceKm, 0);
    const totalQuantityCo2 = this.trips().reduce((sum, trip) => sum + trip.quantityCo2, 0);
    const tripsWithConsumption = this.trips().filter(
      trip => trip.type === 'car' && trip.consumptionFor100Km !== undefined && trip.consumptionFor100Km > 0
    );
    const averageConsumption = tripsWithConsumption.length > 0 ? tripsWithConsumption.reduce((sum, trip) => sum + (trip.consumptionFor100Km || 0), 0) / tripsWithConsumption.length
      : 0;
    this.resume.set({
      totalDistance: totalDistance,
      averageConsumption: averageConsumption,
      totalQuantityCo2: totalQuantityCo2
    });

    return this.resume;
  }

}
