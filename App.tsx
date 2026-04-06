import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

type DebtItem = {
  id: string;
  lender: string;
  amount: number;
  dueDate: string;
  memo: string;
  isPaid: boolean;
};

type FormState = {
  lender: string;
  amount: string;
  dueDate: string;
  memo: string;
};

const initialDebts: DebtItem[] = [
  {
    id: "debt-1",
    lender: "カードローンA",
    amount: 28000,
    dueDate: "2026-04-09",
    memo: "毎月の返済",
    isPaid: false
  },
  {
    id: "debt-2",
    lender: "友人からの立替",
    amount: 12000,
    dueDate: "2026-04-14",
    memo: "食事代の立替分",
    isPaid: false
  },
  {
    id: "debt-3",
    lender: "カードローンB",
    amount: 18000,
    dueDate: "2026-04-24",
    memo: "追加返済予定",
    isPaid: true
  }
];

const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0
  }).format(value);

const formatDayLabel = (dateString: string) => {
  const date = new Date(dateString);
  return `${date.getMonth() + 1}/${date.getDate()}`;
};

const isSameMonth = (date: Date, baseDate: Date) =>
  date.getFullYear() === baseDate.getFullYear() &&
  date.getMonth() === baseDate.getMonth();

const buildMonthDays = (baseDate: Date) => {
  const year = baseDate.getFullYear();
  const month = baseDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (firstDay.getDay() + 6) % 7;
  const cells: Array<{ key: string; date: Date; inMonth: boolean }> = [];

  for (let index = 0; index < 42; index += 1) {
    const dayNumber = index - firstWeekday + 1;
    const date = new Date(year, month, dayNumber);
    cells.push({
      key: `${date.toISOString()}-${index}`,
      date,
      inMonth: isSameMonth(date, baseDate)
    });
  }

  return cells;
};

