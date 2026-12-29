/**
 * Google Apps Script — Backend Ulasan Pelanggan (Mode Moderasi Checkbox)
 * Surya Ambulance Medical Service & Transport
 *
 * Struktur Kolom pada Tab Sheet bernama "Ulasan" (Baris 1):
 * A: id | B: tanggal | C: nama | D: layanan_kota | E: rating | F: ulasan | G: status
 *
 * Kolom G ("status") otomatis dibuatkan Kotak Centang (Checkbox):
 * - Tidak dicentang (FALSE) -> belum tampil di website (pending)
 * - Dicentang (TRUE)        -> langsung tampil di website
 *   (tetap kompatibel juga jika diisi teks "tampil")
 */

const SHEET_NAME = "Ulasan";
const URL_REGEX = /(https?:\/\/|www\.|\.(com|net|org|id|co\.id|xyz|site|online|info|top)\b)/i;

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      "id",
      "tanggal",
      "nama",
      "layanan_kota",
      "rating",
      "ulasan",
      "status",
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isApprovedStatus(value) {
  if (value === true) return true;
  const normalized = String(value || "").trim().toLowerCase();
  return normalized === "true" || normalized === "tampil";
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  const sheet = getOrCreateSheet();
  const rows = sheet.getDataRange().getValues();
  const reviews = [];

  for (let i = 1; i < rows.length; i++) {
    const [id, tanggal, nama, layananKota, rating, ulasan, status] = rows[i];
    if (!isApprovedStatus(status)) continue;
    const numRating = Number(rating);
    if (!nama || !ulasan || isNaN(numRating) || numRating < 1 || numRating > 5) {
      continue;
    }

    reviews.push({
      id: String(id || "row-" + i),
      createdAt: tanggal ? String(tanggal) : "",
      name: String(nama).trim(),
      serviceOrCity: String(layananKota || "Layanan Ambulans").trim(),
      rating: Math.round(numRating),
      comment: String(ulasan).trim(),
    });
  }

  // Terbaru tampil paling depan, maksimal 12 ulasan
  reviews.reverse();

  return jsonResponse({
    ok: true,
    reviews: reviews.slice(0, 12),
  });
}

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    const body = JSON.parse(raw);

    const nama = String(body.nama || "").trim();
    const layananKota = String(body.layanan_kota || "Ambulance Emergency").trim().slice(0, 80);
    const rating = Math.round(Number(body.rating));
    const ulasan = String(body.ulasan || "").trim();

    if (nama.length < 2 || nama.length > 60) {
      return jsonResponse({ ok: false, error: "Nama harus 2-60 karakter." });
    }
    if (ulasan.length < 10 || ulasan.length > 300) {
      return jsonResponse({ ok: false, error: "Ulasan harus 10-300 karakter." });
    }
    if (isNaN(rating) || rating < 1 || rating > 5) {
      return jsonResponse({ ok: false, error: "Rating harus 1-5." });
    }
    if (URL_REGEX.test(nama) || URL_REGEX.test(ulasan)) {
      return jsonResponse({ ok: false, error: "Tautan/URL tidak diperbolehkan." });
    }

    const sheet = getOrCreateSheet();
    const id = "rev-" + new Date().getTime();
    const tanggal = Utilities.formatDate(
      new Date(),
      "Asia/Jakarta",
      "yyyy-MM-dd HH:mm"
    );

    sheet.appendRow([id, tanggal, nama, layananKota, rating, ulasan, false]);
    const newRow = sheet.getLastRow();
    sheet.getRange(newRow, 7).insertCheckboxes();

    return jsonResponse({
      ok: true,
      id: id,
      status: "pending",
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: "Permintaan tidak valid.",
    });
  }
}
