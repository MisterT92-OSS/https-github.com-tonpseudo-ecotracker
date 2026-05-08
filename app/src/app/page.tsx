import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            EcoTracker
          </h1>
          <p className="text-xl text-muted-foreground">
            Calculez votre empreinte carbone automatiquement
          </p>
        </div>

        <div className="space-y-4 max-w-lg mx-auto">
          <p className="text-muted-foreground">
            Scannez vos factures (EDF, Total, etc.) et découvrez votre impact environnemental 
            en quelques secondes. Fini les questionnaires interminables.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Commencer gratuitement
              </Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Se connecter
              </Button>
            </Link>
          </div>
        </div>

        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-2xl font-bold">2 min</div>
            <p className="text-sm text-muted-foreground">Pour scanner une facture</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold">Précis</div>
            <p className="text-sm text-muted-foreground">Basé sur vos vraies données</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold">Gratuit</div>
            <p className="text-sm text-muted-foreground">3 factures par mois</p>
          </div>
        </div>
      </div>
    </main>
  );
}
