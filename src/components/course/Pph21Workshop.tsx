import { useId, useState, type FormEvent } from 'react';
import CourseBlockCard from './CourseBlockCard';
import { jumpToReadingBlock } from './ReadingStudyPath';
import './pph21-workshop.css';

export const PPH21_EXAMPLE_ID = 'contoh-hitung-pph21';
export const PPH21_PRACTICE_ID = 'latihan-hitung-pph21';
export const PPH21_TABLE_ID = 'rekonsiliasi-pph21';

const grossMonthly = 9_000_000;
const ptkp = 54_000_000;
const bonus = 6_000_000;
const monthlyWithholding = grossMonthly * 175 / 10_000;
const withheldThroughNovember = monthlyWithholding * 11;
const rupiah = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
const rp = (amount: number) => `Rp${rupiah.format(amount)}`;

// Both TK/0 examples cover a full year and stay within the first annual tax bracket.
function calculateCase(decemberBonus: number) {
  const grossYear = 12 * grossMonthly + decemberBonus;
  const jobExpense = Math.min(grossYear * 5 / 100, 6_000_000);
  const netYear = grossYear - jobExpense;
  const taxableIncome = Math.floor((netYear - ptkp) / 1_000) * 1_000;
  const annualTax = taxableIncome * 5 / 100;
  return { grossYear, jobExpense, netYear, taxableIncome, annualTax, decemberTax: annualTax - withheldThroughNovember };
}

const sample = calculateCase(0);

function AmountCheck({ prompt, expected, explanation, hint, commonMistake }: {
  prompt: string;
  expected: number;
  explanation: string;
  hint: string;
  commonMistake?: { amount: number; feedback: string };
}) {
  const id = useId();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; correct?: boolean } | null>(null);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = answer.trim();
    if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)$/.test(value)) {
      setFeedback({ message: 'Masukkan nominal rupiah, misalnya 150000 atau 150.000.' });
      return;
    }
    const amount = Number(value.replace(/\./g, ''));
    if (amount === expected) {
      setFeedback({ message: explanation, correct: true });
      return;
    }
    setFeedback({ message: commonMistake?.amount === amount ? commonMistake.feedback : hint, correct: false });
  }

  return <form onSubmit={check} className="pph21-check" aria-labelledby={id + '-prompt'}>
    <label id={id + '-prompt'} htmlFor={id}>{prompt}</label>
    <div className="pph21-check-controls">
      <input id={id} value={answer} inputMode="numeric" maxLength={16} autoComplete="off"
        placeholder="Nominal rupiah" aria-describedby={id + '-feedback'}
        onChange={event => { setAnswer(event.target.value); setFeedback(null); }} />
      <button type="submit">Cek jawaban</button>
    </div>
    <div id={id + '-feedback'} role="status" className="pph21-feedback" data-correct={feedback?.correct}>
      {feedback && <p>{feedback.correct && <strong>Tepat. </strong>}{feedback.message}</p>}
    </div>
    <details>
      <summary>Petunjuk</summary>
      <p>{hint}</p>
    </details>
  </form>;
}

