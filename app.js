function Gerar(){
    
    const caracteres = parseInt(document.getElementById("caracteres").value);
    
    if(!isNaN(caracteres) || caracteres > 0){
        
        const Senha = document.getElementById("Senha");
        const CARACTERES = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%"&*()_+`´:.,][{"`;'
        let SENHAS = "";

        for(let x = 0; x < caracteres; x++){
            const PASSWORD = Math.floor(Math.random() * CARACTERES.length);
            SENHAS += CARACTERES[PASSWORD];
        }
        Senha.value = SENHAS;

    }else{
        alert("ERRO, DIGITE QUALQUER NÚMERO ACIMA DE 1.");
    }
}

function copiarTexto(){
    const Senha = document.getElementById("Senha");
    Senha.select();
    Senha. setSelectionRange(0,99999);
    document.execCommand("copy");
    alert("Texro copiado" + Senha.value);
}