'use client';

import { useState } from "react";

export default function Home() {
  const whatsappNumber = "6285331008888";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const [formData, setFormData] = useState({
    namaToko: "",
    namaPic: "",
    email: "",
    kota: "",
    noWa: "",
    level: "",
    kategori: "",
    linkToko: "",
    estimasiPo: "",
    catatan: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const pesan = `Halo Kak Donnie (Fantech Jawa Timur), saya ingin mengajukan diri menjadi partner resmi Fantech:

*Nama Toko / Perusahaan:* ${formData.namaToko}
*Nama PIC / Pemilik:* ${formData.namaPic}
*Email:* ${formData.email || "-"}
*Kota / Kabupaten:* ${formData.kota}
*No. WhatsApp:* ${formData.noWa}
*Level Kemitraan:* ${formData.level}
*Kategori Usaha:* ${formData.kategori}
*Link Google Maps / Sosmed / Marketplace:* ${formData.linkToko || "-"}
*Estimasi PO Awal:* ${formData.estimasiPo}
*Catatan Tambahan:* ${formData.catatan || "-"}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(pesan)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* HERO */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full mb-6">
              Partner Reseller Fantech Jawa Timur
            </div>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Bangun Bisnis Teknologi Lebih Cepat Bersama Fantech
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Produk Aksesoris Komputer, Aksesoris Handphone, Audio, Office & Gaming Furniture.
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
                rel="noopener noreferrer"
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              { img: "/benefit-1.jpeg", alt: "Produk Up to Date" },
              { img: "/benefit-2.jpeg", alt: "Harga, Diskon, & Bonus Kompetitif" },
              { img: "/benefit-3.jpeg", alt: "Kategori Lengkap" },
              { img: "/benefit-4.jpeg", alt: "Brand Awareness Kuat" },
              { img: "/benefit-5.jpeg", alt: "Support Marketing" },
              { img: "/benefit-6.jpeg", alt: "Desain Modern Premium" },
            ].map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg border border-gray-100 bg-black"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-auto object-cover hover:scale-105 transition duration-300"
                />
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

          <div className="grid md:grid-cols-2 gap-6">

            {[
              {
                img: "/workstation.jpeg",
                alt: "Workstation",
                link: "https://fantech.id/collections/workstation",
              },
              {
                img: "/gaming.jpeg",
                alt: "Gaming",
                link: "https://fantech.id/collections/gaming",
              },
              {
                img: "/smart-life.jpeg",
                alt: "Smart Life",
                link: "https://fantech.id/collections/smart-life",
              },
              {
                img: "/finecoustic.jpeg",
                alt: "Finecoustic",
                link: "https://fantech.id/collections/finecoustic",
              },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden rounded-3xl shadow-lg border border-gray-100 bg-black cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-auto object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute bottom-4 right-4 bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md group-hover:bg-orange-600 transition">
                  Lihat Barang →
                </span>
              </a>
            ))}

          </div>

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
              Kami Berkomitmen Membantu Partner Berkembang Lebih Cepat Melalui Support Penjualan, Promo, Marketing, serta Informasi dan Pelatihan Produk.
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
              PIC Jawa Timur dan Indonesia Timur
            </div>

            <h3 className="text-3xl font-bold mb-4">
              Donnie Fantech 
            </h3>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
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
            <p className="text-gray-600 text-lg">
              Lengkapi Data Singkat Di Bawah Untuk Proses Verifikasi Kemitraan Resmi Fantech.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-10 space-y-6"
          >

            <input
              type="text"
              name="namaToko"
              required
              value={formData.namaToko}
              onChange={handleChange}
              placeholder="Nama Toko / Perusahaan *"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
            />

            <input
              type="text"
              name="namaPic"
              required
              value={formData.namaPic}
              onChange={handleChange}
              placeholder="Nama Lengkap PIC / Pemilik *"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
            />

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Alamat Email Aktif *"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
            />

            <div className="grid sm:grid-cols-2 gap-6">
              <input
                type="text"
                name="kota"
                required
                value={formData.kota}
                onChange={handleChange}
                placeholder="Kota / Kabupaten *"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
              />

              <input
                type="tel"
                name="noWa"
                required
                value={formData.noWa}
                onChange={handleChange}
                placeholder="Nomor WhatsApp Bisnis *"
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <select
                name="level"
                required
                value={formData.level}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 bg-white focus:outline-none focus:border-orange-500"
              >
                <option value="">Pilih Level Kemitraan *</option>
                <option value="Reseller">Reseller (Retail / Online)</option>
                <option value="Sub-Distributor / Grosir">Sub-Distributor / Grosir</option>
                <option value="Distributor Area">Distributor Area</option>
              </select>

              <select
                name="kategori"
                required
                value={formData.kategori}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-2xl px-5 py-4 bg-white focus:outline-none focus:border-orange-500"
              >
                <option value="">Pilih Kategori Usaha *</option>
                <option value="Toko Retail Komputer / IT">Toko Retail Komputer / IT</option>
                <option value="Toko HP & Aksesoris">Toko HP & Aksesoris</option>
                <option value="System Integrator / B2B">System Integrator / B2B</option>
                <option value="Online Shop / Marketplace">Online Shop / Marketplace</option>
              </select>
            </div>

            <input
              type="text"
              name="linkToko"
              value={formData.linkToko}
              onChange={handleChange}
              placeholder="Link Google Maps / Instagram / Marketplace Toko"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
            />

            <select
              name="estimasiPo"
              required
              value={formData.estimasiPo}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 bg-white focus:outline-none focus:border-orange-500"
            >
              <option value="">Estimasi Order Pertama (PO Awal) *</option>
              <option value="< Rp2.000.000">&lt; Rp2.000.000</option>
              <option value="Rp2.000.000 – Rp5.000.000">Rp2.000.000 – Rp5.000.000</option>
              <option value="Rp5.000.000 – Rp15.000.000">Rp5.000.000 – Rp15.000.000</option>
              <option value="> Rp15.000.000">&gt; Rp15.000.000</option>
            </select>

            <textarea
              rows="4"
              name="catatan"
              value={formData.catatan}
              onChange={handleChange}
              placeholder="Catatan tambahan (opsional: merek yang saat ini dijual, fokus produk, dll.)"
              className="w-full border border-gray-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-2xl font-semibold transition"
            >
              Ajukan Menjadi Partner via WhatsApp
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
              Partner teknologi modern untuk reseller Jawa Timur.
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
