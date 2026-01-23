export enum TravelType{
  CAR="car", PLANE="plane", TRAIN="train"
}

export interface Trip {
  id : number,
  distanceKm : number,
  consumptionFor100Km? : number,
  quantityCo2: number,
  date: Date,
  type : TravelType,
  userId : number,
}
