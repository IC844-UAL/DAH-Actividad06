import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastController } from '@ionic/angular';
import { IncidenciaService } from '../../services/incidencia.service';
import { Incidencia } from '../../models/incidencia.model';
import { addIcons } from 'ionicons';
import { chevronForwardOutline, locationOutline, timeOutline } from 'ionicons/icons';
import {
  IonBackButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-listado-incidencias',
  templateUrl: './listado-incidencias.page.html',
  styleUrls: ['./listado-incidencias.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonIcon,
  ]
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
    await this.cargarIncidencias();
  }

  async ionViewWillEnter() {
    await this.cargarIncidencias();
  }

  private async cargarIncidencias() {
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