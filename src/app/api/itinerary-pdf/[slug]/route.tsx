import React from "react";
import { NextResponse } from "next/server";
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from "@react-pdf/renderer";
import { getPackageBySlug } from "@/data/packages";
import { formatINR, SITE_INFO } from "@/lib/utils";

const styles = StyleSheet.create({
  page: { padding: 36, fontFamily: "Helvetica", fontSize: 10, color: "#1E1B18" },
  header: { borderBottomWidth: 2, borderBottomColor: "#C9A24B", paddingBottom: 12, marginBottom: 16 },
  brand: { fontSize: 20, fontWeight: "bold", color: "#6E1423" },
  tagline: { fontSize: 9, color: "#C9A24B", marginTop: 2 },
  title: { fontSize: 18, fontWeight: "bold", color: "#6E1423", marginTop: 10 },
  meta: { fontSize: 10, color: "#6B645C", marginTop: 4 },
  sectionTitle: { fontSize: 12, fontWeight: "bold", color: "#6E1423", marginTop: 14, marginBottom: 6 },
  dayBox: { padding: 8, marginBottom: 6, backgroundColor: "#FBF7F0", borderRadius: 4 },
  dayTitle: { fontSize: 10, fontWeight: "bold", color: "#1E1B18" },
  dayDesc: { fontSize: 9, color: "#6B645C", marginTop: 2 },
  footer: { marginTop: 20, borderTopWidth: 1, borderTopColor: "#EDE6DB", paddingTop: 8, fontSize: 9, color: "#6B645C" },
});

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    return NextResponse.json({ error: "Yatra not found" }, { status: 404 });
  }

  const doc = (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>DARSHAN WALA · PUNE</Text>
          <Text style={styles.tagline}>HAR YATRA, SHRADDHA SE · {SITE_INFO.phoneDisplay}</Text>
          <Text style={styles.title}>{pkg.title} ({pkg.durationLabel})</Text>
          <Text style={styles.meta}>
            Code: {pkg.code} | Route: {pkg.routeLine} | Starting from {formatINR(pkg.basePrice)} / person
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Yatra Overview</Text>
        <Text>{pkg.overview}</Text>

        <Text style={styles.sectionTitle}>Day-Wise Sacred Itinerary</Text>
        {pkg.itinerary.map((d) => (
          <View key={d.dayNumber} style={styles.dayBox}>
            <Text style={styles.dayTitle}>Day {d.dayNumber}: {d.title}</Text>
            <Text style={styles.dayDesc}>{d.description}</Text>
            <Text style={styles.dayDesc}>Meals: {d.meals} | Stay: {d.stay}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Inclusions</Text>
        {pkg.inclusions.map((inc) => (
          <Text key={inc}>• {inc}</Text>
        ))}

        <View style={styles.footer}>
          <Text>
            Darshan Wala · Contact {SITE_INFO.owner}: {SITE_INFO.phoneDisplay} | {SITE_INFO.email} | {SITE_INFO.address}
          </Text>
        </View>
      </Page>
    </Document>
  );

  const buffer = await renderToBuffer(doc);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${pkg.slug}-itinerary.pdf"`,
    },
  });
}
