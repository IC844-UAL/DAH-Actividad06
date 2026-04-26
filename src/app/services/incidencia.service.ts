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
    await this.ensurePermissions();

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

  private async ensurePermissions(): Promise<void> {
    const cameraPerms = await Camera.checkPermissions();
    if (cameraPerms.camera !== 'granted') {
      const requestedCameraPerms = await Camera.requestPermissions({ permissions: ['camera'] });
      if (requestedCameraPerms.camera !== 'granted') {
        throw new Error('Se requiere permiso de camara para registrar una incidencia.');
      }
    }

    const geoPerms = await Geolocation.checkPermissions();
    const hasGeoPermission = geoPerms.location === 'granted' || geoPerms.coarseLocation === 'granted';
    if (!hasGeoPermission) {
      const requestedGeoPerms = await Geolocation.requestPermissions();
      const hasRequestedGeoPermission =
        requestedGeoPerms.location === 'granted' || requestedGeoPerms.coarseLocation === 'granted';

      if (!hasRequestedGeoPermission) {
        throw new Error('Se requiere permiso de ubicacion para guardar la incidencia.');
      }
    }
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