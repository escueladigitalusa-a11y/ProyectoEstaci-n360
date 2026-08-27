"use client";

import { useMemo, useState } from "react";
import {
  Leaf,
  Calculator,
  Route,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Store,
  Landmark,
  Trees,
  Users,
  ChevronDown,
} from "lucide-react";
const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
const nav = [
  ["resumen", "Resumen"],
  ["propuesta", "Propuesta"],
  ["alianza", "Alianza"],
  ["inversion", "Inversión"],
  ["equipo", "Equipo"],
  ["finanzas", "Finanzas"],
  ["ruta", "Implementación"],
];
function Title({ n, t, p }: { n: string; t: string; p: string }) {
  return (
    <div className="title">
      <span>{n}</span>
      <h2>{t}</h2>
      <p>{p}</p>
    </div>
  );
}
function Table({ h, r }: { h: string[]; r: string[][] }) {
  return (
    <div className="table">
      <table>
        <thead>
          <tr>
            {h.map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {r.map((a, i) => (
            <tr key={i}>
              {a.map((x, j) => (
                <td key={j}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function Drop({
  t,
  children,
  open = false,
}: {
  t: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open}>
      <summary>
        {t}
        <ChevronDown size={18} />
      </summary>
      <div className="drop">{children}</div>
    </details>
  );
}
export default function EcotiendasApp() {
  const [canon, setCanon] = useState(250),
    [fee, setFee] = useState(50),
    [sales, setSales] = useState(1450),
    [net, setNet] = useState(30),
    [share, setShare] = useState(20),
    [occupied, setOccupied] = useState(6),
    [opex, setOpex] = useState(3300),
    [other, setOther] = useState(0),
    [months, setMonths] = useState(12),
    [monthlyGrowth, setMonthlyGrowth] = useState(2);
  const c = useMemo(() => {
    const estimatedCost = net > -100 ? sales / (1 + net / 100) : 0,
      storeProfit = sales - estimatedCost,
      stationParticipation = storeProfit * (share / 100),
      unit = canon + fee + stationParticipation,
      revenue = unit * occupied + other,
      flow = revenue - opex,
      be = unit > 0 ? Math.ceil(Math.max(0, opex - other) / unit) : Infinity;
    return {
      unit,
      estimatedCost,
      storeProfit,
      stationParticipation,
      revenue,
      flow,
      be,
      annual: flow * 12,
      margin: revenue ? (flow / revenue) * 100 : 0,
    };
  }, [canon, fee, sales, net, share, occupied, opex, other]);
  const monthly = useMemo(() => {
    let accumulated = 0;
    return Array.from({ length: months }, (_, i) => {
      const stores = Math.min(50, occupied + i * monthlyGrowth),
        revenue = c.unit * stores + other,
        result = revenue - opex;
      accumulated += result;
      return { month: i + 1, stores, revenue, result, accumulated };
    });
  }, [months, occupied, monthlyGrowth, c.unit, other, opex]);
  const period = useMemo(() => {
    const totalRevenue = monthly.reduce((a, x) => a + x.revenue, 0),
      totalResult = monthly.reduce((a, x) => a + x.result, 0),
      avgStores = monthly.length
        ? monthly.reduce((a, x) => a + x.stores, 0) / monthly.length
        : 0;
    return {
      totalRevenue,
      totalResult,
      avgStores,
      avgResult: monthly.length ? totalResult / monthly.length : 0,
    };
  }, [monthly]);
  const reset = () => {
    setCanon(250);
    setFee(50);
    setSales(1450);
    setNet(30);
    setShare(20);
    setOccupied(6);
    setOpex(3300);
    setOther(0);
    setMonths(12);
    setMonthlyGrowth(2);
  };
  const field = (l: string, v: number, s: (n: number) => void, u = "USD") => (
    <label>
      <span>{l}</span>
      <div>
        <input type="number" value={v} onChange={(e) => s(+e.target.value)} />
        <small>{u}</small>
      </div>
    </label>
  );
  return (
    <main>
      <header>
        <a className="brand" href="#inicio">
          <i>
            <Leaf />
          </i>
          ECOTIENDAS <b>ESTACIÓN 360</b>
        </a>
        <nav>
          {nav.map(([id, l]) => (
            <a href={`#${id}`} key={id}>
              {l}
            </a>
          ))}
        </nav>
        <a
          className="pdf-download"
          href="https://estacion-360-cowork-ecotiendas.business996521.chatgpt.site/EcoTiendas_Plan_Interactivo.pdf"
          download
        >
          <Download />
          PDF
        </a>
      </header>
      <section id="inicio" className="hero">
        <div>
          <div className="tags">
            <span>Alianza público-privada</span>
            <span>Agosto 2026</span>
          </div>
          <h1>
            Naturaleza que se convierte en <em>oportunidad.</em>
          </h1>
          <p>
            Plan de negocio, implementación y modelo financiero para activar el
            Museo del Transporte Guillermo José Schael mediante un corredor
            comercial ecosostenible.
          </p>
          <div className="actions">
            <a href="#finanzas">
              Explorar proyección <Calculator />
            </a>
            <a href="#ruta">
              Ver implementación <Route />
            </a>
          </div>
        </div>
        <div className="visual">
          <div className="core">
            <Leaf />
            <strong>6</strong>
            <span>tiendas piloto</span>
          </div>
          <div className="orb a">
            <Landmark />
            Museo
          </div>
          <div className="orb b">
            <Store />
            Marcas
          </div>
          <div className="orb d">
            <Trees />
            Visitantes
          </div>
        </div>
      </section>
      <aside className="note">
        <AlertTriangle />
        <div>
          <b>Naturaleza del documento</b>
          <p>
            Propuesta conceptual y financiera preliminar. Cifras en USD
            constantes de agosto de 2026; deben confirmarse con cotizaciones,
            levantamiento técnico, permisos y negociación del convenio.
          </p>
        </div>
      </aside>

      <section id="resumen" className="section soft">
        <Title
          n="01 · Lectura ejecutiva"
          t="La decisión, primero"
          p="Una síntesis visual para comprender viabilidad, escala y condición de avance."
        />
        <div className="decision">
          <article>
            <span>Decisión recomendada</span>
            <h3>6 semanas de factibilidad</h3>
            <p>
              Si supera las puertas de salida, ejecutar una prueba piloto de{" "}
              <b>6 tiendas</b> con inversión total máxima de <b>$30.000</b>.
              Ampliar solo con evidencia de demanda, cobranza, satisfacción y
              viabilidad.
            </p>
            <footer>
              <CheckCircle2 />
              Contratos o reservas confirmadas antes de construir
            </footer>
          </article>
          <div className="metrics">
            <div>
              <small>Inversión máxima total</small>
              <b>$30K</b>
              <span>6 tiendas piloto</span>
            </div>
            <div>
              <small>Duración de factibilidad</small>
              <b>6</b>
              <span>semanas</span>
            </div>
            <div>
              <small>Meta de cobranza</small>
              <b>≥95%</b>
              <span>mensual</span>
            </div>
            <div>
              <small>Decisión de expansión</small>
              <b>Mes 6</b>
              <span>con evidencia</span>
            </div>
          </div>
        </div>
      </section>

      <section id="propuesta" className="section">
        <Title
          n="02 · Infografía de propuesta de valor"
          t="Un proyecto, cuatro beneficiarios"
          p="Estación 360 desarrolla y administra; los actores públicos conservan sus competencias institucionales, patrimoniales y ambientales."
        />
        <div className="cards">
          {[
            [
              Store,
              "Emprendimientos",
              "Menor inversión de entrada, tráfico compartido, ubicación diferenciada, promoción centralizada y formatos permanentes, temporales o pop-up.",
            ],
            [
              Landmark,
              "Museo y Ministerio",
              "Activación ordenada, recurrencia de visitantes, ingreso o participación económica, programación ambiental y reportes.",
            ],
            [
              Users,
              "Visitantes",
              "Oferta curada, experiencia segura al aire libre, actividades familiares, educación ambiental y consumo responsable.",
            ],
            [
              Leaf,
              "EcoTiendas 360",
              "Ingresos recurrentes por alquiler, administración y participación variable; plataforma comercial escalable.",
            ],
          ].map(([Icon, t, p]: any) => (
            <article key={t}>
              <i>
                <Icon />
              </i>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
        <div className="objectives">
          <h3>Objetivos medibles</h3>
          <div>
            {[
              ["5 de 6", "ocupadas en 90 días"],
              ["≥95%", "cobranza"],
              ["<5%", "morosidad"],
              ["≥80%", "satisfacción"],
              ["Mes 6", "decisión con evidencia"],
            ].map((x) => (
              <article key={x[1]}>
                <b>{x[0]}</b>
                <span>{x[1]}</span>
              </article>
            ))}
          </div>
          <p>
            Reportes mensuales de operación, finanzas, visitantes, empleo e
            impacto ambiental.
          </p>
        </div>
        <Title
          n="03 · Esquema comercial"
          t="Oferta curada, ingresos diversificados"
          p="Rubros compatibles con la misión del Museo y tres fuentes de ingreso auditables."
        />
        <div className="market">
          <div>
            {[
              "Alimentos y bebidas responsables, sujetos a permisos sanitarios",
              "Reutilizables, reciclados y economía circular",
              "Cosmética natural y bienestar verificable",
              "Moda responsable, artesanía y diseño local",
              "Movilidad sostenible y tecnología ambiental",
              "Libros, juegos y productos educativos",
              "Marcas temporales, temporadas, lanzamientos y eventos",
            ].map((x, i) => (
              <p key={x}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {x}
              </p>
            ))}
          </div>
          <aside>
            <small>Fuentes de ingreso</small>
            <h3>Canon mensual</h3>
            <p>Alquiler por ecotienda.</p>
            <h3>Cuota administrativa</h3>
            <p>Servicios comunes.</p>
            <h3>Participación variable</h3>
            <p>
              20% de la ganancia verificable. El margen de 30% ya está incluido
              en la venta: primero se obtiene el costo dividiendo la venta entre
              1,30; luego se calcula la ganancia y sobre ella se aplica el 20%.
            </p>
          </aside>
        </div>
      </section>

      <section id="alianza" className="section dark">
        <Title
          n="04 · Organigrama funcional"
          t="Gobierno claro, responsabilidades visibles"
          p="Una estructura simple evita duplicidades y protege el patrimonio, la operación y la rendición de cuentas."
        />
        <div className="orgtop">
          <Landmark />
          <b>Mesa de gobierno</b>
          <span>Ministerio + Museo + Estación 360</span>
        </div>
        <div className="org">
          {[
            [
              "Ministerio / ente competente",
              "Marco institucional, lineamientos ambientales, autorizaciones y supervisión.",
            ],
            [
              "Museo del Transporte",
              "Área, accesos, horarios, integración cultural y reglas patrimoniales.",
            ],
            [
              "Estación 360",
              "Presupuesto, contratos, cobro, operación, mantenimiento, promoción y reportes.",
            ],
            [
              "Arrendatarios",
              "Pagos, permisos, inventario, personal, higiene y cumplimiento.",
            ],
            [
              "Proveedores",
              "Arquitectura, obra, seguridad, limpieza, tecnología y mantenimiento.",
            ],
          ].map((x) => (
            <article key={x[0]}>
              <h3>{x[0]}</h3>
              <p>{x[1]}</p>
            </article>
          ))}
        </div>
        <Drop t="Jornada operativa · Ver flujo" open>
          <div className="flow">
            {[
              [
                "Apertura",
                "Inspección, limpieza, iluminación, seguridad y novedades.",
              ],
              [
                "Operación",
                "Horarios, arrendatarios, visitantes, incidencias y residuos.",
              ],
              ["Cierre", "Apagado, revisión de unidades y reporte."],
              [
                "Ciclo mensual",
                "Facturación, cobro, conciliación, mantenimiento e indicadores.",
              ],
            ].map((x, i) => (
              <article key={x[0]}>
                <i>{i + 1}</i>
                <div>
                  <b>{x[0]}</b>
                  <p>{x[1]}</p>
                </div>
              </article>
            ))}
          </div>
        </Drop>
      </section>

      <section id="inversion" className="section soft">
        <Title
          n="05 · Inversión de la prueba piloto"
          t="Un solo monto máximo, seis tiendas"
          p="Las categorías se mantienen como parte del alcance técnico, pero sin asignar precios individuales hasta contar con cotizaciones formales."
        />
        <div className="investment-total">
          <span>Inversión total máxima</span>
          <b>$30.000</b>
          <p>
            Prueba piloto completa de <strong>6 tiendas</strong>
          </p>
        </div>
        <div className="scope-grid">
          {[
            "Estudios, levantamiento, anteproyecto y permisos",
            "Diseño, fabricación e instalación de 6 tiendas",
            "Electricidad, drenaje e iluminación común",
            "Seguridad, cámaras, extintores y señalización",
            "Mobiliario común, paisajismo y manejo de residuos",
            "Sistema administrativo y canales digitales",
            "Lanzamiento y captación de arrendatarios",
            "Reclutamiento y capacitación inicial",
            "Capital de trabajo inicial",
            "Contingencia",
          ].map((x) => (
            <span key={x}>
              <CheckCircle2 />
              {x}
            </span>
          ))}
        </div>
        <p className="caption">
          El monto funciona como tope global preliminar. La distribución interna
          se definirá después de comparar al menos tres cotizaciones con el
          mismo alcance.
        </p>
      </section>

      <section id="equipo" className="section">
        <Title
          n="06 · Organigrama de contratación"
          t="El equipo crece con la ocupación"
          p="Durante el piloto, las funciones estratégicas son compartidas con Estación 360; la supervisión sí requiere presencia operativa."
        />
        <div className="team">
          {[
            [
              "Dirección",
              "Convenio, presupuesto, riesgos e indicadores",
              "$600 → $1.100",
            ],
            [
              "Administración y cobranza",
              "Contratos, facturas, conciliación y reportes",
              "$350 → $500",
            ],
            [
              "Comercial",
              "Prospección, selección, ocupación y renovaciones",
              "$300 → $500",
            ],
            [
              "Supervisor de sede",
              "Apertura, normas, incidencias y calidad",
              "$400 → $350",
            ],
            [
              "Marketing y comunidad",
              "Contenido, campañas, agenda y tráfico",
              "$350 → $500",
            ],
            [
              "Servicios coordinados",
              "Seguridad, limpieza y mantenimiento",
              "Según alcance",
            ],
          ].map((x) => (
            <article key={x[0]}>
              <h3>{x[0]}</h3>
              <p>{x[1]}</p>
              <b>{x[2]}</b>
            </article>
          ))}
        </div>
        <Table
          h={["Momento", "Asignación", "Disparador"]}
          r={[
            [
              "Factibilidad",
              "Director + asesoría técnica, jurídica y financiera",
              "Aprobación del estudio",
            ],
            [
              "Preapertura",
              "Administrador parcial + comercial + marketing",
              "Anteproyecto autorizado",
            ],
            [
              "30 días antes",
              "Supervisor + servicios coordinados",
              "4 reservas pagadas",
            ],
            ["10 ocupados", "Administrador completo", "Volumen de facturas"],
            [
              "14–15 ocupados",
              "Comercial completo + refuerzo",
              "Equilibrio aproximado",
            ],
            [
              "24 ocupados",
              "Equipo de escala + segundo turno",
              "80% y flujo sostenido",
            ],
          ]}
        />
        <p className="caption">
          Nómina referencial: $2.000/mes piloto y $2.950/mes a escala, sin
          cargas laborales, bonos, uniformes ni reemplazos. Validar modalidad
          contractual.
        </p>
      </section>

      <section id="finanzas" className="section finance">
        <Title
          n="07 · Proyección interactiva"
          t="Calcula desde el piloto hasta 50 tiendas"
          p="Modifica la cantidad de tiendas y los supuestos económicos para proyectar automáticamente los resultados mensuales y anuales."
        />
        <div className="calculator">
          <div className="controls">
            <div className="controlhead">
              <h3>Datos editables</h3>
              <button onClick={reset}>
                <RotateCcw />
                Restablecer
              </button>
            </div>
            <div className="fields">
              {field("Canon por tienda", canon, setCanon)}
              {field("Administración por tienda", fee, setFee)}
              {field("Ventas estimadas por tienda", sales, setSales)}
              {field("Margen incluido en la venta", net, setNet, "%")}
              {field("Participación de Estación 360", share, setShare, "%")}
              {field(
                "Tiendas operativas",
                occupied,
                (n) => setOccupied(Math.min(50, Math.max(0, Math.round(n)))),
                "máx. 50",
              )}
              {field("Gastos operativos mensuales", opex, setOpex)}
              {field("Otros ingresos mensuales", other, setOther)}
            </div>
            <label className="slider">
              <span>
                Tiendas operativas: <b>{occupied}/50</b>
              </span>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={occupied}
                onChange={(e) => setOccupied(+e.target.value)}
              />
              <small>
                Prueba piloto: 6 tiendas · Proyección máxima: 50 tiendas
              </small>
            </label>
            <aside>
              <b>¿Qué calcula la participación?</b>
              <p>
                Fórmula: costo = venta ÷ (1 + margen). La ganancia es la
                diferencia entre la venta y ese costo; Estación 360 recibe el
                porcentaje acordado únicamente sobre esa ganancia.
              </p>
            </aside>
          </div>
          <div className="results">
            <span>Resultado operativo mensual · {occupied} tiendas</span>
            <strong className={c.flow < 0 ? "negative" : ""}>
              {money(c.flow)}
            </strong>
            <small>{c.margin.toFixed(1)}% de margen operativo</small>
            <div>
              {[
                ["Costo estimado por tienda", money(c.estimatedCost)],
                ["Ganancia por tienda", money(c.storeProfit)],
                [`${share}% para Estación 360`, money(c.stationParticipation)],
                ["Ingreso por tienda", money(c.unit)],
                ["Ingreso mensual total", money(c.revenue)],
                ["Gastos mensuales", money(opex)],
                [
                  "Tiendas necesarias para cubrir gastos",
                  Number.isFinite(c.be)
                    ? c.be <= 50
                      ? `${c.be} tiendas`
                      : "Más de 50 tiendas"
                    : "No calculable",
                ],
                ["Resultado anual estimado", money(c.annual)],
              ].map((x) => (
                <article key={x[0]}>
                  <span>{x[0]}</span>
                  <b>{x[1]}</b>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section monthly-section">
        <Title n="07.1 · Ejercicio de operatividad promedio" t="Observa la evolución mes a mes" p="El ejercicio parte de la cantidad de tiendas seleccionada arriba y suma nuevas tiendas mensualmente hasta alcanzar un máximo de 50." />
        <div className="monthly-controls">
          {field("Meses a proyectar", months, (n) => setMonths(Math.min(24, Math.max(1, Math.round(n)))), "máx. 24")}
          {field("Nuevas tiendas por mes", monthlyGrowth, (n) => setMonthlyGrowth(Math.min(10, Math.max(0, Math.round(n)))), "máx. 10")}
        </div>
        <div className="period-metrics">
          {[
            ["Tiendas operativas promedio", period.avgStores.toFixed(1)],
            ["Ingresos del período", money(period.totalRevenue)],
            ["Resultado mensual promedio", money(period.avgResult)],
            ["Resultado acumulado", money(period.totalResult)],
          ].map((x) => <article key={x[0]}><span>{x[0]}</span><b>{x[1]}</b></article>)}
        </div>
        <div className="table monthly-table">
          <table>
            <thead><tr><th>Mes</th><th>Tiendas operativas</th><th>Ingreso mensual</th><th>Gastos mensuales</th><th>Resultado mensual</th><th>Resultado acumulado</th></tr></thead>
            <tbody>
              {monthly.map((x) => <tr key={x.month}><td>Mes {x.month}</td><td>{x.stores}</td><td>{money(x.revenue)}</td><td>{money(opex)}</td><td className={x.result < 0 ? "loss" : ""}>{money(x.result)}</td><td className={x.accumulated < 0 ? "loss" : ""}>{money(x.accumulated)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="caption">Ejercicio referencial: mantiene constantes el ingreso por tienda, los gastos operativos y otros ingresos definidos en la calculadora. Ajusta esos valores arriba para probar otra estructura.</p>
      </section>

      <section id="ruta" className="section dark">
        <Title
          n="08 · Timeline interactivo"
          t="20 semanas para abrir. 6 meses para decidir."
          p="Cada fase concluye con una puerta de decisión verificable."
        />
        <div className="timeline">
          {[
            [
              "01",
              "Sem. 1–2",
              "Alineación",
              "Mesa técnica, área, responsables y datos",
              "Acta de inicio",
            ],
            [
              "02",
              "Sem. 3–6",
              "Factibilidad",
              "Mercado, jurídico, ambiental, patrimonial y financiero",
              "Viable / no viable",
            ],
            [
              "03",
              "Sem. 7–10",
              "Diseño y contratación",
              "Anteproyecto, cotizaciones, permisos y convenio",
              "Presupuesto cerrado",
            ],
            [
              "04",
              "Sem. 9–12",
              "Preventa",
              "Convocatoria, evaluación, reservas y contratos",
              "Reservas confirmadas",
            ],
            [
              "05",
              "Sem. 11–16",
              "Construcción",
              "Fabricación, instalaciones, seguridad y pruebas",
              "6 tiendas",
            ],
            [
              "06",
              "Sem. 15–18",
              "Preapertura",
              "Personal, manuales, sistema y capacitación",
              "Checklist",
            ],
            [
              "07",
              "Sem. 19–20",
              "Lanzamiento",
              "Apertura, evento, medición y soporte",
              "Operación activa",
            ],
            [
              "08",
              "Meses 2–6",
              "Validación",
              "Cobranza, visitas, satisfacción y demanda",
              "Escalar o detener",
            ],
          ].map((x) => (
            <article key={x[0]}>
              <b>{x[0]}</b>
              <small>{x[1]}</small>
              <h3>{x[2]}</h3>
              <p>{x[3]}</p>
              <span>{x[4]}</span>
            </article>
          ))}
        </div>
        <h3 className="sub">Primeros 90 días</h3>
        <div className="days">
          {[
            [
              "01—30",
              "Estabilizar horarios, incidencias, cobranza y experiencia; registrar línea base.",
            ],
            [
              "31—60",
              "Ajustar mezcla, agenda, señalización, campañas y conciliación.",
            ],
            [
              "61—90",
              "Medir, renovar o sustituir ocupantes y preparar expansión.",
            ],
          ].map((x) => (
            <article key={x[0]}>
              <b>{x[0]}</b>
              <p>{x[1]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section final">
        <div>
          <span>09 · Conclusión</span>
          <h2>La prueba piloto permite construir el proyecto con evidencia.</h2>
          <p>
            Las seis tiendas validarán demanda, contratos, mezcla comercial y
            experiencia. Los resultados de la operación permitirán decidir si se
            mantiene, se ajusta o se amplía el corredor.
          </p>
        </div>
        <aside>
          <h3>Puertas antes de invertir</h3>
          {[
            ["Área", "Plano y compatibilidad confirmados"],
            ["Demanda", "Marcas interesadas y reservas"],
            ["Obra", "3 cotizaciones dentro del tope"],
            ["Convenio", "Aportes, propiedad, ingresos y salida"],
            ["Operación", "Seguros, seguridad y permisos"],
            ["Escala", "Ocupación, cobranza, satisfacción y margen"],
          ].map((x) => (
            <article key={x[0]}>
              <CheckCircle2 />
              <div>
                <b>{x[0]}</b>
                <span>{x[1]}</span>
              </div>
            </article>
          ))}
        </aside>
      </section>
      <footer className="pagefooter">
        <div className="brand">
          <i>
            <Leaf />
          </i>
          ECOTIENDAS <b>ESTACIÓN 360</b>
        </div>
        <p>
          Museo del Transporte Guillermo José Schael · Sector Agua de Maíz, Los
          Dos Caminos, Caracas
        </p>
        <small>
          Referencia territorial aproximada: 25.000 m²; confirmar
          documentalmente. La capacidad final depende del levantamiento
          aprobado.
        </small>
      </footer>
    </main>
  );
}
