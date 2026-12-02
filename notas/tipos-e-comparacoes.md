# 1.2 — Tipos, coerção e comparações em PHP

## Entrada → Transformação → Saída
Todo programa recebe dados (**entrada**), aplica operações e regras (**transformação**) e devolve um resultado (**saída**). Variáveis guardam esses valores em memória, e os **tipos** (`int`, `float`, `string`, `bool`, `null`) definem o que cada valor representa e quais operações fazem sentido nele.

Na web, quase toda entrada chega como `string`:
```php
$precoEntrada = "19.90";
$quantidadeEntrada = "3";
$cupomEntrada = "0";
```

Para fazer cálculos sem depender de conversão automática, usamos **type casting** (conversão **explícita** feita no código), como `(float) $precoEntrada` ou `(int) $quantidadeEntrada`.

## `==` vs `===` e *type juggling*
- **`===` (comparação estrita):** compara **valor e tipo**, sem converter nada. Ex.: `0 === "0"` e `"0" === false` resultam em `false`.
- **`==` (comparação frouxa):** faz **type juggling** (coerção de tipo — conversão **implícita/automática** feita pelo PHP) antes de comparar os valores.
  - **`bool` (ou `null`) vs outro tipo:** o PHP converte **ambos os lados para `bool`**. Por isso `"0" == false` é `true` (`(bool) "0"` é `false`) e `2 == true` é `true` (`(bool) 2` é `true`).
  - **Número vs string não-numérica (PHP 8+):** o PHP converte o **número para string** e compara como texto. Por isso `0 == ""` resulta em `false` (`"0" == ""`), diferente do PHP 7.

## `float` vs `int` para dinheiro
Computadores armazenam números em **binário (base 2)**, e `float` (padrão IEEE 754) não consegue representar exatamente certos números decimais (como `19.90` ou `0.1`). Isso gera resíduos de precisão — ex.: `(float) "19.90" * 3` resulta em `59.699999999999996`, quebrando comparações como `$total === 59.7`.

Para valores monetários, a solução com tipos básicos é usar **`int` em centavos** (exato dentro do limite de 64 bits): armazenar `1990`, calcular `1990 * 3 = 5970` e só **dividir por 100** na hora de exibir (`59,70`).
