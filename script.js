async function buscarCNPJ() {

    let cnpj = document.getElementById("cnpj").value;

    let url = `https://brasilapi.com.br/api/cnpj/v1/${cnpj}`;

    try {

        let resposta = await fetch(url);

        if(!resposta.ok){
            alert("CNPJ não encontrado");
            return;
        }

        let dados = await resposta.json();

        document.getElementById("razao").value = dados.razao_social || "";
        document.getElementById("fantasia").value = dados.nome_fantasia || "";
        document.getElementById("cidade").value = dados.municipio || "";
        document.getElementById("estado").value = dados.uf || "";

    } catch (erro) {

        alert("Erro ao consultar CNPJ");

    }

}
function toggleAba(){

    let aba = document.getElementById("abaFornecedor");

    if(aba.style.display === "none"){
        aba.style.display = "block";
    }else{
        aba.style.display = "none";
    }

}

