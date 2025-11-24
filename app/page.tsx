"use client"

import { useState, useMemo } from "react"
import { Search, Leaf } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

const forestData = [
  {
    id: 1,
    name: "Pau-Brasil",
    scientificName: "Paubrasilia echinata",
    height: "15-25m",
  },
  {
    id: 2,
    name: "Ipê-Roxo",
    scientificName: "Tabebuia impetiginosa",
    height: "20-40m",
  },
  {
    id: 3,
    name: "Araucária",
    scientificName: "Araucaria angustifolia",
    height: "30-50m",
  },
  { id: 4, name: "Açaí", scientificName: "Euterpe oleracea", height: "20-30m" },
  {
    id: 5,
    name: "Mogno",
    scientificName: "Swietenia macrophylla",
    height: "30-50m",
  },
  {
    id: 6,
    name: "Cedro-Rosa",
    scientificName: "Cedrela fissilis",
    height: "15-30m",
  },
  { id: 7, name: "Imbuia", scientificName: "Ocotea porosa", height: "20-40m" },
  {
    id: 8,
    name: "Jatobá",
    scientificName: "Hymenaea courbaril",
    height: "15-25m",
  },
]

export default function CatalogoFlorestal() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredData = useMemo(() => {
    return forestData.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toString().includes(searchTerm),
    )
  }, [searchTerm])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Leaf className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Catálogo Florestal Ambiental</h1>
          </div>
          <p className="text-muted-foreground text-lg">Explore as principais espécies florestais do Brasil</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <Card className="p-4 bg-card shadow-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome comum ou científico..."
                className="pl-10 py-2 bg-input border-border"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </Card>
        </div>

        {/* Results Count */}
        <div className="mb-4 text-sm text-muted-foreground">
          {filteredData.length} de {forestData.length} espécies encontradas
        </div>

        {/* Table */}
        <Card className="overflow-hidden shadow-lg">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-6 py-4 text-left font-semibold">ID</th>
                  <th className="px-6 py-4 text-left font-semibold">Nome Comum</th>
                  <th className="px-6 py-4 text-left font-semibold">Nome Científico</th>
                  <th className="px-6 py-4 text-left font-semibold">Altura</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-muted transition-colors">
                      <td className="px-6 py-4 font-mono text-sm text-muted-foreground">{item.id}</td>
                      <td className="px-6 py-4 font-medium text-foreground">{item.name}</td>
                      <td className="px-6 py-4 text-muted-foreground italic">{item.scientificName}</td>
                      <td className="px-6 py-4 text-foreground">{item.height}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                      Nenhuma espécie encontrada com os critérios de busca.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Este catálogo apresenta informações sobre espécies florestais brasileiras.</p>
        </div>
      </div>
    </div>
  )
}
