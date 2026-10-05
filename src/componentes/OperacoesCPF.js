
export const mascaraCPF = (valor) => {
    valor = valor.replace(/\D/g, ''); // Remove tudo que não é número
    
    if (valor.length > 3 && valor.length <= 6) {
      valor = valor.replace(/(\d{3})(\d+)/, '$1.$2');
    } else if (valor.length > 6 && valor.length <= 9) {
      valor = valor.replace(/(\d{3})(\d{3})(\d+)/, '$1.$2.$3');
    } else if (valor.length > 9) {
      valor = valor.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }
    
    return valor;
};

export const validaCPF = (cpf) => {
    if (!cpf) return false;
    const cpfLimpo = cpf.replace(/[^\d]+/g, ''); //minpando o cpf
    
    if (cpfLimpo.length !== 11 || /^(\d)\1{10}$/.test(cpfLimpo)) return false;

    let soma = 0;
    let resto;

    //matemática p validar
    for (let i = 1; i <= 9; i++) {
      soma += parseInt(cpfLimpo.substring(i - 1, i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpfLimpo.substring(9, 10))) return false;

    soma = 0;
    for (let i = 1; i <= 10; i++) {
      soma += parseInt(cpfLimpo.substring(i - 1, i)) * (12 - i);
    }
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpfLimpo.substring(10, 11))) return false;

    return true;
};

export function limparCpf(cpf) {

    //tirar tudo q n é num
    const cpfLimpo = cpf.replace(/[^\d]+/g, ''); 
    return cpfLimpo;
}