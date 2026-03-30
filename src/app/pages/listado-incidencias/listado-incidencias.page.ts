import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { IncidenciaService } from '../../services/incidencia.service';
import { Incidencia } from '../../models/incidencia.model';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, locationOutline, timeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-listado-incidencias',
  templateUrl: './listado-incidencias.page.html',
  styleUrls: ['./listado-incidencias.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ListadoIncidenciasPage implements OnInit {
  public incidencias: Incidencia[] = [];

  constructor(
    private incidenciaService: IncidenciaService,
    private toastController: ToastController
  ) {
    addIcons({ chevronForwardOutline, locationOutline, timeOutline });
  }

  async ngOnInit() {
    this.incidencias = await this.incidenciaService.obtenerTodas();
  }

  async mostrarMensajeConstruccion() {
    const toast = await this.toastController.create({
      message: 'En construcción',
      duration: 2000,
      position: 'middle',
      color: 'warning'
    });
    await toast.present();
  }
}