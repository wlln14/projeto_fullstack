import React, { useEffect, useState } from 'react';
import { Container, TextField, Button, Paper } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
function AlunoCRUD() {
const [alunos, setAlunos] = useState([]);
const [nome, setNome] = useState('');
const [curso, setCurso] = useState('');
const [editando, setEditando] = useState(null);
const API = "http://localhost:8080/api/alunos";
// LISTAR
const carregar = () => {
fetch(API)
.then(res => res.json())
.then(data => setAlunos(data));
};
useEffect(() => carregar(), []);
// SALVAR
const salvar = (e) => {
e.preventDefault();
const aluno = { nome, curso };
if (editando) {
fetch(`${API}/${editando}`, {
method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(aluno)
}).then(() => {
limpar();
carregar();
});
} else {
fetch(API, {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(aluno)
}).then(() => {
limpar();
carregar();
});
}
};
// DELETAR COM CONFIRMAÇÃO
const deletar = (id) => {
if (!window.confirm("Tem certeza que deseja excluir este aluno?")) {
return;
}
fetch(`${API}/${id}`, {
method: "DELETE"
}).then(() => carregar());
};
// EDITAR
const editar = (aluno) => {
setNome(aluno.nome);
setCurso(aluno.curso);
setEditando(aluno.matricula);
};
const limpar = () => {
setNome('');
setCurso('');
setEditando(null);
};
// COLUNAS AJUSTADAS
const colunas = [
{ field: 'matricula', headerName: 'ID', width: 90 },
{ field: 'nome', headerName: 'Nome', width: 150 },
{ field: 'curso', headerName: 'Curso', width: 150 },
{
field: 'acoes',
headerName: 'Ações',

width: 220,
renderCell: (params) => (
<>
<Button onClick={() => editar(params.row)}>Editar</Button>
<Button color="error" onClick={() => deletar(params.row.matricula)}>
Excluir
</Button>
</>
)
}
];
return (
<Container>
<Paper sx={{ p: 3, mt: 3 }}>
<form onSubmit={salvar}>
<TextField fullWidth label="Nome" value={nome} onChange={e => setNome(e.target.value)} />
<TextField fullWidth label="Curso" value={curso} onChange={e => setCurso(e.target.value)} sx={{ mt:
2 }} />
<Button type="submit" variant="contained" sx={{ mt: 2 }}>
{editando ? "Atualizar" : "Salvar"}
</Button>
</form>
</Paper>
<Paper sx={{ height: 400, mt: 3 }}>
<DataGrid rows={alunos} columns={colunas} getRowId={(row) => row.matricula} />
</Paper>
</Container>
);
}
export default AlunoCRUD;