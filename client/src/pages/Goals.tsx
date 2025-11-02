import React, { useState } from "react";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Target, TrendingUp, Calendar } from "lucide-react";

interface Goal {
  id: number;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
}

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: 1,
      title: "Fundo de Emergência",
      targetAmount: 10000,
      currentAmount: 4500,
      deadline: "2025-12-31",
      category: "Segurança",
    },
    {
      id: 2,
      title: "Viagem para Europa",
      targetAmount: 15000,
      currentAmount: 3200,
      deadline: "2026-06-30",
      category: "Lazer",
    },
    {
      id: 3,
      title: "Carro Novo",
      targetAmount: 50000,
      currentAmount: 12000,
      deadline: "2026-12-31",
      category: "Transporte",
    },
  ]);

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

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
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Minhas Metas</h2>
            <p className="text-gray-600 mt-2">Acompanhe seu progresso financeiro</p>
          </div>
          <Button className="gap-2">
            <Plus size={16} />
            Nova Meta
          </Button>
        </div>

        {/* Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Total de Metas</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{goals.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Valor Total Acumulado</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {formatCurrency(goals.reduce((sum, g) => sum + g.currentAmount, 0))}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Meta Total</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">
                {formatCurrency(goals.reduce((sum, g) => sum + g.targetAmount, 0))}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Metas */}
        <div className="space-y-4">
          {goals.map((goal) => {
            const progress = calculateProgress(goal.currentAmount, goal.targetAmount);
            const remaining = goal.targetAmount - goal.currentAmount;

            return (
              <Card key={goal.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Target className="text-blue-600" size={20} />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {goal.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{goal.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        <Calendar size={14} className="inline mr-1" />
                        {new Date(goal.deadline).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {formatCurrency(goal.currentAmount)} de{" "}
                        {formatCurrency(goal.targetAmount)}
                      </span>
                      <span className="text-sm font-bold text-blue-600">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      <span className="text-gray-600">
                        Faltam: <strong>{formatCurrency(remaining)}</strong>
                      </span>
                      <span className="text-gray-600">
                        Meses restantes:{" "}
                        <strong>
                          {Math.ceil(
                            (new Date(goal.deadline).getTime() - Date.now()) /
                              (1000 * 60 * 60 * 24 * 30)
                          )}
                        </strong>
                      </span>
                    </div>
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DinamizaDashboardLayout>
  );
}
