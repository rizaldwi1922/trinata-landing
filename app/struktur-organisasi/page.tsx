import { Users } from "lucide-react";

export const metadata = {
    title: "Struktur Organisasi",
    description: "Struktur organisasi dan tim manajemen CV. Tri Nata Teknikindo.",
};

const OrgNode = ({ role, name, isHead = false }: { role: string; name: string; isHead?: boolean }) => (
    <div className={`flex flex-col items-center bg-white p-6 rounded-xl shadow-md border-t-4 ${isHead ? 'border-brand-blue w-64' : 'border-gray-200 w-56'} mx-auto transform hover:-translate-y-1 transition-all`}>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 ${isHead ? 'bg-brand-blue' : 'bg-gray-400'}`}>
            <Users size={isHead ? 24 : 20} />
        </div>
        <h3 className={`font-bold text-center ${isHead ? 'text-lg text-gray-900' : 'text-base text-gray-800'}`}>{name}</h3>
        <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mt-1">{role}</p>
    </div>
);

export default function StrukturOrganisasi() {
    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Page Header */}
            <section className="bg-slate-900 py-20 text-white text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Struktur Organisasi</h1>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Tim profesional di balik CV. Tri Nata Teknikindo
                    </p>
                </div>
            </section>

            <section className="py-16 container mx-auto px-4 overflow-x-auto">
                <div className="min-w-[800px] flex flex-col items-center gap-12 py-8">
                    {/* Level 1: Komisaris */}
                    <div className="flex flex-col items-center relative">
                        <OrgNode role="Komisaris" name="[Nama Komisaris]" isHead={true} />
                        <div className="h-12 w-0.5 bg-gray-300"></div>
                    </div>

                    {/* Level 2: Direktur Utama */}
                    <div className="flex flex-col items-center relative">
                        <OrgNode role="Direktur Utama" name="[Nama Direktur Utama]" isHead={true} />
                        <div className="h-12 w-0.5 bg-gray-300"></div>
                        {/* Horizontal Line for Directors */}
                        <div className="w-[500px] h-0.5 bg-gray-300 relative">
                            <div className="absolute left-0 top-0 w-0.5 h-8 bg-gray-300 transform translate-y-0"></div>
                            <div className="absolute right-0 top-0 w-0.5 h-8 bg-gray-300 transform translate-y-0"></div>
                        </div>
                    </div>

                    {/* Level 3: Directors */}
                    <div className="flex justify-between w-[500px] gap-8">
                        <OrgNode role="Direktur Operasional" name="[Nama Dir. Ops]" />
                        <OrgNode role="Direktur Marketing" name="[Nama Dir. Mkt]" />
                    </div>

                    {/* Level 4: Support */}
                    <div className="mt-8 grid grid-cols-4 gap-6">
                        {[
                            "Administrasi",
                            "Marketing",
                            "Programmer",
                            "Konsultan"
                        ].map((role) => (
                            <div key={role} className="bg-white px-6 py-4 rounded-lg shadow-sm border border-gray-100 text-center w-40">
                                <p className="text-gray-700 font-medium">{role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
