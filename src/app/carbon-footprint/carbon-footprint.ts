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
  public distanceKm : number = 0;
  public consumptionFor100Km : number = 0;
  public quantityCo2 : number = 0;
  public trips;
  protected readonly TravelType = TravelType;

  constructor(private carbonFootprintCompute: CarbonFootprintCompute,
              private apiService: ApiService) {
    this.apiService.getTrips();
    this.trips = this.apiService.trips;
    this.distanceKm = this.carbonFootprintCompute.getTripResume().totalDistance;
    this.quantityCo2 = this.carbonFootprintCompute.getTripResume().totalQuantityCo2;
    this.consumptionFor100Km = this.carbonFootprintCompute.getTripResume().averageConsumption;
  }

  public add100(): void {
    this.distanceKm += 100;
  }

  public addTrip() {
    this.carbonFootprintCompute.addTrip();
    this.distanceKm = this.carbonFootprintCompute.getTripResume().totalDistance;
    this.consumptionFor100Km = this.carbonFootprintCompute.getTripResume().averageConsumption;
    this.quantityCo2= this.carbonFootprintCompute.getTripResume().totalQuantityCo2;
  }
}
