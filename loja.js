
let nomes = ["Notebook", "Mouse", "Teclado"];
let precos = [3500, 50, 120];
let estoques = [10, 3, 8];

function Sistema() {
  let opcao = "";

  while (opcao != "2") {
    opcao = prompt("MENU\n1 - Cadastrar produto\n2 - Sair e ver o estoque");


    if (opcao == null) {
      opcao = "2";
    }

    switch (opcao) {
      case "1":
        let nome = prompt("Nome do produto:");
        let preco = parseFloat(prompt("Preço do produto:"));
        let qtd = parseFloat(prompt("Quantidade em estoque:"));

        if (preco < 0 || qtd < 0) {
          alert("Preço e quantidade não podem ser negativos!");
        } else if (isNaN(preco) || isNaN(qtd) || nome == null || nome == "") {
          alert("Dados inválidos!");
        } else {
          nomes.push(nome);
          precos.push(preco);
          estoques.push(qtd);
          alert("Produto cadastrado!");
        }
        break;

      case "2":
        alert("Saindo... veja o estoque na tela.");
        break;

      default:
        alert("Opção inválida!");
    }
  }

 
  // monta um cartão para cada produto
  let texto = "";
  let alerta = "<h2>Estoque crítico (menos de 5)</h2>";
  let criticos = 0;
  let i = 0;
  while (i < nomes.length) {
    let classe = "card";
    let selo = "&#8600;";
    if (estoques[i] < 5) {
      classe = "card critico";
      selo = "!";
      criticos = criticos + 1;
      alerta = alerta + "<p>" + nomes[i] + " - " + estoques[i] + " unidade(s)</p>";
    }

    texto = texto + "<article class='" + classe + "'>";
    texto = texto + "<div class='capa'><span>" + nomes[i].substring(0, 2).toUpperCase() + "</span></div>";
    texto = texto + "<div class='legenda'><div>";
    texto = texto + "<h3>" + nomes[i] + "</h3>";
    texto = texto + "<p>R$ " + precos[i] + " | " + estoques[i] + " un.</p>";
    texto = texto + "</div><span class='selo'>" + selo + "</span></div>";
    texto = texto + "</article>";
    i = i + 1;
  }

  if (criticos == 0) {
    alerta = alerta + "<p>Nenhum produto crítico.</p>";
  }

  // mostra tudo na tela
  document.getElementById("resultado").innerHTML = texto;
  document.getElementById("alerta").innerHTML = alerta;
  document.getElementById("contador").innerHTML = nomes.length;
  document.getElementById("n-todos").innerHTML = nomes.length;
  document.getElementById("n-critico").innerHTML = criticos;
  document.getElementById("n-ok").innerHTML = nomes.length - criticos;
}
