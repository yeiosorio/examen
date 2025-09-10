import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Client } from '../interfaces/client';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private clients: Client[] = [];

  constructor(private http: HttpClient) { }

  public saveClient(client: Client) {
    this.clients = this.getClients();
    const maxId = Math.max(...this.clients.map(c => c.id), 0);

    client.id = maxId + 1;
    this.clients.push(client);

    localStorage.setItem('clients', JSON.stringify(this.clients));
  }

/**
 * obtiene lista de clientes desde local storage
 * @returns Array de objetos Clientes
 */
  public getClients(): Client[] {
    const defaultClient: Client = {
      id: 1,
      name: "Juan",
      firstName: "Garza", 
      lastName: "Perez",
      phone: "324234",
      email: "juan@example.com"
    };

    try {
      const clientsData = localStorage.getItem('clients');
      this.clients = clientsData ? JSON.parse(clientsData) : [defaultClient];
      
      if (!clientsData) {
        localStorage.setItem('clients', JSON.stringify(this.clients));
      }

      return this.clients;
    } catch (error) {
      alert('Error recuperando clientes: ' + error);
      return [defaultClient];
    }
  }

  public deleteClient(client: Client) {
    this.clients = this.getClients();
    this.clients = this.clients.filter(c => c.id !== client.id);
    localStorage.setItem('clients', JSON.stringify(this.clients));
  }
  
}
