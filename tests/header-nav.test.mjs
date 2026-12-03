import assert from "node:assert/strict";
import test from "node:test";
import { resolveActiveRouteKey } from "../src/components/layout/header/header-nav-data.ts";

test("resolveActiveRouteKey maps doctor, service, COE, room, and info routes accurately", () => {
  assert.equal(resolveActiveRouteKey("/cari-dokter"), "dokter");
  assert.equal(resolveActiveRouteKey("/jadwal-dokter"), "dokter");
  assert.equal(resolveActiveRouteKey("/dokter/dibya-arfianda"), "dokter");

  assert.equal(resolveActiveRouteKey("/mcu"), "layanan");
  assert.equal(resolveActiveRouteKey("/mcu/paket/mcu-primecare-penyakit-dalam"), "layanan");

  assert.equal(resolveActiveRouteKey("/nest"), "coe");
  assert.equal(resolveActiveRouteKey("/pusat-unggulan"), "coe");
  assert.equal(resolveActiveRouteKey("/pusat-unggulan/obgyn-fetomaternal"), "coe");

  assert.equal(resolveActiveRouteKey("/rumah-sakit"), "kamar");
  assert.equal(resolveActiveRouteKey("/rumah-sakit/rsia-melinda-dhai-kediri"), "kamar");

  assert.equal(resolveActiveRouteKey("/tentang-kami"), "info");
  assert.equal(resolveActiveRouteKey("/berita"), "info");
  assert.equal(resolveActiveRouteKey("/berita/example"), "info");
  assert.equal(resolveActiveRouteKey("/jurnal-kesehatan/demam-pada-anak"), "info");
  assert.equal(resolveActiveRouteKey("/bpjs"), "info");
  assert.equal(resolveActiveRouteKey("/rujukan-cepat"), "info");
  assert.equal(resolveActiveRouteKey("/hubungi-kami"), "info");
  assert.equal(resolveActiveRouteKey("/faqs"), "info");
});

test("resolveActiveRouteKey returns null for home, online admission, non-exact /nest prefixes, and unknown routes", () => {
  assert.equal(resolveActiveRouteKey("/"), null);
  assert.equal(resolveActiveRouteKey("/daftar-online"), null);
  assert.equal(resolveActiveRouteKey("/nest/detail"), null);
  assert.equal(resolveActiveRouteKey("/nested"), null);
  assert.equal(resolveActiveRouteKey("/kebijakan-privasi"), null);
  assert.equal(resolveActiveRouteKey("/rute-tidak-dikenal"), null);
});
