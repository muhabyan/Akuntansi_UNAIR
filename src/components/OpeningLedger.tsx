import { useState } from 'react';

const stages = [
  { date: '4 Mei', event: 'Jasa selesai', debit: 'Piutang usaha', credit: 'Pendapatan jasa',
    note: 'Jasa sudah diberikan. Pendapatan diakui sekarang, meski uangnya belum diterima.' },
  { date: '11 Mei', event: 'Tagihan lunas', debit: 'Kas', credit: 'Piutang usaha',
    note: 'Kas bertambah dan piutang berkurang. Pendapatan sudah diakui pada 4 Mei, jadi tidak dicatat lagi.' },
];

export default function OpeningLedger() {
  const [index, setIndex] = useState(0);
  const stage = stages[index];
  return <section className="opening-ledger" aria-labelledby="sample-title">
    <div className="ledger-mast"><span>Jurnal umum</span><span>Contoh &nbsp; / &nbsp; Basis akrual</span></div>
    <h2 id="sample-title">Kapan pendapatan dicatat?</h2>
    <p>Studio menyelesaikan desain senilai Rp500.000 pada 4 Mei. Pelanggan membayar seminggu kemudian.</p>
    <div className="ledger-days" role="group" aria-label="Pilih tanggal transaksi">
      {stages.map((item, i) => <button key={item.date} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
        <span>{item.date}</span>{item.event}
      </button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <table aria-label={'Jurnal tanggal ' + stage.date}>
        <thead><tr><th scope="col">Akun</th><th scope="col">Debit (Rp)</th><th scope="col">Kredit (Rp)</th></tr></thead>
        <tbody key={index}>
          <tr><th scope="row">{stage.debit}</th><td>500.000</td><td></td></tr>
          <tr><th scope="row">{stage.credit}</th><td></td><td>500.000</td></tr>
        </tbody>
      </table>
      <p className="ledger-effect" key={stage.date}>{stage.note}</p>
    </div>
  </section>;
}
