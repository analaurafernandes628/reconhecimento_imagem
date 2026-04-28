def calcular_estatisticas(lista_numeros):
    """
    Calcula estatísticas básicas de uma lista de números.
    
    Args:
        lista_numeros: Lista de números (não vazia)
        
    Returns:
        Tupla com (soma_total, media, maior_valor, menor_valor)
        
    Raises:
        ValueError: Se a lista estiver vazia
    """
    if not lista_numeros:
        raise ValueError("A lista não pode estar vazia")
    
    soma_total = sum(lista_numeros)
    media = soma_total / len(lista_numeros)
    maior_valor = max(lista_numeros)
    menor_valor = min(lista_numeros)
    
    return soma_total, media, maior_valor, menor_valor


# Exemplo de uso
numeros = [23, 7, 45, 2, 67, 12, 89, 34, 56, 11]
soma, media, maior, menor = calcular_estatisticas(numeros)

print(f"Total: {soma}")
print(f"Média: {media}")
print(f"Maior: {maior}")
print(f"Menor: {menor}")