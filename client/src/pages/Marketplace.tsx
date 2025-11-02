import React, { useState } from "react";
import DinamizaDashboardLayout from "@/components/DinamizaDashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingCart, Star, Search } from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Geladeira Frost Free",
    category: "Eletrodomésticos",
    price: 2500,
    rating: 4.8,
    reviews: 156,
    image: "🧊",
    description: "Geladeira com tecnologia frost free e eficiência energética",
  },
  {
    id: 2,
    name: "TV 55 polegadas 4K",
    category: "Eletrônicos",
    price: 1800,
    rating: 4.9,
    reviews: 342,
    image: "📺",
    description: "Smart TV com resolução 4K e sistema operacional inteligente",
  },
  {
    id: 3,
    name: "Micro-ondas 30L",
    category: "Eletrodomésticos",
    price: 450,
    rating: 4.6,
    reviews: 89,
    image: "🔥",
    description: "Micro-ondas com controle eletrônico e várias potências",
  },
  {
    id: 4,
    name: "Máquina de Lavar",
    category: "Eletrodomésticos",
    price: 1200,
    rating: 4.7,
    reviews: 201,
    image: "🌊",
    description: "Máquina de lavar com capacidade de 8kg e ciclos automáticos",
  },
  {
    id: 5,
    name: "Ar Condicionado 12000 BTU",
    category: "Climatização",
    price: 1600,
    rating: 4.8,
    reviews: 178,
    image: "❄️",
    description: "Ar condicionado com tecnologia inverter e WiFi integrado",
  },
  {
    id: 6,
    name: "Sofá 3 Lugares",
    category: "Móveis",
    price: 2200,
    rating: 4.5,
    reviews: 92,
    image: "🛋️",
    description: "Sofá confortável com estrutura em madeira maciça",
  },
  {
    id: 7,
    name: "Cama Box Casal",
    category: "Móveis",
    price: 1500,
    rating: 4.6,
    reviews: 134,
    image: "🛏️",
    description: "Cama box com colchão de espuma de alta densidade",
  },
  {
    id: 8,
    name: "Espelho Grande",
    category: "Decoração",
    price: 300,
    rating: 4.4,
    reviews: 45,
    image: "🪞",
    description: "Espelho grande com moldura de madeira para sala ou quarto",
  },
];

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<number[]>([]);

  const categories = ["Eletrodomésticos", "Eletrônicos", "Climatização", "Móveis", "Decoração"];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      !selectedCategory || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  const toggleCart = (productId: number) => {
    setCart((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, id) => {
    const product = products.find((p) => p.id === id);
    return sum + (product?.price || 0);
  }, 0);

  return (
    <DinamizaDashboardLayout>
      <div className="space-y-8 pb-24 md:pb-0">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Marketplace</h2>
            <p className="text-gray-600 mt-2">Encontre os melhores produtos para sua casa</p>
          </div>
          <div className="relative">
            <ShoppingCart className="absolute right-3 top-3 text-gray-400" size={20} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
        </div>

        {/* Busca e Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Busca */}
              <div className="relative">
                <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              {/* Categorias */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    !selectedCategory
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                  }`}
                >
                  Todas
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedCategory === category
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-900 hover:bg-gray-300"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Produtos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="flex flex-col">
              <CardContent className="pt-6 flex-1 flex flex-col">
                <div className="text-5xl mb-4 text-center">{product.image}</div>
                <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                <p className="text-xs text-gray-500 mb-3">{product.category}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={
                          i < Math.floor(product.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Preço */}
                <p className="text-2xl font-bold text-blue-600 mb-4">
                  {formatCurrency(product.price)}
                </p>

                {/* Botão */}
                <Button
                  onClick={() => toggleCart(product.id)}
                  variant={cart.includes(product.id) ? "default" : "outline"}
                  className="w-full mt-auto"
                >
                  {cart.includes(product.id) ? "✓ No Carrinho" : "Adicionar"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Carrinho */}
        {cart.length > 0 && (
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Seu Carrinho</span>
                <span className="text-sm font-normal text-gray-600">
                  {cart.length} item(ns)
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cart.map((productId) => {
                  const product = products.find((p) => p.id === productId);
                  return (
                    <div
                      key={productId}
                      className="flex items-center justify-between bg-white p-3 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{product?.name}</p>
                        <p className="text-sm text-gray-600">
                          {formatCurrency(product?.price || 0)}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleCart(productId)}
                        className="text-red-600 hover:text-red-700 font-medium"
                      >
                        Remover
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-gray-300 mt-4 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-gray-900">Total:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {formatCurrency(cartTotal)}
                  </span>
                </div>
                <Button className="w-full">Finalizar Compra</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DinamizaDashboardLayout>
  );
}
