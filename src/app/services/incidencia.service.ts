import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { Preferences } from '@capacitor/preferences';
import { Incidencia } from '../models/incidencia.model';

@Injectable({
  providedIn: 'root'
})
export class IncidenciaService {
  private STORAGE_KEY = 'incidencias';

  constructor() {}

  async capturarIncidencia(): Promise<Incidencia> {
    const image = await Camera.getPhoto({
      quality: 70,
      allowEditing: false,
      // DataUrl is stable in storage; webPath can be temporary and expire.
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    const coordinates = await Geolocation.getCurrentPosition();

    const nueva: Incidencia = {
      id: Date.now(),
      foto: image.dataUrl || image.webPath || '',
      latitud: coordinates.coords.latitude,
      longitud: coordinates.coords.longitude,
      fecha: new Date()
    };

    return nueva;
  }

  async guardarIncidencia(incidencia: Incidencia) {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    const lista: Incidencia[] = value ? JSON.parse(value) : [];
    
    lista.push(incidencia);
    
    await Preferences.set({
      key: this.STORAGE_KEY,
      value: JSON.stringify(lista)
    });
  }

  async obtenerTodas(): Promise<Incidencia[]> {
    const { value } = await Preferences.get({ key: this.STORAGE_KEY });
    return value ? JSON.parse(value) : [];
  }
}