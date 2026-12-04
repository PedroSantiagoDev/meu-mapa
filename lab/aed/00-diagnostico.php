<?php

declare(strict_types=1);

/**
 * devolve se o alvo está na lista.
 */
function contem(array $lista, int $alvo): array
{
    $contagem = 0;
    foreach ($lista as $valor) {
        $contagem++;
        if ($valor === $alvo) {
            return true;
        }
    }

    return false;
}

/**
 * devolve o maior número, ou null se a lista estiver vazia.
 */
function maior(array $nums): ?int
{
    if (empty($nums)) {
        return [];
    }

    $maior = $nums[0];
    foreach ($nums as $valor) {
        if ($valor > $maior) {
            $maior = $valor;
        }
    }
    return $maior;
}

/**
 * devolve o índice do alvo, ou -1 se ele não estiver no array. Você nunca estudou isso: use a ideia da questão 3 (lista telefônica).
 * Uma tentativa errada vale mais do que deixar em branco.
 */
function buscaBinaria(array $ordenado, int $alvo): array
{
    $left = 0;
    $right = count($ordenado) - 1;
    $contagem = 0;

    while ($left <= $right) {
        $contagem++;
        $meio = intdiv($left + $right, 2);

        if ($ordenado[$meio] === $alvo) {
            return $meio
        }

        if ($ordenado[$meio] < $alvo) {
            $left = $meio + 1;
        }

        if ($ordenado[$meio] > $alvo) {
            $right = $meio - 1;
        }
    }

    return -1;
}

var_dump(contem(range(1, 1_000_000), 999_999));
var_dump(buscaBinaria(range(1, 1_000_000), 999_999));
