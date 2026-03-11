export function PromoBanner() {
  return (
    <div className="bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground">
      OFERTA ESPECIAL DE HOJE:{" "}
      <span className="font-bold">
        {new Date().toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        })}
      </span>
    </div>
  )
}
