# ara1689 — Laboratorio de Semiconductores

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> De los átomos dopantes a los números listos para el dispositivo.

## Qué hace

Laboratorio de Semiconductores: laboratorio de dopaje, diodos y transistores: conductividad y resistividad desde dopaje y movilidad, clase de dopaje por muestra, equilibrio n/p. Trilingual interface (English default, Português, Español) with saved preference, dark premium UI (silicon wafer grid, accent #34d399), local-first on `127.0.0.1:16890`, standard library only (TypeScript), zero dependencies.

## Salida real de la demostración

```bash
./bin/ara1689 demo
./bin/ara1689 analyze exemplo/exemplo.json
```

```json
{
  "agent": "ara1689",
  "count": 4,
  "score": 94,
  "n_type": 2,
  "p_type": 2,
  "avg_log10_doping": 16.98,
  "items": [
    {
      "name": "Wafer A",
      "type": "n",
      "doping_cm3": 10000000000000000,
      "mobility_cm2_vs": 1200,
      "conductivity_s_cm": 1.9224,
      "resistivity_ohm_cm": 0.520183,
      "doping_class": "moderate"
    },
    {
      "name": "Wafer B",
      "type": "p",
      "doping_cm3": 500000000000000000,
      "mobility_cm2_vs": 350,
      "conductivity_s_cm": 28.035,
      "resistivity_ohm_cm": 0.03567,
      "doping_class": "heavy"
    },
    {
      "name": "Wafer C",
      "type": "n",
      "doping_cm3": 20000000000000000000,
      "mobility_cm2_vs": 90,
      "conductivity_s_cm": 288.36,
      "resistivity_ohm_cm": 0.003468,
      "doping_class": "degenerate"
    },
    {
      "name": "Wafer D",
      "type": "p",
      "doping_cm3": 800000000000000,
      "mobility_cm2_vs": 450,
      "conductivity_s_cm": 0.057672,
      "resistivity_ohm_cm": 17.339437,
      "doping_class": "light"
    }
  ],
  "metrics": [
    {
      "label": "samples",
      "value": 4
    },
    {
      "label": "n-type",
      "value": 2
    },
    {
      "label": "p-type",
      "value": 2
    },
    {
      "label": "avg log10 doping",
      "value": 16.98
    },
    {
      "label": "score",
      "value": 94
    }
  ],
  "notes": [
    "conductivity = q * doping * mobility (S/cm); resistivity = 1/conductivity"
  ]
}
```

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```bash
./bin/ara1689 serve   # http://127.0.0.1:16890
./bin/ara1689 --version
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1689","porta":16890}`
- `GET /api/demo` → demo input + result
- `POST /api/analyze` → JSON input (see `exemplo/exemplo.json`) → result JSON

## Pruebas

`make check` runs the test suite (including EN/PT/ES dictionary parity and README links), regenerates the chart and diffs it byte-for-byte, and runs demo + analyze on the example. Offline and deterministic.

## Privacidad

Binds only to `127.0.0.1:16890`. No external network, CDN, accounts or telemetry; your JSON never leaves your machine.

## Límites honestos

Herramienta local educativa/organizativa con datos ficticios deterministas (fecha de referencia 2026-12-18). No sustituye orientación profesional, de laboratorio, académica u oficial; verifica entradas y conclusiones de forma independiente. Sin red externa, cuentas ni telemetría.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
