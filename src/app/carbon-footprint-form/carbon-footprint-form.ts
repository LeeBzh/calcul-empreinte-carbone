import {Component, OnInit} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-carbon-footprint-form',
  imports: [
    FormsModule
  ],
  templateUrl: './carbon-footprint-form.html',
  styleUrl: './carbon-footprint-form.css',
})
export class CarbonFootprintForm implements OnInit {
  public distanceKm? : number;
  public consommationPour100Km? : number;

  ngOnInit():void {
    this.distanceKm = 600;
    this.consommationPour100Km = 6;
  }
}
