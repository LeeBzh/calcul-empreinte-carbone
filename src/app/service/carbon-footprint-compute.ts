import { Injectable } from '@angular/core';
import {ApiService} from './api-service';
import {catchError, firstValueFrom, map, Observable, throwError} from 'rxjs';
import {TravelType} from '../models/trip';

@Injectable({
  providedIn: 'root',
})
export class CarbonFootprintCompute {
  public trips : {distanceKm : number, consumptionFor100Km : number, quantityCo2 : number, date : Date, type : string}[];
  public resume : { totalDistance : number, averageConsumption : number, totalQuantityCo2 : number};

  constructor(private apiService : ApiService) {
    this.trips = [
      {distanceKm: 50, consumptionFor100Km: 5, quantityCo2: 0, date :new Date(2026,1,11),type:"voiture"},
      {distanceKm: 150, consumptionFor100Km: 6, quantityCo2: 0,date :new Date(2026,1,12), type:"voiture"},
      {distanceKm: 250, consumptionFor100Km: 7, quantityCo2: 0,date :new Date(2026,1,13), type:"voiture"},
      {distanceKm: 350, consumptionFor100Km: 8, quantityCo2: 0,date :new Date(2026,1,14), type:"voiture"},
      {distanceKm: 450, consumptionFor100Km: 9, quantityCo2: 0,date :new Date(2026,1,15), type:"voiture"}
    ];
    this.resume = { totalDistance:0 ,averageConsumption:0, totalQuantityCo2:0};
  }

  getTrips () {
    return this.trips;
  }

  async addTrip () {
    const distance: number = Math.floor(Math.random() * 1000);
    const consumptionFor100Km: number = Math.floor(Math.random() * 20);
    const date: Date = new Date();
    const types = Object.values(TravelType);
    const randomIndex = Math.floor(Math.random() * types.length);
    const type: TravelType = types[randomIndex];
    const co2 : number = await this.apiService.getCo2byTravelType(type, distance, consumptionFor100Km);
    this.apiService.addTrips(distance, consumptionFor100Km, co2, date, type).subscribe({  // ✅ Ajout du .subscribe()
      next: () => {
        console.log('Voyage généré aléatoirement');
        this.apiService.getTrips();  // Recharger la liste
      },
      error: (err) => console.error('Erreur lors de l\'ajout:', err)
    });
  }

  getTripResume (): {totalDistance : number, averageConsumption : number, totalQuantityCo2 : number}{
    let totalDistance: number = 0;
    let averageConsumption: number = 0;
    let totalQuantityCo2: number = 0;
    for (const voyage of this.trips) {
      totalDistance += voyage.distanceKm;
      averageConsumption += voyage.consumptionFor100Km/this.trips.length;
      totalQuantityCo2 += voyage.quantityCo2;
    }
    this.resume = {totalDistance:totalDistance,averageConsumption:averageConsumption, totalQuantityCo2: totalQuantityCo2};
    return this.resume;
  }

  // getCo2Quantity (distance:number, consommationPour100: number) {
  //   return distance * consommationPour100/100*2.3;
  // }
}
