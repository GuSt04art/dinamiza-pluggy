import React, { useEffect, useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Plus, TrendingUp, TrendingDown, Link2 } from "lucide-react";

declare global {
  interface Window {
    Pluggy?: any;
  }
}

export default function Home() {
  const { user, loading } = useAuth();
  const [pluggyConnectToken, setPluggyConnectToken] = useState<string | null>(null);
  const [showPluggyWidget, setShowPluggyWidget] = useState(false);

  // Queries
  const getConnectTokenQuery = trpc.pluggy.getConnectToken.useQuery(undefined, {
    enabled: !!user,
  });

  const getItemsQuery = trpc.pluggy.getItems.useQuery(undefined, {
    enabled: !!user,
  });

  const syncItemMutation = trpc.pluggy.syncItem.useMutation();

  // Efeitos
  useEffect(() => {
    if (getConnectTokenQuery.data) {
      setPluggyConnectToken(getConnectTokenQuery.data.connectToken);
    }
  }, [getConnectTokenQuery.data]);

  // Carregar script do Pluggy Connect
  useEffect(() => {
    if (!showPluggyWidget) return;

    const script = document.createElement("script");
    script.src = "https://cdn.pluggy.ai/pluggy-connect.js";
    script.async = true;
    script.onload = () => {
      if (window.Pluggy && pluggyConnectToken) {
        window.Pluggy.connect({
          connectToken: pluggyConnectToken,
          onSuccess: (data: any) => {
            console.log("Pluggy Connect Success:", data);
            // Sincronizar o Item após conexão bem-sucedida
            syncItemMutation.mutate({ itemId: data.itemId });
            setShowPluggyWidget(false);
          },
          onError: (error: any) => {
            console.error("Pluggy Connect Error:", error);
          },
          onClose: () => {
            setShowPluggyWidget(false);
          },
        });
      }
    };
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [showPluggyWidget, pluggyConnectToken, syncItemMutation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Por favor, faça login para continuar.</p>
      </div>
    );
  }

  const items = getItemsQuery.data || [];
  const totalBalance = 0; // TODO: Calcular saldo total a partir das contas

  return (
    <DinamizaDashboardLayout>
      <div className="space-y-8 pb-24 md:pb-0">
        {/* Welcome Section */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Bem-vindo, {user.name?.split(" ")[0]}!
          </h2>
          <p className="text-gray-600 mt-2">Seu assistente financeiro 24/7</p>
        </div>

        {/* Total Balance Card */}
        <Card className="bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
          <CardHeader>
            <CardTitle className="text-lg font-medium opacity-90">
              Saldo Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">
              R$ {items.length > 0 ? "0,00" : "0,00"}
            </p>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="text-green-600" size={20} />
                Receitas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-600">
                R$ 5.800,00
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingDown className="text-red-600" size={20} />
                Despesas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-600">
                R$ 813,90
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Connected Accounts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Contas Conectadas</span>
              <Button
                size="sm"
                onClick={() => setShowPluggyWidget(true)}
                disabled={!pluggyConnectToken || getConnectTokenQuery.isLoading}
                className="gap-2"
              >
                <Plus size={16} />
                Adicionar Conta
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {items.length === 0 ? (
              <div className="text-center py-8">
                <Link2 className="mx-auto mb-4 text-gray-400" size={32} />
                <p className="text-gray-600 mb-4">
                  Nenhuma conta conectada ainda
                </p>
                <Button
                  onClick={() => setShowPluggyWidget(true)}
                  disabled={!pluggyConnectToken || getConnectTokenQuery.isLoading}
                >
                  Conectar Primeira Conta
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-medium text-gray-900">
                        {item.institutionName}
                      </p>
                      <p className="text-sm text-gray-600">
                        Status: {item.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">
                        {item.syncStatus === "SYNCING" ? (
                          <Loader2 className="inline animate-spin" size={16} />
                        ) : (
                          "Sincronizado"
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Loading States */}
        {getConnectTokenQuery.isLoading && (
          <div className="flex items-center gap-2 text-gray-600">
            <Loader2 className="animate-spin" size={16} />
            Carregando...
          </div>
        )}

        {getConnectTokenQuery.error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            Erro ao carregar: {getConnectTokenQuery.error.message}
          </div>
        )}

        {syncItemMutation.isPending && (
          <div className="flex items-center gap-2 text-blue-600">
            <Loader2 className="animate-spin" size={16} />
            Sincronizando conta...
          </div>
        )}

        {syncItemMutation.error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            Erro ao sincronizar: {syncItemMutation.error.message}
          </div>
        )}
      </div>
    </DinamizaDashboardLayout>
  );
}
