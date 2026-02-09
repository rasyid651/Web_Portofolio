
gsap.registerPlugin(SplitText);

const mySplit = new SplitText(".text", {
  type: "lines, words", // Memecah jadi baris dan kata
  linesClass: "line-wrapper" // Memberi class pada setiap baris
});

gsap.set(".text", { autoAlpha: 1 });

gsap.from(mySplit.lines, {
  duration: 1,
  y: 100,           // Bergerak dari bawah
  opacity: 0,      
  stagger: 0.05,    // Jeda antar kata
  ease: "power2.out"
});

// untuk btn di section di utama
 AOS.init({
      once: true, // agar animasi hanya berjalan sekali saat scroll ke bawah
      duration: 1000, // durasi animasi
    });

// menu hambuger
 