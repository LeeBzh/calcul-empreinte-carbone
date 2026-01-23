import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {CarbonFootprintCompute} from '../service/carbon-footprint-compute';
import {ApiService} from '../service/api-service';

@Component({
  selector: 'app-carbon-footprint-form',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './carbon-footprint-form.html',
  styleUrl: './carbon-footprint-form.css',
})
export class CarbonFootprintForm {

  public form: FormGroup;
  public resume;

  constructor(private carbonFootprintCompute: CarbonFootprintCompute,
              private apiService : ApiService) {
    this.resume = this.carbonFootprintCompute.resume

    this.form = new FormGroup({
      distance : new FormControl(null, [Validators.min(0.01), Validators.pattern(/^\d*\.?\d+$/), Validators.required]),
      type: new FormControl('car', Validators.required),
      date: new FormControl(null, [Validators.required]),
    });

    this.addConsumptionControl();

    this.form.get('type')?.valueChanges.subscribe(type => {
      if (type === 'car') {
        this.addConsumptionControl();
      } else {
        this.removeConsumptionControl();
      }
    });
  }

  private addConsumptionControl(): void {
    if (!this.form.get('consumptionFor100Km')) {
      this.form.addControl(
     'consumptionFor100Km',
      new FormControl(null, [Validators.min(0.01), Validators.pattern(/^\d*\.?\d+$/), Validators.required])
      );
    }
  }

  private removeConsumptionControl(): void {
    if (this.form.get('consumptionFor100Km')) {
      this.form.removeControl('consumptionFor100Km');
    }
  }


async onSubmit() {
    if (this.form.valid) {
      const distance = this.form.value.distance;
      const type = this.form.value.type;
      const consumptionFor100Km = this.form.value.consumptionFor100Km || 0;
      const co2 : number = await this.apiService.getCo2byTravelType(type, distance, consumptionFor100Km);
      const date = this.form.value.date;
      this.apiService.addTrips(distance, consumptionFor100Km, co2, date, type).subscribe({
        next: () => {
          console.log('Voyage ajouté : ' + distance, consumptionFor100Km, co2, date, type  );
          this.apiService.getTrips().subscribe(() => {
              this.carbonFootprintCompute.getTripResume();
            this.form.reset({ type: 'car' });
          });
        },
        error: (err) => console.error(err)
      });
    }
  }
}
