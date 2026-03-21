package br.com.senai.projeto_fullstack.Repositorio;
import br.com.senai.projeto_fullstack.Model.Aluno;
import org.springframework.data.jpa.repository.JpaRepository;
// Interface de acesso ao banco
public interface AlunoRepository extends JpaRepository<Aluno, Long> {
// Métodos prontos:
// save(), findAll(), deleteById()
}