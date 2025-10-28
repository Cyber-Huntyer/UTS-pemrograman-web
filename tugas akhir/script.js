let dataMahasiswa = [
  { nama: "Rofi Raissa", nim: "2411102441219", semester: 3, prodi: "TI", email: "2411102441219@umkt.ac.id" },
  { nama: "Adiyatma", nim: "2411102441218", semester: 3, prodi: "TM", email: "2411102441218@umkt.ac.id" }
];

const form = document.getElementById("formMahasiswa");
const tabel = document.getElementById("tabelMahasiswa").getElementsByTagName("tbody")[0];
const jumlahData = document.getElementById("jumlahData");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const nim = document.getElementById("nim").value.trim();
  const semester = document.getElementById("semester").value.trim();
  const prodi = document.getElementById("prodi").value.trim();
  const email = document.getElementById("email").value.trim();

  const mahasiswaBaru = { nama, nim, semester, prodi, email };

  dataMahasiswa.push(mahasiswaBaru);

  console.log("Data Mahasiswa Baru:", mahasiswaBaru);
  console.log("Daftar Mahasiswa:", dataMahasiswa);

  jumlahData.textContent = `Jumlah Data: ${dataMahasiswa.length}`;

  form.reset();
});
