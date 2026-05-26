"use client"

import { useEffect } from "react"
import { useCompletion } from "ai/react"
import { Sparkles } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"

interface GenerateArticleDialogProps {
  topic: string | null
  isOpen: boolean
  onClose: () => void
}

export function GenerateArticleDialog({ topic, isOpen, onClose }: GenerateArticleDialogProps) {
  // OPTIMIZATION: Extracting useCompletion into this isolated component prevents the
  // parent (TrendingTopics) and its heavy children (like TrendChart) from re-rendering
  // on every AI stream chunk.
  const { complete, completion, isLoading, setCompletion } = useCompletion({
    api: "/api/generate",
  })

  useEffect(() => {
    if (isOpen && topic) {
      setCompletion("")
      complete(topic).catch(console.error)
    }
  }, [isOpen, topic, complete, setCompletion])

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Generando Artículo
          </DialogTitle>
          <DialogDescription>
            Generando un artículo optimizado basado en las tendencias actuales para: {topic}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 max-h-[60vh] overflow-y-auto whitespace-pre-wrap">
          {isLoading && !completion ? (
            <>
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-[300px]" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </>
          ) : (
            <div className="text-sm">
              {completion || (!isLoading && "Error al generar el artículo. Por favor, verifica la configuración de la API.")}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
