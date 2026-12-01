import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Chamado } from '../models/chamado';

// Serviço HTTP: o único lugar do Angular que conversa com a API Java
@Injectable({ providedIn: 'root' })
export class ChamadoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/chamados';

  listar(): Observable<Chamado[]> {
    return this.http.get<Chamado[]>(this.apiUrl);
  }

  cadastrar(chamado: Chamado): Observable<Chamado> {
    return this.http.post<Chamado>(this.apiUrl, chamado);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
