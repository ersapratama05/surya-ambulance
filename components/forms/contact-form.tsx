"use client";

import * as React from "react";
import { CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormData {
  nama: string;
  telepon: string;
  subjek: string;
  pesan: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

export function ContactForm() {
  const [formData, setFormData] = React.useState<ContactFormData>({
    nama: "",
    telepon: "",
    subjek: "",
    pesan: "",
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  function validate(data: ContactFormData): FormErrors {
    const nextErrors: FormErrors = {};
    if (!data.nama.trim() || data.nama.trim().length < 2) {
      nextErrors.nama = "Masukkan nama lengkap Anda.";
    }
    const digits = data.telepon.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      nextErrors.telepon = "Masukkan nomor telepon aktif yang dapat dihubungi.";
    }
    if (!data.subjek.trim()) {
      nextErrors.subjek = "Tuliskan topik atau layanan yang ingin ditanyakan.";
    }
    if (!data.pesan.trim() || data.pesan.trim().length < 10) {
      nextErrors.pesan = "Tuliskan pesan minimal 10 karakter.";
    }
    return nextErrors;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus("success");
  }

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Halo Surya Ambulance,\nNama: ${formData.nama || "-"}\nTelepon: ${
      formData.telepon || "-"
    }\nPerihal: ${formData.subjek || "Informasi Layanan"}\nPesan: ${
      formData.pesan || "-"
    }`
  )}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <p>Mohon periksa kembali kolom yang masih kosong atau belum sesuai.</p>
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <p>
              Pesan Anda telah disiapkan (simulasi lokal). Untuk respons tercepat,
              silakan kirimkan langsung melalui tombol WhatsApp di bawah ini.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#16A34A] px-4 text-xs font-semibold text-white hover:bg-[#15803D] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Kirim Pesan via WhatsApp</span>
          </a>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="nama" className="block text-sm font-semibold text-[#0B2545]">
            Nama Lengkap <span className="text-red-600">*</span>
          </label>
          <Input
            id="nama"
            name="nama"
            placeholder="Nama Anda"
            value={formData.nama}
            onChange={handleChange}
          />
          {errors.nama && <p className="text-xs text-red-600">{errors.nama}</p>}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="telepon" className="block text-sm font-semibold text-[#0B2545]">
            Nomor Telepon <span className="text-red-600">*</span>
          </label>
          <Input
            id="telepon"
            name="telepon"
            type="tel"
            placeholder="08xxxxxxxxxx"
            value={formData.telepon}
            onChange={handleChange}
          />
          {errors.telepon && <p className="text-xs text-red-600">{errors.telepon}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="subjek" className="block text-sm font-semibold text-[#0B2545]">
          Perihal / Jenis Pertanyaan <span className="text-red-600">*</span>
        </label>
        <Input
          id="subjek"
          name="subjek"
          placeholder="Contoh: Informasi Ambulance Antar Kota / Standby Acara"
          value={formData.subjek}
          onChange={handleChange}
        />
        {errors.subjek && <p className="text-xs text-red-600">{errors.subjek}</p>}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="pesan" className="block text-sm font-semibold text-[#0B2545]">
          Pesan <span className="text-red-600">*</span>
        </label>
        <Textarea
          id="pesan"
          name="pesan"
          placeholder="Tuliskan kebutuhan atau pertanyaan Anda..."
          value={formData.pesan}
          onChange={handleChange}
        />
        {errors.pesan && <p className="text-xs text-red-600">{errors.pesan}</p>}
      </div>

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Mengirim...</span>
          </>
        ) : (
          <span>Kirim Permintaan Informasi</span>
        )}
      </Button>
    </form>
  );
}
