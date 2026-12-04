/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";

// Suscripción al newsletter: crea el contacto en NETGROW y una oportunidad en el embudo de marketing,
// para que luego reciba las campañas de correo desde NETGROW.
const BASE    = process.env.CRM_API_URL     ?? "https://api-crm.goxt.io";
const TOKEN   = process.env.CRM_WIDGET_TOKEN ?? "";
const FLOW_ID = Number(process.env.CRM_NEWSLETTER_FLOW_ID ?? "70"); // "Campañas de MKT"

const authHeaders = () => ({ "Content-Type": "application/json", "x-access-token": TOKEN });

let cachedStageId: number | null = null;
let cachedEmailLabel: { labelId: number; optionId: number; optionName: string } | null = null;

async function loadConfig() {
  if (cachedStageId && cachedEmailLabel) return;
  const [flowRes, labelRes] = await Promise.all([
    fetch(`${BASE}/api/widget/flow/all`, { headers: authHeaders() }),
    fetch(`${BASE}/api/label/widget/key?key=person`, { headers: authHeaders() }),
  ]);
  if (!flowRes.ok) throw new Error("No se pudo obtener el pipeline");
  if (!labelRes.ok) throw new Error("No se pudo obtener los labels");

  const flows: any[] = (await flowRes.json()).flows ?? [];
  const flow = flows.find((f: any) => f.id === FLOW_ID);
  if (!flow) throw new Error(`Flow ${FLOW_ID} no encontrado`);
  const stages: any[] = flow.flow_stage ?? [];
  if (!stages.length) throw new Error("El pipeline no tiene etapas");
  cachedStageId = stages[0].id as number;

  const entities: any[] = (await labelRes.json()).labels ?? [];
  const labels = entities.flatMap((e: any) => (e.entity_label ?? []).map((el: any) => el.label));
  const emailLabel = labels.find((l: any) => l.key === "email");
  if (!emailLabel) throw new Error("Label 'email' no encontrado en workspace");
  const opts: any[] = emailLabel.options ?? [];
  const opt = opts.find((o: any) => o.option_status?.[0]?.is_active) ?? opts[0];
  if (!opt) throw new Error("Label 'email' sin opciones activas");
  cachedEmailLabel = { labelId: emailLabel.id, optionId: opt.id, optionName: opt.value };
}

export async function POST(req: NextRequest) {
  try {
    const { email, name, source } = await req.json();
    const mail = String(email ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      return NextResponse.json({ success: false, message: "Revisa tu correo." }, { status: 400 });
    }
    await loadConfig();

    const personRes = await fetch(`${BASE}/api/widget/person`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        name: String(name ?? "").trim() || mail,
        organization_id: null,
        origin: "widget",
        email: [{ id: cachedEmailLabel!.optionId, value: mail, option: cachedEmailLabel!.optionName, label_id: cachedEmailLabel!.labelId }],
        phone: [],
        charge: [],
        tag: [],
        person_contact_source: [],
      }),
    });
    if (!personRes.ok) throw new Error("Error al registrar contacto");
    const personId = (await personRes.json()).person?.id;
    if (!personId) throw new Error("No se recibió ID del contacto");

    const oppRes = await fetch(`${BASE}/api/widget/opportunity/widget`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify({
        name: `Newsletter: ${mail}`,
        flow_id: FLOW_ID,
        flow_stage_id: cachedStageId!,
        person_id: personId,
        organization_id: null,
        origin: "widget",
        notes: `Suscripción al newsletter de GOXT Venture Lab desde ${source || "la web"}. Acepta recibir novedades por correo.`,
      }),
    });
    if (!oppRes.ok) throw new Error("Error al registrar la suscripción");

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("[newsletter] Error:", error.message);
    return NextResponse.json({ success: false, message: "No pudimos suscribirte. Intenta de nuevo." }, { status: 500 });
  }
}
