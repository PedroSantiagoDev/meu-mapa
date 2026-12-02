<?php

var_dump(2 == true);
var_dump(0 == "");
var_dump("" == false);
var_dump("0" == false);
var_dump("0" === false);
var_dump(0 === "0");

$precoEntrada = "19.90";
$quantidadeEntrada = "3";
$cupomEntrada = "0";

$total = (float) $precoEntrada * (int) $quantidadeEntrada;
$temCupom = $cupomEntrada !== "0";

var_dump($total);
var_dump($total === 59.7);
printf("tem cupom: %s\n", $temCupom ? "sim" : "não");
var_dump(get_debug_type($total));
