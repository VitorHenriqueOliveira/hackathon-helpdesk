import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado';

@Component({
  selector: 'app-lista-chamados',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lista-chamados.component.html',
  styleUrl: './lista-chamados.component.css'
})
export class ListaChamadosComponent implements OnInit {
  private service = inject(ChamadoService);

  chamados: Chamado[] = [];
  carregando = true;
  erro = '';

  // Texto amigável para cada status que vem da API
  rotulos: Record<string, string> = {
    ABERTO: 'Aberto',
    EM_ATENDIMENTO: 'Em atendimento',
    RESOLVIDO: 'Resolvido'
  };

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.carregando = true;
    this.erro = '';
    this.service.listar().subscribe({
      next: (dados) => {
        this.chamados = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar os chamados. A API está rodando na porta 8080?';
        this.carregando = false;
      }
    });
  }

  excluir(chamado: Chamado): void {
    if (!chamado.id || !confirm(`Excluir o chamado #${chamado.id} "${chamado.titulo}"?`)) {
      return;
    }
    this.service.excluir(chamado.id).subscribe({
      next: () => this.carregar(),
      error: () => (this.erro = 'Não foi possível excluir o chamado.')
    });
  }
}
