// FUTURAMENTE !!!

// // Mapeamento: qual "nome" carrega qual arquivo HTML
// const rotas = {
//   home: 'html/home-screen-2.html',
//   pratos: 'html/dishes-page-2.html',
//   bebidas: 'html/drinks-page.html',
// };

// async function navegarPara(pagina) {
//   const arquivo = rotas[pagina];
//   if (!arquivo) return;

//   // Busca só o conteúdo da página, sem recarregar nada
//   const resposta = await fetch(arquivo);
//   const html = await resposta.text();

//   // Injeta no palco
//   document.getElementById('conteudo').innerHTML = html;

//   // Atualiza a URL do navegador (fica bonito e funciona o botão "voltar")
//   history.pushState({ pagina }, '', `#${pagina}`);
// }

// // Carrega a home quando o site abre
// navegarPara('home');

// // Lida com o botão "voltar" do navegador
// window.addEventListener('popstate', (e) => {
//   if (e.state?.pagina) navegarPara(e.state.pagina);
// });
