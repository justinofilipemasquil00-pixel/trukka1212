import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Star } from "lucide-react"

interface RatingsDisplayProps {
  ratings: any[]
}

export function RatingsDisplay({ ratings }: RatingsDisplayProps) {
  const averageRating = ratings.length
    ? (ratings.reduce((acc, r) => acc + r.rating, 0) / ratings.length).toFixed(1)
    : "0.0"

  return (
    <Card>
      <CardHeader>
        <CardTitle>Avaliações</CardTitle>
        <CardDescription>
          {ratings.length} {ratings.length === 1 ? "avaliação" : "avaliações"} • Média: {averageRating}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {ratings.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">Você ainda não recebeu avaliações</p>
        ) : (
          <div className="space-y-4">
            {ratings.map((rating) => (
              <div key={rating.id} className="border-b pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-sm">{rating.reviewer?.full_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {rating.trips?.loads?.title || "Viagem"} •{" "}
                      {new Date(rating.created_at).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < rating.rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                {rating.comment && <p className="text-sm text-muted-foreground">{rating.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
