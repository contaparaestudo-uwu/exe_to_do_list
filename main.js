$(document).ready(function(){     //executa após o html carregar totalmente no navegador (DOM Ready {a estrutura da página}), poderemos fazer...
    $(document).on('click', '#btnAdc', function()   //o on é o ouvido atento e ao clicar no botão posso fazer...
    {
        let txtDigi = $('#txtEntrada').val();    //busca o value do input...

        if (txtDigi.length === 0)    //se o value do input for igual a zero...
        {
            alert("Adicione alguma informação a lista para continuar.");     //se sim
            return false; //se false interrompe a exe.
        }

        if ($('.box-list-item span').first().text().trim() === "texto")     //Se o que estiver na tela for o texto de exemplo (literalmente "Texto")...
        {
            $('.box-list').empty();     //...Remove todos os elementos filhos da lista para deixá-la limpa para o novo conteúdo.
        }
        //Cria uma estrutura HTML dinâmica injetando o texto capturado do input no meio das tags (o ${txtDigi}).
        let cloneItem = `<div class="box-list-item">  
                            <span>${txtDigi}</span>
                            <button>x</button>
                        </div>`;

        $('.box-list').append(cloneItem);    //Insere o novo elemento HTML no final da lista atual (método de adição).

        $('#txtEntrada').val('');   //Reseta o campo de digitação para que fique vazio para a próxima entrada.
            setTimeout(function()    //Agenda o foco do cursor para após a renderização do navegador, facilitando a digitação contínua
            {
            $('#txtEntrada').focus(); //o foco irá para um novo input.
            }, 10);     //...renderizar em até 10 milisegundos.
    })
        $(document).on('click', '.box-list-item button', function()     //ao clicar no botão x, execute a função
        {
        $(this).closest('.box-list-item').toggleClass('concluido');     //Localiza o container pai do botão clicado e alterna a classe CSS de finalização.
        });
        $(document).on('click', '#btnLimpar', function()     //se chamar o botão limpar..
        {
            let confirmacao = confirm("Tem certeza que deseja apagar a lista toda?");    //Abre janela de decisão e armazena a escolha do usuário (true ou false {boolean}).
            if (confirmacao)
                {
                $('.box-list').empty();     //Executa a limpeza total apenas se a confirmação for positiva.
                $('#txtEntrada').focus();   //e novamente o foco é um novo input
                }   //se cancelar, o js apenas pula a etapa acima.
        }
    )
})