import { Component } from '@angular/core';
import { IncidenciaService } from '../../services/incidencia.service';
import { Incidencia } from '../../models/incidencia.model';
import { CommonModule } from '@angular/common';
import { ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { camera, imageOutline } from 'ionicons/icons';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonLabel,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-nueva-incidencia',
  templateUrl: './nueva-incidencia.page.html',
  styleUrls: ['./nueva-incidencia.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonIcon,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonChip,
    IonLabel,
    IonButton,
  ]
})
export class NuevaIncidenciaPage {
  public nuevaIncidencia?: Incidencia;

  constructor(
    private incidenciaService: IncidenciaService,
    private toastController: ToastController
  ) {
    addIcons({ camera, imageOutline });
  }

  async registrarIncidencia() {
    try {
      const data = await this.incidenciaService.capturarIncidencia();
      this.nuevaIncidencia = data;

      await this.incidenciaService.guardarIncidencia(data);

      const toast = await this.toastController.create({
        message: 'Incidencia registrada con éxito',
        duration: 2000,
        color: 'success'
      });
      await toast.present();
    } catch (error) {
      const message = String(error);
      if (!message.includes('User cancelled photos app')) {
        console.error('Error:', error);

        const toast = await this.toastController.create({
          message: message.includes('Error:')
            ? message.replace('Error:', '').trim()
            : 'No se pudo registrar la incidencia. Revisa permisos de camara y ubicacion.',
          duration: 2500,
          color: 'danger'
        });
        await toast.present();
      }
    }
  }
}