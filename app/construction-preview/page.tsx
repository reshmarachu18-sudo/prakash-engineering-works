
import IndustrialImageHero from
    "@/components/construction/industrial-image-hero";

export default function ConstructionPreviewPage() {
    return (
        <main>
            <IndustrialImageHero />

            <section
                className="
          flex
          min-h-[60vh]
          items-center
          justify-center
          bg-white
          px-6
          py-20
        "
            >
                <div className="text-center">
                    <h2
                        className="
              text-3xl
              font-semibold
              text-[#0b1d35]
            "
                    >
                        Construction Preview Complete
                    </h2>

                    <p className="mt-4 text-slate-600">
                        Scroll upwards to reverse the
                        construction animation.
                    </p>
                </div>
            </section>
        </main>
    );
}
