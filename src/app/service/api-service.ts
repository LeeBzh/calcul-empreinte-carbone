import {Injectable, signal} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {firstValueFrom, map} from 'rxjs';
import {TravelType, Trip} from '../models/trip';

@Injectable({
  providedIn: 'root',
})
export class ApiService {

  public readonly BASE_URL = 'http://localhost:8080';
  public readonly URL_TRIPS = this.BASE_URL + '/tousMesVoyages';
  public readonly URL_ADD_TRIP = this.BASE_URL + '/ajouterUnVoyage';

  private _trips = signal<Trip[]>([])
  public readonly trips = this._trips.asReadonly()

  constructor(private http: HttpClient) {
  }

  getTrips(){
    return this.http.get<any[]>(`${this.URL_TRIPS}/1`).pipe(
      map(
        dataArray => {
          const trips = dataArray.map(
            data => {
              const trip: Trip = {
                id: data.id,
                distanceKm: data.distance,
                consumptionFor100Km: data.consommation,
                quantityCo2: data.co2,
                date: data.date,
                type: data.travelType,
                userId: data.userId
              }
              return trip;
            }
          )
          console.log('Voyages mappés :', trips);
          this._trips.set(trips)
        }
      )
    ).subscribe();
  }

  async getCo2byTravelType(type : string, distance : number, consumption? : number): Promise<number> {
    let params = new HttpParams().set('distanceKm', distance);
    if (type == 'car' && consumption !== undefined){
       params = params.set('consommationPour100Km', consumption);
    }
    let result;
    switch(type){
      case 'plane' : result= await firstValueFrom(this.http.get<any>(this.BASE_URL + '/calculerTrajetAvion', {params : params}));
      break;
      case 'train' : result= await firstValueFrom(this.http.get<any>(this.BASE_URL + '/calculerTrajetTrain', {params : params}));
      break;
      default: result= await firstValueFrom(this.http.get<any>(this.BASE_URL + '/calculerTrajetVoiture', {params : params}));
    }
    return result.empreinteCarbone;
  }

  addTrips(distanceKm: number, consommation: number, co2: number, date: Date, travelType : string){
    const data = {
      userId: '1',
      distance: distanceKm,
      consommation: consommation,
      co2: co2,
      date: date,
      travelType: travelType
    }
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post(this.URL_ADD_TRIP, data, { headers });
  }

}
