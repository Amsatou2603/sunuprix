import clsx from "clsx";
import { MapPin } from "lucide-react";
import { BadgeVariation } from "@/components/partages/BadgeVariation";
import { EtatVide } from "@/components/partages/EtatAsync";
import type { SnapshotRegion } from "@/lib/api/types";

interface ProprietesCartesSynthese {
  snapshots: SnapshotRegion[];
  regionSelectionneeId: string | null;
  onSelectionner: (regionId: string) => void;
  /**
   * "compacte" (par défaut) pour les panneaux latéraux (ex. /donnees, max 3 colonnes) ;
   * "etendue" pour les sections pleine largeur (ex. /donnees/details, jusqu'à 5 colonnes).
   */
  disposition?: "compacte" | "etendue";
}

/** Cartes de synthèse par région pour le produit sélectionné : dernier prix connu et variation mensuelle. */
export function CartesSynthese({
  snapshots,
  regionSelectionneeId,
  onSelectionner,
  disposition = "compacte",
}: ProprietesCartesSynthese) {
  if (snapshots.length === 0) {
    return (
      <EtatVide
        icone={<MapPin className="h-7 w-7" strokeWidth={1.75} />}
        titre="Aucune donnée régionale"
        description="Aucun relevé validé pour ce produit pour le moment."
      />
    );
  }

  return (
    <div
      className={clsx(
        "grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:grid-cols-3",
        disposition === "etendue" && "lg:grid-cols-5",
      )}
    >
      {snapshots.map((snapshot) => {
        const selectionnee = snapshot.regionId === regionSelectionneeId;
        return (
          <button
            key={snapshot.regionId}
            type="button"
            onClick={() => onSelectionner(snapshot.regionId)}
            className={clsx(
              "carte flex h-full min-w-0 flex-col justify-between gap-2.5 overflow-hidden text-left transition-shadow hover:shadow-md !p-3.5 sm:!p-4",
              selectionnee && "ring-2 ring-primary",
            )}
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-header/50 sm:text-xs">
                {snapshot.region}
              </p>
              <p className="mt-1 text-base font-bold leading-snug text-header sm:text-lg">
                {snapshot.prixActuelFcfa != null ? `${snapshot.prixActuelFcfa.toLocaleString("fr-FR")} FCFA` : "Aucune donnée"}
              </p>
            </div>
            <div className="min-w-0 max-w-full">
              <BadgeVariation valeur={snapshot.variationMensuellePourcent} suffixe="ce mois" />
            </div>
          </button>
        );
      })}
    </div>
  );
}
