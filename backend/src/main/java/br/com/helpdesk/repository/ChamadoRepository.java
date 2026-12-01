package br.com.helpdesk.repository;

import br.com.helpdesk.model.Chamado;
import org.springframework.data.jpa.repository.JpaRepository;

/** Repository: o Spring cria sozinho os métodos findAll, findById, save, delete... */
public interface ChamadoRepository extends JpaRepository<Chamado, Long> {
}
