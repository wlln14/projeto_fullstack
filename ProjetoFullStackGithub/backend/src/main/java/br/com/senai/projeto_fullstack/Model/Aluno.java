package br.com.senai.projeto_fullstack.Model;
import jakarta.persistence.*;
// Define como tabela
@Entity
// Nome da tabela no banco
@Table(name = "alunos")
public class Aluno {
    // Chave primária
    @Id
// Auto incremento
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long matricula;
    private String nome;
    private String curso;
    // Construtor obrigatório
    public Aluno() {}
    // Getters e Setters
    public Long getMatricula() { return matricula; }
    public void setMatricula(Long matricula) { this.matricula = matricula; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getCurso() { return curso; }
    public void setCurso(String curso) { this.curso = curso; }
}