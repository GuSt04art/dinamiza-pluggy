import React, { useState, useMemo } from "react";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, DollarSign } from "lucide-react";

interface SimulationResult {
  monthlyPayment: number;
  totalAmount: number;
  totalInterest: number;
  schedule: Array<{
    month: number;
    payment: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
}

export default function Financing() {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [months, setMonths] = useState(24);
  const [annualRate, setAnnualRate] = useState(8.5);

  const simulation = useMemo<SimulationResult>(() => {
    const monthlyRate = annualRate / 100 / 12;
    const monthlyPayment =
      (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const schedule = [];
    let balance = loanAmount;

    for (let i = 1; i <= months; i++) {
      const interest = balance * monthlyRate;
      const principal = monthlyPayment - interest;
      balance -= principal;

      schedule.push({
        month: i,
        payment: monthlyPayment,
        principal,
        interest,
        balance: Math.max(0, balance),
      });
    }

    return {
      monthlyPayment,
      totalAmount: monthlyPayment * months,
      totalInterest: monthlyPayment * months - loanAmount,
      schedule,
    };
  }, [loanAmount, months, annualRate]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <DinamizaDashboardLayout>
      <div className="space-y-8 pb-24 md:pb-0">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Simulador de Financiamento</h2>
          <p className="text-gray-600 mt-2">Calcule as melhores opções de crédito para você</p>
        </div>

        {/* Simulador */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator size={20} />
              Parâmetros do Financiamento
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Valor do Empréstimo */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Valor do Empréstimo: {formatCurrency(loanAmount)}
                </label>
                <input
                  type="range"
                  min="10000"
                  max="500000"
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full"
                />
                <div className="flex gap-2 mt-2">
                  <input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Período */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Período: {months} meses ({Math.round(months / 12)} anos)
                </label>
                <input
                  type="range"
                  min="6"
                  max="360"
                  step="6"
                  value={months}
                  onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Taxa de Juros */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  Taxa de Juros Anual: {annualRate.toFixed(2)}%
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="30"
                  step="0.1"
                  value={annualRate}
                  onChange={(e) => setAnnualRate(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resultados */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-sm opacity-90">Parcela Mensal</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {formatCurrency(simulation.monthlyPayment)}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-sm opacity-90">Valor Total</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {formatCurrency(simulation.totalAmount)}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-sm opacity-90">Total de Juros</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {formatCurrency(simulation.totalInterest)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabela de Amortização */}
        <Card>
          <CardHeader>
            <CardTitle>Tabela de Amortização (Primeiros 12 meses)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 px-2 font-semibold">Mês</th>
                    <th className="text-right py-2 px-2 font-semibold">Parcela</th>
                    <th className="text-right py-2 px-2 font-semibold">Principal</th>
                    <th className="text-right py-2 px-2 font-semibold">Juros</th>
                    <th className="text-right py-2 px-2 font-semibold">Saldo</th>
                  </tr>
                </thead>
                <tbody>
                  {simulation.schedule.slice(0, 12).map((row) => (
                    <tr key={row.month} className="border-b border-gray-100">
                      <td className="py-2 px-2">{row.month}</td>
                      <td className="text-right py-2 px-2">
                        {formatCurrency(row.payment)}
                      </td>
                      <td className="text-right py-2 px-2">
                        {formatCurrency(row.principal)}
                      </td>
                      <td className="text-right py-2 px-2">
                        {formatCurrency(row.interest)}
                      </td>
                      <td className="text-right py-2 px-2 font-semibold">
                        {formatCurrency(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {simulation.schedule.length > 12 && (
              <p className="text-sm text-gray-600 mt-4">
                ... mostrando 12 de {simulation.schedule.length} meses
              </p>
            )}
          </CardContent>
        </Card>

        {/* CTA */}
        <Button size="lg" className="w-full">
          Solicitar Financiamento
        </Button>
      </div>
    </DinamizaDashboardLayout>
  );
}
