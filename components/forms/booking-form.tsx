"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface BookingFormData {
  namaPemesan: string;
  nomorTelepon: string;
  jenisLayanan: string;
  lokasiPenjemputan: string;
  lokasiTujuan: string;
  tanggalWaktu: string;
  catatanTransportasi: string;
}

type FormErrors = Partial<Record<keyof BookingFormData, string>>;

export function BookingForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("layanan") || siteConfig.services[0].title;

  const [formData, setFormData] = React.useState<BookingFormData>({
    namaPemesan: "",
    nomorTelepon: "",
    jenisLayanan: initialService,
    lokasiPenjemputan: "",
    lokasiTujuan: "",
    tanggalWaktu: "",
    catatanTransportasi: "",
  });

  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [statusMessage, setStatusMessage] = React.useState("");

  function validate(data: BookingFormData): FormErrors {
    const nextErrors: FormErrors = {};
    if (!data.namaPemesan.trim() || data.namaPemesan.trim().length < 2) {
      nextErrors.namaPemesan = "Masukkan nama pemesan yang valid.";
    }
    const digitsOnly = data.nomorTelepon.replace(/\D/g, "");
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.nomorTelepon = "Masukkan nomor telepon/WhatsApp aktif (9–15 digit).";
    }
    if (!data.jenisLayanan.trim()) {
      nextErrors.jenisLayanan = "Pilih jenis layanan yang dibutuhkan.";
    }
    if (!data.lokasiPenjemputan.trim() || data.lokasiPenjemputan.trim().length < 5) {
      nextErrors.lokasiPenjemputan = "Masukkan alamat atau titik penjemputan secara jelas.";
    }
    if (!data.lokasiTujuan.trim() || data.lokasiTujuan.trim().length < 5) {
      nextErrors.lokasiTujuan = "Masukkan alamat atau rumah sakit tujuan secara jelas.";
    }
    if (!data.tanggalWaktu.trim()) {
      nextErrors.tanggalWaktu = "Tentukan perkiraan tanggal dan waktu penjemputan.";
    }
    return nextErrors;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function buildWhatsAppUrl(data: BookingFormData) {
    const text = [
      `Halo *Surya Ambulance*, saya ingin mengajukan permintaan layanan:`,
      `- *Nama Pemesan:* ${data.namaPemesan}`,
      `- *Nomor Telepon:* ${data.nomorTelepon}`,
      `- *Jenis Layanan:* ${data.jenisLayanan}`,
      `- *Lokasi Penjemputan:* ${data.lokasiPenjemputan}`,
      `- *Lokasi Tujuan:* ${data.lokasiTujuan}`,
      `- *Tanggal & Waktu:* ${data.tanggalWaktu}`,
      `- *Catatan Transportasi:* ${data.catatanTransportasi || "-"}`,
    ].join("\n");

    return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setStatusMessage("Mohon lengkapi seluruh kolom wajib yang ditandai dengan benar.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    // Simulasi pengiriman sementara (tanpa backend database)
    await new Promise((resolve) => setTimeout(resolve, 700));

    setStatus("success");
    setStatusMessage(
      "Ringkasan permintaan Anda telah siap. Karena sistem backend belum terhubung ke database, silakan lanjutkan pengiriman langsung via WhatsApp atau hubungi nomor siaga kami untuk konfirmasi unit."
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "error" && statusMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p>{statusMessage}</p>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-900"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-bold text-emerald-950">
                Permintaan Siap Dikirimkan
              </p>
              <p className="leading-relaxed">{statusMessage}</p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl(formData)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Detail via WhatsApp</span>
            </a>
            <a
              href={siteConfig.contact.emergencyHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Telepon Langsung</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="namaPemesan"
            className="block text-sm font-semibold text-[#0B2545]"
          >
            Nama Pemesan <span className="text-red-600">*</span>
          </label>
          <Input
            id="namaPemesan"
            name="namaPemesan"
            placeholder="Contoh: Budi Santoso"
            value={formData.namaPemesan}
            onChange={handleChange}
            aria-invalid={Boolean(errors.namaPemesan)}
          />
          {errors.namaPemesan && (
            <p className="text-xs font-medium text-red-600">{errors.namaPemesan}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="nomorTelepon"
            className="block text-sm font-semibold text-[#0B2545]"
          >
            Nomor Telepon / WhatsApp <span className="text-red-600">*</span>
          </label>
          <Input
            id="nomorTelepon"
            name="nomorTelepon"
            type="tel"
            placeholder="Contoh: 081234567890"
            value={formData.nomorTelepon}
            onChange={handleChange}
            aria-invalid={Boolean(errors.nomorTelepon)}
          />
          {errors.nomorTelepon && (
            <p className="text-xs font-medium text-red-600">{errors.nomorTelepon}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="jenisLayanan"
            className="block text-sm font-semibold text-[#0B2545]"
          >
            Jenis Layanan <span className="text-red-600">*</span>
          </label>
          <Select
            id="jenisLayanan"
            name="jenisLayanan"
            value={formData.jenisLayanan}
            onChange={handleChange}
            aria-invalid={Boolean(errors.jenisLayanan)}
          >
            {siteConfig.services.map((service) => (
              <option key={service.id} value={service.title}>
                {service.title}
              </option>
            ))}
          </Select>
          {errors.jenisLayanan && (
            <p className="text-xs font-medium text-red-600">{errors.jenisLayanan}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="tanggalWaktu"
            className="block text-sm font-semibold text-[#0B2545]"
          >
            Tanggal &amp; Waktu Penjemputan <span className="text-red-600">*</span>
          </label>
          <Input
            id="tanggalWaktu"
            name="tanggalWaktu"
            type="datetime-local"
            value={formData.tanggalWaktu}
            onChange={handleChange}
            aria-invalid={Boolean(errors.tanggalWaktu)}
          />
          {errors.tanggalWaktu && (
            <p className="text-xs font-medium text-red-600">{errors.tanggalWaktu}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="lokasiPenjemputan"
          className="block text-sm font-semibold text-[#0B2545]"
        >
          Lokasi Penjemputan <span className="text-red-600">*</span>
        </label>
        <Input
          id="lokasiPenjemputan"
          name="lokasiPenjemputan"
          placeholder="Alamat lengkap atau nama rumah sakit/klinik penjemputan"
          value={formData.lokasiPenjemputan}
          onChange={handleChange}
          aria-invalid={Boolean(errors.lokasiPenjemputan)}
        />
        {errors.lokasiPenjemputan && (
          <p className="text-xs font-medium text-red-600">
            {errors.lokasiPenjemputan}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="lokasiTujuan"
          className="block text-sm font-semibold text-[#0B2545]"
        >
          Lokasi Tujuan <span className="text-red-600">*</span>
        </label>
        <Input
          id="lokasiTujuan"
          name="lokasiTujuan"
          placeholder="Alamat rumah atau nama fasilitas kesehatan tujuan"
          value={formData.lokasiTujuan}
          onChange={handleChange}
          aria-invalid={Boolean(errors.lokasiTujuan)}
        />
        {errors.lokasiTujuan && (
          <p className="text-xs font-medium text-red-600">{errors.lokasiTujuan}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="catatanTransportasi"
          className="block text-sm font-semibold text-[#0B2545]"
        >
          Catatan Kebutuhan Transportasi (Opsional)
        </label>
        <Textarea
          id="catatanTransportasi"
          name="catatanTransportasi"
          placeholder="Contoh: membutuhkan tandu/stretcher, jumlah pendamping keluarga, atau akses parkir/lift. Mohon tidak mencantumkan data rekam medis sensitif."
          value={formData.catatanTransportasi}
          onChange={handleChange}
        />
        <p className="text-xs text-slate-500">
          Demi privasi, cukup cantumkan kebutuhan transportasi umum tanpa detail rekam medis sensitif.
        </p>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Memproses Permintaan...</span>
            </>
          ) : (
            <span>Siapkan Permintaan Layanan</span>
          )}
        </Button>

        <a
          href={buildWhatsAppUrl(formData)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-slate-50"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>Langsung via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