export default function Pph21Workshop() {
  const [withBonus, setWithBonus] = useState(true);
  const exercise = calculateCase(withBonus ? bonus : 0);

  return <div className="pph21-workshop">
    <section id={PPH21_EXAMPLE_ID} tabIndex={-1} aria-labelledby="pph21-example-heading">
      <h2 id="pph21-example-heading">Dari potongan bulanan ke PPh 21 Desember</h2>
      <p>Contoh Tahun Pajak 2025. Rani, pegawai tetap TK/0, bekerja Januari hingga Desember pada satu pemberi kerja.
        Gaji bruto {rp(grossMonthly)} per bulan, tanpa bonus, iuran pengurang, atau fasilitas PPh 21 ditanggung pemerintah.</p>
      <div id={PPH21_TABLE_ID} tabIndex={-1} className="reading-material-anchor pph21-reconciliation">
        <CourseBlockCard enableEditorialReading block={{
          kind: 'table', title: 'Rekonsiliasi PPh 21 setahun dan Desember',
          headers: ['Komponen', 'Jumlah'],
          align: ['left', 'right'],
          rows: [
            ['Potongan per bulan, Januari–November', rp(monthlyWithholding)],
            ['Total yang sudah dipotong', rp(withheldThroughNovember)],
            ['PPh 21 setahun', rp(sample.annualTax)],
            ['Potongan Desember', rp(sample.decemberTax)],
          ],
        }} />
      </div>
      <details className="pph21-worked">
        <summary>Lihat langkah dan dasar hukum</summary>
        <ol>
          <li><strong>Januari sampai November</strong>
            <p>TK/0 masuk TER kategori A. Untuk bruto {rp(grossMonthly)}, tarifnya 1,75%.
              Kalikan bruto dengan tarif untuk satu bulan, lalu kalikan potongan bulanan dengan 11.
              {' '}<a href="https://jdih.kemenkeu.go.id/dok/pp-58-tahun-2023">PP 58/2023, Pasal 2 dan Lampiran</a></p>
          </li>
          <li><strong>Hitung PPh 21 setahun</strong>
            <p>Bruto {rp(sample.grossYear)} dikurangi biaya jabatan {rp(sample.jobExpense)} (5% dari bruto, batas {rp(6_000_000)} setahun)
              menghasilkan neto {rp(sample.netYear)}. Setelah PTKP TK/0 {rp(ptkp)}, PKP menjadi {rp(sample.taxableIncome)}.
              Karena PKP ada di lapisan pertama, gunakan tarif 5%.
              {' '}<a href="https://jdih.kemenkeu.go.id/dok/pmk-168-tahun-2023">PMK 168/2023, Pasal 9–10</a>
              {' · '}<a href="https://jdih.kemenkeu.go.id/dok/uu-7-tahun-2021">UU PPh, Pasal 17 sebagaimana diubah UU HPP</a></p>
          </li>
          <li><strong>Hitung potongan Desember</strong>
            <p>Desember adalah masa pajak terakhir. Bandingkan pajak setahun dengan total pemotongan sebelumnya untuk menentukan selisih yang harus dipotong.
              {' '}<a href="https://jdih.kemenkeu.go.id/dok/pmk-168-tahun-2023">PMK 168/2023, Pasal 15 ayat (1)–(2)</a></p>
          </li>
        </ol>
      </details>
      <a className="pph21-jump" href={`#${PPH21_PRACTICE_ID}`} onClick={event => jumpToReadingBlock(event, PPH21_PRACTICE_ID)}>
        Kerjakan variasi kasus <span aria-hidden="true">↓</span>
      </a>
    </section>

    <section id={PPH21_PRACTICE_ID} tabIndex={-1} aria-labelledby="pph21-practice-heading">
      <h2 id="pph21-practice-heading">Latihan potongan bulan terakhir</h2>
      <div className="pph21-variants" role="group" aria-label="Skenario latihan">
        <button type="button" aria-pressed={withBonus} onClick={() => setWithBonus(true)}>Bonus Desember</button>
        <button type="button" aria-pressed={!withBonus} onClick={() => setWithBonus(false)}>Gaji tetap saja</button>
      </div>
      <p role="status">Rani menerima gaji bruto {rp(grossMonthly)} per bulan selama setahun.
        {' '}{withBonus ? `Pada Desember, ia juga menerima bonus ${rp(bonus)}.` : 'Ia tidak menerima bonus.'}
        {' '}Status dan asumsi lain mengikuti contoh.</p>
      <a className="pph21-jump" href={`#${PPH21_EXAMPLE_ID}`} onClick={event => jumpToReadingBlock(event, PPH21_EXAMPLE_ID)}>
        Kembali ke contoh hitung <span aria-hidden="true">↑</span>
      </a>
      <div key={String(withBonus)} className="pph21-steps">
        <AmountCheck prompt="1. Berapa PPh 21 yang dipotong pada November?" expected={monthlyWithholding}
          hint="Cari tarif kategori A untuk bruto November, lalu kalikan tarif dengan bruto bulan itu."
          explanation={`${rp(grossMonthly)} × 1,75% = ${rp(monthlyWithholding)}. Bruto November sama pada kedua skenario.`} />
        <AmountCheck prompt="2. Berapa PPh 21 terutang setahun?" expected={exercise.annualTax}
          hint="Jumlahkan bruto 12 bulan dan bonus jika ada. Kurangi biaya jabatan lalu PTKP. Terapkan tarif Pasal 17 pada PKP."
          commonMistake={withBonus ? { amount: sample.annualTax, feedback: 'Angka itu berlaku pada contoh tanpa bonus. Tambahkan bonus Desember ke bruto setahun dan hitung lagi biaya jabatannya.' } : undefined}
          explanation={`Bruto ${rp(exercise.grossYear)} − biaya jabatan ${rp(exercise.jobExpense)} − PTKP ${rp(ptkp)} = PKP ${rp(exercise.taxableIncome)}. Pajaknya 5% × ${rp(exercise.taxableIncome)} = ${rp(exercise.annualTax)}.`} />
        <AmountCheck prompt="3. Berapa yang dipotong pada Desember?" expected={exercise.decemberTax}
          hint="Kurangi PPh 21 setahun dengan total pemotongan 11 bulan sebelumnya."
          commonMistake={{ amount: exercise.annualTax, feedback: 'Itu pajak setahun. Kurangi dulu pemotongan Januari sampai November untuk mendapatkan potongan Desember.' }}
          explanation={`${rp(exercise.annualTax)} − (11 × ${rp(monthlyWithholding)}) = ${rp(exercise.decemberTax)}.`} />
      </div>
    </section>
  </div>;
}
