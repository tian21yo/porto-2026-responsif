
  const contactForm = document.getElementById('contact-form');
  const btnKirim = document.querySelector('.btn-kirim');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Cegah pindah halaman

    // Ubah teks tombol biar kelihatan lagi loading
    btnKirim.innerHTML = 'Mengirim:)';
    btnKirim.disabled = true;

    const formData = new FormData(this);

    // Pakai endpoint /ajax/ biar gak redirect
    fetch("https://formsubmit.co/ajax/arifgustian2002@gmail.com", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        alert('Mantap! Pesan berhasil terkirim, tunggu tian melihat:)');
        contactForm.reset(); // Kosongin form
    })
    .catch(error => {
        alert('Waduh, ada error nih. Coba lagi ya!');
        console.log(error);
    })
    .finally(() => {
        // Balikin tombol ke semula
        btnKirim.innerHTML = 'Kirim';
        btnKirim.disabled = false;
    });
  });