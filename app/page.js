export default function Home() {
  const whatsappLink = "https://wa.me/6285331008888";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* HERO */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full mb-6">
              Principal Fantech Jawa Timur
            </div>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Bangun Bisnis Bersama Fantech
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Aksesoris komputer, aksesoris HP, Audio, serta Furniture untuk Office dan Gaming dalam satu
              ekosistem brand modern.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#partner"
                className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-semibold text-center"
              >
                Daftar Sekarang Jadi Partner
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                className="border border-white/20 hover:border-orange-500 px-8 py-4 rounded-2xl font-semibold text-center"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop"
              alt="Setup"
              className="rounded-3xl shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* BENEFIT */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Kenapa Banyak Toko Memilih Fantech?
            </h2>

            <p className="text-gray-600 text-lg">
              Brand Teknologi Modern Dengan Market Yang Terus Berkembang.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              "Produk up to date",
              "Harga dan Bonus kompetitif",
              "Kategori Lengkap",
              "Brand Awareness Kuat",
              "Support Marketing",
              "Desain Modern Premium",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-3xl p-8 border border-gray-100"
              >
                <div className="text-orange-500 text-3xl font-bold mb-4">
                  0{index + 1}
                </div>

                <h3 className="text-xl font-semibold">
                  {item}
                </h3>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Produk yang Bisa Anda Jual
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              "Computer Accessories",
              "Handphone Accessories",
              "Audio Devices",
              "Office & Gaming Furniture",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm"
              >
                <h3 className="text-2xl font-bold">
                  {item}
                </h3>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

          <div>
            <h2 className="text-4xl font-bold mb-6">
              Support Jawa Timur
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Kami membantu partner berkembang lebih cepat melalui support penjualan, promo, marketing, informasi produk terbaru, dan dukungan pelatihan Product Knowledge.
            </p>

            <div className="space-y-4">

              {[
                "Konsultasi produk",
                "Support penjualan",
                "Update promo",
                "Materi marketing",
                "Informasi produk terbaru",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <p>{item}</p>
                </div>
              ))}

            </div>
          </div>

          <div className="bg-white/10 rounded-3xl p-10">
            <div className="text-orange-400 mb-3">
              PIC Fantech Jawa Timur dan Indonesia Timur
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Donnie — Fantech Jawa Timur
            </h3>

            <a
              href={whatsappLink}
              target="_blank"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-semibold"
            >
              Hubungi Sekarang
            </a>
          </div>

        </div>
      </section>

      {/* FORM */}
      <section
        id="partner"
        className="py-24 bg-gray-50"
      >
        <div className="max-w-3xl mx-auto px-6">

          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">
              Ajukan Menjadi Partner
            </h2>
          </div>

          <form className="bg-white rounded-3xl shadow-xl p-10 space-y-6">

            <input
              type="text"
              placeholder="Nama Toko"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="Nama PIC"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="Kota"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4"
            />

            <input
              type="text"
              placeholder="Nomor WhatsApp"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4"
            />

            <textarea
              rows="5"
              placeholder="Catatan tambahan"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-semibold"
            >
              Ajukan Menjadi Partner Sekarang
            </button>

          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h3 className="text-white font-bold text-xl">
              Fantech Jawa Timur
            </h3>

            <p className="text-sm mt-2">
              Partner Teknologi Modern Reseller dan DIstributor di Jawa Timur.
            </p>
          </div>

          <div className="text-sm">
            © 2026 Fantech Jawa Timur
          </div>

        </div>
      </footer>

    </div>
  );
}
