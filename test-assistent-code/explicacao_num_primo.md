# Explicação - Função de Verificação de Números Primos

## Visão Geral
Este arquivo contém uma função em Python que verifica se um número é primo. Um número primo é aquele que só é divisível por 1 e por ele mesmo.

---

## Explicação Linha a Linha

### Definição da Função
```python
def eh_primo(numero):
```
- `def`: Palavra-chave para definir uma função em Python
- `eh_primo`: Nome da função (convenção: em português, separado por underscore)
- `(numero)`: Parâmetro que a função recebe (o número a ser verificado)

### Docstring
```python
    """
    Verifica se um número é primo.
    
    Args:
        numero: Inteiro a ser verificado
        
    Returns:
        True se o número é primo, False caso contrário
    """
```
- `"""..."""`: String de documentação (docstring) que explica o que a função faz
- `Args:`: Seção que documenta os parâmetros de entrada
- `Returns:`: Seção que documenta o que a função retorna

### Verificação 1: Números ≤ 1
```python
    # Números menores ou iguais a 1 não são primos
    if numero <= 1:
        return False
```
- `if numero <= 1:`: Verifica se o número é menor ou igual a 1
- `return False:`: Retorna False (não é primo) para números ≤ 1
- **Motivo**: Por definição matemática, números primos são maiores que 1

### Verificação 2: Número 2
```python
    # 2 é o único número primo par
    if numero == 2:
        return True
```
- `if numero == 2:`: Verifica se o número é exatamente 2
- `return True:`: Retorna True porque 2 é primo
- **Motivo**: 2 é especial porque é o único número primo que é par

### Verificação 3: Números Pares
```python
    # Números pares maiores que 2 não são primos
    if numero % 2 == 0:
        return False
```
- `numero % 2 == 0:`: Verifica se o número é par (resto da divisão por 2 é zero)
- `return False:`: Retorna False porque números pares (exceto 2) não são primos
- **Motivo**: Qualquer número par maior que 2 é divisível por 2

### Verificação 4: Divisibilidade
```python
    # Verifica divisibilidade por números ímpares até a raiz quadrada
    i = 3
    while i * i <= numero:
        if numero % i == 0:
            return False
        i += 2
```

#### Linha 1: Inicialização
```python
    i = 3
```
- `i = 3`: Começa a verificar a partir do número 3 (primeiro número ímpar após 2)

#### Linha 2: Condição do Loop
```python
    while i * i <= numero:
```
- `while`: Loop que continua enquanto a condição for verdadeira
- `i * i <= numero:`: Continua enquanto i² ≤ número
- **Motivo**: Se um número n for divisível por um número maior que √n, então ele também será divisível por um número menor que √n. Portanto, só precisamos verificar até √n

#### Linha 3: Verificação de Divisibilidade
```python
        if numero % i == 0:
            return False
```
- `numero % i == 0:` Se o resto da divisão de número por i é zero
- `return False:` Então número é divisível por i, logo não é primo

#### Linha 4: Incremento
```python
        i += 2
```
- `i += 2`: Aumenta i em 2 (passa para o próximo número ímpar)
- **Motivo**: Não precisamos verificar números pares, já que números pares não podem dividir um número ímpar de forma que resulte em primo

### Retorno Final
```python
    return True
```
- Se nenhuma divisão foi encontrada, o número é primo
- Retorna True

---

## Seção de Exemplos

### Estrutura
```python
if __name__ == "__main__":
```
- `if __name__ == "__main__":`: Verifica se o arquivo é executado diretamente (não importado)
- Evita que o código de teste rode quando o arquivo for importado em outro arquivo

### Lista de Testes
```python
    numeros_teste = [1, 2, 3, 4, 5, 10, 11, 17, 20, 23, 29, 30]
```
- Cria uma lista com números para testar a função
- Inclui: números pequenos, pares, ímpares, primos e não-primos

### Loop de Testes
```python
    for num in numeros_teste:
        resultado = eh_primo(num)
        print(f"{num} é primo? {resultado}")
```
- `for num in numeros_teste:`: Loop que percorre cada número da lista
- `resultado = eh_primo(num):` Chama a função com o número
- `print(f"{num} é primo? {resultado}"):` Imprime o resultado usando f-string (interpolação de strings)

---

## Exemplo de Execução

Quando você executa o arquivo, o resultado será:
```
1 é primo? False
2 é primo? True
3 é primo? True
4 é primo? False
5 é primo? True
10 é primo? False
11 é primo? True
17 é primo? True
20 é primo? False
23 é primo? True
29 é primo? True
30 é primo? False
```

---

## Complexidade do Algoritmo

- **Tempo**: O(√n) - testa até a raiz quadrada do número
- **Espaço**: O(1) - usa apenas uma variável i
- **Eficiência**: Muito boa para verificar primalidade de números moderados

---

## Resumo

A função `eh_primo()` é um algoritmo clássico e eficiente que:
1. Trata casos especiais (≤1 e =2)
2. Elimina números pares
3. Verifica divisibilidade apenas até √n
4. Verifica apenas números ímpares

Isso torna o algoritmo rápido e elegante para a maioria dos casos!
