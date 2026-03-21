package br.com.senai.projeto_fullstack.Controller;

import br.com.senai.projeto_fullstack.Model.Aluno;
import br.com.senai.projeto_fullstack.Repositorio.AlunoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
// Define como API REST
@RestController
// URL base
@RequestMapping("/api/alunos")
// Permite acesso do React
@CrossOrigin(origins = "*")
public class AlunoController {
    @Autowired
    private AlunoRepository repository;
    // LISTAR
    @GetMapping
    public List<Aluno> listar() {
        return repository.findAll();
    }
    // CADASTRAR
    @PostMapping
    public Aluno salvar(@RequestBody Aluno aluno) {
        return repository.save(aluno);
    }
    // ATUALIZAR
    @PutMapping("/{id}")
    public ResponseEntity<Aluno> atualizar(@PathVariable Long id, @RequestBody Aluno novo) {
        return repository.findById(id)
                .map(aluno -> {
                    aluno.setNome(novo.getNome());
                    aluno.setCurso(novo.getCurso());
                    return ResponseEntity.ok(repository.save(aluno));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    // DELETAR
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}