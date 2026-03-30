import { Component } from '@angular/core';
import { IncidenciaService } from '../../services/incidencia.service';
import { Incidencia } from '../../models/incidencia.model';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { camera, imageOutline } from 'ionicons/icons';

@Component({
  selector: 'app-nueva-incidencia',
  templateUrl: './nueva-incidencia.page.html',
  styleUrls: ['./nueva-incidencia.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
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
      }
    }
  }
}