export function onlyDigits(value = '') {
  return value.replace(/\D/g, '');
}

export function isValidCpf(cpf = '') {
  const value = onlyDigits(cpf);
  if (value.length !== 11 || /^(\d)\1+$/.test(value)) return false;
  const calc = (base) => {
    let sum = 0;
    for (let i = 0; i < base; i++) sum += Number(value[i]) * (base + 1 - i);
    const result = (sum * 10) % 11;
    return result === 10 ? 0 : result;
  };
  return calc(9) === Number(value[9]) && calc(10) === Number(value[10]);
}

export const maskCpf = (value) => onlyDigits(value).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2').slice(0, 14);
export const maskPhone = (value) => onlyDigits(value).replace(/(\d{2})(\d)/, '($1) $2').replace(/(\d{5})(\d)/, '$1-$2').slice(0, 15);
