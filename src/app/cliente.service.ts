import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente } from './cliente';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  private apiUrl = 'http://127.0.0.1:8000/clientes';

  constructor(private http: HttpClient) {}

  read(): Observable<Cliente[]> { 
    return this.http.get<Cliente[]>(this.apiUrl);
  }

  insert(data: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, data);
  }

  update(data: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.apiUrl}/${data.id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
