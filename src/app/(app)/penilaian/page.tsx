import { PenilaianClient } from "./penilaian-client";

export default function PenilaianPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          Penilaian Siswa
        </h1>
        <p className="mt-2 text-muted-foreground">
          Kelola dan nilai tugas siswa berdasarkan modul dan jenis penilaian.
        </p>
      </div>
      <PenilaianClient />
    </div>
  );
}
