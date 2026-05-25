var scenePlay = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function () {
        Phaser.Scene.call(this, { key: "scenePlay" });
    },
    init: function () {},
    preload: function () {
        this.load.setBaseURL('assets/');
        // Pastikan path sudah benar, saya sesuaikan agar konsisten dengan folder 'images/'
        // Jika file ada di 'assets/BG1.png', maka gunakan 'BG1.png'
        // Jika file ada di 'assets/images/BG1.png', maka gunakan 'images/BG1.png'
        this.load.image("BG1", "BG1.png");
        this.load.image("BG2", "BG2.png");
        this.load.image("BG3", "BG3.png");
        this.load.image("GroundTransisi", "Transisi.png");
        this.load.image("Pesawat1", "Pesawat1.png");
        this.load.image("Pesawat2", "Pesawat2.png");
        this.load.image("Peluru", "Peluru.png");
        this.load.image("EfekLedakan", "EfekLedakan.png");
        this.load.image("cloud", "cloud.png");
        this.load.image("Musuh1", "Musuh1.png");
        this.load.image("Musuh2", "Musuh2.png");
        this.load.image("Musuh3", "Musuh3.png");
        this.load.image("MusuhBos", "MusuhBos.png");
        this.load.audio("snd_shoot", "music_shoot.mp3");
        this.load.audio("snd_explode", "fx_explode.mp3");
        this.load.audio("snd_play", "music_play.mp3");
    },
    create: function () {
        // --- LOGIKA BACKGROUND DINAMIS ---
        this.lastBgIndex = Phaser.Math.Between(1, 3);
        this.bgBottomSize = { 'width': 768, 'height': 1664 };
        this.arrBgBottom = [];

        var _this = this; // Menyimpan referensi scope agar bisa diakses di dalam fungsi

        this.createBGBottom = function(xPos, yPos) {
            let bgBottom = _this.add.image(xPos, yPos, 'BG' + _this.lastBgIndex);
            bgBottom.setData('kecepatan', 3);
            bgBottom.setDepth(1);
            bgBottom.flipX = Phaser.Math.Between(0, 1);
            _this.arrBgBottom.push(bgBottom);

            let newBgIndex = Phaser.Math.Between(1, 3);
            if (newBgIndex != _this.lastBgIndex) {
                let bgBottomAdditon = _this.add.image(xPos, yPos - _this.bgBottomSize.height / 2, 'GroundTransisi');
                bgBottomAdditon.setData('kecepatan', 3);
                bgBottomAdditon.setData('tambahan', true);
                bgBottomAdditon.setDepth(2);
                bgBottomAdditon.flipX = Phaser.Math.Between(0, 1);
                _this.arrBgBottom.push(bgBottomAdditon);
            }
            _this.lastBgIndex = newBgIndex;
        };

        this.addBGBottom = function() {
            if (_this.arrBgBottom.length > 0) {
                let lastBG = _this.arrBgBottom[_this.arrBgBottom.length - 1];
                if (lastBG.getData('tambahan')) {
                    lastBG = _this.arrBgBottom[_this.arrBgBottom.length - 2];
                }
                _this.createBGBottom(game.canvas.width / 2, lastBG.y - _this.bgBottomSize.height);
            } else {
                _this.createBGBottom(game.canvas.width / 2, game.canvas.height - _this.bgBottomSize.height / 2);
            }
        };

        // Memanggil fungsi untuk membuat 3 background awal
        this.addBGBottom();
        this.addBGBottom();
        this.addBGBottom();
    },
    update: function () {
        // Logika pergerakan background ke bawah bisa ditambahkan di sini
    },
});