# 📚 Projeto de Aprendizado Python

Repositório educacional com exemplos práticos de conceitos fundamentais de Python, incluindo funções, debugging, otimização de código e manipulação de dados.

---

## 📁 Estrutura do Projeto

```
test-assistent-code/
├── num_primos.py                 # Função para verificar números primos
├── explicacao_num_primo.md       # Documentação detalhada: números primos
├── refatoracao.py                # Função refatorada de estatísticas
├── explicacao_refatoracao.md     # Comparação: código antes e depois
├── debugy.py                     # Código com erros para prática de debugging
├── explicacao-debug.md           # Guia de erros e soluções
└── README.md                     # Este arquivo
```

---

## 📝 Descrição dos Arquivos

### 1️⃣ **num_primos.py**
Implementação otimizada de uma função que verifica se um número é primo.

**Características:**
- Função com docstring no estilo Google (em português)
- Otimização: verifica divisibilidade apenas até √n
- Exemplos de teste incluídos
- Tratamento de casos especiais (números ≤1, número 2, pares)

**Uso:**
```python
from num_primos import eh_primo

# Testando
eh_primo(17)   # True
eh_primo(4)    # False
eh_primo(2)    # True
```

**Conceitos abordados:**
- ✓ Funções e retorno de valores
- ✓ Estruturas condicionais
- ✓ Loops e otimização de algoritmos
- ✓ Documentação com docstrings

---

### 2️⃣ **refatoracao.py**
Exemplo de refatoração: função que calcula estatísticas básicas de uma lista.

**O que foi melhorado:**
- Nomes de variáveis claros (`suma_total`, `media`, `maior_valor`, `menor_valor`)
- Uso de funções nativas Python (`sum()`, `max()`, `min()`)
- Docstring com formato Google
- Tratamento de erros (verificação de lista vazia)
- Retorno estruturado (tupla)

**Antes e depois:**
```python
# ❌ Código original (ruim)
def c(l):
    t=0
    for i in range(len(l)):
        t=t+l[i]
    m=t/len(l)
    # ...

# ✅ Código refatorado (bom)
def calcular_estatisticas(lista_numeros):
    soma_total = sum(lista_numeros)
    media = soma_total / len(lista_numeros)
    # ...
```

**Uso:**
```python
numeros = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
soma, media, maior, menor = calcular_estatisticas(numeros)
```

**Conceitos abordados:**
- ✓ Nomenclatura clara de variáveis
- ✓ Uso de funções built-in
- ✓ Tratamento de exceções
- ✓ Estruturas de dados (tuplas)

---

### 3️⃣ **debugy.py**
Código contém erros intencionais para prática de debugging. Simula um sistema de nota fiscal com cálculo de itens, impostos e descontos.

**Erros presentes:**
- Sintaxe: aspas faltantes em strings
- Lógica: condição de indentação incorreta
- Conversão de tipo: desconto não convertido para número
- Ordem de operações: cálculo de total incorreto

**Objetivo:**
Identificar e corrigir os erros enquanto compreende a lógica do programa.

**Conceitos abordados:**
- ✓ Identificação de erros de sintaxe
- ✓ Tratamento de tipos de dados
- ✓ Testes e validação
- ✓ Lógica de negócio

---

## 📖 Documentação de Referência

### `explicacao_num_primo.md`
Análise linha a linha da função `eh_primo()`:
- Explicação de cada verificação
- Motivo de cada condição
- Otimizações implementadas

### `explicacao_refatoracao.md`
Guia comparativo antes/depois:
- Código original (ruim)
- Código refatorado (bom)
- Razões das mudanças
- Benefícios de cada melhoria

### `explicacao-debug.md`
*Arquivo reservado para documentação de erros em debugy.py*

---

## 🚀 Como Usar

### Requisitos
- Python 3.7+
- Nenhuma dependência externa

### Executar Exemplos

**Testar números primos:**
```bash
python num_primos.py
```

**Calcular estatísticas:**
```bash
python refatoracao.py
```

**Praticar debugging (após corrigir erros):**
```bash
python debugy.py
```

---

## 🎯 Objetivos de Aprendizado

Este projeto foi desenvolvido para praticar:

| Tópico | Arquivo | Descrição |
|--------|---------|-----------|
| **Funções** | num_primos.py | Criação, parametrização e retorno de valores |
| **Otimização** | num_primos.py | Algoritmos eficientes e matemática |
| **Refatoração** | refatoracao.py | Melhorias de código e boas práticas |
| **Debugging** | debugy.py | Identificação e correção de erros |
| **Documentação** | Todos | Docstrings e comentários explicativos |

---

## 💡 Boas Práticas Demonstradas

✅ **Nomenclatura significativa**
```python
# Ruim
def c(l): ...

# Bom
def calcular_estatisticas(lista_numeros): ...
```

✅ **Docstrings no estilo Google**
```python
def funcao():
    """Descrição breve.
    
    Descrição longa (opcional).
    
    Args:
        param: Descrição
        
    Returns:
        Tipo: Descrição
    """
```

✅ **Comentários explicativos (não óbvios)**
```python
# O imposto é calculado sobre o subtotal, não sobre o total final
imposto = subtotal * 0.10
```

✅ **Funções built-in e eficientes**
```python
soma = sum(numeros)        # Melhor que loop manual
maximo = max(numeros)      # Melhor que busca manual
```

---

## 📚 Referências

- [PEP 257 - Docstring Conventions](https://www.python.org/dev/peps/pep-0257/)
- [Google Python Style Guide](https://google.github.io/styleguide/pyguide.html)
- [Clean Code in Python](https://www.freecodecamp.org/news/how-to-write-clean-code-in-python/)

---

## 🤝 Contribuições

Este é um projeto educacional. Sugestões e melhorias são bem-vindas!

---

**Última atualização:** Maio de 2026  
**Nível:** Iniciante a Intermediário
