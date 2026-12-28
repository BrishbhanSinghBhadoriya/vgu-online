import { getDb } from "../../../lib/mongo";
import { courses } from "../../data";

export async function POST(req) {
  const d = await req.json().catch(() => null);

  const name   = String(d?.name   ?? "").trim();
  const phone  = String(d?.phone  ?? "").trim();
  const email  = String(d?.email  ?? "").trim();
  const course = String(d?.course ?? "").trim();
  const state  = String(d?.state  ?? "").trim();

  if (name.length < 2)
    return Response.json({ error: "Please enter your full name." }, { status: 400 });
  if (!/^[6-9]\d{9}$/.test(phone))
    return Response.json({ error: "Please enter a valid 10 digit mobile number." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  if (!courses.some((c) => c.code === course))
    return Response.json({ error: "Please select a valid course." }, { status: 400 });

  try {
    const db = await getDb();
    const enquiries = db.collection("enquiries");
    await enquiries.createIndex({ createdAt: -1 });

    const doc = {
      name,
      phone,
      email,
      course,
      state: state || "Not specified",
      consent: true,
      status: "new",
      source: "vgu-online website",
      createdAt: new Date(),
    };
    const { insertedId } = await enquiries.insertOne(doc);

    return Response.json({ ok: true, id: insertedId }, { status: 201 });
  } catch (err) {
    console.error("Enquiry save failed:", err?.message);
    return Response.json({ error: "Could not save your enquiry. Please try again." }, { status: 500 });
  }
}
