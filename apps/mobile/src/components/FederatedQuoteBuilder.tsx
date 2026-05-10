import { useMemo, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const initialForm = {
  projectName: "Spring Landing Page",
  quantity: "3",
  unitPrice: "420",
  discount: "10",
};

function parseCurrency(value: string) {
  const parsed = Number(value.replace(/[^\d.-]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function FederatedQuoteBuilder() {
  const [projectName, setProjectName] = useState(initialForm.projectName);
  const [quantity, setQuantity] = useState(initialForm.quantity);
  const [unitPrice, setUnitPrice] = useState(initialForm.unitPrice);
  const [discount, setDiscount] = useState(initialForm.discount);

  const totals = useMemo(() => {
    const normalizedQuantity = Math.max(parseCurrency(quantity), 0);
    const normalizedUnitPrice = Math.max(parseCurrency(unitPrice), 0);
    const normalizedDiscount = Math.min(Math.max(parseCurrency(discount), 0), 100);
    const subtotal = normalizedQuantity * normalizedUnitPrice;
    const savings = subtotal * (normalizedDiscount / 100);
    const total = subtotal - savings;

    return {
      normalizedDiscount,
      normalizedQuantity,
      normalizedUnitPrice,
      savings,
      subtotal,
      total,
    };
  }, [discount, quantity, unitPrice]);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>Federated input/output</Text>
          <Text style={styles.heading}>{projectName || "Untitled quote"}</Text>
        </View>
        <Pressable
          onPress={() => {
            setProjectName(initialForm.projectName);
            setQuantity(initialForm.quantity);
            setUnitPrice(initialForm.unitPrice);
            setDiscount(initialForm.discount);
          }}
          style={styles.resetButton}
        >
          <Text style={styles.resetLabel}>Reset</Text>
        </Pressable>
      </View>

      <View style={styles.fields}>
        <Field label="Project name" value={projectName} onChangeText={setProjectName} />
        <Field keyboardType="numeric" label="Quantity" value={quantity} onChangeText={setQuantity} />
        <Field keyboardType="numeric" label="Unit price" value={unitPrice} onChangeText={setUnitPrice} />
        <Field keyboardType="numeric" label="Discount %" value={discount} onChangeText={setDiscount} />
      </View>

      <View style={styles.outputGrid}>
        <Metric label="Subtotal" value={formatCurrency(totals.subtotal)} />
        <Metric label="Savings" value={formatCurrency(totals.savings)} />
        <Metric label="Total" value={formatCurrency(totals.total)} strong />
        <Metric label="Applied discount" value={`${totals.normalizedDiscount.toFixed(0)}%`} />
      </View>
    </View>
  );
}

function Field({
  keyboardType,
  label,
  onChangeText,
  value,
}: {
  keyboardType?: "default" | "numeric";
  label: string;
  onChangeText: (value: string) => void;
  value: string;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={label}
        placeholderTextColor="#94a3b8"
        style={styles.input}
        value={value}
      />
    </View>
  );
}

function Metric({ label, strong, value }: { label: string; strong?: boolean; value: string }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={[styles.metricValue, strong ? styles.metricValueStrong : null]}>{value}</Text>
    </View>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    style: "currency",
    maximumFractionDigits: 0,
  }).format(value);
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fffefb",
    borderColor: "#d9c7a7",
    borderRadius: 28,
    borderWidth: 1,
    gap: 18,
    padding: 20,
    ...Platform.select({
      web: {
        boxShadow: "0 12px 20px rgba(31, 41, 55, 0.08)",
      },
      default: {
        shadowColor: "#1f2937",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
      },
    }),
  },
  field: {
    gap: 6,
  },
  fields: {
    gap: 12,
  },
  header: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  heading: {
    color: "#14213d",
    fontSize: 24,
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#f8fafc",
    borderColor: "#d0d7e2",
    borderRadius: 16,
    borderWidth: 1,
    color: "#0f172a",
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  label: {
    color: "#334155",
    fontSize: 13,
    fontWeight: "600",
  },
  eyebrow: {
    color: "#a16207",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 6,
    textTransform: "uppercase",
  },
  metricCard: {
    backgroundColor: "#f8fafc",
    borderRadius: 18,
    flexBasis: "48%",
    gap: 6,
    padding: 16,
  },
  metricLabel: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  metricValue: {
    color: "#0f172a",
    fontSize: 22,
    fontWeight: "600",
  },
  metricValueStrong: {
    color: "#0f766e",
  },
  outputGrid: {
    columnGap: 12,
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: 12,
  },
  resetButton: {
    backgroundColor: "#14213d",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  resetLabel: {
    color: "#f8fafc",
    fontSize: 13,
    fontWeight: "700",
  },
});
