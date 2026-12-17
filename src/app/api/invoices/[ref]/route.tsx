import React from "react";
import { NextResponse } from "next/server";
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from "@react-pdf/renderer";
import { SITE_INFO } from "@/lib/utils";

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: "Helvetica", fontSize: 10, color: "#1E1B18" },
  header: { borderBottomWidth: 2, borderBottomColor: "#6E1423", paddingBottom: 12, marginBottom: 18 },
  brand: { fontSize: 20, fontWeight: "bold", color: "#6E1423" },
  sub: { fontSize: 9, color: "#6B645C", marginTop: 3 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6, borderBottomWidth: 1, borderBottomColor: "#EDE6DB" },
  totalBox: { marginTop: 14, padding: 12, backgroundColor: "#FBF7F0", borderRadius: 4 },
});

export async function GET(
  req: Request,
  { params }: { params: Promise<{ ref: string }> }
) {
  const { ref } = await params;
  const { searchParams } = new URL(req.url);
  const yatraTitle = searchParams.get("title") || "Pilgrimage Package & Guided Yatra Seva";
  const customerName = searchParams.get("customer") || "Valued Pilgrim Family";
  const totalInr = Number(searchParams.get("total")) || 9998;
  const paidInr = Number(searchParams.get("paid")) || 3000;
  const gstInr = Math.round(totalInr * 0.05);
  const baseInr = Math.max(0, totalInr - gstInr);
  const balanceInr = Math.max(0, totalInr - paidInr);

  const doc = (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.brand}>DARSHAN WALA — TAX INVOICE</Text>
          <Text style={styles.sub}>
            {SITE_INFO.address} | Phone: {SITE_INFO.phoneDisplay} | {SITE_INFO.email}
          </Text>
        </View>

        <Text>Booking Reference: {ref}</Text>
        <Text>Pilgrim Name: {customerName}</Text>
        <Text>Issued Date: {new Date().toLocaleDateString("en-IN")}</Text>
        <Text>SAC Code: 998552 (Tour Operator Services)</Text>

        <View style={{ marginTop: 16 }}>
          <View style={styles.row}>
            <Text style={{ fontWeight: "bold" }}>Particulars</Text>
            <Text style={{ fontWeight: "bold" }}>Amount (INR)</Text>
          </View>
          <View style={styles.row}>
            <Text>{yatraTitle}</Text>
            <Text>₹{baseInr.toLocaleString("en-IN")}</Text>
          </View>
          <View style={styles.row}>
            <Text>GST (5%)</Text>
            <Text>₹{gstInr.toLocaleString("en-IN")}</Text>
          </View>
        </View>

        <View style={styles.totalBox}>
          <Text style={{ fontSize: 12, fontWeight: "bold", color: "#6E1423" }}>
            Invoice Total: ₹{totalInr.toLocaleString("en-IN")} (Paid: ₹{paidInr.toLocaleString("en-IN")} | Balance: ₹{balanceInr.toLocaleString("en-IN")})
          </Text>
        </View>

        <Text style={{ marginTop: 24, fontSize: 9, color: "#6B645C" }}>
          This is a computer-generated GST invoice from Darshan Wala, Pune. Har Yatra, Shraddha Se.
        </Text>
      </Page>
    </Document>
  );

  const buffer = await renderToBuffer(doc);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="invoice-${ref}.pdf"`,
    },
  });
}
