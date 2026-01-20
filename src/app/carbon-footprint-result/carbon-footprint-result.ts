import {AfterViewInit, Component, OnDestroy, OnInit} from '@angular/core';
import {CarbonFootprint} from '../carbon-footprint/carbon-footprint';

@Component({
  selector: 'app-carbon-footprint-result',
  imports: [],
  templateUrl: './carbon-footprint-result.html',
  styleUrl: './carbon-footprint-result.css',
})
export class CarbonFootprintResult implements OnInit , AfterViewInit, OnDestroy{
  public result?: number;

  ngOnInit(): void {
    console.log('initializing carbonFootprint');
    this.result = 0;
  }
  ngAfterViewInit(): void {
    console.log('charging carbonFootprint');
  }

  ngOnDestroy(): void {
    console.log('destroying carbonFootprint');
  }
}
