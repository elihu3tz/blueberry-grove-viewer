
export type PlantVariety = "Titan" | "Biloxi";

export interface PlantData {
  id: string;
  x: number;
  y: number;
  z: number;
  variety: PlantVariety;
  health: number;
  berryCount: number;
  plantHeight: number;
}

export interface SensorData {
  id: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
  pH: number;
  nutrients: number;
}
