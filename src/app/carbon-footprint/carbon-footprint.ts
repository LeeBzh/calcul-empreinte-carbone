import {Component} from '@angular/core';
import {CarbonFootprintForm} from '../carbon-footprint-form/carbon-footprint-form';
import {CarbonFootprintResult} from '../carbon-footprint-result/carbon-footprint-result';
import {DecimalPipe} from '@angular/common';
import {CarbonFootprintCompute} from '../service/carbon-footprint-compute';
import {ApiService} from '../service/api-service';
import {TravelType} from '../models/trip';

@Component({
  selector: 'app-carbon-footprint',
  imports: [
    CarbonFootprintForm,
    CarbonFootprintResult,
    DecimalPipe,
  ],
  templateUrl: './carbon-footprint.html',
  styleUrl: './carbon-footprint.css',
})
export class CarbonFootprint {
  public trips;
  protected readonly TravelType = TravelType;
  public resume;
  public distanceKm : number = 0;
  public consumptionFor100Km : number = 0;
  public quantityCo2 : number = 0;

  constructor(private carbonFootprintCompute: CarbonFootprintCompute,
              private apiService: ApiService) {
    this.trips = this.apiService.trips;
    this.resume = this.carbonFootprintCompute.resume;
    this.apiService.getTrips().subscribe(() => {
      this.carbonFootprintCompute.getTripResume();
      this.updateLocalValues();
    });
  }

  public addRandomTrip() {
    this.carbonFootprintCompute.addRandomTrip();
    this.distanceKm = this.carbonFootprintCompute.resume().totalDistance
    this.consumptionFor100Km = this.carbonFootprintCompute.resume().averageConsumption
    this.quantityCo2 = this.carbonFootprintCompute.resume().totalQuantityCo2
  }

  private updateLocalValues() {
    this.distanceKm = this.carbonFootprintCompute.resume().totalDistance;
    this.consumptionFor100Km = this.carbonFootprintCompute.resume().averageConsumption;
    this.quantityCo2 = this.carbonFootprintCompute.resume().totalQuantityCo2;
  }
}
