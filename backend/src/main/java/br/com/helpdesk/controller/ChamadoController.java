package br.com.helpdesk.controller;

import br.com.helpdesk.model.Chamado;
import br.com.helpdesk.service.ChamadoService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Controller: define as rotas /api/chamados e os códigos HTTP de resposta. */
@RestController
@RequestMapping("/api/chamados")
public class ChamadoController {

    private final ChamadoService service;

    public ChamadoController(ChamadoService service) {
        this.service = service;
    }

    @GetMapping                                   // 200 OK
    public List<Chamado> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")                          // 200 OK ou 404
    public Chamado consultar(@PathVariable Long id) {
        return service.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)           // 201 Created ou 400
    public Chamado cadastrar(@Valid @RequestBody Chamado chamado) {
        return service.cadastrar(chamado);
    }

    @PutMapping("/{id}")                          // 200 OK, 400 ou 404
    public Chamado atualizar(@PathVariable Long id, @Valid @RequestBody Chamado chamado) {
        return service.atualizar(id, chamado);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)        // 204 No Content ou 404
    public void excluir(@PathVariable Long id) {
        service.excluir(id);
    }
}
