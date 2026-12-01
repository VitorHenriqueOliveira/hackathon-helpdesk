package br.com.helpdesk.service;

import br.com.helpdesk.model.Chamado;
import br.com.helpdesk.model.StatusChamado;
import br.com.helpdesk.repository.ChamadoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** Service: regras de negócio. O Controller só recebe a requisição e chama aqui. */
@Service
public class ChamadoService {

    private final ChamadoRepository repository;

    public ChamadoService(ChamadoRepository repository) {
        this.repository = repository;
    }

    public List<Chamado> listar() {
        return repository.findAll();
    }

    public Chamado buscar(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Chamado " + id + " não encontrado"));
    }

    public Chamado cadastrar(Chamado chamado) {
        chamado.setId(null);                      // o id sempre é gerado pelo banco
        if (chamado.getStatus() == null) {
            chamado.setStatus(StatusChamado.ABERTO); // todo chamado novo começa ABERTO
        }
        return repository.save(chamado);
    }

    public Chamado atualizar(Long id, Chamado dados) {
        Chamado existente = buscar(id);           // 404 se não existir
        existente.setTitulo(dados.getTitulo());
        existente.setDescricao(dados.getDescricao());
        existente.setSolicitante(dados.getSolicitante());
        if (dados.getStatus() != null) {
            existente.setStatus(dados.getStatus());
        }
        return repository.save(existente);
    }

    public void excluir(Long id) {
        repository.delete(buscar(id));
    }
}
