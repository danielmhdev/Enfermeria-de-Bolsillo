// Fórmulas de la calculadora (R02).
export class CalculadoraClinica {
  // Gotas por ml de los equipos de gotero: 20 (macrogotero) y 60 (microgotero).
  static readonly FACTORES_GOTEO = [20, 60];

  static dosisPorPeso(pesoKg: number, dosisMgKg: number): number {
    if (pesoKg <= 0 || dosisMgKg <= 0) {
      throw new Error("El peso y la dosis deben ser mayores que 0.");
    }
    return pesoKg * dosisMgKg;
  }

  static concentracion(cantidadMg: number, volumenMl: number): number {
    if (cantidadMg <= 0 || volumenMl <= 0) {
      throw new Error("La cantidad y el volumen deben ser mayores que 0.");
    }
    return cantidadMg / volumenMl;
  }

  static ritmoMlPorHora(volumenMl: number, tiempoH: number): number {
    if (volumenMl <= 0 || tiempoH <= 0) {
      throw new Error("El volumen y el tiempo deben ser mayores que 0.");
    }
    return volumenMl / tiempoH;
  }

  // Gotero sin bomba: (volumen x factor de goteo) / minutos = gotas/min.
  static ritmoGotasPorMin(
    volumenMl: number,
    tiempoH: number,
    factorGoteo: number,
  ): number {
    if (volumenMl <= 0 || tiempoH <= 0) {
      throw new Error("El volumen y el tiempo deben ser mayores que 0.");
    }
    if (!CalculadoraClinica.FACTORES_GOTEO.includes(factorGoteo)) {
      throw new Error("El factor de goteo debe ser 20 o 60.");
    }
    const minutos = tiempoH * 60;
    // No se pueden contar fracciones de gota.
    return Math.round((volumenMl * factorGoteo) / minutos);
  }
}
