package br.com.helpdesk.handler;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.Map;

/** Transforma erros em respostas JSON simples com o código HTTP certo. */
@RestControllerAdvice
public class TratadorDeErros {

    // 400: campo obrigatório vazio -> {"titulo": "O título é obrigatório", ...}
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> validacao(MethodArgumentNotValidException e) {
        Map<String, String> erros = new LinkedHashMap<>();
        e.getBindingResult().getFieldErrors()
                .forEach(campo -> erros.put(campo.getField(), campo.getDefaultMessage()));
        return ResponseEntity.badRequest().body(erros);
    }

    // 400: JSON inválido ou status fora da lista (ex.: "FECHADO")
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, String>> jsonInvalido(HttpMessageNotReadableException e) {
        return ResponseEntity.badRequest().body(Map.of("erro",
                "JSON inválido. Status aceitos: ABERTO, EM_ATENDIMENTO, RESOLVIDO"));
    }

    // 404: chamado não encontrado
    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> naoEncontrado(ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode())
                .body(Map.of("erro", String.valueOf(e.getReason())));
    }
}
