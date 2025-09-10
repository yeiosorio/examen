import { Component } from '@angular/core';

import { ClientService } from '../../services/client.service';
import { Client } from '../../interfaces/client';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})

export class RegistrationComponent {
  clientForm: FormGroup;
  clients: Client[] = [];

  constructor(
    private clientService: ClientService,
    private fb: FormBuilder
  ) { 
    localStorage.clear();
    this.clientForm = this.fb.group({
      name: ['', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.getClients();
  }

  onSubmit() {
    if (this.clientForm.valid) {
      const client: Client = {
        id: 0,
        name: this.clientForm.value.name,
        firstName: this.clientForm.value.firstName,
        lastName: this.clientForm.value.lastName,
        phone: this.clientForm.value.phone,
        email: this.clientForm.value.email
      };
      
      this.clientService.saveClient(client);
      alert("Cliente guardado correctamente.");
      this.clientForm.reset();
      this.getClients();
    }
  }

  getClients(){  
    this.clients = this.clientService.getClients()
  }

  deleteClient(client: Client) {
    this.clientService.deleteClient(client);
    this.getClients();
  }
}