export default function App() {
  const today = useMemo(() => new Date(), []);
  const [debts, setDebts] = useState(initialDebts);
  const [form, setForm] = useState<FormState>({
    lender: "",
    amount: "",
    dueDate: "2026-04-20",
    memo: ""
  });

  const monthCells = useMemo(() => buildMonthDays(today), [today]);
  const selectedMonthDebts = useMemo(() => {
    const year = today.getFullYear();
    const month = today.getMonth();
    return debts
      .filter((debt) => {
        const dueDate = new Date(debt.dueDate);
        return dueDate.getFullYear() === year && dueDate.getMonth() === month;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [debts, today]);

  const pendingDebts = debts.filter((debt) => !debt.isPaid);
  const remainingTotal = pendingDebts.reduce((sum, debt) => sum + debt.amount, 0);
  const paidCount = debts.filter((debt) => debt.isPaid).length;
  const nextDebt = pendingDebts
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  const debtMap = useMemo(() => {
    const map = new Map<string, DebtItem[]>();

    debts.forEach((debt) => {
      const key = debt.dueDate;
      const current = map.get(key) ?? [];
      current.push(debt);
      map.set(key, current);
    });

    return map;
  }, [debts]);

  const updateField = (key: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value
    }));
  };

  const addDebt = () => {
    const amount = Number(form.amount.replace(/[^\d]/g, ""));

    if (!form.lender.trim() || !form.dueDate || !amount) {
      return;
    }

    const newDebt: DebtItem = {
      id: `${Date.now()}`,
      lender: form.lender.trim(),
      amount,
      dueDate: form.dueDate,
      memo: form.memo.trim(),
      isPaid: false
    };

    setDebts((current) =>
      current.slice().concat(newDebt).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    );
    setForm({
      lender: "",
      amount: "",
      dueDate: form.dueDate,
      memo: ""
    });
  };

  const togglePaid = (id: string) => {
    setDebts((current) =>
      current.map((debt) =>
        debt.id === id
          ? {
              ...debt,
              isPaid: !debt.isPaid
            }
          : debt
      )
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>Debt Calendar</Text>
          <Text style={styles.heroTitle}>借金返済を、忘れない形でまとめる。</Text>
          <Text style={styles.heroBody}>
            返済予定、残額、返済済みチェックを1つの画面で管理する試作版です。
          </Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={[styles.summaryCard, styles.summaryCardAccent]}>
            <Text style={styles.summaryLabel}>残り総額</Text>
            <Text style={styles.summaryValue}>{formatCurrency(remainingTotal)}</Text>
            <Text style={styles.summaryMeta}>{pendingDebts.length}件が未返済</Text>
          </View>

          <View style={styles.summaryColumn}>
            <View style={styles.miniCard}>
              <Text style={styles.miniLabel}>次の返済</Text>
              <Text style={styles.miniValue}>
                {nextDebt ? formatDayLabel(nextDebt.dueDate) : "なし"}
              </Text>
              <Text style={styles.miniMeta}>
                {nextDebt ? nextDebt.lender : "返済予定はありません"}
              </Text>
            </View>

            <View style={styles.miniCard}>
              <Text style={styles.miniLabel}>返済済み</Text>
              <Text style={styles.miniValue}>{paidCount}件</Text>
              <Text style={styles.miniMeta}>今ある登録の中で完了済み</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>2026年4月の返済カレンダー</Text>
            <Text style={styles.sectionCaption}>期限日ごとに予定を表示</Text>
          </View>

          <View style={styles.calendarCard}>
            <View style={styles.weekHeader}>
              {weekdayLabels.map((label) => (
                <Text key={label} style={styles.weekLabel}>
                  {label}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {monthCells.map((cell) => {
                const key = cell.date.toISOString().slice(0, 10);
                const dayDebts = debtMap.get(key) ?? [];
                const unpaidCount = dayDebts.filter((debt) => !debt.isPaid).length;

                return (
                  <View
                    key={cell.key}
                    style={[
                      styles.dayCell,
                      cell.inMonth ? styles.dayCellCurrent : styles.dayCellMuted,
                      key === today.toISOString().slice(0, 10) && styles.dayCellToday
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayNumber,
                        !cell.inMonth && styles.dayNumberMuted
                      ]}
                    >
                      {cell.date.getDate()}
                    </Text>

                    {dayDebts.length > 0 ? (
                      <View style={styles.badgeStack}>
                        <View
                          style={[
                            styles.dayBadge,
                            unpaidCount > 0 ? styles.dayBadgeAlert : styles.dayBadgeDone
                          ]}
                        >
                          <Text style={styles.dayBadgeText}>{dayDebts.length}件</Text>
                        </View>
                      </View>
                    ) : null}
                  </View>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>借金を追加</Text>
            <Text style={styles.sectionCaption}>まずは最低限の登録フォームだけ</Text>
          </View>

          <View style={styles.formCard}>
            <TextInput
              placeholder="借入先 例: カードローンA"
              placeholderTextColor="#7d7c8f"
              style={styles.input}
              value={form.lender}
              onChangeText={(value) => updateField("lender", value)}
            />
            <TextInput
              placeholder="金額 例: 30000"
              placeholderTextColor="#7d7c8f"
              keyboardType="number-pad"
              style={styles.input}
              value={form.amount}
              onChangeText={(value) => updateField("amount", value)}
            />
            <TextInput
              placeholder="返済日 例: 2026-04-20"
              placeholderTextColor="#7d7c8f"
              style={styles.input}
              value={form.dueDate}
              onChangeText={(value) => updateField("dueDate", value)}
            />
            <TextInput
              placeholder="メモ 例: 最低返済額"
              placeholderTextColor="#7d7c8f"
              style={[styles.input, styles.inputLarge]}
              multiline
              value={form.memo}
              onChangeText={(value) => updateField("memo", value)}
            />

            <Pressable style={styles.primaryButton} onPress={addDebt}>
              <Text style={styles.primaryButtonText}>返済予定を追加する</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>今月の返済一覧</Text>
            <Text style={styles.sectionCaption}>チェックで返済済みに変更</Text>
          </View>

          <View style={styles.listColumn}>
            {selectedMonthDebts.map((debt) => (
              <View key={debt.id} style={styles.debtCard}>
                <View style={styles.debtTopRow}>
                  <View>
                    <Text style={styles.debtLender}>{debt.lender}</Text>
                    <Text style={styles.debtDate}>{formatDayLabel(debt.dueDate)}</Text>
                  </View>
                  <Text style={styles.debtAmount}>{formatCurrency(debt.amount)}</Text>
                </View>

                <Text style={styles.debtMemo}>
                  {debt.memo ? debt.memo : "メモは未入力"}
                </Text>

                <Pressable
                  style={[
                    styles.statusButton,
                    debt.isPaid ? styles.statusButtonDone : styles.statusButtonPending
                  ]}
                  onPress={() => togglePaid(debt.id)}
                >
                  <Text style={styles.statusButtonText}>
                    {debt.isPaid ? "返済済み" : "未返済"}
                  </Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#171721"
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 48,
    gap: 18
  },
  hero: {
    backgroundColor: "#232335",
    borderRadius: 28,
    padding: 24,
    gap: 10,
    borderWidth: 1,
    borderColor: "#34344f"
  },
  kicker: {
    color: "#8fdaff",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1.1,
    textTransform: "uppercase"
  },
  heroTitle: {
    color: "#f8f8fc",
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800"
  },
  heroBody: {
    color: "#b9bbcc",
    fontSize: 15,
    lineHeight: 22
  },
  summaryRow: {
    gap: 14
  },
  summaryCard: {
    borderRadius: 24,
    padding: 20
  },
  summaryCardAccent: {
    backgroundColor: "#83f0bf"
  },
  summaryLabel: {
    color: "#0d3725",
    fontSize: 14,
    fontWeight: "700"
  },
  summaryValue: {
    color: "#081d14",
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    marginTop: 8
  },
  summaryMeta: {
    color: "#1b4d38",
    fontSize: 14,
    marginTop: 6
  },
  summaryColumn: {
    gap: 14
  },
  miniCard: {
    backgroundColor: "#232335",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#34344f"
  },
  miniLabel: {
    color: "#9ca0bc",
    fontSize: 13,
    fontWeight: "700"
  },
  miniValue: {
    color: "#f8f8fc",
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "800",
    marginTop: 8
  },
  miniMeta: {
    color: "#b9bbcc",
    fontSize: 14,
    marginTop: 6
  },
  section: {
    gap: 10
  },
  sectionHeader: {
    paddingHorizontal: 4,
    gap: 4
  },
  sectionTitle: {
    color: "#f4f4f7",
    fontSize: 20,
    fontWeight: "800"
  },
  sectionCaption: {
    color: "#9ca0bc",
    fontSize: 14
  },
  calendarCard: {
    backgroundColor: "#f6efe3",
    borderRadius: 28,
    paddingVertical: 16,
    paddingHorizontal: 12
  },
  weekHeader: {
    flexDirection: "row",
    marginBottom: 8
  },
  weekLabel: {
    flex: 1,
    textAlign: "center",
    color: "#7b6d5e",
    fontSize: 12,
    fontWeight: "700"
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  dayCell: {
    width: "14.28%",
    aspectRatio: 0.9,
    padding: 4,
    borderRadius: 16
  },
  dayCellCurrent: {
    backgroundColor: "#fffaf2"
  },
  dayCellMuted: {
    backgroundColor: "#efe4d4"
  },
  dayCellToday: {
    borderWidth: 2,
    borderColor: "#ff805d"
  },
  dayNumber: {
    color: "#342b21",
    fontSize: 13,
    fontWeight: "700"
  },
  dayNumberMuted: {
    color: "#ae9f90"
  },
  badgeStack: {
    marginTop: 6,
    gap: 4
  },
  dayBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 4
  },
  dayBadgeAlert: {
    backgroundColor: "#ff885f"
  },
  dayBadgeDone: {
    backgroundColor: "#72c999"
  },
  dayBadgeText: {
    color: "#ffffff",
    fontSize: 10,
    fontWeight: "800"
  },
  formCard: {
    backgroundColor: "#232335",
    borderRadius: 28,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "#34344f"
  },
  input: {
    backgroundColor: "#13131c",
    color: "#f8f8fc",
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#35354a"
  },
  inputLarge: {
    minHeight: 88,
    textAlignVertical: "top"
  },
  primaryButton: {
    backgroundColor: "#8fdaff",
    borderRadius: 18,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 4
  },
  primaryButtonText: {
    color: "#0d2230",
    fontSize: 15,
    fontWeight: "800"
  },
  listColumn: {
    gap: 12
  },
  debtCard: {
    backgroundColor: "#232335",
    borderRadius: 24,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "#34344f"
  },
  debtTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12
  },
  debtLender: {
    color: "#f8f8fc",
    fontSize: 18,
    fontWeight: "800"
  },
  debtDate: {
    color: "#9ca0bc",
    fontSize: 13,
    marginTop: 4
  },
  debtAmount: {
    color: "#83f0bf",
    fontSize: 20,
    fontWeight: "800"
  },
  debtMemo: {
    color: "#c0c3d2",
    fontSize: 14,
    lineHeight: 20
  },
  statusButton: {
    borderRadius: 999,
    paddingVertical: 12,
    alignItems: "center"
  },
  statusButtonPending: {
    backgroundColor: "#ff805d"
  },
  statusButtonDone: {
    backgroundColor: "#4e8a66"
  },
  statusButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "800"
  }
});
