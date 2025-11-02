import React from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, CreditCard, DollarSign } from "lucide-react";

export default function Bank() {
  const { user } = useAuth();
  const [showPluggyWidget, setShowPluggyWidget] = React.useState(false);

  const getItemsQuery = trpc.pluggy.getItems.useQuery(undefined, {
    enabled: !!user,
  });

  const getConnectTokenQuery = trpc.pluggy.getConnectToken.useQuery(undefined, {
    enabled: !!user,
  });

  const items = getItemsQuery.data || [];

  return (
    <DinamizaDashboardLayout>
      <div className="space-y-8 pb-24 md:pb-0">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">DinamizaBank</h2>
            <p className="text-gray-600 mt-2">Gerencie todas as suas contas em um único lugar</p>
          </div>
          <Button
            onClick={() => setShowPluggyWidget(true)}
            disabled={!getConnectTokenQuery.data}
            className="gap-2"
          >
            <Plus size={16} />
            Adicionar Conta
          </Button>
        </div>

        {/* Contas Conectadas */}
        <Card>
          <CardHeader>
            <CardTitle>Minhas Contas</CardTitle>
          </CardHeader>
          <CardContent>
            {getItemsQuery.isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="animate-spin mr-2" size={20} />
                Carregando contas...
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-8">
                <CreditCard className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-600 mb-4">Nenhuma conta conectada</p>
                <Button onClick={() => setShowPluggyWidget(true)}>
                  Conectar Primeira Conta
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {item.institutionName}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          ID: {item.itemId.substring(0, 12)}...
                        </p>
                        <div className="flex gap-4 mt-3">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {item.status}
                          </span>
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                            {item.syncStatus === "SYNCING" ? "Sincronizando..." : "Sincronizado"}
                          </span>
                        </div>
                      </div>
                      <CreditCard className="text-blue-600" size={32} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Cartões */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard size={20} />
              Cartões de Crédito
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8 text-gray-600">
              <p>Seus cartões de crédito aparecerão aqui após conectar uma conta</p>
            </div>
          </CardContent>
        </Card>

        {/* Produtos e Serviços */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos e Serviços</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: "🛡️", title: "Seguros", description: "Proteção para você" },
                { icon: "📊", title: "Investimentos", description: "Faça seu dinheiro crescer" },
                { icon: "💰", title: "Empréstimos", description: "Crédito com baixa taxa" },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="border border-gray-200 rounded-lg p-4 text-center hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="text-4xl mb-2">{service.icon}</div>
                  <h3 className="font-semibold text-gray-900">{service.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{service.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DinamizaDashboardLayout>
  );
}
