"use client"

import { useState } from "react"
import Image from "next/image"
import { ShoppingCart, Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardFooter,
} from "@/components/ui/card"

interface ProductCardProps {
    name?: string
    price?: number
    originalPrice?: number
    badge?: string
    imageUrl?: string
    imageAlt?: string
}

export function ProductCard({
    name = "Sneakers Urban Pro",
    price = 89.99,
    originalPrice = 129.99,
    badge = "Novità",
    imageUrl = "/placeholder.svg?height=400&width=400",
    imageAlt = "Sneakers Urban Pro",
}: ProductCardProps) {
    const [added, setAdded] = useState(false)

    const discount = originalPrice
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : null

    function handleAddToCart() {
        setAdded(true)
        setTimeout(() => setAdded(false), 2000)
    }

    return (
        <Card className="w-72 overflow-hidden group border-border bg-card shadow-sm hover:shadow-md transition-shadow duration-300">
            {/* Image area */}
            <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                    src={imageUrl}
                    alt={imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    crossOrigin="anonymous"
                />
                {badge && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-medium text-xs">
                        {badge}
                    </Badge>
                )}
                {discount && (
                    <Badge
                        variant="destructive"
                        className="absolute top-3 right-3 font-medium text-xs"
                    >
                        -{discount}%
                    </Badge>
                )}
            </div>

            {/* Content */}
            <CardContent className="px-4 pt-4 pb-2">
                <h3 className="font-semibold text-base text-card-foreground leading-tight text-balance">
                    {name}
                </h3>
                <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-xl font-bold text-foreground">
                        €{price.toFixed(2)}
                    </span>
                    {originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                            €{originalPrice.toFixed(2)}
                        </span>
                    )}
                </div>
            </CardContent>

            {/* Footer */}
            <CardFooter className="px-4 pb-4">
                <Button
                    className="w-full transition-all duration-200"
                    onClick={handleAddToCart}
                    variant={added ? "secondary" : "default"}
                >
                    {added ? (
                        <>
                            <Check data-icon="inline-start" />
                            Aggiunto!
                        </>
                    ) : (
                        <>
                            <ShoppingCart data-icon="inline-start" />
                            Aggiungi al carrello
                        </>
                    )}
                </Button>
            </CardFooter>
        </Card>
    )
}
