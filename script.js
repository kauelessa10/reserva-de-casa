// Carregar dados salvos
let imoveis = JSON.parse(localStorage.getItem("imoveis") || "[]");
let reservas = JSON.parse(localStorage.getItem("reservas") || "[]");


// ---------- Registrar Imóvel ----------
const formImovel = document.getElementById("formImovel");
if (formImovel) {
    formImovel.addEventListener("submit", (e)=>{
        e.preventDefault();

        const nome = document.getElementById("nomeImovel").value;
        const endereco = document.getElementById("enderecoImovel").value;
        const capacidade = document.getElementById("capacidadeImovel").value;

        imoveis.push({ nome, endereco, capacidade });
        localStorage.setItem("imoveis", JSON.stringify(imoveis));

        alert("Imóvel cadastrado!");
        formImovel.reset();
    });
}


// ---------- Atualizar lista de imóveis ----------
function atualizarSelectImoveis() {
    const select = document.getElementById("selectImovel");
    if (!select) return;

    select.innerHTML = "";
    imoveis.forEach(i => {
        const opt = document.createElement("option");
        opt.value = i.nome;
        opt.textContent = i.nome;
        select.appendChild(opt);
    });
}
atualizarSelectImoveis();


// ---------- Registrar Reserva ----------
const formReserva = document.getElementById("formReserva");
if (formReserva) {
    formReserva.addEventListener("submit", (e)=>{
        e.preventDefault();

        const imovel = document.getElementById("selectImovel").value;
        const cliente = document.getElementById("cliente").value;
        const entrada = document.getElementById("dataEntrada").value;
        const saida = document.getElementById("dataSaida").value;

        reservas.push({ imovel, cliente, entrada, saida });
        localStorage.setItem("reservas", JSON.stringify(reservas));

        alert("Reserva registrada!");
        formReserva.reset();
    });
}


// ---------- Atualizar tabela ----------
function atualizarTabelaReservas(){
    const tabela = document.getElementById("tabelaReservas");
    if (!tabela) return;

    tabela.innerHTML = `
    <tr>
        <th>Imóvel</th>
        <th>Cliente</th>
        <th>Entrada</th>
        <th>Saída</th>
    </tr>`;

    reservas.forEach(r => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${r.imovel}</td>
            <td>${r.cliente}</td>
            <td>${r.entrada}</td>
            <td>${r.saida}</td>
        `;
        tabela.appendChild(row);
    });
}
atualizarTabelaReservas();
