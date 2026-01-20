import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CarbonFootprintCompute {
  public trips : {distanceKm : number, consumptionFor100Km : number, quantityCo2 : number}[];
  public resume : { totalDistance : number, averageConsumption : number, totalQuantityCo2 : number};

  constructor() {
    this.trips = [
      {distanceKm: 50, consumptionFor100Km: 5, quantityCo2: this.getCo2Quantity(50,5)},
      {distanceKm: 150, consumptionFor100Km: 6, quantityCo2: this.getCo2Quantity(150,6)},
      {distanceKm: 250, consumptionFor100Km: 7, quantityCo2: this.getCo2Quantity(250, 7)},
      {distanceKm: 350, consumptionFor100Km: 8, quantityCo2: this.getCo2Quantity(350,8)},
      {distanceKm: 450, consumptionFor100Km: 9, quantityCo2: this.getCo2Quantity(450,9)}
    ];
    this.resume = { totalDistance:0 ,averageConsumption:0, totalQuantityCo2:0};
  }

  getTrips () {
    return this.trips;
  }

  addTrip (): void {
    const distance: number = Math.floor(Math.random() * 1000);
    const consommation: number = Math.floor(Math.random() * 20);
    const quantiteCo2: number = this.getCo2Quantity(distance, consommation);
    this.trips.push({distanceKm: distance, consumptionFor100Km: consommation, quantityCo2: quantiteCo2 });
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

  getCo2Quantity (distance:number, consommationPour100: number) {
    return distance * consommationPour100/100*2.3;
  }
}
