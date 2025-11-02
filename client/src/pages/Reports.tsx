import React from "react";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart, TrendingUp, Calendar } from "lucide-react";

export default function Reports() {
  const monthlyData = [
    { month: "Janeiro", income: 5800, expenses: 3200 },
    { month: "Fevereiro", income: 6200, expenses: 3500 },
    { month: "Março", income: 5900, expenses: 3100 },
    { month: "Abril", income: 6500, expenses: 3800 },
    { month: "Maio", income: 7000, expenses: 3600 },
    { month: "Junho", income: 6800, expenses: 3400 },
  ];

  const expenseCategories = [
    { name: "Alimentação", amount: 1200, percentage: 35 },
    { name: "Transporte", amount: 600, percentage: 18 },
    { name: "Moradia", amount: 1000, percentage: 29 },
    { name: "Saúde", amount: 300, percentage: 9 },
    { name: "Outros", amount: 200, percentage: 9 },
  ];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const maxValue = Math.max(...monthlyData.map(d => Math.max(d.income, d.expenses)));

  return (
    <DinamizaDashboardLayout>
      <div className="space-y-8 pb-24 md:pb-0">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Relatórios</h2>
          <p className="text-gray-600 mt-2">Análise detalhada de suas finanças</p>
        </div>

        {/* Período */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar size={20} />
              Período
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <input
                type="month"
                defaultValue="2025-06"
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
              <input
                type="month"
                defaultValue="2025-06"
                className="px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>
          </CardContent>
        </Card>

        {/* Gráfico de Receitas vs Despesas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 size={20} />
              Receitas vs Despesas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {monthlyData.map((data) => (
                <div key={data.month}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{data.month}</span>
                    <div className="flex gap-4 text-sm">
                      <span className="text-green-600">
                        Renda: {formatCurrency(data.income)}
                      </span>
                      <span className="text-red-600">
                        Despesa: {formatCurrency(data.expenses)}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 h-8">
                    <div
                      className="bg-green-500 rounded"
                      style={{
                        width: `${(data.income / maxValue) * 100}%`,
                      }}
                    />
                    <div
                      className="bg-red-500 rounded"
                      style={{
                        width: `${(data.expenses / maxValue) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Distribuição de Despesas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart size={20} />
              Distribuição de Despesas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expenseCategories.map((category) => (
                <div key={category.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">
                      {category.name}
                    </span>
                    <div className="flex gap-2">
                      <span className="text-gray-600">
                        {formatCurrency(category.amount)}
                      </span>
                      <span className="text-gray-500 font-semibold">
                        {category.percentage}%
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="text-green-600" size={16} />
                Total de Receitas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(
                  monthlyData.reduce((sum, d) => sum + d.income, 0)
                )}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <TrendingUp className="text-red-600" size={16} />
                Total de Despesas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(
                  monthlyData.reduce((sum, d) => sum + d.expenses, 0)
                )}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Saldo</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(
                  monthlyData.reduce((sum, d) => sum + d.income - d.expenses, 0)
                )}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DinamizaDashboardLayout>
  );
}
