import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ChamadoService } from '../../services/chamado.service';
import { Chamado } from '../../models/chamado';

@Component({
  selector: 'app-novo-chamado',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './novo-chamado.component.html',
  styleUrl: './novo-chamado.component.css'
})
export class NovoChamadoComponent {
  private service = inject(ChamadoService);
  private router = inject(Router);

  // [(ngModel)] liga cada campo do formulário a este objeto
  chamado: Chamado = { titulo: '', descricao: '', solicitante: '' };
  enviando = false;
  erro = '';

  salvar(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    this.enviando = true;
    this.erro = '';
    this.service.cadastrar(this.chamado).subscribe({
      next: () => this.router.navigate(['/chamados']),
      error: () => {
        this.erro = 'Não foi possível cadastrar. Verifique se a API está rodando.';
        this.enviando = false;
      }
    });
  }
}
