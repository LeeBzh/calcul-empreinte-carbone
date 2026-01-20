import { Component } from '@angular/core';
import {CarbonFootprintForm} from '../carbon-footprint-form/carbon-footprint-form';
import {CarbonFootprintResult} from '../carbon-footprint-result/carbon-footprint-result';
import {DecimalPipe} from '@angular/common';
import {CarbonFootprintCompute} from '../service/carbon-footprint-compute';

@Component({
  selector: 'app-carbon-footprint',
  imports: [
    CarbonFootprintForm,
    CarbonFootprintResult,
    DecimalPipe
  ],
  templateUrl: './carbon-footprint.html',
  styleUrl: './carbon-footprint.css',
})
export class CarbonFootprint {
  public distanceKm : number;
  public consumptionFor100Km : number;
  public quantityCo2 : number
  public trips :{ distanceKm : number, consumptionFor100Km : number, quantityCo2 : number}[];

  constructor(private carbonFootprintCompute: CarbonFootprintCompute) {
    this.trips = this.carbonFootprintCompute.getTrips();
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
